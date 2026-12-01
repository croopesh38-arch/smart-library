const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { createClient } = require('@libsql/client');

const root = __dirname;
const port = Number(process.env.PORT || 5500);
const tursoAuthToken = process.env.TURSO_AUTH_TOKEN || process.env.TURSO_DATABASE_TURSO_AUTH_TOKEN;
if (process.env.VERCEL && (!process.env.TURSO_DATABASE_URL || !tursoAuthToken || !process.env.SMARTLIB_ADMIN_PASSWORD)) {
  throw new Error('TURSO_DATABASE_URL, the Turso auth token, and SMARTLIB_ADMIN_PASSWORD must be configured on Vercel.');
}
const databaseOptions = {
  url: process.env.TURSO_DATABASE_URL || pathToFileURL(path.join(root, 'smartlib.sqlite')).href
};
if (tursoAuthToken) databaseOptions.authToken = tursoAuthToken;
const client = createClient(databaseOptions);
const categoryPalette = ['#6759d6', '#d36a85', '#e18a43', '#428c83', '#5577c8', '#a45bb5', '#568b54'];
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8'
};

function createDatabase(executor) {
  return {
    prepare(sql) {
      return {
        async all(...args) {
          const result = await executor.execute({ sql, args });
          return result.rows;
        },
        async get(...args) {
          const result = await executor.execute({ sql, args });
          return result.rows[0];
        },
        async run(...args) {
          const result = await executor.execute({ sql, args });
          return { changes: Number(result.rowsAffected), lastInsertRowid: result.lastInsertRowid };
        }
      };
    },
    exec(sql) {
      return executor.executeMultiple(sql);
    },
    async transaction(callback) {
      const transaction = await client.transaction('write');
      try {
        const result = await callback(createDatabase(transaction));
        await transaction.commit();
        return result;
      } catch (error) {
        await transaction.rollback();
        throw error;
      }
    }
  };
}

const database = createDatabase(client);

const schema = `
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    phone TEXT NOT NULL DEFAULT '',
    course TEXT NOT NULL DEFAULT '',
    interests_json TEXT NOT NULL DEFAULT '[]',
    role TEXT NOT NULL CHECK (role IN ('student', 'admin')),
    active INTEGER NOT NULL DEFAULT 1,
    password_salt TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS books (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    isbn TEXT NOT NULL DEFAULT '',
    available INTEGER NOT NULL DEFAULT 1,
    deleted INTEGER NOT NULL DEFAULT 0,
    data_json TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS catalog_data (
    kind TEXT NOT NULL,
    item_key TEXT NOT NULL,
    data_json TEXT NOT NULL,
    PRIMARY KEY (kind, item_key)
  );
  CREATE TABLE IF NOT EXISTS reservations (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    book_id TEXT NOT NULL REFERENCES books(id),
    created_at TEXT NOT NULL,
    deadline TEXT NOT NULL,
    return_date TEXT,
    returned_at TEXT,
    fine_amount REAL NOT NULL DEFAULT 0,
    status TEXT NOT NULL CHECK (status IN ('Reserved', 'Checked out', 'Cancelled', 'Completed'))
  );
  CREATE INDEX IF NOT EXISTS reservations_user_created ON reservations(user_id, created_at DESC);
  CREATE UNIQUE INDEX IF NOT EXISTS one_active_reservation_per_book
    ON reservations(user_id, book_id) WHERE status IN ('Reserved', 'Checked out');
  CREATE TABLE IF NOT EXISTS favorites (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    book_id TEXT NOT NULL REFERENCES books(id),
    created_at TEXT NOT NULL,
    PRIMARY KEY(user_id, book_id)
  );
  CREATE TABLE IF NOT EXISTS search_history (
    id INTEGER PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    query TEXT NOT NULL,
    searched_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS search_history_recent ON search_history(user_id, searched_at DESC);
  CREATE TABLE IF NOT EXISTS recent_views (
    id INTEGER PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    book_id TEXT NOT NULL,
    viewed_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS availability_watchers (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    book_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (user_id, book_id)
  );
  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS fines (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    reservation_id TEXT NOT NULL UNIQUE REFERENCES reservations(id),
    fine_amount REAL NOT NULL CHECK (fine_amount >= 0),
    payment_status TEXT NOT NULL DEFAULT 'Unpaid',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS explainer_videos (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    mime_type TEXT NOT NULL CHECK (mime_type = 'video/webm'),
    video_data BLOB NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS explainer_videos_user_created ON explainer_videos(user_id, created_at DESC);
`;

