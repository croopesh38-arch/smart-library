# SmartLib

SmartLib is a local library web app with a Node.js server and a SQLite database. It includes a sample physical catalog, Google Books/Open Library search, student accounts, favorites, search history, reservations, checkout/return tracking, overdue fines, and admin-managed category colours.

## Run locally

1. Install Node.js 22.5 or later.
2. From this folder, run `npm start`.
3. Open <http://localhost:5500>.

The server creates `smartlib.sqlite` on first run. On the first startup, it prints a generated admin password in the terminal. Save it; the admin email defaults to `admin@smartlib.local`.

To set admin credentials yourself before the first run in PowerShell:

```powershell
$env:SMARTLIB_ADMIN_EMAIL = "admin@smartlib.local"
$env:SMARTLIB_ADMIN_PASSWORD = "choose-a-password-of-8-or-more-characters"
npm start
```

If the database already exists, setting `SMARTLIB_ADMIN_PASSWORD` updates the saved admin password at startup.

## Data and access

- Student passwords are hashed with Node.js `scrypt`; passwords are never stored in browser storage.
- Sign-in uses an HTTP-only, same-site session cookie.
- Accounts, catalog records, reservations, favorites, search history, notifications, and fines are stored in SQLite.
- Student accounts can only read their own reservations, notifications, and activity.
- Admin-managed category colours are stored with the catalog in SQLite.
- Signed-in students can create silent animated WebM videos from the AI Book Explainer scenes. Videos are stored in SQLite and are only available to the account that created them. The explainer uses a local demo summary, not a hosted AI model or video service.
- Admin actions use the admin account; the generated or configured credentials are not hard-coded in the browser.
- Global search returns records from Google Books/Open Library. A global catalog result does not mean a physical copy is held by this local library.
- Local checkout fines are calculated at INR 10 per overdue day.
- Email-based password recovery and email reminders require an email delivery service and are not enabled in this local setup.

The SQLite database is local to this machine and is excluded from source control. Back up `smartlib.sqlite` to preserve your data.