async function ensureColumn(table, column, definition) {
  const columns = await database.prepare(`PRAGMA table_info(${table})`).all();
  if (!columns.some(item => item.name === column)) await database.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  return {
    salt,
    hash: crypto.scryptSync(password, salt, 64).toString('hex')
  };
}

function verifyPassword(password, salt, expectedHash) {
  const actual = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

function isDuplicateEmail(error) {
  const message = String(error?.message || '').toLowerCase();
  return message.includes('users.email')
    && (error.errcode === 2067 || error.code === 'SQLITE_CONSTRAINT_UNIQUE' || message.includes('unique constraint'));
}

async function createSession(userId, response) {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  await database.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
    .run(crypto.createHash('sha256').update(token).digest('hex'), userId, expiresAt);
  response.setHeader('Set-Cookie', `smartlib_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800`);
}

async function currentUser(request) {
  const cookie = request.headers.cookie || '';
  const token = cookie.match(/(?:^|;\s*)smartlib_session=([a-f0-9]+)/)?.[1];
  if (!token) return null;
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const session = await database.prepare(`
    SELECT users.id, users.name, users.email, users.phone, users.course,
           users.interests_json, users.role, users.created_at
    FROM sessions JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?
      AND users.active = 1
  `).get(tokenHash, new Date().toISOString());
  if (!session) return null;
  return {
    id: session.id,
    name: session.name,
    email: session.email,
    phone: session.phone,
    course: session.course,
    interests: JSON.parse(session.interests_json),
    role: session.role,
    createdAt: session.created_at
  };
}

function sendJson(response, status, value, headers = {}) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
  response.end(JSON.stringify(value));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', chunk => {
      body += chunk;
      if (body.length > 2_000_000) {
        reject(Object.assign(new Error('Request body is too large.'), { status: 413 }));
        request.destroy();
      }
    });
    request.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(Object.assign(new Error('Request body must be valid JSON.'), { status: 400 }));
      }
    });
    request.on('error', reject);
  });
}

function requireUser(user, roles = ['student', 'admin']) {
  if (!user || !roles.includes(user.role)) {
    throw Object.assign(new Error('Please sign in with an authorized account.'), { status: 401 });
  }
}

function cleanUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    course: row.course,
    interests: JSON.parse(row.interests_json),
    createdAt: row.created_at
  };
}

async function insertBook(book, db = database) {
  if (!book || typeof book.id !== 'string' || typeof book.title !== 'string' || typeof book.author !== 'string') return;
  const data = JSON.stringify(book);
  await db.prepare(`
    INSERT INTO books (id, title, author, isbn, available, deleted, data_json)
    VALUES (?, ?, ?, ?, ?, 0, ?)
    ON CONFLICT(id) DO UPDATE SET title=excluded.title, author=excluded.author,
      isbn=excluded.isbn, available=excluded.available, deleted=0, data_json=excluded.data_json
  `).run(book.id, book.title, book.author, String(book.isbn || ''), book.available === false ? 0 : 1, data);
}

async function loadState(user) {
  const books = (await database.prepare('SELECT data_json, available FROM books WHERE deleted = 0 ORDER BY title').all())
    .map(row => ({ ...JSON.parse(row.data_json), available: Boolean(row.available) }));
  const catalog = await database.prepare('SELECT kind, data_json FROM catalog_data').all();
  const result = {
    catalogVersion: 4,
    books,
    libraries: [],
    categories: [],
    authors: [],
    students: [],
    reservations: [],
    notifications: [],
    recentSearches: [],
    recentBookIds: [],
    favorites: [],
    watchers: [],
    explainerVideos: [],
    session: user ? { role: user.role, id: user.id } : null
  };
  for (const row of catalog) {
    const data = JSON.parse(row.data_json);
    if (row.kind === 'libraries') result.libraries.push(data);
    if (row.kind === 'categories') result.categories.push(data);
    if (row.kind === 'authors') result.authors.push(data);
  }
  if (!user) return result;

  if (user.role === 'admin') {
    result.students = (await database.prepare("SELECT * FROM users WHERE role = 'student' AND active = 1 ORDER BY created_at DESC").all()).map(cleanUser);
    result.reservations = (await database.prepare(`
      SELECT reservations.*, users.id AS student_id FROM reservations
      JOIN users ON users.id = reservations.user_id ORDER BY reservations.created_at DESC
    `).all()).map(row => ({
      id: row.id, bookId: row.book_id, studentId: row.student_id,
      createdAt: row.created_at, deadline: row.deadline,
      returnDate: row.return_date, returnedAt: row.returned_at, fineAmount: row.fine_amount, status: row.status
    }));
    result.notifications = (await database.prepare('SELECT id, user_id, message, created_at FROM notifications ORDER BY created_at DESC LIMIT 50')
      .all()).map(row => ({ id: row.id, studentId: row.user_id, message: row.message, createdAt: row.created_at }));
    return result;
  }

  const searchHistory = (await database.prepare('SELECT query FROM search_history WHERE user_id = ? ORDER BY searched_at DESC LIMIT 12')
    .all(user.id)).map(row => row.query);
  result.students = [{ ...user, searchHistory }];
  result.reservations = (await database.prepare('SELECT * FROM reservations WHERE user_id = ? ORDER BY created_at DESC')
    .all(user.id)).map(row => ({
      id: row.id, bookId: row.book_id, studentId: user.id,
      createdAt: row.created_at, deadline: row.deadline,
      returnDate: row.return_date, returnedAt: row.returned_at, fineAmount: row.fine_amount, status: row.status
    }));
  result.notifications = (await database.prepare('SELECT id, user_id, message, created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
    .all(user.id)).map(row => ({ id: row.id, studentId: row.user_id, message: row.message, createdAt: row.created_at }));
  result.recentSearches = (await database.prepare(`
    SELECT query FROM search_history WHERE user_id = ? GROUP BY query ORDER BY MAX(searched_at) DESC LIMIT 5
  `).all(user.id)).map(row => row.query);
  result.recentBookIds = (await database.prepare(`
    SELECT book_id FROM recent_views WHERE user_id = ? GROUP BY book_id ORDER BY MAX(viewed_at) DESC LIMIT 6
  `).all(user.id)).map(row => row.book_id);
  result.favorites = (await database.prepare('SELECT book_id FROM favorites WHERE user_id = ? ORDER BY created_at DESC')
    .all(user.id)).map(row => row.book_id);
  result.fines = (await database.prepare('SELECT reservation_id, fine_amount, payment_status FROM fines WHERE user_id = ? ORDER BY created_at DESC')
    .all(user.id)).map(row => ({ reservationId: row.reservation_id, amount: row.fine_amount, paymentStatus: row.payment_status }));
  result.watchers = (await database.prepare('SELECT book_id, created_at FROM availability_watchers WHERE user_id = ?')
    .all(user.id)).map(row => ({ bookId: row.book_id, studentId: user.id, createdAt: row.created_at }));
  result.explainerVideos = (await database.prepare('SELECT id, title, mime_type, created_at FROM explainer_videos WHERE user_id = ? ORDER BY created_at DESC')
    .all(user.id)).map(row => ({ id: row.id, title: row.title, mimeType: row.mime_type, createdAt: row.created_at }));
  return result;
}

async function notifyWatchers(bookId, title, db = database) {
  const watchers = await db.prepare('SELECT user_id FROM availability_watchers WHERE book_id = ?').all(bookId);
  const now = new Date().toISOString();
  for (const watcher of watchers) {
    await db.prepare('INSERT INTO notifications (id, user_id, message, created_at) VALUES (?, ?, ?, ?)')
      .run(`N-${crypto.randomUUID()}`, watcher.user_id, `${title} is available now. You can reserve it from the catalog.`, now);
  }
  await db.prepare('DELETE FROM availability_watchers WHERE book_id = ?').run(bookId);
}

async function saveCatalog(body) {
  if (!Array.isArray(body.books) || !Array.isArray(body.libraries) || !Array.isArray(body.categories) || !Array.isArray(body.authors)) {
    throw Object.assign(new Error('Catalog data is incomplete.'), { status: 400 });
  }
  await database.transaction(async db => {
    const oldAvailability = new Map((await db.prepare('SELECT id, available, title FROM books WHERE deleted = 0')
      .all()).map(row => [row.id, row]));
    await db.prepare('UPDATE books SET deleted = 1').run();
    for (const book of body.books) {
      const previous = oldAvailability.get(book.id);
      await insertBook(book, db);
      if (previous && !previous.available && book.available !== false) await notifyWatchers(book.id, book.title, db);
    }
    await db.prepare('DELETE FROM catalog_data').run();
    for (const [index, value] of body.libraries.entries()) {
      await db.prepare('INSERT INTO catalog_data (kind, item_key, data_json) VALUES (?, ?, ?)')
        .run('libraries', String(value.id || index), JSON.stringify(value));
    }
    for (const [index, value] of body.categories.entries()) {
      const color = /^#[0-9a-f]{6}$/i.test(value?.[2] || '')
        ? value[2]
        : categoryPalette[index % categoryPalette.length];
      const category = Array.isArray(value) ? [value[0], value[1], color] : value;
      await db.prepare('INSERT INTO catalog_data (kind, item_key, data_json) VALUES (?, ?, ?)')
        .run('categories', String(index), JSON.stringify(category));
    }
    for (const [index, value] of body.authors.entries()) {
      await db.prepare('INSERT INTO catalog_data (kind, item_key, data_json) VALUES (?, ?, ?)')
        .run('authors', String(value.name || index), JSON.stringify(value));
    }
  });
}

async function handleApi(request, response, url) {
  const method = request.method;
  const pathname = url.pathname;
  const user = await currentUser(request);

  if (method === 'POST' && pathname === '/api/bootstrap') {
    const body = await readJson(request);
    const count = (await database.prepare('SELECT COUNT(*) AS count FROM books').get()).count;
    if (count === 0) {
      if (!Array.isArray(body.books) || !Array.isArray(body.libraries) || !Array.isArray(body.categories) || !Array.isArray(body.authors)) {
        throw Object.assign(new Error('Initial catalog data is incomplete.'), { status: 400 });
      }
      await saveCatalog(body);
    }
    return sendJson(response, 200, { ok: true });
  }

  if (method === 'GET' && pathname === '/api/state') return sendJson(response, 200, await loadState(user));

  if (method === 'POST' && pathname === '/api/explainer-videos') {
    requireUser(user, ['student']);
    const body = await readJson(request);
    const title = String(body.title || '').trim().slice(0, 120);
    const encodedVideo = String(body.videoData || '');
    if (!title || body.mimeType !== 'video/webm' || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encodedVideo)) {
      throw Object.assign(new Error('The explainer video data is invalid.'), { status: 400 });
    }
    if (encodedVideo.length > 1_800_000) {
      throw Object.assign(new Error('This video is too large to save. Generate a shorter video and try again.'), { status: 413 });
    }
    const videoData = Buffer.from(encodedVideo, 'base64');
    if (!videoData.length || videoData.length > 1_300_000) {
      throw Object.assign(new Error('This video is too large or empty.'), { status: 413 });
    }
    const id = `EV-${crypto.randomUUID()}`;
    const createdAt = new Date().toISOString();
    await database.prepare('INSERT INTO explainer_videos (id, user_id, title, mime_type, video_data, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, user.id, title, 'video/webm', videoData, createdAt);
    return sendJson(response, 201, { id, title, mimeType: 'video/webm', createdAt });
  }

  const explainerVideoRoute = pathname.match(/^\/api\/explainer-videos\/([^/]+)\/file$/);
  if (method === 'GET' && explainerVideoRoute) {
    requireUser(user, ['student']);
    const id = decodeURIComponent(explainerVideoRoute[1]);
    const video = await database.prepare('SELECT mime_type, video_data FROM explainer_videos WHERE id = ? AND user_id = ?').get(id, user.id);
    if (!video) throw Object.assign(new Error('Explainer video not found.'), { status: 404 });
    response.writeHead(200, {
      'Content-Type': video.mime_type,
      'Content-Length': video.video_data.byteLength,
      'Content-Disposition': 'inline',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    response.end(video.video_data);
    return;
  }

  if (method === 'PUT' && pathname === '/api/catalog') {
    requireUser(user, ['admin']);
    await saveCatalog(await readJson(request));
    return sendJson(response, 200, { ok: true });
  }

  const studentRoute = pathname.match(/^\/api\/students\/([^/]+)$/);
  if (studentRoute && method === 'DELETE') {
    requireUser(user, ['admin']);
    const id = decodeURIComponent(studentRoute[1]);
    await database.prepare("UPDATE users SET active = 0 WHERE id = ? AND role = 'student'").run(id);
    await database.prepare('DELETE FROM sessions WHERE user_id = ?').run(id);
    return sendJson(response, 200, { ok: true });
  }

  if (method === 'POST' && pathname === '/api/register') {
    const body = await readJson(request);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const password = String(body.password || '');
    if (name.length < 2 || name.length > 70 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120 || !/^[+0-9()\-\s]{7,30}$/.test(phone) || password.length < 8 || password.length > 200) {
      throw Object.assign(new Error('Enter a valid name, email, phone number, and a password of at least 8 characters.'), { status: 400 });
    }
    let id;
    do { id = `SL-${crypto.randomInt(10000, 100000)}`; }
    while (await database.prepare('SELECT id FROM users WHERE id = ?').get(id));
    const credentials = hashPassword(password);
    try {
      await database.prepare(`
        INSERT INTO users (id, name, email, phone, course, interests_json, role, password_salt, password_hash, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'student', ?, ?, ?)
      `).run(id, name, email, phone, String(body.course || '').slice(0, 80),
        JSON.stringify(Array.isArray(body.interests) ? body.interests.slice(0, 20) : []),
        credentials.salt, credentials.hash, new Date().toISOString());
    } catch (error) {
      if (isDuplicateEmail(error)) {
        throw Object.assign(new Error('An account already exists for that email.'), { status: 409 });
      }
      throw error;
    }
    await createSession(id, response);
    return sendJson(response, 201, { ok: true, studentId: id });
  }

  if (method === 'POST' && pathname === '/api/login') {
    const body = await readJson(request);
    const identity = String(body.identity || '').trim();
    const password = String(body.password || '');
    if (password.length > 200) throw Object.assign(new Error('Email or password is incorrect.'), { status: 401 });
    const adminLogin = body.admin === true;
    const account = adminLogin
      ? await database.prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE AND role = 'admin' AND active = 1").get(identity)
      : await database.prepare("SELECT * FROM users WHERE (id = ? COLLATE NOCASE OR email = ? COLLATE NOCASE) AND role = 'student' AND active = 1").get(identity, identity);
    if (!account || !verifyPassword(password, account.password_salt, account.password_hash)) {
      throw Object.assign(new Error('Email or password is incorrect.'), { status: 401 });
    }
    await createSession(account.id, response);
    return sendJson(response, 200, { ok: true });
  }

  if (method === 'PUT' && pathname === '/api/profile') {
    requireUser(user, ['student']);
    const body = await readJson(request);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    if (name.length < 2 || name.length > 70 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120 || !/^[+0-9()\-\s]{7,30}$/.test(phone)) {
      throw Object.assign(new Error('Enter a valid name, email, and phone number.'), { status: 400 });
    }
    const interests = Array.isArray(body.interests) ? body.interests.slice(0, 20).map(value => String(value).slice(0, 60)) : [];
    try {
      await database.prepare('UPDATE users SET name = ?, email = ?, phone = ?, course = ?, interests_json = ? WHERE id = ?')
        .run(name, email, phone, String(body.course || '').trim().slice(0, 80), JSON.stringify(interests), user.id);
    } catch (error) {
      if (isDuplicateEmail(error)) {
        throw Object.assign(new Error('That email address is already associated with another account.'), { status: 409 });
      }
      throw error;
    }
    return sendJson(response, 200, { ok: true });
  }

  if (method === 'POST' && pathname === '/api/logout') {
    const token = (request.headers.cookie || '').match(/(?:^|;\s*)smartlib_session=([a-f0-9]+)/)?.[1];
    if (token) await database.prepare('DELETE FROM sessions WHERE token_hash = ?')
      .run(crypto.createHash('sha256').update(token).digest('hex'));
    return sendJson(response, 200, { ok: true }, { 'Set-Cookie': 'smartlib_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' });
  }

  if (method === 'POST' && pathname === '/api/activity') {
    requireUser(user, ['student']);
    const body = await readJson(request);
    const value = String(body.value || '').trim().slice(0, 240);
    const createdAt = new Date().toISOString();
    if (body.type === 'search' && value) {
      await database.prepare('INSERT INTO search_history (user_id, query, searched_at) VALUES (?, ?, ?)')
        .run(user.id, value, createdAt);
    } else if (body.type === 'book_view' && value) {
      await database.prepare('INSERT INTO recent_views (user_id, book_id, viewed_at) VALUES (?, ?, ?)')
        .run(user.id, value, createdAt);
    } else {
      throw Object.assign(new Error('Unsupported activity.'), { status: 400 });
    }
    return sendJson(response, 201, { ok: true });
  }

  if (method === 'POST' && pathname === '/api/watchers') {
    requireUser(user, ['student']);
    const body = await readJson(request);
    const bookId = String(body.bookId || '');
    const book = await database.prepare('SELECT title, available, deleted FROM books WHERE id = ?').get(bookId);
    if (!book || book.deleted) throw Object.assign(new Error('Book not found.'), { status: 404 });
    if (book.available) throw Object.assign(new Error('This book is already available.'), { status: 409 });
    const result = await database.prepare('INSERT OR IGNORE INTO availability_watchers (user_id, book_id, created_at) VALUES (?, ?, ?)')
      .run(user.id, bookId, new Date().toISOString());
    if (!result.changes) throw Object.assign(new Error('You are already on the availability list.'), { status: 409 });
    return sendJson(response, 201, { ok: true });
  }

  if (method === 'POST' && pathname === '/api/favorites') {
    requireUser(user, ['student']);
    const body = await readJson(request);
    const bookId = String(body.bookId || '');
    const book = await database.prepare('SELECT id FROM books WHERE id = ? AND deleted = 0').get(bookId);
    if (!book) throw Object.assign(new Error('Book not found in the local catalog.'), { status: 404 });
    await database.prepare('INSERT OR IGNORE INTO favorites (user_id, book_id, created_at) VALUES (?, ?, ?)')
      .run(user.id, bookId, new Date().toISOString());
    return sendJson(response, 201, { ok: true });
  }

  const favoriteRoute = pathname.match(/^\/api\/favorites\/([^/]+)$/);
  if (favoriteRoute && method === 'DELETE') {
    requireUser(user, ['student']);
    await database.prepare('DELETE FROM favorites WHERE user_id = ? AND book_id = ?')
      .run(user.id, decodeURIComponent(favoriteRoute[1]));
    return sendJson(response, 200, { ok: true });
  }

  if (method === 'POST' && pathname === '/api/reservations') {
    requireUser(user, ['student']);
    const body = await readJson(request);
    const bookId = String(body.bookId || '');
    const reservation = await database.transaction(async db => {
      const book = await db.prepare('SELECT title, available, deleted FROM books WHERE id = ?').get(bookId);
      if (!book || book.deleted) throw Object.assign(new Error('This book is not in the local library catalog.'), { status: 404 });
      if (!book.available) throw Object.assign(new Error('This local library copy is no longer available.'), { status: 409 });
      const duplicate = await db.prepare(`
        SELECT id FROM reservations WHERE user_id = ? AND book_id = ? AND status IN ('Reserved', 'Checked out')
      `).get(user.id, bookId);
      if (duplicate) throw Object.assign(new Error('You already have an active reservation for this book.'), { status: 409 });
      const id = `SLB-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const createdAt = new Date();
      const deadline = new Date(createdAt);
      deadline.setDate(deadline.getDate() + 3);
      await db.prepare(`
        INSERT INTO reservations (id, user_id, book_id, created_at, deadline, status)
        VALUES (?, ?, ?, ?, ?, 'Reserved')
      `).run(id, user.id, bookId, createdAt.toISOString(), deadline.toISOString());
      await db.prepare('UPDATE books SET available = 0 WHERE id = ?').run(bookId);
      await db.prepare('INSERT INTO notifications (id, user_id, message, created_at) VALUES (?, ?, ?, ?)')
        .run(`N-${crypto.randomUUID()}`, user.id, `Reservation confirmed: ${book.title}. Collect it by ${deadline.toLocaleDateString()}.`, createdAt.toISOString());
      return { id, bookId, studentId: user.id, createdAt: createdAt.toISOString(), deadline: deadline.toISOString(), status: 'Reserved' };
    });
    return sendJson(response, 201, { reservation });
  }

  const reservationRoute = pathname.match(/^\/api\/reservations\/([^/]+)(?:\/(collect|return))?$/);
  if (reservationRoute && method === 'DELETE') {
    requireUser(user);
    const id = decodeURIComponent(reservationRoute[1]);
    const reservation = await database.prepare('SELECT * FROM reservations WHERE id = ?').get(id);
    if (!reservation || (user.role !== 'admin' && reservation.user_id !== user.id)) {
      throw Object.assign(new Error('Reservation not found.'), { status: 404 });
    }
    if (reservation.status !== 'Reserved') throw Object.assign(new Error('Only reservations waiting for pickup can be cancelled.'), { status: 409 });
    await database.prepare("UPDATE reservations SET status = 'Cancelled' WHERE id = ?").run(id);
    await database.prepare('UPDATE books SET available = 1 WHERE id = ?').run(reservation.book_id);
    const book = await database.prepare('SELECT title FROM books WHERE id = ?').get(reservation.book_id);
    await notifyWatchers(reservation.book_id, book?.title || 'This book');
    await database.prepare('INSERT INTO notifications (id, user_id, message, created_at) VALUES (?, ?, ?, ?)')
      .run(`N-${crypto.randomUUID()}`, reservation.user_id, 'Your reservation has been cancelled.', new Date().toISOString());
    return sendJson(response, 200, { ok: true });
  }

  if (reservationRoute && method === 'PATCH' && reservationRoute[2] === 'collect') {
    requireUser(user, ['admin']);
    const id = decodeURIComponent(reservationRoute[1]);
    const reservation = await database.prepare("SELECT * FROM reservations WHERE id = ? AND status = 'Reserved'").get(id);
    if (!reservation) throw Object.assign(new Error('Active reservation not found.'), { status: 404 });
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 14);
    await database.prepare("UPDATE reservations SET status = 'Checked out', return_date = ? WHERE id = ?")
      .run(returnDate.toISOString(), id);
    await database.prepare('INSERT INTO notifications (id, user_id, message, created_at) VALUES (?, ?, ?, ?)')
      .run(`N-${crypto.randomUUID()}`, reservation.user_id, `Your book is checked out. Please return it by ${returnDate.toLocaleDateString()}.`, new Date().toISOString());
    return sendJson(response, 200, { ok: true });
  }

  if (reservationRoute && method === 'PATCH' && reservationRoute[2] === 'return') {
    requireUser(user, ['admin']);
    const id = decodeURIComponent(reservationRoute[1]);
    const reservation = await database.prepare("SELECT * FROM reservations WHERE id = ? AND status = 'Checked out'").get(id);
    if (!reservation) throw Object.assign(new Error('Checked-out reservation not found.'), { status: 404 });
    const returnedAt = new Date();
    const overdueDays = Math.max(0, Math.ceil((returnedAt.getTime() - Date.parse(reservation.return_date)) / 86400000));
    const fineAmount = overdueDays * 10;
    await database.prepare("UPDATE reservations SET status = 'Completed', returned_at = ?, fine_amount = ? WHERE id = ?")
      .run(returnedAt.toISOString(), fineAmount, id);
    if (fineAmount) {
      await database.prepare(`
        INSERT INTO fines (id, user_id, reservation_id, fine_amount, created_at)
        VALUES (?, ?, ?, ?, ?)
      `).run(`F-${crypto.randomUUID()}`, reservation.user_id, id, fineAmount, returnedAt.toISOString());
    }
    await database.prepare('UPDATE books SET available = 1 WHERE id = ?').run(reservation.book_id);
    const book = await database.prepare('SELECT title FROM books WHERE id = ?').get(reservation.book_id);
    await notifyWatchers(reservation.book_id, book?.title || 'This book');
    const message = fineAmount
      ? `Your book was returned ${overdueDays} day(s) late. Fine due: ₹${fineAmount}.`
      : 'Your book was returned. Thank you!';
    await database.prepare('INSERT INTO notifications (id, user_id, message, created_at) VALUES (?, ?, ?, ?)')
      .run(`N-${crypto.randomUUID()}`, reservation.user_id, message, returnedAt.toISOString());
    return sendJson(response, 200, { ok: true, fineAmount, overdueDays });
  }

  sendJson(response, 404, { error: 'API route not found.' });
}

async function ensureAdmin() {
  const email = String(process.env.SMARTLIB_ADMIN_EMAIL || 'admin@smartlib.local').trim().toLowerCase();
  let password = process.env.SMARTLIB_ADMIN_PASSWORD;
  const existing = await database.prepare("SELECT id, password_salt, password_hash FROM users WHERE role = 'admin' LIMIT 1").get();
  if (existing) {
    if (password) {
      if (password.length < 8) throw new Error('SMARTLIB_ADMIN_PASSWORD must contain at least 8 characters.');
      if (!verifyPassword(password, existing.password_salt, existing.password_hash)) {
        const credentials = hashPassword(password);
        await database.prepare('UPDATE users SET email = ?, password_salt = ?, password_hash = ? WHERE id = ?')
          .run(email, credentials.salt, credentials.hash, existing.id);
      }
    }
    return;
  }
  if (!password) {
    password = crypto.randomBytes(12).toString('base64url');
    console.log(`Generated admin password (save it now): ${password}`);
  } else if (password.length < 8) {
    throw new Error('SMARTLIB_ADMIN_PASSWORD must contain at least 8 characters.');
  }
  const credentials = hashPassword(password);
  await database.prepare(`
    INSERT INTO users (id, name, email, role, password_salt, password_hash, created_at)
    VALUES ('admin-1', 'Library admin', ?, 'admin', ?, ?, ?)
  `).run(email, credentials.salt, credentials.hash, new Date().toISOString());
  console.log(`Admin login email: ${email}`);
}

let initialization;
function initializeDatabase() {
  if (!initialization) {
    initialization = (async () => {
      await client.execute('PRAGMA foreign_keys = ON');
      await client.executeMultiple(schema);
      await ensureColumn('users', 'active', 'INTEGER NOT NULL DEFAULT 1');
      await ensureColumn('reservations', 'returned_at', 'TEXT');
      await ensureColumn('reservations', 'fine_amount', 'REAL NOT NULL DEFAULT 0');
      await ensureAdmin();
      await database.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(new Date().toISOString());
    })().catch(error => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

async function handleRequest(request, response) {
  try {
    await initializeDatabase();
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) return await handleApi(request, response, url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' });
      response.end();
      return;
    }
    const pathname = decodeURIComponent(url.pathname);
    const file = path.resolve(root, `.${pathname}`);
    const relativePath = path.relative(root, file);
    if (relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }
    fs.stat(file, (statError, stats) => {
      const target = !statError && stats.isDirectory() ? path.join(file, 'index.html') : file;
      fs.readFile(target, (readError, content) => {
        if (readError) {
          if (readError.code !== 'ENOENT') console.error(readError);
          response.writeHead(readError.code === 'ENOENT' ? 404 : 500);
          response.end(readError.code === 'ENOENT' ? 'Not found' : 'Internal server error');
          return;
        }
        response.writeHead(200, {
          'Content-Type': contentTypes[path.extname(target)] || 'application/octet-stream',
          'X-Content-Type-Options': 'nosniff'
        });
        response.end(request.method === 'HEAD' ? undefined : content);
      });
    });
  } catch (error) {
    const status = error.status || 500;
    if (status >= 500) console.error(error);
    sendJson(response, status, { error: status === 500 ? 'The server could not complete the request.' : error.message });
  }
}

if (require.main === module) {
  const server = http.createServer(handleRequest);
  initializeDatabase().then(() => {
    server.listen(port, '127.0.0.1', () => {
      console.log(`SmartLib is available at http://localhost:${port}`);
    });
  }).catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = { handler: handleRequest };
