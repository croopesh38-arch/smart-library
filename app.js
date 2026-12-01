(() => {
  const bookSeed = [
    {id:'bk-101',title:'The Midnight Library',author:'Matt Haig',category:'Fiction',image:'',available:true,library:'Greenfield Campus Library',floor:'2',rack:'B4',row:'03',shelf:'12',country:'United Kingdom',language:'English',year:2020,isbn:'9780525559474',description:'Between life and death there is a library, and within that library, the shelves go on forever. Every book offers a chance to try another life.'},
    {id:'bk-102',title:'Atomic Habits',author:'James Clear',category:'Self-development',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'A2',row:'01',shelf:'08',country:'United States',language:'English',year:2018,isbn:'9780735211292',description:'A practical guide to building good habits, breaking bad ones, and making small changes that lead to remarkable results.'},
    {id:'bk-103',title:'Educated',author:'Tara Westover',category:'Memoir',image:'',available:false,library:'Greenfield Campus Library',floor:'3',rack:'C1',row:'02',shelf:'06',country:'United States',language:'English',year:2018,isbn:'9780399590504',description:'A memoir about a young woman who leaves her isolated upbringing to pursue education and discover a wider world.'},
    {id:'bk-104',title:'A Brief History of Time',author:'Stephen Hawking',category:'Science',image:'',available:true,library:'Greenfield Campus Library',floor:'2',rack:'D3',row:'04',shelf:'09',country:'United Kingdom',language:'English',year:1988,isbn:'9780553380163',description:'A landmark introduction to cosmology that explores the origin and nature of the universe for general readers.'},
    {id:'bk-105',title:'The Design of Everyday Things',author:'Don Norman',category:'Design',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'E2',row:'02',shelf:'11',country:'United States',language:'English',year:1988,isbn:'9780465050659',description:'An influential exploration of how thoughtful design makes everyday products easier and more satisfying to use.'},
    {id:'bk-106',title:'The Alchemist',author:'Paulo Coelho',category:'Fiction',image:'',available:false,library:'Greenfield Campus Library',floor:'2',rack:'B2',row:'01',shelf:'03',country:'Brazil',language:'Portuguese',year:1988,isbn:'9780062315007',description:'A young Andalusian shepherd travels in search of treasure and discovers a story about listening to your heart.'},
    {id:'bk-107',title:'Ponniyin Selvan',author:'Kalki Krishnamurthy',category:'History',image:'',available:true,library:'Greenfield Campus Library',floor:'2',rack:'H1',row:'02',shelf:'04',country:'India',language:'Tamil',year:1950,isbn:'9789326357406',description:'A celebrated historical adventure set in the Chola dynasty, filled with political intrigue, loyalty, and ambition.'},
    {id:'bk-108',title:'The God of Small Things',author:'Arundhati Roy',category:'Fiction',image:'',available:true,library:'Central City Library',floor:'3',rack:'F2',row:'01',shelf:'07',country:'India',language:'English',year:1997,isbn:'9780679457312',description:'A richly layered novel about family, memory, and the small events that shape the lives of twins in Kerala.'},
    {id:'bk-109',title:'Clean Code',author:'Robert C. Martin',category:'Computer Science',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'T3',row:'03',shelf:'02',country:'United States',language:'English',year:2008,isbn:'9780132350884',description:'A software craftsmanship guide to writing readable, maintainable code through clear principles and practical examples.'},
    {id:'bk-110',title:'The Selfish Gene',author:'Richard Dawkins',category:'Science',image:'',available:true,library:'Oakwood Community Library',floor:'2',rack:'S1',row:'04',shelf:'10',country:'United Kingdom',language:'English',year:1976,isbn:'9780198788607',description:'An accessible account of evolution that examines the role of genes in shaping life and behavior.'},
    {id:'bk-111',title:'Ikigai',author:'Héctor García and Francesc Miralles',category:'Wellness',image:'',available:true,library:'Central City Library',floor:'1',rack:'W2',row:'02',shelf:'05',country:'Japan',language:'English',year:2016,isbn:'9780143130727',description:'A gentle exploration of the Japanese idea of ikigai and the everyday practices that support a meaningful life.'},
    {id:'bk-112',title:'Introduction to Algorithms',author:'Thomas H. Cormen et al.',category:'Engineering',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'E4',row:'01',shelf:'01',country:'United States',language:'English',year:2022,isbn:'9780262046305',description:'A comprehensive reference to algorithms, data structures, and the analysis techniques used in computer science.'},
    {id:'bk-113',title:'The Hobbit',author:'J. R. R. Tolkien',category:'Story Books',image:'',available:true,library:'Oakwood Community Library',floor:'2',rack:'F1',row:'01',shelf:'02',country:'United Kingdom',language:'English',year:1937,isbn:'9780547928227',description:'Bilbo Baggins joins a company of dwarves on an unexpected journey to reclaim their mountain home.'},
    {id:'bk-114',title:'The Little Prince',author:'Antoine de Saint-Exupéry',category:'Children’s Books',image:'',available:false,library:'Central City Library',floor:'1',rack:'C2',row:'02',shelf:'04',country:'France',language:'French',year:1943,isbn:'9780156012195',description:'A poetic tale of a young prince whose travels illuminate friendship, curiosity, and human connection.'},
    {id:'bk-115',title:'Persepolis',author:'Marjane Satrapi',category:'Comics and Manga',image:'',available:true,library:'Greenfield Campus Library',floor:'2',rack:'M1',row:'03',shelf:'02',country:'Iran',language:'English',year:2000,isbn:'9780375714573',description:'A graphic memoir of growing up in Iran during and after the Islamic Revolution.'},
    {id:'bk-116',title:'One Piece, Vol. 1',author:'Eiichiro Oda',category:'Comics and Manga',image:'',available:true,library:'Central City Library',floor:'2',rack:'M2',row:'01',shelf:'01',country:'Japan',language:'Japanese',year:1997,isbn:'9781569319017',description:'Monkey D. Luffy sets sail to find the legendary treasure known as One Piece.'},
    {id:'bk-117',title:'The Lean Startup',author:'Eric Ries',category:'Business and Management',image:'',available:true,library:'Oakwood Community Library',floor:'1',rack:'B1',row:'02',shelf:'03',country:'United States',language:'English',year:2011,isbn:'9780307887894',description:'A framework for building new products through validated learning and rapid experimentation.'},
    {id:'bk-118',title:'The Gene: An Intimate History',author:'Siddhartha Mukherjee',category:'Medical and Healthcare',image:'',available:true,library:'Greenfield Campus Library',floor:'3',rack:'H2',row:'01',shelf:'05',country:'United States',language:'English',year:2016,isbn:'9781476733500',description:'A history of genetics and the scientific discoveries that changed how we understand heredity.'},
    {id:'bk-119',title:'The Silk Roads',author:'Peter Frankopan',category:'History and Geography',image:'',available:false,library:'Central City Library',floor:'2',rack:'H3',row:'02',shelf:'07',country:'United Kingdom',language:'English',year:2015,isbn:'9781101912379',description:'A history that places the crossroads of Asia at the center of global exchange and events.'},
    {id:'bk-120',title:'The Code Book',author:'Simon Singh',category:'Cybersecurity',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'T1',row:'02',shelf:'03',country:'United Kingdom',language:'English',year:1999,isbn:'9780385495325',description:'A history of codes and codebreaking, from ancient ciphers to modern cryptography.'},
    {id:'bk-121',title:'The Pragmatic Programmer',author:'David Thomas and Andrew Hunt',category:'Programming and Coding',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'T2',row:'01',shelf:'04',country:'United States',language:'English',year:1999,isbn:'9780135957059',description:'Practical techniques for writing adaptable software and building a thoughtful development practice.'},
    {id:'bk-122',title:'The Emperor of All Maladies',author:'Siddhartha Mukherjee',category:'Medical and Healthcare',image:'',available:true,library:'Oakwood Community Library',floor:'3',rack:'H2',row:'02',shelf:'06',country:'India',language:'English',year:2010,isbn:'9781439170915',description:'A biography of cancer, following its history and the people who have studied and treated it.'},
    {id:'bk-123',title:'Cosmos',author:'Carl Sagan',category:'Science and Mathematics',image:'',available:true,library:'Central City Library',floor:'2',rack:'S2',row:'03',shelf:'01',country:'United States',language:'English',year:1980,isbn:'9780345539434',description:'An invitation to explore the universe and the history of scientific discovery.'},
    {id:'bk-124',title:'The Art of War',author:'Sun Tzu',category:'Religious and Philosophy Books',image:'',available:true,library:'Greenfield Campus Library',floor:'2',rack:'P1',row:'01',shelf:'03',country:'China',language:'Chinese',year:-500,isbn:'9781590302255',description:'An ancient Chinese treatise on strategy, leadership, and conflict.'},
    {id:'bk-125',title:'Long Walk to Freedom',author:'Nelson Mandela',category:'Biographies and Autobiographies',image:'',available:true,library:'Central City Library',floor:'3',rack:'B3',row:'01',shelf:'08',country:'South Africa',language:'English',year:1994,isbn:'9780316548182',description:'Nelson Mandela recounts his life, the struggle against apartheid, and the path to democracy.'},
    {id:'bk-126',title:'The Very Hungry Caterpillar',author:'Eric Carle',category:'Children’s Books',image:'',available:true,library:'Oakwood Community Library',floor:'1',rack:'C1',row:'01',shelf:'01',country:'United States',language:'English',year:1969,isbn:'9780399226908',description:'A colorful picture book following a caterpillar as it eats its way toward becoming a butterfly.'},
    {id:'bk-127',title:'Pride and Prejudice',author:'Jane Austen',category:'Novels',image:'',available:true,library:'Central City Library',floor:'2',rack:'F3',row:'02',shelf:'01',country:'United Kingdom',language:'English',year:1813,isbn:'9780141439518',description:'A witty novel of manners, family expectations, first impressions, and love.'},
    {id:'bk-128',title:'The Shadow of the Wind',author:'Carlos Ruiz Zafón',category:'Novels',image:'',available:true,library:'Oakwood Community Library',floor:'2',rack:'F2',row:'01',shelf:'03',country:'Spain',language:'Spanish',year:2001,isbn:'9788408043645',description:'A young reader discovers a forgotten novel and follows its mysterious author through postwar Barcelona.'},
    {id:'bk-129',title:'The Universe in a Nutshell',author:'Stephen Hawking',category:'Science and Mathematics',image:'',available:true,library:'Greenfield Campus Library',floor:'2',rack:'D3',row:'04',shelf:'09',country:'United Kingdom',language:'English',year:2001,isbn:'9780553802023',description:'An illustrated exploration of cosmology, relativity, and the ideas shaping modern physics.'},
    {id:'bk-130',title:'The Intelligent Investor',author:'Benjamin Graham',category:'Business and Management',image:'',available:true,library:'Central City Library',floor:'1',rack:'B2',row:'03',shelf:'05',country:'United States',language:'English',year:1949,isbn:'9780060555665',description:'A classic introduction to value investing and long-term financial decision-making.'},
    {id:'bk-131',title:'A Mind for Numbers',author:'Barbara Oakley',category:'Academic and Study Books',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'A3',row:'02',shelf:'03',country:'United States',language:'English',year:2014,isbn:'9780399165245',description:'Research-based approaches to learning mathematics and science more effectively.'},
    {id:'bk-132',title:'The Manga Guide to Statistics',author:'Shin Takahashi',category:'Science and Mathematics',image:'',available:true,library:'Central City Library',floor:'1',rack:'S3',row:'01',shelf:'02',country:'Japan',language:'Japanese',year:2008,isbn:'9781593271893',description:'An illustrated introduction to statistical concepts and data analysis.'},
    {id:'bk-133',title:'Introduction to Machine Learning',author:'Ethem Alpaydin',category:'Artificial Intelligence and Machine Learning',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'T4',row:'02',shelf:'05',country:'Turkey',language:'English',year:2020,isbn:'9780262043793',description:'A broad introduction to the principles and practice of machine learning.'},
    {id:'bk-134',title:'The Linux Programming Interface',author:'Michael Kerrisk',category:'Computer Science',image:'',available:true,library:'Oakwood Community Library',floor:'1',rack:'T3',row:'02',shelf:'03',country:'New Zealand',language:'English',year:2010,isbn:'9781593272203',description:'A detailed guide to Linux and UNIX system programming interfaces.'},
    {id:'bk-135',title:'Structures: Or Why Things Don’t Fall Down',author:'J. E. Gordon',category:'Engineering Books',image:'',available:true,library:'Central City Library',floor:'1',rack:'E2',row:'02',shelf:'11',country:'United Kingdom',language:'English',year:1978,isbn:'9780306812835',description:'An accessible introduction to the principles of structural engineering and material strength.'},
    {id:'bk-136',title:'A Study in Scarlet',author:'Arthur Conan Doyle',category:'Story Books',image:'',available:true,library:'Oakwood Community Library',floor:'2',rack:'F1',row:'03',shelf:'05',country:'United Kingdom',language:'English',year:1887,isbn:'9780140439083',description:'Sherlock Holmes and Dr. Watson begin their partnership while investigating a mysterious London case.'},
    {id:'bk-137',title:'The Oxford Dictionary of English',author:'Oxford Languages',category:'Reference Books',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'R1',row:'01',shelf:'01',country:'United Kingdom',language:'English',year:2010,isbn:'9780199571123',description:'A comprehensive reference to contemporary English words, meanings, and usage.'},
    {id:'bk-138',title:'National Geographic: The Photo Ark',author:'Joel Sartore',category:'Magazines and Newspapers',image:'',available:true,library:'Central City Library',floor:'1',rack:'G1',row:'01',shelf:'02',country:'United States',language:'English',year:2017,isbn:'9781426217774',description:'A photographic project documenting species from around the world.'},
    {id:'bk-139',title:'The Republic',author:'Plato',category:'Religious and Philosophy Books',image:'',available:true,library:'Oakwood Community Library',floor:'2',rack:'P1',row:'03',shelf:'02',country:'Greece',language:'Greek',year:-380,isbn:'9780140449143',description:'A foundational philosophical dialogue exploring justice, knowledge, and the ideal society.'},
    {id:'bk-140',title:'The Structure of Scientific Revolutions',author:'Thomas S. Kuhn',category:'Research Papers and Journals',image:'',available:true,library:'Greenfield Campus Library',floor:'3',rack:'R2',row:'01',shelf:'04',country:'United States',language:'English',year:1962,isbn:'9780226458120',description:'A landmark study of paradigm shifts and how scientific knowledge changes over time.'},
    {id:'bk-141',title:'The Complete Works of Shakespeare',author:'William Shakespeare',category:'E-books and Audiobooks',image:'',available:true,library:'Central City Library',floor:'2',rack:'L1',row:'02',shelf:'01',country:'United Kingdom',language:'English',year:1623,isbn:'9780517123627',description:'A collected edition of the plays and poetry of William Shakespeare.'},
    {id:'bk-142',title:'The Elements of Statistical Learning',author:'Trevor Hastie, Robert Tibshirani and Jerome Friedman',category:'Competitive Exam Preparation',image:'',available:true,library:'Greenfield Campus Library',floor:'1',rack:'A4',row:'01',shelf:'03',country:'United States',language:'English',year:2009,isbn:'9780387848570',description:'A graduate-level reference to statistical learning methods and predictive modeling.'}
  ];
  const categoryCatalog = [
    ['Comics and Manga','Graphic novels, Manga'],['Story Books','Short stories, Folklore'],['Novels','Literary fiction, Mystery'],['Academic and Study Books','Textbooks, Learning skills'],
    ['Engineering Books','Civil, Electrical, Mechanical'],['Computer Science','Algorithms, Systems'],['Artificial Intelligence and Machine Learning','Machine learning, Data science'],
    ['Cybersecurity','Cryptography, Digital safety'],['Programming and Coding','Software, Web development'],['Science and Mathematics','Physics, Biology, Mathematics'],
    ['History and Geography','World history, Maps'],['Medical and Healthcare','Medicine, Public health'],['Business and Management','Finance, Leadership'],
    ['Competitive Exam Preparation','Study guides, Practice'],['Children’s Books','Picture books, Early readers'],['Research Papers and Journals','Academic research, Periodicals'],
    ['Biographies and Autobiographies','Memoirs, Life stories'],['Religious and Philosophy Books','Philosophy, World religions'],['Magazines and Newspapers','Current affairs, Photography'],
    ['E-books and Audiobooks','Digital reading, Audio'],['Reference Books','Dictionaries, Encyclopedias']
  ];
  const categoryPalette = ['#6759d6','#d36a85','#e18a43','#428c83','#5577c8','#a45bb5','#568b54'];
  categoryCatalog.forEach((category,index)=>{category[2]=categoryPalette[index%categoryPalette.length];});
  const authorSeed = [
    {name:'Matt Haig',country:'United Kingdom',bio:'Matt Haig is a British novelist and non-fiction writer whose work often explores hope, mental health, and the choices that shape a life.'},
    {name:'Stephen Hawking',country:'United Kingdom',bio:'Stephen Hawking was a British theoretical physicist and cosmologist known for research on black holes and for making cosmology accessible to general readers.'},
    {name:'Paulo Coelho',country:'Brazil',bio:'Paulo Coelho is a Brazilian novelist whose internationally read fiction explores personal journeys, purpose, and spiritual themes.'},
    {name:'Kalki Krishnamurthy',country:'India',bio:'Kalki Krishnamurthy was an Indian writer and journalist, celebrated for historical novels set in the Chola period.'},
    {name:'Arundhati Roy',country:'India',bio:'Arundhati Roy is an Indian novelist and essayist whose writing spans fiction, politics, and social commentary.'},
    {name:'Jane Austen',country:'United Kingdom',bio:'Jane Austen was an English novelist whose works examine family, class, courtship, and social expectations.'},
    {name:'J. R. R. Tolkien',country:'United Kingdom',bio:'J. R. R. Tolkien was an English writer and philologist, best known for influential works of fantasy literature.'},
    {name:'Nelson Mandela',country:'South Africa',bio:'Nelson Mandela was a South African anti-apartheid leader and the country’s first democratically elected president.'},
    {name:'Carlos Ruiz Zafón',country:'Spain',bio:'Carlos Ruiz Zafón was a Spanish novelist whose fiction often draws on the history and atmosphere of Barcelona.'},
    {name:'Carl Sagan',country:'United States',bio:'Carl Sagan was an American astronomer and science communicator who helped bring astronomy and planetary science to broad audiences.'}
  ];
  const publishers = {
    'bk-101':'Viking','bk-102':'Avery','bk-103':'Random House','bk-104':'Bantam Books','bk-105':'Basic Books','bk-106':'HarperOne',
    'bk-107':'Kavitha Publications','bk-108':'Random House','bk-109':'Prentice Hall','bk-110':'Oxford University Press','bk-111':'Hodder & Stoughton',
    'bk-112':'The MIT Press','bk-113':'George Allen & Unwin','bk-114':'Houghton Mifflin Harcourt','bk-115':'Pantheon Books','bk-116':'Shueisha',
    'bk-117':'Crown Business','bk-118':'Simon & Schuster','bk-119':'Knopf','bk-120':'Doubleday','bk-121':'Addison-Wesley',
    'bk-122':'Scribner','bk-123':'Random House','bk-124':'Shambhala','bk-125':'Little, Brown and Company','bk-126':'World Publishing Company',
    'bk-127':'T. Egerton','bk-128':'Planeta','bk-129':'Bantam Books','bk-130':'HarperBusiness','bk-131':'TarcherPerigee',
    'bk-132':'No Starch Press','bk-133':'The MIT Press','bk-134':'No Starch Press','bk-135':'Da Capo Press','bk-136':'Ward, Lock & Co.',
    'bk-137':'Oxford University Press','bk-138':'National Geographic','bk-139':'Penguin Classics','bk-140':'University of Chicago Press','bk-141':'Wordsworth Editions',
    'bk-142':'Springer'
  };
  bookSeed.forEach(book => {
    book.publisher = publishers[book.id] || 'Publisher information not listed';
    book.pages = null;
    book.rating = null;
    book.reviewCount = 0;
    book.genre = book.category;
    book.formats = ['Physical Book'];
    book.access = 'Library access';
    book.source = 'SmartLib sample record';
  });
  const librarySeed = [
    {id:'lib-1',name:'Greenfield Campus Library',address:'12 College Road, Greenfield',lat:12.9716,lng:77.5946},
    {id:'lib-2',name:'Central City Library',address:'48 MG Road, Bengaluru',lat:12.9752,lng:77.6068},
    {id:'lib-3',name:'Oakwood Community Library',address:'7 Residency Lane, Bengaluru',lat:12.9637,lng:77.6011}
  ];
  const freshState = () => ({catalogVersion:4,students:[],books:bookSeed,reservations:[],notifications:[],watchers:[],favorites:[],fines:[],libraries:librarySeed,categories:categoryCatalog,authors:authorSeed,session:null});
  let state = freshState();
  let currentRoute = 'home';
  let adminTab = 'books';
  let searchTerm = '';
  let searchCategory = 'All categories';
  let adminFilter = '';
  let searchCountry = 'All countries';
  let searchLanguage = 'All languages';
  let searchYear = '';
  let searchAuthor = 'All authors';
  let searchPublisher = '';
  let searchIsbn = '';
  let searchFormat = 'All formats';
  let searchGenre = 'All genres';
  let searchAvailability = 'Any availability';
  let searchAccess = 'Any access';
  let searchRating = 'Any rating';
  let selectedLetter = '';
  let authorTerm = '';
  let authorYear = '';
  let authorCategory = 'All categories';
  let authorLanguage = 'All languages';
  let recentSearches = state.recentSearches || [];
  let externalBooks = [];
  let externalStatus = '';
  let externalQuery = '';
  let externalStartIndex = 0;
  let externalHasMore = false;
  let cameraStream = null;
  let scanResults = '';
  let scanTranslation = '';
  let scanStatus = '';
  let scanSourceLanguage = 'eng';
  let scanTargetLanguage = 'en';
  let scanAnalysisVisible = false;
  let scanReaderSource = 'original';
  let scanReaderFontSize = 18;
  let scanReaderTheme = 'paper';
  let tesseractPromise = null;
  let explainerText = '';
  let explainerLanguage = 'English';
  let explainerMode = 'beginner';
  let explainerDuration = '1 minute';
  let explainerGenerated = false;
  let explainerScene = 0;
  let detailLanguage = '';
  let detailBookId = '';
  let leafletMap = null;
  let userPosition = null;

  async function apiRequest(path,options={}) {
    const response=await fetch(path,{credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
    const payload=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(payload.error||`Request failed with HTTP ${response.status}.`);
    return payload;
  }
  async function refreshState() {
    const data=await apiRequest('/api/state');
    state={...state,...data};
    recentSearches=data.recentSearches||[];
  }
  async function save() {
    if(!isAdmin())return true;
    try {
      await apiRequest('/api/catalog',{method:'PUT',body:JSON.stringify({books:state.books,libraries:state.libraries,categories:state.categories,authors:state.authors})});
      return true;
    } catch(error) {
      console.error('Could not save catalog:',error);
      toast(error.message||'Catalog changes could not be saved.',true);
      try { await refreshState();render(); }
      catch(refreshError) { console.error('Could not reload catalog after a save failure:',refreshError); }
      return false;
    }
  }
  function escapeHtml(value='') { return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function safeWebUrl(value,fallback='') {
    try { const url=new URL(String(value));return url.protocol==='https:'?url.href:fallback; }
    catch(error) { return fallback; }
  }
  function user() { return state.session?.role==='student' ? state.students.find(s=>s.id===state.session.id) : null; }
  function isAdmin() { return state.session?.role==='admin'; }
  function activeReservations() { return state.reservations.filter(r=>r.status==='Reserved'); }
  function routeTo(route) { location.hash = route; }
  function toast(message,error=false) {
    const region=document.getElementById('toast-region'), node=document.createElement('div');
    node.className=`toast${error?' error':''}`;node.textContent=message;region.appendChild(node);
    setTimeout(()=>node.remove(),3600);
  }
  function formatDate(date) { return new Date(date).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}); }
  function studentReservations(studentId) { return state.reservations.filter(r=>r.studentId===studentId).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)); }
  function bookById(id) { return state.books.find(b=>b.id===id); }
  function categoriesList() { return Array.isArray(state.categories)?state.categories:categoryCatalog; }
  function categoryColor(category,index=0) {
    return /^#[0-9a-f]{6}$/i.test(category?.[2]||'')?category[2]:categoryPalette[index%categoryPalette.length];
  }
  function authorInfo(name) { return (state.authors||[]).find(author=>author.name.toLocaleLowerCase()===String(name||'').toLocaleLowerCase()); }
  function setProfile() {
    const student=user(), name=student?.name || (isAdmin()?'Library admin':'Guest reader');
    document.getElementById('sidebar-name').textContent=name;
    document.getElementById('sidebar-role').textContent=student?`Student ID · ${student.id}`:(isAdmin()?'Administrator':'Welcome to SmartLib');
    document.getElementById('sidebar-avatar').textContent=name.charAt(0).toUpperCase();
    document.getElementById('top-avatar').textContent=name.charAt(0).toUpperCase();
    document.getElementById('topbar-name').textContent=student?name.split(' ')[0]:(isAdmin()?'Admin':'Guest');
    document.getElementById('booking-count').textContent=student?studentReservations(student.id).filter(r=>r.status==='Reserved').length:'0';
  }
  function setActiveNav(route) {
    const activeRoute=route==='category'?'categories':route;
    document.querySelectorAll('.primary-nav a').forEach(a=>a.classList.toggle('active',a.dataset.route===activeRoute));
    const titles={home:'Home',dashboard:'My dashboard',profile:'My profile',search:'Find a book',favorites:'My favorites',categories:'Categories',category:'Category',authors:'Author search',scan:'SmartScan Translate',explainer:'AI Book Explainer',book:'Book details',bookings:'My bookings',libraries:'Nearby libraries',login:'Student login',forgot:'Reset password',register:'Create account',admin:'Admin dashboard'};
    document.getElementById('page-heading').textContent=titles[route]||'SmartLib';
  }
  function bookCard(book,index) {
    const cover=book.image?`<img src="${escapeHtml(book.image)}" alt="Cover of ${escapeHtml(book.title)}" onerror="this.remove()">`:`<div class="cover-fallback cover-${index%6}">${escapeHtml(book.title)}</div>`;
    const location=`Floor ${escapeHtml(book.floor)} · Rack ${escapeHtml(book.rack)}`;
    const isFavorite=(state.favorites||[]).includes(book.id);
    return `<article class="book-card"><div class="book-cover">${cover}<span class="availability ${book.available?'':'unavailable'}">${book.available?'Copy available':'Copy unavailable'}</span></div><h3 title="${escapeHtml(book.title)}">${escapeHtml(book.title)}</h3><div class="book-author">by <button class="inline-link" data-action="author-search" data-author="${escapeHtml(book.author)}">${escapeHtml(book.author)}</button></div><p class="book-description">${escapeHtml(book.description||'Explore this title in the SmartLib catalog.')}</p><div class="book-tags"><a class="category-pill" href="#category/${encodeURIComponent(categorySlug(book.category))}">${escapeHtml(book.category)}</a><span class="book-language">${escapeHtml(book.language||'English')} · ${escapeHtml(book.country||'Global')}</span></div><div class="book-meta"><span class="book-location" title="${escapeHtml(book.library)} · Floor ${escapeHtml(book.floor)}, Rack ${escapeHtml(book.rack)}, Row ${escapeHtml(book.row)}, Shelf ${escapeHtml(book.shelf)}">⌖ ${location}</span><span class="book-year">${escapeHtml(book.year||'')}</span></div><div class="book-actions"><button class="btn btn-light btn-sm" data-action="details" data-id="${escapeHtml(book.id)}">Details</button>${user()?`<button class="btn btn-outline btn-sm" data-action="favorite-toggle" data-id="${escapeHtml(book.id)}" aria-label="${isFavorite?'Remove from':'Add to'} favorites">${isFavorite?'♥':'♡'}</button>`:''}${book.available?`<button class="btn btn-primary btn-sm" data-action="reserve" data-id="${escapeHtml(book.id)}">Reserve</button>`:`<button class="btn btn-outline btn-sm" data-action="notify-available" data-id="${escapeHtml(book.id)}">Notify me</button>`}</div></article>`;
  }
  function renderFavorites() {
    const student=user();
    if(!student)return `<div class="eyebrow">YOUR READING LIST</div><h1 class="page-title">My favorites</h1><p class="page-subtitle">Sign in to save books to your personal list.</p><div class="form-card"><a class="btn btn-primary" href="#login">Sign in</a></div>`;
    const books=(state.favorites||[]).map(bookById).filter(Boolean);
    return `<div class="eyebrow">YOUR READING LIST</div><h1 class="page-title">My favorites</h1><p class="page-subtitle">Books you have saved to read later.</p><div style="height:20px"></div>${books.length?`<div class="book-grid">${books.map(bookCard).join('')}</div>`:`<div class="panel empty-state"><div class="empty-symbol">♡</div><strong>No favorite books yet</strong><p>Save a book from the catalog to find it here.</p><a class="btn btn-light btn-sm" href="#search">Explore the catalog</a></div>`}`;
  }
  function renderProfile() {
    const student=user();
    if(!student)return `<div class="form-card"><h2>Sign in to manage your profile</h2><p>Your account information is private to your student account.</p><a class="btn btn-primary" href="#login">Sign in</a></div>`;
    return `<div class="eyebrow">ACCOUNT SETTINGS</div><h1 class="page-title">My profile</h1><p class="page-subtitle">Update the information associated with your SmartLib account.</p><form id="profile-form" class="form-card"><div class="field"><label for="profile-name">Full name</label><input id="profile-name" name="name" required minlength="2" maxlength="70" value="${escapeHtml(student.name)}"></div><div class="field"><label for="profile-email">Email address</label><input id="profile-email" name="email" type="email" required maxlength="120" value="${escapeHtml(student.email)}"></div><div class="field"><label for="profile-phone">Phone number</label><input id="profile-phone" name="phone" type="tel" required minlength="7" maxlength="30" value="${escapeHtml(student.phone||'')}"></div><div class="field"><label for="profile-course">Course or area of study</label><input id="profile-course" name="course" maxlength="80" value="${escapeHtml(student.course||'')}"></div><div class="field"><label for="profile-interests">Reading interests</label><input id="profile-interests" name="interests" maxlength="120" value="${escapeHtml((student.interests||[]).join(', '))}"><span class="field-hint">Separate interests with commas.</span></div><div class="demo-note">Student ID: <strong>${escapeHtml(student.id)}</strong></div><button class="btn btn-primary" type="submit">Save profile</button></form>`;
  }
  function categorySlug(name) { return String(name||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
  function editDistance(left,right) {
    const row=Array.from({length:right.length+1},(_,index)=>index);
    for(let i=1;i<=left.length;i++) {
      let diagonal=row[0];row[0]=i;
      for(let j=1;j<=right.length;j++) {
        const above=row[j];
        row[j]=Math.min(row[j]+1,row[j-1]+1,diagonal+(left[i-1]===right[j-1]?0:1));
        diagonal=above;
      }
    }
    return row[right.length];
  }
  function fuzzyIncludes(text,query) {
    const normalized=String(text||'').toLocaleLowerCase();
    const needle=String(query||'').trim().toLocaleLowerCase();
    if(!needle||normalized.includes(needle))return true;
    if(needle.length<4)return false;
    return normalized.split(/[^a-z0-9]+/).some(word=>word.length>=needle.length-1&&editDistance(word,needle)<=Math.max(1,Math.floor(needle.length/5)));
  }
  function sortedBooks(books) { return [...books].sort((a,b)=>a.title.localeCompare(b.title,undefined,{sensitivity:'base'})); }
  function recommendedBooks() {
    const student=user();
    const signals=[...(student?.interests||[]),student?.course||'',...(student?.searchHistory||[])].join(' ').toLowerCase();
    const matching=state.books.filter(book=>signals&&`${book.title} ${book.author} ${book.category} ${book.description}`.toLowerCase().split(/\W+/).some(word=>word.length>3&&signals.includes(word)));
    const picks=[...new Set([...matching,...state.books.filter(book=>book.available)])].slice(0,3);
    return picks.length?picks:state.books.slice(0,3);
  }
  function renderHome() {
    const books=sortedBooks(state.books).slice(0,3),recommendations=recommendedBooks();
    const reservationCounts=state.reservations.reduce((counts,reservation)=>{counts[reservation.bookId]=(counts[reservation.bookId]||0)+1;return counts;},{});
    const trending=state.books.filter(book=>reservationCounts[book.id]).sort((a,b)=>reservationCounts[b.id]-reservationCounts[a.id]).slice(0,3);
    const recentlyViewed=(state.recentBookIds||[]).map(bookById).filter(Boolean);
    return `<section class="home-hero"><div class="hero-copy"><div class="hero-kicker"><span></span> A WORLD OF IDEAS, CLOSE TO HOME</div><h1>Find your next <em>great read.</em></h1><p>Discover a curated sample of books from around the world. Find a copy, explore its shelf location, and reserve it at a participating library.</p><div class="hero-actions"><a class="btn" style="background:#d9ee9a;color:#23483c" href="#search">Explore the catalog <span>→</span></a><a class="btn" style="background:#ffffff18;color:#fff;border:1px solid #ffffff3b" href="#libraries">Find a library</a></div></div><div class="hero-graphic" aria-hidden="true"><div class="hero-circle"></div><div class="hero-book one">A WORLD<br>OF IDEAS</div><div class="hero-book two">READ<br>GROW<br>REPEAT</div><div class="hero-book three">THE<br>GOOD<br>STORY</div><span class="hero-spark spark-a">✳</span><span class="hero-spark spark-b">✦</span></div></section>
      <section class="stats-grid"><div class="stat-card"><span class="stat-icon">▤</span><div><span class="stat-value">${state.books.length}</span><span class="stat-label">Books to discover</span></div></div><div class="stat-card"><span class="stat-icon">⌖</span><div><span class="stat-value">${state.libraries.length}</span><span class="stat-label">Libraries nearby</span></div></div><div class="stat-card"><span class="stat-icon">✳</span><div><span class="stat-value">${activeReservations().length}</span><span class="stat-label">Active reservations</span></div></div><div class="stat-card"><span class="stat-icon">♡</span><div><span class="stat-value">${new Set(state.books.map(book=>book.country).filter(Boolean)).size}</span><span class="stat-label">Countries represented</span></div></div></section>
      <div class="section-heading"><div><h2>Explore by category</h2><p>Browse ${categoriesList().length} curated sections across our sample collection</p></div><a class="text-link" href="#categories">All categories →</a></div><div class="category-grid">${categoriesList().slice(0,6).map((category,index)=>{const [name,sub]=category,color=categoryColor(category,index);return `<a class="category-card" href="#category/${encodeURIComponent(categorySlug(name))}" style="--category-color:${color}"><span class="category-icon">▤</span><strong>${escapeHtml(name)}</strong><small>${state.books.filter(book=>book.category===name).length} catalogue records · ${escapeHtml(sub)}</small></a>`;}).join('')}</div>
      <div class="section-heading"><div><h2>Reader favorites</h2><p>A few good places to start · titles shown alphabetically</p></div><a class="text-link" href="#search">Browse all books →</a></div><div class="book-grid">${books.map(bookCard).join('')}</div>
      <div class="section-heading"><div><h2>Recommended for you</h2><p>${user()?'Based on your interests and catalog activity':'A few popular picks from our sample catalog'}</p></div></div><div class="book-grid">${recommendations.map(bookCard).join('')}</div><div class="catalog-disclaimer">SmartLib demo catalog · A sample collection from participating libraries, not a complete global catalogue.</div>
      ${trending.length?`<div class="section-heading"><div><h2>Trending at SmartLib</h2><p>Based on actual reservations in this browser’s demo data</p></div></div><div class="book-grid">${trending.map(bookCard).join('')}</div>`:`<div class="section-heading"><div><h2>Trending at SmartLib</h2><p>Live demo trends will appear as readers make reservations.</p></div></div>`}
      ${recentlyViewed.length?`<div class="section-heading"><div><h2>Recently viewed</h2><p>Your latest book details</p></div></div><div class="book-grid">${recentlyViewed.map(bookCard).join('')}</div>`:''}
      <div class="section-heading"><div><h2>How SmartLib works</h2><p>Your next read is just a few clicks away</p></div></div><section class="stats-grid"><div class="stat-card"><span class="stat-icon">⌕</span><div><span class="stat-value" style="font-size:14px">Find a book</span><span class="stat-label">Search by title, author or topic</span></div></div><div class="stat-card"><span class="stat-icon">⌖</span><div><span class="stat-value" style="font-size:14px">Find its shelf</span><span class="stat-label">Get the exact library location</span></div></div><div class="stat-card"><span class="stat-icon">▣</span><div><span class="stat-value" style="font-size:14px">Save your copy</span><span class="stat-label">Reserve online and pick it up</span></div></div><div class="stat-card"><span class="stat-icon">♧</span><div><span class="stat-value" style="font-size:14px">Stay in the know</span><span class="stat-label">Helpful reminders, right on time</span></div></div></section>`;
  }
  function renderDashboard() {
    const student=user();
    if(!student)return `<div class="form-card"><h2>Your reading starts here</h2><p>Sign in or create a student account to see your personal dashboard, bookings and reminders.</p><a class="btn btn-primary" href="#login">Sign in to SmartLib</a><p class="form-switch">New here? <a href="#register">Create a student account</a></p></div>`;
    const allBookings=studentReservations(student.id),bookings=allBookings.slice(0,4),notes=state.notifications.filter(n=>n.studentId===student.id).slice(0,4);
    const fineTotal=(state.fines||[]).filter(fine=>fine.paymentStatus==='Unpaid').reduce((total,fine)=>total+Number(fine.amount||0),0);
    return `<div class="eyebrow">YOUR READING SPACE</div><h1 class="page-title">My dashboard</h1><p class="page-subtitle">A little home for all your library plans.</p><section class="dashboard-welcome"><div><h2>Good to see you, ${escapeHtml(student.name.split(' ')[0])} 👋</h2><p>Ready to find your next favorite book?</p></div><span class="welcome-date">Student ID · ${escapeHtml(student.id)}</span></section><section class="stats-grid"><div class="stat-card"><span class="stat-icon">▤</span><div><span class="stat-value">${state.books.length}</span><span class="stat-label">Books in catalog</span></div></div><div class="stat-card"><span class="stat-icon">▣</span><div><span class="stat-value">${allBookings.filter(r=>r.status==='Reserved').length}</span><span class="stat-label">Active reservations</span></div></div><div class="stat-card"><span class="stat-icon">↗</span><div><span class="stat-value">${allBookings.filter(r=>r.status==='Checked out').length}</span><span class="stat-label">Currently borrowed</span></div></div><div class="stat-card"><span class="stat-icon">♡</span><div><span class="stat-value">${(state.favorites||[]).length}</span><span class="stat-label">Favorite books</span></div></div><div class="stat-card"><span class="stat-icon">₹</span><div><span class="stat-value">₹${fineTotal}</span><span class="stat-label">Unpaid fines</span></div></div><div class="stat-card"><span class="stat-icon">♧</span><div><span class="stat-value">${notes.length}</span><span class="stat-label">Recent notifications</span></div></div></section><div class="dashboard-columns"><section class="panel"><div class="panel-heading"><h3>Recent bookings</h3><a href="#bookings">View all →</a></div>${bookings.length?bookings.map(bookingRow).join(''):`<div class="empty-state"><div class="empty-symbol">▤</div><strong>No bookings just yet</strong><p>That perfect next read is out there.</p><a class="btn btn-light btn-sm" href="#search">Explore books</a></div>`}</section><section class="panel"><div class="panel-heading"><h3>Notifications</h3><a href="#bookings">See bookings →</a></div>${notes.length?notes.map(noteRow).join(''):`<div class="empty-state"><div class="empty-symbol">♧</div><strong>You're all caught up</strong><p>We'll let you know when there's news.</p></div>`}</section></div>`;
  }
  function bookingRow(r) {
    
    const book=bookById(r.bookId);
    const dateLabel=r.returnDate?`Return by ${formatDate(r.returnDate)}`:`Collect by ${formatDate(r.deadline)}`;
    return `<div class="booking-item"><span class="booking-thumb">▤</span><div class="booking-info"><strong>${escapeHtml(book?.title||'Book removed')}</strong><small>${escapeHtml(r.id)} · ${dateLabel}${r.fineAmount?` · Fine INR ${escapeHtml(r.fineAmount)}`:''}</small></div><span class="status-chip ${r.status==='Cancelled'?'cancelled':''}">${escapeHtml(r.status)}</span></div>`;
  }
  function noteRow(n) { return `<div class="notification-item"><span class="notification-icon">✳</span><div><p>${escapeHtml(n.message)}</p><small>${formatDate(n.createdAt)}</small></div></div>`; }
  function renderSearch() {
    const categories=['All categories',...new Set([...categoriesList().map(([name])=>name),...state.books.map(book=>book.category)])];
    const countries=['All countries',...new Set(state.books.map(b=>b.country).filter(Boolean))];
    const languages=['All languages',...new Set(state.books.map(b=>b.language).filter(Boolean))];
    const authors=['All authors',...new Set(state.books.map(b=>b.author).filter(Boolean))];
    const publishersList=['All publishers',...new Set(state.books.map(b=>b.publisher).filter(Boolean))];
    const genres=['All genres',...new Set(state.books.map(b=>b.genre||b.category))];
    const formats=['All formats','Physical Book','E-book','Audiobook'];
    const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const books=sortedBooks(state.books.filter(b=>{
      const searchable=`${b.title} ${b.author} ${b.category} ${b.isbn||''} ${b.publisher||''} ${b.genre||''}`;
      return (searchCategory==='All categories'||b.category===searchCategory)&&(searchCountry==='All countries'||b.country===searchCountry)&&
        (searchLanguage==='All languages'||b.language===searchLanguage)&&(searchAuthor==='All authors'||b.author===searchAuthor)&&
        (!searchYear||String(b.year||'').includes(searchYear))&&(!searchPublisher||b.publisher===searchPublisher)&&
        (!searchIsbn||String(b.isbn||'').toLowerCase().includes(searchIsbn.toLowerCase()))&&
        (searchFormat==='All formats'||(b.formats||['Physical Book']).includes(searchFormat))&&
        (searchGenre==='All genres'||(b.genre||b.category)===searchGenre)&&
        (searchAvailability==='Any availability'||(searchAvailability==='Available'&&b.available)||(searchAvailability==='Unavailable'&&!b.available))&&
        (searchAccess==='Any access'||(b.access||'Library access')===searchAccess)&&
        (searchRating==='Any rating'||(searchRating==='4.5+'&&Number(b.rating)>=4.5)||(searchRating==='4.0+'&&Number(b.rating)>=4)||(searchRating==='3.5+'&&Number(b.rating)>=3.5))&&
        (!selectedLetter||b.title.toLocaleUpperCase().startsWith(selectedLetter))&&
        (!searchTerm||fuzzyIncludes(searchable,searchTerm));
    }));
    const suggestions=sortedBooks(state.books.filter(book=>!searchTerm||fuzzyIncludes(`${book.title} ${book.author} ${book.isbn}`,searchTerm))).slice(0,8);
    return `<div class="eyebrow">THE SMART CATALOG</div><h1 class="page-title">Find your next read</h1><p class="page-subtitle">Instant title, author, ISBN and publisher search across a sample of local records. Browse A–Z or search the Google Books catalogue.</p>
      <div class="search-panel"><span class="search-symbol">⌕</span><input id="book-search" type="search" list="book-suggestions" value="${escapeHtml(searchTerm)}" placeholder="Try a title, author, ISBN or publisher" aria-label="Search books"><datalist id="book-suggestions">${suggestions.map(book=>`<option value="${escapeHtml(book.title)}">${escapeHtml(book.author)}</option>`).join('')}</datalist><button class="btn btn-primary btn-sm" data-action="search">Search</button><button class="btn btn-outline btn-sm" data-action="google-books">World search</button><button class="btn btn-light btn-sm" data-action="world-catalog">Browse world catalog</button></div>
      ${recentSearches.length?`<div class="recent-searches"><span>Recent:</span>${recentSearches.map(term=>`<button data-action="use-search" data-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join('')}</div>`:''}
      <div class="alphabet-nav" aria-label="Browse titles by first letter">${letters.map(letter=>`<button class="${selectedLetter===letter?'active':''}" data-action="alphabet" data-letter="${letter}" aria-label="Titles starting with ${letter}">${letter}</button>`).join('')}<button class="alphabet-clear" data-action="alphabet-clear">All</button></div>
      <div class="catalog-filters">
        <select id="category-filter" aria-label="Filter by category">${categories.map(c=>`<option ${c===searchCategory?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
        <select id="author-filter" aria-label="Filter by author">${authors.map(c=>`<option ${c===searchAuthor?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
        <select id="country-filter" aria-label="Filter by country">${countries.map(c=>`<option ${c===searchCountry?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
        <select id="language-filter" aria-label="Filter by language">${languages.map(c=>`<option ${c===searchLanguage?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
        <input id="year-filter" type="number" min="1400" max="2100" placeholder="Publication year" value="${escapeHtml(searchYear)}" aria-label="Filter by publication year">
        <select id="publisher-filter" aria-label="Filter by publisher"><option value="">All publishers</option>${publishersList.slice(1).map(c=>`<option ${c===searchPublisher?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
        <input id="isbn-filter" type="search" placeholder="ISBN" value="${escapeHtml(searchIsbn)}" aria-label="Filter by ISBN">
        <select id="format-filter" aria-label="Filter by format">${formats.map(c=>`<option ${c===searchFormat?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
        <select id="genre-filter" aria-label="Filter by genre">${['All genres',...genres.slice(1)].map(c=>`<option ${c===searchGenre?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
        <select id="availability-filter" aria-label="Filter by availability">${['Any availability','Available','Unavailable'].map(c=>`<option ${c===searchAvailability?'selected':''}>${c}</option>`).join('')}</select>
        <select id="rating-filter" aria-label="Filter by rating">${['Any rating','4.5+','4.0+','3.5+'].map(c=>`<option ${c===searchRating?'selected':''}>${c}</option>`).join('')}</select>
        <select id="access-filter" aria-label="Filter by access">${['Any access','Free','Paid','Library access'].map(c=>`<option ${c===searchAccess?'selected':''}>${c}</option>`).join('')}</select>
        <button class="btn btn-light btn-sm" data-action="clear-search">Reset filters</button>
      </div>
      <div class="results-row"><span>${books.length} ${books.length===1?'book':'books'} found${selectedLetter?` starting with ${selectedLetter}`:''}</span><span>SmartLib sample records · physical copy data is demo library inventory</span></div>
      ${books.length?`<div class="book-grid">${books.map(bookCard).join('')}</div>`:`<div class="panel empty-state"><div class="empty-symbol">⌕</div><strong>No books found</strong><p>Try another title or reset one or more filters.</p><button class="btn btn-light btn-sm" data-action="clear-search">Clear filters</button></div>`}
      <div class="external-results" id="external-results">      ${externalStatus?`<div class="inline-notice">${escapeHtml(externalStatus)}</div>`:''}${externalBooks.length?`<div class="section-heading"><div><h2>Google Books world catalogue</h2><p>Live catalogue records from around the world; local copies and lending rights are not verified.</p></div></div><div class="book-grid">${externalBooks.map(externalBookCard).join('')}</div>${externalHasMore?`<div class="world-load-more"><button class="btn btn-outline" data-action="load-more-world">Load more world books</button></div>`:''}`:''}</div>`;
  }
  function externalBookCard(book) {
    const coverUrl=safeWebUrl(book.image),infoLink=safeWebUrl(book.infoLink,'https://books.google.com/');
    const image=coverUrl?`<img src="${escapeHtml(coverUrl)}" alt="Cover of ${escapeHtml(book.title)}" onerror="this.remove()">`:`<div class="cover-fallback cover-3">${escapeHtml(book.title)}</div>`;
    return `<article class="book-card"><div class="book-cover">${image}<span class="catalog-only-badge">Catalogue record</span></div><h3 title="${escapeHtml(book.title)}">${escapeHtml(book.title)}</h3><div class="book-author">by ${escapeHtml(book.author||'Author not listed')}</div><p class="book-description">${escapeHtml(book.description||'Description unavailable from Google Books.')}</p><div class="book-tags"><span class="category-pill">${escapeHtml(book.publisher||'Google Books')}</span><span class="book-language">${escapeHtml(book.language||'')}</span></div><div class="book-meta"><span class="book-location">${book.ebook?'E-book format listed':'Local availability not checked'}</span><span class="book-year">${escapeHtml(book.year||'')}</span></div><div class="book-actions"><button class="btn btn-light btn-sm" data-action="external-details" data-index="${externalBooks.indexOf(book)}">Details</button><a class="btn btn-outline btn-sm" href="${escapeHtml(infoLink)}" target="_blank" rel="noopener">View record ↗</a></div></article>`;
  }
  function renderCategories() {
    return `<div class="eyebrow">EXPLORE THE COLLECTION</div><h1 class="page-title">Browse categories</h1><p class="page-subtitle">${categoriesList().length} curated sections with subcategories and sample counts. A zero count means this demo catalog has no local sample title in that section yet.</p><div class="category-grid category-grid-large">${categoriesList().map((category,index)=>{const [name,sub]=category,color=categoryColor(category,index),count=state.books.filter(book=>book.category===name).length;return `<a class="category-card" href="#category/${encodeURIComponent(categorySlug(name))}" style="--category-color:${color}"><span class="category-icon">${['▤','✎','◈','⌑','⌘','⌨','✳'][index%7]}</span><strong>${escapeHtml(name)}</strong><small>${count} ${count===1?'record':'records'} · ${escapeHtml(sub)}</small><span class="category-open">Browse section →</span></a>`;}).join('')}</div><div class="catalog-disclaimer">SmartLib sample collection · counts describe this local demo inventory, not worldwide holdings.</div>`;
  }
  function renderCategory(slug) {
    const category=categoriesList().find(([name])=>categorySlug(name)===slug);
    if(!category)return `<div class="panel empty-state"><strong>Category not found</strong><a class="btn btn-light btn-sm" href="#categories">Browse all categories</a></div>`;
    const books=sortedBooks(state.books.filter(book=>book.category===category[0]));
    return `<a class="text-link detail-back" href="#categories">← All categories</a><div class="eyebrow">COLLECTION SECTION</div><h1 class="page-title">${escapeHtml(category[0])}</h1><p class="page-subtitle">${escapeHtml(category[1])} · ${books.length} SmartLib sample ${books.length===1?'record':'records'}</p><div class="results-row"><span>Titles shown alphabetically</span><span>Sample local catalogue, not a complete global collection</span></div>${books.length?`<div class="book-grid">${books.map(bookCard).join('')}</div>`:`<div class="panel empty-state"><strong>No local sample titles in this section yet</strong><p>Try Google Books search to discover external catalogue records.</p><a class="btn btn-primary btn-sm" href="#search">Search catalogue</a></div>`}`;
  }
  function authorRecords(name) {
    const normalized=String(name||'').toLocaleLowerCase();
    return sortedBooks(state.books.filter(book=>book.author.toLocaleLowerCase()===normalized));
  }
  function renderAuthors() {
    const allAuthorNames=[...new Set([...state.books.map(book=>book.author),...(state.authors||[]).map(author=>author.name)])];
    const names=allAuthorNames.filter(name=>!authorTerm||fuzzyIncludes(name,authorTerm)).sort((a,b)=>a.localeCompare(b));
    const selected=authorTerm?names.find(name=>name.toLocaleLowerCase()===authorTerm.toLocaleLowerCase())||names[0]:'';
    const works=selected?authorRecords(selected).filter(book=>(!authorYear||String(book.year).includes(authorYear))&&(authorCategory==='All categories'||book.category===authorCategory)&&(authorLanguage==='All languages'||book.language===authorLanguage)):[];
    const countries=[...new Set(authorRecords(selected).map(book=>book.country).filter(Boolean))];
    const bio=selected?`${selected} is represented in the SmartLib sample catalogue. Author biography and portrait details are not supplied for this demo record.`:'Search an author name to explore their books and catalogue profile.';
    const portrait=authorInfo(selected)?.photo;
    const portraitMarkup=portrait&&/^https?:\/\//i.test(portrait)?`<img class="author-photo" src="${escapeHtml(portrait)}" alt="Portrait of ${escapeHtml(selected)}" onerror="this.remove()">`:`<div class="author-avatar">${escapeHtml(selected.charAt(0))}</div>`;
    return `<div class="eyebrow">PEOPLE BEHIND THE BOOKS</div><h1 class="page-title">Author search</h1><p class="page-subtitle">Search writers by name and browse all matching catalogue works alphabetically.</p><div class="search-panel"><span class="search-symbol">♙</span><input id="author-search" type="search" list="author-suggestions" value="${escapeHtml(authorTerm)}" placeholder="Enter an author name" aria-label="Search authors"><datalist id="author-suggestions">${[...new Set(state.books.map(book=>book.author))].sort().map(author=>`<option value="${escapeHtml(author)}">`).join('')}</datalist><button class="btn btn-primary btn-sm" data-action="author-submit">Search authors</button>${authorTerm?'<button class="btn btn-outline btn-sm" data-action="google-author">Google Books</button>':''}</div>
      ${authorTerm&&!names.length?`<div class="inline-notice">No local author matches. Search a title or use Google Books from the catalog to find external records.</div>`:''}
      ${selected?`<section class="author-profile">${portraitMarkup}<div><div class="eyebrow">SAMPLE CATALOGUE PROFILE</div><h2>${escapeHtml(selected)}</h2><p>${escapeHtml(authorInfo(selected)?.bio||bio)}</p><small>Author country: ${escapeHtml(authorInfo(selected)?.country||'Not listed')}</small></div></section><div class="catalog-filters author-filters"><input id="author-year-filter" type="number" min="1400" max="2100" placeholder="Publication year" value="${escapeHtml(authorYear)}"><select id="author-category-filter">${['All categories',...categoriesList().map(([name])=>name)].map(item=>`<option ${item===authorCategory?'selected':''}>${escapeHtml(item)}</option>`).join('')}</select><select id="author-language-filter">${['All languages',...new Set(state.books.map(book=>book.language))].map(item=>`<option ${item===authorLanguage?'selected':''}>${escapeHtml(item)}</option>`).join('')}</select><span class="results-row">${works.length} ${works.length===1?'work':'works'}</span></div>${works.length?`<div class="book-grid">${works.map(bookCard).join('')}</div>`:`<div class="panel empty-state"><strong>No works match these filters</strong><p>Reset the year, category, or language filters. Author profiles without books can be added in the admin dashboard.</p></div>`}`:
      `<div class="author-directory"><h2>Authors in this sample</h2><div class="author-list">${names.map(name=>`<button class="author-chip" data-action="author-select" data-author="${escapeHtml(name)}"><span>${escapeHtml(name.charAt(0))}</span>${escapeHtml(name)} <small>${authorRecords(name).length} ${authorRecords(name).length===1?'title':'titles'}</small></button>`).join('')}</div></div>`}${externalStatus?`<div class="inline-notice">${escapeHtml(externalStatus)}</div>`:''}${externalBooks.length?`<div class="section-heading"><div><h2>External catalogue matches</h2><p>Google Books records only; local holdings are not verified.</p></div></div><div class="book-grid">${externalBooks.map(externalBookCard).join('')}</div>`:''}`;
  }
  function scanTextAnalysis(text) {
    const words=text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)||[];
    const ignored=new Set('about after again against also among another because before being between could during each from have into more most other over same some such than that their them then there these they this those through under until very what when where which while with would your'.split(' '));
    const frequencies=new Map();
    words.forEach(word=>{
      const normalized=word.toLocaleLowerCase();
      if(normalized.length>2&&!ignored.has(normalized))frequencies.set(normalized,(frequencies.get(normalized)||0)+1);
    });
    const paragraphs=text.split(/\n\s*\n/).filter(paragraph=>paragraph.trim());
    return {
      wordCount:words.length,
      paragraphCount:paragraphs.length,
      readingMinutes:Math.max(1,Math.ceil(words.length/200)),
      keyTerms:[...frequencies.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,5).map(([term])=>term)
    };
  }
  function readerTextMarkup(text) {
    if(!text.trim())return '<p class="reader-empty">Scan a page or enter text above to start reading.</p>';
    return text.split(/\n\s*\n/).filter(paragraph=>paragraph.trim()).map(paragraph=>`<p>${escapeHtml(paragraph).replace(/\n/g,'<br>')}</p>`).join('');
  }
  function renderScanAnalysis(text) {
    const analysis=scanTextAnalysis(text);
    return `<div class="panel-heading"><h3>Quick text analysis</h3><span>Calculated in your browser</span></div><p class="analysis-note">Reading estimates use 200 words per minute. Key terms are frequent words in the scanned text; this is not an AI-generated summary.</p><div class="analysis-stats"><div><strong>${analysis.wordCount}</strong><span>words</span></div><div><strong>${analysis.paragraphCount}</strong><span>paragraphs</span></div><div><strong>${analysis.readingMinutes} min</strong><span>estimated reading time</span></div></div><div class="analysis-terms"><strong>Frequent terms</strong><span>${analysis.keyTerms.length?analysis.keyTerms.map(term=>`<span class="analysis-term">${escapeHtml(term)}</span>`).join(''):'No key terms found yet.'}</span></div>`;
  }
  function updateScanReader() {
    const reader=document.getElementById('reader-page');
    const text=scanReaderSource==='translation'&&scanTranslation?scanTranslation:scanResults;
    if(reader)reader.innerHTML=readerTextMarkup(text);
    document.querySelectorAll('[data-action="reader-source"]').forEach(button=>{
      const selected=button.dataset.source===scanReaderSource;
      button.classList.toggle('active',selected);
      button.setAttribute('aria-pressed',String(selected));
      if(button.dataset.source==='translation')button.disabled=!scanTranslation;
    });
    const analysis=document.getElementById('scan-analysis');
    if(analysis&&scanAnalysisVisible)analysis.innerHTML=renderScanAnalysis(scanResults);
  }
  function explainerTerms(text) {
    const ignored=new Set('about after again against also among another before because being between could during each from have into more most other over same some such than that their them then there these they this those through under until very what when where which while with would your about'.split(' '));
    const counts=new Map();
    (text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)||[]).forEach(word=>{
      const term=word.toLocaleLowerCase();
      if(term.length>3&&!ignored.has(term))counts.set(term,(counts.get(term)||0)+1);
    });
    return [...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([term])=>term);
  }
  function generateExplainerDemo(text) {
    const clean=text.replace(/\s+/g,' ').trim();
    const sentences=clean.split(/(?<=[.!?])\s+/).filter(Boolean);
    const terms=explainerTerms(clean);
    const mainTopic=terms[0]?terms[0].replace(/^\w/,char=>char.toUpperCase()):'the main concept';
    const sourceSummary=sentences.slice(0,3).join(' ');
    const beginner=explainerMode==='beginner';
    const explanation=beginner
      ? `Start with the idea of ${mainTopic}: it is a central concept in this passage. Break it into smaller parts, connect each part to a familiar example, and then check whether the sequence makes sense.`
      : `The passage focuses on ${mainTopic} and its relationships. Examine the sequence of ideas, identify assumptions and conditions, and compare how the concepts behave in different situations.`;
    return {
      topic:mainTopic,
      summary:sourceSummary||'No source text was supplied.',
      explanation,
      terms,
      scenes:[
        {title:'1. The idea',text:`Meet ${mainTopic}, the central idea explained in the selected text.`},
        {title:'2. How it works',text:beginner?'Follow one simple example step by step, one concept at a time.':'Compare the underlying principles, conditions, and likely outcomes.'},
        {title:'3. Remember this',text:`Use the key terms ${terms.slice(0,3).join(', ')||mainTopic} to recall the explanation.`}
      ],
      quiz:[
        {question:`What is the central topic in the selected passage?`,options:[mainTopic,'A different unrelated topic','An unknown quotation'],answer:0},
        {question:'What is the safest way to understand a difficult passage?',options:['Ignore unfamiliar terms','Divide it into key ideas and examples','Memorize without context'],answer:1},
        {question:`Which terms belong to this topic?`,options:[terms.slice(0,2).join(' and ')||mainTopic,'Only a list of random names','No key terms'],answer:0}
      ]
    };
  }
  function drawExplainerVideoFrame(canvas,demo,scene,frame) {
    const context=canvas.getContext('2d');
    const width=canvas.width,height=canvas.height;
    const gradient=context.createLinearGradient(0,0,width,height);
    gradient.addColorStop(0,'#262f73');
    gradient.addColorStop(1,'#8158bd');
    context.fillStyle=gradient;
    context.fillRect(0,0,width,height);
    context.fillStyle='rgba(255,255,255,.07)';
    context.beginPath();
    context.arc(width-110,100,115+Math.sin(frame/8)*5,0,Math.PI*2);
    context.fill();
    context.fillStyle='#ffe49a';
    context.font='700 18px Arial, sans-serif';
    context.fillText('SMARTLIB  ·  BOOK EXPLAINER',64,58);
    context.fillStyle='rgba(255,255,255,.28)';
    context.fillRect(64,78,width-128,2);
    context.fillStyle='#fff';
    context.font='700 28px Arial, sans-serif';
    context.fillText(scene.title,64,142);
    context.font='700 52px Arial, sans-serif';
    context.fillText(demo.topic.slice(0,32),64,223);
    context.fillStyle='#f3f2ff';
    context.font='400 25px Arial, sans-serif';
    const words=scene.text.split(/\s+/);
    const lines=[];
    let line='';
    words.forEach(word=>{
      const candidate=line?`${line} ${word}`:word;
      if(context.measureText(candidate).width>width-128&&line){lines.push(line);line=word;}
      else line=candidate;
    });
    if(line)lines.push(line);
    lines.slice(0,5).forEach((text,index)=>context.fillText(text,64,292+index*39));
    context.fillStyle='rgba(255,255,255,.32)';
    context.fillRect(64,height-48,width-128,4);
    context.fillStyle='#d9dcff';
    context.fillRect(64,height-48,(width-128)*(frame/60),4);
    context.fillStyle='#fff';
    context.font='400 15px Arial, sans-serif';
    context.fillText(`Scene ${demo.scenes.indexOf(scene)+1} of ${demo.scenes.length}`,64,height-19);
  }
  async function recordExplainerVideo(demo,onScene) {
    const canvas=document.createElement('canvas');
    canvas.width=960;canvas.height=540;
    if(typeof canvas.captureStream!=='function'||typeof window.MediaRecorder!=='function') {
      throw new Error('Video recording is not supported in this browser. Try the latest Chrome or Edge.');
    }
    const stream=canvas.captureStream(12);
    const mimeType=['video/webm;codecs=vp8','video/webm;codecs=vp9','video/webm'].find(type=>window.MediaRecorder.isTypeSupported(type));
    if(!mimeType){stream.getTracks().forEach(track=>track.stop());throw new Error('This browser cannot create a WebM video.');}
    const chunks=[];
    const recorder=new window.MediaRecorder(stream,{mimeType,videoBitsPerSecond:600000});
    const complete=new Promise((resolve,reject)=>{
      recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
      recorder.onerror=event=>reject(event.error||new Error('The browser could not record the explainer video.'));
      recorder.onstop=()=>{
        stream.getTracks().forEach(track=>track.stop());
        const video=new Blob(chunks,{type:'video/webm'});
        if(video.size)resolve(video);
        else reject(new Error('The browser produced an empty video. Please try again.'));
      };
    });
    try {
      recorder.start(250);
      for(let index=0;index<demo.scenes.length;index++){
        const scene=demo.scenes[index];
        onScene(index+1,demo.scenes.length);
        for(let frame=0;frame<60;frame++){
          drawExplainerVideoFrame(canvas,demo,scene,frame);
          await new Promise(resolve=>setTimeout(resolve,1000/12));
        }
      }
      recorder.stop();
    } catch(error) {
      if(recorder.state!=='inactive')recorder.stop();
      stream.getTracks().forEach(track=>track.stop());
      throw error;
    }
    return complete;
  }
  function explainerVideoMarkup() {
    const videos=state.explainerVideos||[];
    if(!user()||!videos.length)return '';
    return `<section class="panel explainer-video-history"><div class="panel-heading"><h3>Your saved explainer videos</h3><span>${videos.length} saved to your account</span></div><div class="explainer-video-list">${videos.map(video=>`<article class="explainer-video-card"><video controls preload="metadata" src="/api/explainer-videos/${encodeURIComponent(video.id)}/file"></video><h4>${escapeHtml(video.title)}</h4><small>Saved ${escapeHtml(formatDate(video.createdAt))} · WebM video. If preview is unavailable, download it to play locally.</small><a class="btn btn-light btn-sm" href="/api/explainer-videos/${encodeURIComponent(video.id)}/file" download="${escapeHtml(video.id)}.webm">Download video</a></article>`).join('')}</div></section>`;
  }
  function renderExplainer() {
    const languages=['English','Tamil','Hindi','Telugu','Malayalam','Kannada','French','Spanish','Arabic','Chinese','Japanese'];
    const demo=explainerGenerated?generateExplainerDemo(explainerText):null;
    const sourceText=explainerText||scanResults||scanTranslation;
    const demoMarkup=demo?`<section class="explainer-output">
      <div class="panel explainer-player">
        <div class="explainer-scene" id="explainer-scene"><span>${escapeHtml(demo.scenes[0].title)}</span><strong>${escapeHtml(demo.topic)}</strong><p>${escapeHtml(demo.scenes[0].text)}</p></div>
        <div class="explainer-captions" id="explainer-captions">${escapeHtml(demo.scenes[0].text)}</div>
        <div class="explainer-progress"><button class="btn btn-light btn-sm" data-action="explainer-prev">Previous</button><strong id="explainer-position">Scene 1 of ${demo.scenes.length}</strong><button class="btn btn-primary btn-sm" data-action="explainer-next">Next</button></div>
      </div>
      <div class="explainer-side"><section class="panel"><div class="panel-heading"><h3>Simple explanation</h3><span>${escapeHtml(explainerLanguage)} · ${escapeHtml(explainerDuration)}</span></div><p>${escapeHtml(demo.explanation)}</p><div class="analysis-terms"><strong>Key terms</strong><span>${demo.terms.map(term=>`<span class="analysis-term">${escapeHtml(term)}</span>`).join('')||'<span class="analysis-term">No key terms found</span>'}</span></div></section><section class="panel explainer-summary"><div class="panel-heading"><h3>Selected text summary</h3><span>Demo extraction</span></div><p>${escapeHtml(demo.summary)}</p></section></div>
      <section class="panel explainer-quiz"><div class="panel-heading"><h3>Check understanding</h3><span>3 questions</span></div>${demo.quiz.map((question,index)=>`<fieldset class="quiz-question"><legend>${index+1}. ${escapeHtml(question.question)}</legend>${question.options.map((option,optionIndex)=>`<label><input type="radio" name="quiz-${index}" value="${optionIndex}"> ${escapeHtml(option)}</label>`).join('')}</fieldset>`).join('')}<button class="btn btn-primary" data-action="submit-explainer-quiz" data-answer="${demo.quiz.map(question=>question.answer).join(',')}">Check answers</button><div id="explainer-quiz-result" aria-live="polite"></div></section>
    </section>`:'';
    return `<div class="eyebrow">AI LEARNING STUDIO</div><h1 class="page-title">AI Book Explainer</h1><p class="page-subtitle">Turn selected or scanned text into a simple animated study presentation.</p>
      <div class="scanner-notice"><strong>Local demo mode</strong><p>The explanation is assembled in your browser and does not call an AI model. Generate video creates a silent animated WebM from the three scenes; signing in saves it privately to your SmartLib account in the local database.</p></div>
      <section class="explainer-controls panel">
        <div class="field"><label for="explainer-text">Page or paragraph text</label><textarea id="explainer-text" rows="7" placeholder="Paste text, or use recognized text from SmartScan…">${escapeHtml(sourceText)}</textarea></div>
        <div class="explainer-options"><div class="field"><label for="explainer-language">Explanation language</label><select id="explainer-language">${languages.map(language=>`<option ${language===explainerLanguage?'selected':''}>${language}</option>`).join('')}</select></div><div class="field"><label for="explainer-mode">Learning mode</label><select id="explainer-mode"><option value="beginner" ${explainerMode==='beginner'?'selected':''}>Beginner — simple</option><option value="advanced" ${explainerMode==='advanced'?'selected':''}>Advanced — detailed</option></select></div><div class="field"><label for="explainer-duration">Presentation length</label><select id="explainer-duration"><option ${explainerDuration==='1 minute'?'selected':''}>1 minute</option><option ${explainerDuration==='3 minutes'?'selected':''}>3 minutes</option><option ${explainerDuration==='5 minutes'?'selected':''}>5 minutes</option></select></div></div>
        <div class="scanner-button-row"><button class="btn btn-primary" data-action="generate-explainer">Generate demo presentation</button><button class="btn btn-outline" data-action="use-scan-text">Use SmartScan text</button><button class="btn btn-light" data-action="listen-explainer" ${demo?'':'disabled'}>Listen to explanation</button><button class="btn btn-outline" data-action="generate-explainer-video" ${demo?'':'disabled'}>${user()?'Generate & save video':'Sign in to save video'}</button></div><div class="scan-status explainer-video-status" id="explainer-video-status" aria-live="polite">Create a silent animated WebM from the three scenes. Sign in to save it to your account.</div>
      </section>
      ${demoMarkup}${explainerVideoMarkup()}`;
  }
  async function generateAndSaveExplainerVideo() {
    if(!user()){toast('Sign in before generating and saving a video.');routeTo('login');return;}
    explainerText=document.getElementById('explainer-text')?.value.trim()||explainerText;
    if(!explainerText){toast('Paste or scan text before generating a video.',true);return;}
    explainerLanguage=document.getElementById('explainer-language')?.value||explainerLanguage;
    explainerMode=document.getElementById('explainer-mode')?.value||explainerMode;
    explainerDuration=document.getElementById('explainer-duration')?.value||explainerDuration;
    const button=document.querySelector('[data-action="generate-explainer-video"]');
    const status=document.getElementById('explainer-video-status');
    if(button)button.disabled=true;
    if(status)status.textContent='Preparing your animated video…';
    try {
      const demo=generateExplainerDemo(explainerText);
      const video=await recordExplainerVideo(demo,(scene,total)=>{
        if(status)status.textContent=`Recording scene ${scene} of ${total}… Keep this page open until saving finishes.`;
      });
      if(status)status.textContent='Saving the generated video to your account…';
      const bytes=new Uint8Array(await video.arrayBuffer());
      let binary='';
      for(let offset=0;offset<bytes.length;offset+=0x8000)binary+=String.fromCharCode(...bytes.subarray(offset,offset+0x8000));
      const videoData=btoa(binary);
      await apiRequest('/api/explainer-videos',{method:'POST',body:JSON.stringify({
        title:demo.topic,
        mimeType:'video/webm',
        videoData
      })});
      explainerGenerated=true;
      await refreshState();
      render();
      toast('Your animated video was generated and saved to your account.');
    } catch(error) {
      console.error('Could not generate or save explainer video:',error);
      if(status)status.textContent=error.message||'The explainer video could not be generated or saved.';
      toast(error.message||'The explainer video could not be generated or saved.',true);
    } finally {
      const currentButton=document.querySelector('[data-action="generate-explainer-video"]');
      if(currentButton)currentButton.disabled=false;
    }
  }
  function renderScanner() {
    const languages=[['eng','English'],['tam','Tamil'],['hin','Hindi'],['tel','Telugu'],['mal','Malayalam'],['kan','Kannada'],['fra','French'],['spa','Spanish'],['ara','Arabic'],['chi_sim','Chinese'],['jpn','Japanese']];
    const targets=[['en','English'],['ta','Tamil'],['hi','Hindi'],['te','Telugu'],['ml','Malayalam'],['kn','Kannada'],['fr','French'],['es','Spanish'],['ar','Arabic'],['zh','Chinese'],['ja','Japanese']];
    const readerText=scanReaderSource==='translation'&&scanTranslation?scanTranslation:scanResults;
    return `<div class="eyebrow">OCR + TRANSLATION WORKSPACE</div><h1 class="page-title">SmartScan Translate</h1><p class="page-subtitle">Scan pages or upload images, recognize printed text in your browser, then request a translation.</p>
      <div class="scanner-notice"><strong>Privacy & demo status</strong><p>OCR runs in your browser using Tesseract.js loaded from a public CDN. Translation uses the MyMemory service only after you click Translate; scanned text is sent to that service. It may be rate-limited. No API means translation stays unavailable—SmartLib will not present placeholder text as a real translation.</p></div>
      <section class="scanner-controls"><div class="scanner-upload"><label for="scan-files">Book page images</label><input id="scan-files" type="file" accept="image/*" capture="environment" multiple><small>Choose page photos or open the camera. You can also paste recognized text below.</small><button class="btn btn-light btn-sm camera-open-button" type="button" data-action="open-camera">Open camera</button></div><div class="scanner-languages"><label>Printed language</label><select id="scan-source-language">${languages.map(([code,label])=>`<option value="${code}" ${code===scanSourceLanguage?'selected':''}>${label}</option>`).join('')}</select><label>Translate to</label><select id="scan-target-language">${targets.map(([code,label])=>`<option value="${code}" ${code===scanTargetLanguage?'selected':''}>${label}</option>`).join('')}</select></div><div class="scanner-button-row"><button class="btn btn-primary" data-action="scan-pages">Recognize pages with OCR</button><button class="btn btn-outline btn-sm" data-action="detect-language">Detect language from text</button><button class="btn btn-light btn-sm" data-action="analyze-scan">Analyze text</button><button class="btn btn-outline btn-sm" data-action="open-explainer">Explain in AI studio</button></div><div class="scan-status" id="scan-status" aria-live="polite">${escapeHtml(scanStatus||'Ready for page images.')}</div></section>
      <div class="camera-panel" id="camera-panel" hidden><div class="camera-header"><div><strong>Scan with camera</strong><small>Hold the book flat, use bright light, and fit the full page in frame.</small></div><button class="modal-close" type="button" data-action="close-camera" aria-label="Close camera">×</button></div><video id="camera-video" autoplay playsinline muted></video><canvas id="camera-canvas" hidden></canvas><div class="camera-actions"><button class="btn btn-primary" type="button" data-action="capture-camera">Capture page</button><button class="btn btn-outline" type="button" data-action="close-camera">Done</button></div></div>
      <div class="scan-columns"><section class="panel"><div class="panel-heading"><h3>Original text</h3><span>OCR / editable</span></div><textarea id="scan-original" class="scan-text" placeholder="Recognized text appears here, or paste text to translate…">${escapeHtml(scanResults)}</textarea><div class="scan-actions"><button class="btn btn-outline btn-sm" data-action="copy-original">Copy original</button><button class="btn btn-light btn-sm" data-action="download-original">Download text</button></div></section><section class="panel"><div class="panel-heading"><h3>Translated text</h3><span id="translation-mode">${scanTranslation?'Translation result':'No translation yet'}</span></div><textarea id="scan-translation" class="scan-text" readonly placeholder="Click Translate to request a real translation.">${escapeHtml(scanTranslation)}</textarea><div class="scan-actions"><button class="btn btn-primary btn-sm" data-action="translate-scan">Translate with MyMemory</button><button class="btn btn-outline btn-sm" data-action="copy-translation">Copy</button><button class="btn btn-light btn-sm" data-action="download-translation">Download</button><button class="btn btn-light btn-sm" data-action="speak-translation">Listen</button></div></section></div>
      ${scanAnalysisVisible?`<section class="panel scan-analysis" id="scan-analysis">${renderScanAnalysis(scanResults)}</section>`:''}
      <section class="panel comfortable-reader"><div class="panel-heading"><div><h3>Comfortable reader</h3><span class="reader-hint">Read your original text or translation with adjustable type and contrast.</span></div><div class="reader-controls"><button class="btn btn-outline btn-sm ${scanReaderSource==='original'?'active':''}" data-action="reader-source" data-source="original" aria-pressed="${scanReaderSource==='original'}">Original</button><button class="btn btn-outline btn-sm ${scanReaderSource==='translation'?'active':''}" data-action="reader-source" data-source="translation" ${scanTranslation?'':'disabled'} aria-pressed="${scanReaderSource==='translation'}">Translation</button><button class="btn btn-outline btn-sm" data-action="reader-smaller" aria-label="Decrease reading text size">A−</button><button class="btn btn-outline btn-sm" data-action="reader-larger" aria-label="Increase reading text size">A+</button><button class="btn btn-light btn-sm" data-action="reader-theme">${scanReaderTheme==='paper'?'Warm page':'Light page'}</button><button class="btn btn-light btn-sm" data-action="reader-listen">Listen</button></div></div><article class="reader-page reader-${scanReaderTheme}" id="reader-page" style="--reader-size:${scanReaderFontSize}px" aria-live="polite">${readerTextMarkup(readerText)}</article></section>`;
  }
  async function loadTesseract() {
    if(window.Tesseract)return window.Tesseract;
    if(!tesseractPromise)tesseractPromise=new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src='https://unpkg.com/tesseract.js@5/dist/tesseract.min.js';script.async=true;
      script.onload=()=>window.Tesseract?resolve(window.Tesseract):reject(new Error('Tesseract.js did not initialize.'));
      script.onerror=()=>reject(new Error('Could not load Tesseract.js. Check your internet connection and try again.'));
      document.head.appendChild(script);
    });
    return tesseractPromise;
  }
  function detectLanguageCode(text) {
    const scripts=[
      ['tam',/[\u0B80-\u0BFF]/g],['hin',/[\u0900-\u097F]/g],['tel',/[\u0C00-\u0C7F]/g],
      ['kan',/[\u0C80-\u0CFF]/g],['mal',/[\u0D00-\u0D7F]/g],['ara',/[\u0600-\u06FF]/g],
      ['jpn',/[\u3040-\u30FF]/g],['chi_sim',/[\u4E00-\u9FFF]/g]
    ];
    let best={code:'eng',count:0};
    scripts.forEach(([code,pattern])=>{const count=(String(text).match(pattern)||[]).length;if(count>best.count)best={code,count};});
    if(best.count)return {code:best.code,method:'script-based'};
    if(/[ñ¿¡]/i.test(text))return {code:'spa',method:'Latin-script heuristic'};
    if(/[œæçàèùâêîôûëïü]/i.test(text))return {code:'fra',method:'Latin-script heuristic'};
    return {code:'eng',method:'Latin-script default; verify manually'};
  }
  async function openCamera() {
    if(!navigator.mediaDevices?.getUserMedia){toast('Camera access is not supported in this browser.',true);return;}
    try {
      cameraStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      const panel=document.getElementById('camera-panel'),video=document.getElementById('camera-video');
      if(panel)panel.hidden=false;
      if(video){video.srcObject=cameraStream;await video.play();}
      scanStatus='Camera ready. Frame the page and capture it.';
      const status=document.getElementById('scan-status');if(status)status.textContent=scanStatus;
    } catch(error) {
      scanStatus=error.name==='NotAllowedError'?'Camera permission was denied. Allow camera access and try again.':'The camera could not be started.';
      toast(scanStatus,true);
      const status=document.getElementById('scan-status');if(status)status.textContent=scanStatus;
    }
  }
  function closeCamera() {
    if(cameraStream){cameraStream.getTracks().forEach(track=>track.stop());cameraStream=null;}
    const panel=document.getElementById('camera-panel');if(panel)panel.hidden=true;
  }
  async function captureCameraPage() {
    const video=document.getElementById('camera-video'),canvas=document.getElementById('camera-canvas'),input=document.getElementById('scan-files');
    if(!video||!canvas||video.readyState<2){toast('Wait for the camera preview, then capture.',true);return;}
    canvas.width=video.videoWidth;canvas.height=video.videoHeight;
    const context=canvas.getContext('2d');context.drawImage(video,0,0,canvas.width,canvas.height);
    canvas.toBlob(blob=>{
      if(!blob){toast('Could not capture the page.',true);return;}
      const file=new File([blob],`smartlib-page-${Date.now()}.jpg`,{type:'image/jpeg'});
      const transfer=new DataTransfer();[...(input?.files||[]),file].forEach(item=>transfer.items.add(item));if(input)input.files=transfer.files;
      scanStatus=`Captured ${transfer.files.length} page${transfer.files.length===1?'':'s'} for OCR.`;
      const status=document.getElementById('scan-status');if(status)status.textContent=scanStatus;
      toast('Page captured. Choose Recognize pages with OCR.');
    },'image/jpeg',0.92);
  }

  async function recognizePages() {
    const input=document.getElementById('scan-files'),files=[...(input?.files||[])],status=document.getElementById('scan-status');
    if(!files.length){toast('Choose one or more page images first.',true);return;}
    if(status)status.textContent='Loading browser OCR engine…';
    try {
      const Tesseract=await loadTesseract(),language=scanSourceLanguage,recognized=[];
      for(let index=0;index<files.length;index++) {
        if(status)status.textContent=`Recognizing page ${index+1} of ${files.length}…`;
        const result=await Tesseract.recognize(files[index],language,{logger:message=>{
          if(message.status==='recognizing text'&&status)status.textContent=`Page ${index+1} of ${files.length}: ${Math.round((message.progress||0)*100)}%`;
        }});
        recognized.push(result.data.text.trim());
      }
      const detected=detectLanguageCode(recognized.join('\n'));
      scanSourceLanguage=detected.code;
      scanResults=[scanResults,...recognized].filter(Boolean).join('\n\n');
      scanTranslation='';scanReaderSource='original';scanStatus=`OCR complete. Detected ${detected.code.toUpperCase()} (${detected.method}); verify the selection.`;render();toast(`${files.length} page${files.length===1?'':'s'} recognized.`);
    } catch(error) {
      scanStatus=error.message||'OCR could not process these images.';
      if(status)status.textContent=`OCR error: ${scanStatus}`;
      toast(scanStatus,true);
    }
  }
  async function translateScannedText() {
    const text=document.getElementById('scan-original')?.value.trim();
    if(!text){toast('Recognize or enter some text before translating.',true);return;}
    const target=scanTargetLanguage;
    const sourceCodes={eng:'en',tam:'ta',hin:'hi',tel:'te',mal:'ml',kan:'kn',fra:'fr',spa:'es',ara:'ar',chi_sim:'zh-CN',jpn:'ja'};
    const source=sourceCodes[scanSourceLanguage]||'en';
    const mode=document.getElementById('translation-mode');
    if(mode)mode.textContent='Contacting MyMemory…';
    try {
      const chunks=text.match(/[\s\S]{1,450}(?:\s|$)/g)||[text],translated=[];
      for(const chunk of chunks) {
        const url=new URL('https://api.mymemory.translated.net/get');
        url.searchParams.set('q',chunk.trim());url.searchParams.set('langpair',`${source}|${target}`);
        const response=await fetch(url.toString());
        if(!response.ok)throw new Error(`Translation service returned HTTP ${response.status}.`);
        const payload=await response.json();
        if(payload.responseStatus!==200||!payload.responseData?.translatedText)throw new Error(payload.responseDetails||'Translation service did not return translated text.');
        translated.push(payload.responseData.translatedText);
      }
      scanResults=text;scanTranslation=translated.join(' ');scanReaderSource='translation';render();
      const resultMode=document.getElementById('translation-mode');if(resultMode)resultMode.textContent='MyMemory live translation';
    } catch(error) {
      scanResults=text;scanTranslation='';scanStatus=`Translation unavailable. Demo mode: no translated output is shown. ${error.message||''}`;
      render();toast(scanStatus,true);
    }
  }
  async function searchOpenLibrary(query,startIndex=0,append=false) {
    try {
      const url=new URL('https://openlibrary.org/search.json');
      url.searchParams.set('q',query);
      url.searchParams.set('offset',String(startIndex));
      url.searchParams.set('limit','40');
      const response=await fetch(url.toString());
      if(!response.ok)throw new Error(`Open Library returned HTTP ${response.status}.`);
      const payload=await response.json();
      const page=(payload.docs||[]).map(book=>({
        title:book.title||'Untitled catalogue record',
        author:(book.author_name||[]).join(', '),
        description:book.first_sentence?.join(' ')||'Description unavailable from Open Library.',
        publisher:(book.publisher||[])[0]||'Publisher not listed',
        language:(book.language||[])[0]||'',
        year:book.first_publish_year||'',
        image:book.cover_i?`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`:'',
        infoLink:book.key?`https://openlibrary.org${book.key}`:'https://openlibrary.org/',
        isbn:(book.isbn||[]).slice(0,3).join(', '),
        categories:(book.subject||[]).slice(0,3).join(', '),
        pages:book.number_of_pages_median||null,
        rating:null,
        reviewCount:0,
        ebook:!!book.ebook_access&&book.ebook_access!=='no_ebook',
        free:book.ebook_access==='public'
      }));
      externalBooks=append?[...externalBooks,...page]:page;
      externalStartIndex=startIndex+page.length;
      externalHasMore=page.length===40&&externalStartIndex<(payload.numFound||0);
      externalStatus=externalBooks.length?`World catalogue results from Open Library fallback: ${externalBooks.length}${payload.numFound?` of ${payload.numFound.toLocaleString()} matching records`:''}. Local physical holdings are not verified.`:'Open Library returned no matches.';
      render();
      toast(page.length?`Loaded ${page.length} world catalogue records.`:'Open Library returned no matches.');
    } catch(error) {
      externalStatus=`World catalogue unavailable (${error.message||'network error'}). Please try again later.`;
      render();
      toast(`World catalogue unavailable: ${error.message||'network error'}`,true);
    }
  }

  async function searchGoogleBooks(queryOverride='',startIndex=0,append=false) {
    const query=(queryOverride||document.getElementById('book-search')?.value||searchTerm||'world literature').trim();
    if(!append){externalBooks=[];externalStartIndex=0;}
    if(!queryOverride)searchTerm=query;
    externalQuery=query;
    externalStatus=`Contacting Google Books for the world catalogue…`;
    render();
    try {
      const url=new URL('https://www.googleapis.com/books/v1/volumes');
      url.searchParams.set('q',query);
      url.searchParams.set('startIndex',String(startIndex));
      url.searchParams.set('maxResults','40');
      url.searchParams.set('printType','books');
      url.searchParams.set('orderBy','relevance');
      const response=await fetch(url.toString());
      if(!response.ok)throw new Error(`Google Books returned HTTP ${response.status}.`);
      const payload=await response.json();
      const page=(payload.items||[]).map(item=>{
        const info=item.volumeInfo||{};
        const access=item.accessInfo||{};
        return {title:info.title||'Untitled catalogue record',author:(info.authors||[]).join(', '),description:info.description||'',publisher:info.publisher||'Publisher not listed',language:info.language||'',year:info.publishedDate||'',image:(info.imageLinks?.thumbnail||'').replace(/^http:/,'https:'),infoLink:info.infoLink||'https://books.google.com/',isbn:(info.industryIdentifiers||[]).map(identifier=>identifier.identifier).join(', '),categories:(info.categories||[]).join(', '),pages:info.pageCount||null,rating:info.averageRating||null,reviewCount:info.ratingsCount||0,ebook:!!(access.epub?.isAvailable||access.pdf?.isAvailable),free:!!access.publicDomain||access.accessViewStatus==='FULL_PUBLIC_DOMAIN'};
      });
      externalBooks=append?[...externalBooks,...page]:page;
      externalStartIndex=startIndex+page.length;
      externalHasMore=page.length===40&&externalStartIndex<(payload.totalItems||0);
      externalStatus=externalBooks.length?`Live world catalogue results: ${externalBooks.length}${payload.totalItems?` of ${payload.totalItems.toLocaleString()} matching records`:''}. Local physical holdings and lending rights are not verified.`:'Google Books returned no matches. Showing only the local SmartLib demo catalog.';
      render();
      toast(page.length?`Loaded ${page.length} world catalogue records.`:'Google Books returned no matches.');
    } catch(error) {await searchOpenLibrary(query,startIndex,append);}
  }
  function renderBookings() {
    const student=user();
    if(!student)return `<div class="eyebrow">YOUR LIBRARY ACTIVITY</div><h1 class="page-title">My bookings</h1><p class="page-subtitle">Sign in to see and manage your book reservations.</p><div class="form-card"><a class="btn btn-primary" href="#login">Sign in</a></div>`;
    const reservations=studentReservations(student.id);
    return `<div class="eyebrow">YOUR LIBRARY ACTIVITY</div><h1 class="page-title">My bookings</h1><p class="page-subtitle">Keep track of your reserved books and collection deadlines.</p><div style="height:20px"></div>${reservations.length?`<div class="table-wrap"><table class="data-table"><thead><tr><th>BOOK</th><th>BOOKING ID</th><th>RESERVED ON</th><th>${reservations.some(r=>r.returnDate)?'RETURN BY':'COLLECT BY'}</th><th>STATUS</th><th></th></tr></thead><tbody>${reservations.map(r=>{const b=bookById(r.bookId);return `<tr><td><div class="table-title"><span class="mini-cover">▤</span><div><strong>${escapeHtml(b?.title||'Book removed')}</strong><div style="font-size:10px;color:#929d97;margin-top:3px">${escapeHtml(b?.author||'')}</div></div></div></td><td>${escapeHtml(r.id)}</td><td>${formatDate(r.createdAt)}</td><td>${formatDate(r.returnDate||r.deadline)}</td><td><span class="status-chip ${r.status==='Cancelled'?'cancelled':''}">${escapeHtml(r.status)}</span>${r.fineAmount?`<div style="font-size:10px;color:#b2514b;margin-top:3px">Fine INR ${escapeHtml(r.fineAmount)}</div>`:''}</td><td>${r.status==='Reserved'?`<button class="btn btn-outline btn-sm" data-action="cancel-booking" data-id="${escapeHtml(r.id)}">Cancel</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`:`<div class="panel empty-state"><div class="empty-symbol">▤</div><strong>No bookings yet</strong><p>When you reserve a book, it will show up here.</p><a class="btn btn-light btn-sm" href="#search">Explore the catalog</a></div>`}`;
  }
  function renderLibraries() {
    const list=state.libraries.map(l=>({...l,distance:userPosition?distanceKm(userPosition.lat,userPosition.lng,l.lat,l.lng):null})).sort((a,b)=>(a.distance??Infinity)-(b.distance??Infinity));
    return `<div class="eyebrow">OUT AND ABOUT</div><h1 class="page-title">Libraries near you</h1><p class="page-subtitle">Find a quiet corner, a new collection, or your next favorite place to read.</p><div class="inline-notice">Your location is only used in this page to estimate distances. Allow browser location access to sort libraries by distance.</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" data-action="locate">⌖ Use my current location</button><button class="btn btn-outline" data-action="show-all-map">Show all libraries on map</button></div><div id="map-error"></div><div class="nearby-layout"><div class="library-list">${list.map(l=>`<article class="library-card"><h3>${escapeHtml(l.name)}</h3><p>${escapeHtml(l.address)}</p><div style="display:flex;justify-content:space-between;align-items:center"><span class="library-distance">${l.distance===null?'Distance available with location':`${l.distance.toFixed(1)} km away`}</span><a class="text-link" target="_blank" rel="noopener" href="https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${userPosition?`${userPosition.lat}%2C${userPosition.lng}%3B`:''}${l.lat}%2C${l.lng}">Get directions ↗</a></div></article>`).join('')||'<div class="empty-state">No libraries have been added yet.</div>'}</div><div class="map-frame" id="map-container"><div class="map-placeholder"><div><span class="map-pin">⌖</span><strong>Your library map</strong><p>Enable location or select “Show all libraries on map” to explore the libraries around campus.</p></div></div></div></div>`;
  }
  function renderAdmin() {
    if(!isAdmin())return renderLogin(true);
    const tabs=[['books','Books'],['categories','Categories'],['authors','Authors'],['students','Students'],['reservations','Reservations'],['libraries','Libraries']];
    const activeCount=activeReservations().length;
    let table='';
    if(adminTab==='books') table=`<div class="table-wrap"><table class="data-table"><thead><tr><th>BOOK</th><th>CATEGORY</th><th>LOCATION</th><th>AVAILABILITY</th><th>ACTIONS</th></tr></thead><tbody>${adminBooks()}</tbody></table></div>`;
    if(adminTab==='categories') table=`<div class="table-wrap"><table class="data-table"><thead><tr><th>CATEGORY</th><th>SUBCATEGORIES</th><th>COLOR</th><th>BOOKS</th><th>ACTIONS</th></tr></thead><tbody>${adminCategories()}</tbody></table></div>`;
    if(adminTab==='authors') table=`<div class="table-wrap"><table class="data-table"><thead><tr><th>AUTHOR</th><th>COUNTRY</th><th>BOOKS</th><th>ACTIONS</th></tr></thead><tbody>${adminAuthors()}</tbody></table></div>`;
    if(adminTab==='students') table=`<div class="table-wrap"><table class="data-table"><thead><tr><th>STUDENT</th><th>STUDENT ID</th><th>EMAIL</th><th>JOINED</th><th>ACTIONS</th></tr></thead><tbody>${adminStudents()}</tbody></table></div>`;
    if(adminTab==='reservations') table=`<div class="table-wrap"><table class="data-table"><thead><tr><th>BOOK</th><th>STUDENT</th><th>BOOKING ID</th><th>COLLECT BY</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>${adminReservations()}</tbody></table></div>`;
    if(adminTab==='libraries') table=`<div class="table-wrap"><table class="data-table"><thead><tr><th>LIBRARY</th><th>ADDRESS</th><th>COORDINATES</th><th>ACTIONS</th></tr></thead><tbody>${adminLibraries()}</tbody></table></div>`;
    const addLabel={books:'＋ Add book',categories:'＋ Add category',authors:'＋ Add author',students:'',reservations:'',libraries:'＋ Add library'}[adminTab];
    const recordCount={books:state.books.length,categories:categoriesList().length,authors:new Set(state.books.map(book=>book.author)).size,students:state.students.length,reservations:state.reservations.length,libraries:state.libraries.length}[adminTab];
    return `<div class="admin-head"><div><div class="eyebrow">LIBRARY CONTROL CENTER</div><h1 class="page-title">Admin dashboard</h1><p class="page-subtitle">Manage the catalog, readers and reservations.</p></div><button class="btn btn-primary" data-action="add-admin-item" ${addLabel?'':'hidden'}>${addLabel||'Add'}</button></div><div class="admin-stat-grid"><div class="admin-stat"><span>Total books</span><strong>${state.books.length}</strong></div><div class="admin-stat"><span>Registered students</span><strong>${state.students.length}</strong></div><div class="admin-stat"><span>Active reservations</span><strong>${activeCount}</strong></div><div class="admin-stat"><span>Libraries</span><strong>${state.libraries.length}</strong></div><div class="admin-stat"><span>Categories</span><strong>${categoriesList().length}</strong></div></div><div class="admin-tabs">${tabs.map(([id,label])=>`<button class="${adminTab===id?'active':''}" data-action="admin-tab" data-tab="${id}">${label}</button>`).join('')}</div><div class="admin-head" style="margin-bottom:12px"><div><strong style="font:700 13px Manrope,sans-serif">${tabs.find(t=>t[0]===adminTab)[1]}</strong><span style="font-size:10px;color:#95a099;margin-left:8px">${recordCount} records</span></div><div class="admin-tools"><input id="admin-filter" value="${escapeHtml(adminFilter)}" placeholder="Filter ${adminTab}…" aria-label="Filter ${adminTab}"><button class="btn btn-outline btn-sm" data-action="filter-admin">Filter</button></div></div>${table}`;
  }
  function filtered(text) { return !adminFilter||text.toLowerCase().includes(adminFilter.toLowerCase()); }
  function adminBooks() {
    const items=state.books.filter(b=>filtered(`${b.title} ${b.author} ${b.category} ${b.library} ${b.rack}`));
    return items.map(b=>`<tr><td><div class="table-title"><span class="mini-cover">▤</span><div><strong>${escapeHtml(b.title)}</strong><div style="font-size:10px;color:#929d97;margin-top:3px">${escapeHtml(b.author)}</div></div></div></td><td>${escapeHtml(b.category)}</td><td>${escapeHtml(b.library)}<div style="color:#909b95;font-size:10px;margin-top:3px">Fl. ${escapeHtml(b.floor)} · Rack ${escapeHtml(b.rack)} · Row ${escapeHtml(b.row)} · Sh. ${escapeHtml(b.shelf)}</div></td><td><span class="status-chip ${b.available?'':'cancelled'}">${b.available?'Available':'Unavailable'}</span></td><td><div class="admin-actions"><button class="btn btn-outline btn-sm" data-action="edit-book" data-id="${escapeHtml(b.id)}">Edit</button><button class="btn btn-danger btn-sm" data-action="delete-book" data-id="${escapeHtml(b.id)}">Delete</button></div></td></tr>`).join('')||emptyTable(5);
  }
  function adminCategories() {
    return categoriesList().filter(([name,sub])=>filtered(`${name} ${sub}`)).map(([name,sub],index)=>{const actualIndex=categoriesList().findIndex(category=>category[0]===name),color=categoryColor(categoriesList()[actualIndex],actualIndex);return `<tr><td><strong>${escapeHtml(name)}</strong></td><td>${escapeHtml(sub)}</td><td><span class="category-color-swatch" style="--category-color:${color}" aria-label="${color}"></span></td><td>${state.books.filter(book=>book.category===name).length}</td><td><div class="admin-actions"><button class="btn btn-outline btn-sm" data-action="edit-category" data-index="${actualIndex}">Edit</button><button class="btn btn-danger btn-sm" data-action="delete-category" data-index="${actualIndex}">Delete</button></div></td></tr>`;}).join('')||emptyTable(5);
  }
  function adminAuthors() {
    const names=[...new Set([...state.books.map(book=>book.author),...(state.authors||[]).map(author=>author.name)])].sort((a,b)=>a.localeCompare(b));
    return names.filter(name=>filtered(`${name} ${authorInfo(name)?.country||''}`)).map(name=>`<tr><td><strong>${escapeHtml(name)}</strong></td><td>${escapeHtml(authorInfo(name)?.country||'Not listed')}</td><td>${state.books.filter(book=>book.author===name).length}</td><td><div class="admin-actions"><button class="btn btn-outline btn-sm" data-action="edit-author" data-author="${escapeHtml(name)}">Edit profile</button>${authorInfo(name)?`<button class="btn btn-danger btn-sm" data-action="delete-author" data-author="${escapeHtml(name)}">Remove profile</button>`:''}</div></td></tr>`).join('')||emptyTable(4);
  }
  function adminStudents() {
    return state.students.filter(s=>filtered(`${s.name} ${s.id} ${s.email}`)).map(s=>`<tr><td><strong>${escapeHtml(s.name)}</strong></td><td>${escapeHtml(s.id)}</td><td>${escapeHtml(s.email)}</td><td>${formatDate(s.createdAt)}</td><td><button class="btn btn-danger btn-sm" data-action="delete-student" data-id="${escapeHtml(s.id)}">Remove</button></td></tr>`).join('')||emptyTable(5);
  }
  function adminReservations() {
    return state.reservations.filter(r=>filtered(`${r.id} ${r.studentId} ${bookById(r.bookId)?.title||''} ${r.status}`)).map(r=>`<tr><td><strong>${escapeHtml(bookById(r.bookId)?.title||'Book removed')}</strong></td><td>${escapeHtml(state.students.find(s=>s.id===r.studentId)?.name||r.studentId)}</td><td>${escapeHtml(r.id)}</td><td>${formatDate(r.returnDate||r.deadline)}</td><td><span class="status-chip ${r.status==='Cancelled'?'cancelled':''}">${escapeHtml(r.status)}</span>${r.fineAmount?`<div style="font-size:10px;color:#b2514b;margin-top:3px">Fine ₹${escapeHtml(r.fineAmount)}</div>`:''}</td><td>${r.status==='Reserved'?`<div class="admin-actions"><button class="btn btn-light btn-sm" data-action="mark-collected" data-id="${escapeHtml(r.id)}">Mark collected</button><button class="btn btn-outline btn-sm" data-action="admin-cancel-booking" data-id="${escapeHtml(r.id)}">Cancel</button></div>`:r.status==='Checked out'?`<button class="btn btn-light btn-sm" data-action="mark-returned" data-id="${escapeHtml(r.id)}">Mark returned</button>`:'—'}</td></tr>`).join('')||emptyTable(6);
  }
  function adminLibraries() {
    return state.libraries.filter(l=>filtered(`${l.name} ${l.address}`)).map(l=>`<tr><td><strong>${escapeHtml(l.name)}</strong></td><td>${escapeHtml(l.address)}</td><td>${Number(l.lat).toFixed(4)}, ${Number(l.lng).toFixed(4)}</td><td><div class="admin-actions"><button class="btn btn-outline btn-sm" data-action="edit-library" data-id="${escapeHtml(l.id)}">Edit</button><button class="btn btn-danger btn-sm" data-action="delete-library" data-id="${escapeHtml(l.id)}">Remove</button></div></td></tr>`).join('')||emptyTable(4);
  }
  function emptyTable(cols) { return `<tr><td colspan="${cols}" style="text-align:center;color:#929d97;padding:24px">No matching records.</td></tr>`; }
  function renderLogin(admin=false) {
    const title=admin?'Admin sign in':'Welcome back';
    const blurb=admin?'Sign in to manage your library.':'Sign in with your Student ID to pick up where you left off.';
    return `<div class="form-card"><div class="eyebrow">${admin?'LIBRARY TEAM':'STUDENT ACCESS'}</div><h2>${title}</h2><p>${blurb}</p><form id="login-form"><div class="field"><label for="login-id">${admin?'Admin email':'Student ID or email'}</label><input id="login-id" name="identity" required autocomplete="username" placeholder="${admin?'admin@smartlib.local':'Student ID or email'}" ${admin?'type="email"':'autocapitalize="characters"'}></div><div class="field"><label for="login-password">Password</label>${passwordInput('login-password','current-password')}</div><button class="btn btn-primary" type="submit">Sign in <span>→</span></button></form>${admin?`<div class="demo-note"><strong>Admin credentials</strong><br>Set SMARTLIB_ADMIN_EMAIL and SMARTLIB_ADMIN_PASSWORD before first startup, or use the generated password printed in the server terminal.</div><p class="form-switch"><a href="#login">Student sign in</a></p>`:`<div class="login-links"><a href="#forgot-password">Forgot password?</a><a href="#register">Create a student account</a><a href="#admin">Library admin sign in →</a></div>`}</div>`;
  }
  function passwordInput(id,autocomplete,minlength=0) {
    return `<div class="password-input"><input id="${escapeHtml(id)}" name="${id==='login-password'?'password':id==='register-password'?'password':id}" type="password" required autocomplete="${escapeHtml(autocomplete)}" placeholder="${id==='login-password'?'Enter your password':'At least 6 characters'}" ${minlength?`minlength="${minlength}"`:''}><button class="password-toggle" type="button" data-action="toggle-password" data-target="${escapeHtml(id)}" aria-label="Show password" aria-controls="${escapeHtml(id)}" aria-pressed="false">Show</button></div>`;
  }
  function renderForgotPassword() {
    return `<div class="form-card"><div class="eyebrow">ACCOUNT RECOVERY</div><h2>Password reset</h2><p>Email-based account recovery is not configured for this local version. Contact your library administrator to reset your account.</p><div class="demo-note">A verified email delivery service is required before self-service password resets can be enabled safely.</div><p class="form-switch"><a href="#login">Back to student sign in</a></p></div>`;
  }
  function renderRegister() {
    return `<div class="form-card"><div class="eyebrow">A NEW CHAPTER</div><h2>Create your account</h2><p>Join SmartLib to find books and reserve your next read.</p><form id="register-form"><div class="field"><label for="register-name">Full name</label><input id="register-name" name="name" required autocomplete="name" maxlength="70" placeholder="Your name"></div><div class="field"><label for="register-email">Student email</label><input id="register-email" name="email" type="email" required autocomplete="email" maxlength="120" placeholder="you@college.edu"></div><div class="field"><label for="register-phone">Phone number</label><input id="register-phone" name="phone" type="tel" required autocomplete="tel" minlength="7" maxlength="30" placeholder="Your phone number"></div><div class="field"><label for="register-course">Course or area of study</label><input id="register-course" name="course" maxlength="80" placeholder="e.g. Computer Science"></div><div class="field"><label for="register-interests">Reading interests</label><input id="register-interests" name="interests" maxlength="120" placeholder="e.g. science, history, fiction"><span class="field-hint">Separate interests with commas to personalize recommendations.</span></div><div class="field"><label for="register-password">Create a password</label>${passwordInput('register-password','new-password',8)}<span class="field-hint">Use at least 8 characters.</span></div><div class="field"><label for="register-confirm-password">Confirm password</label><input id="register-confirm-password" name="confirmPassword" type="password" required autocomplete="new-password" minlength="8" placeholder="Re-enter your password"></div><button class="btn btn-primary" type="submit">Create student account <span>→</span></button></form><p class="form-switch">Already have an account? <a href="#login">Sign in</a></p><div class="demo-note">Your unique Student ID will be created automatically after registration.</div></div>`;
  }
  function render() {
    const route=location.hash.replace(/^#/,'')||'home';
    const bookRoute=route.match(/^book\/(.+)$/);
    const categoryRoute=route.match(/^category\/(.+)$/);
    currentRoute=bookRoute?'book':categoryRoute?'category':['home','dashboard','profile','search','favorites','categories','authors','scan','explainer','bookings','libraries','login','forgot-password','register','admin'].includes(route)?route:'home';
    if(currentRoute==='forgot-password')currentRoute='forgot';
    detailBookId=bookRoute?decodeURIComponent(bookRoute[1]):'';
    if(currentRoute==='dashboard'&&!user()) { /* Guest dashboard provides its own sign-in prompt. */ }
    if(currentRoute==='admin'&&!isAdmin()) adminTab='books';
    setProfile();setActiveNav(currentRoute);
    const content=document.getElementById('app-content');
    const page=currentRoute==='book'?renderBookDetails():currentRoute==='category'?renderCategory(decodeURIComponent(categoryRoute[1])):({home:renderHome,dashboard:renderDashboard,profile:renderProfile,search:renderSearch,favorites:renderFavorites,categories:renderCategories,authors:renderAuthors,scan:renderScanner,explainer:renderExplainer,bookings:renderBookings,libraries:renderLibraries,login:()=>renderLogin(false),forgot:renderForgotPassword,register:renderRegister,admin:renderAdmin}[currentRoute]||renderHome)();
    content.innerHTML=page;content.focus({preventScroll:true});
    document.getElementById('sidebar').classList.remove('open');
    if(currentRoute==='libraries') { leafletMap=null; }
  }
  async function reserveBook(id) {
    const student=user();
    if(!student){toast('Sign in with your student account to reserve a book.');routeTo('login');return;}
    const book=bookById(id);
    if(!book||!book.available){toast('This book is no longer available.',true);render();return;}
    try {
      const {reservation}=await apiRequest('/api/reservations',{method:'POST',body:JSON.stringify({bookId:id})});
      await refreshState();render();showConfirmation(reservation,book);
    } catch(error) { toast(error.message||'The reservation could not be saved.',true);await refreshState().then(render).catch(console.error); }
  }
  async function watchAvailability(id) {
    const student=user(),book=bookById(id);
    if(!student){toast('Sign in to get an availability notification.');routeTo('login');return;}
    if(!book||book.available){toast('This book is already available.',true);render();return;}
    try {
      await apiRequest('/api/watchers',{method:'POST',body:JSON.stringify({bookId:id})});
      toast(`We'll notify you when ${book.title} is available.`);
    } catch(error) { toast(error.message||'Could not join the availability list.',true); }
  }
  function notifyAvailability(book) {
    const watchers=(state.watchers||[]).filter(watcher=>watcher.bookId===book.id);
    watchers.forEach(watcher=>state.notifications.unshift({id:`N-${Date.now()}-${watcher.studentId}`,studentId:watcher.studentId,message:`${book.title} is available now. You can reserve it from the catalog.`,createdAt:new Date().toISOString()}));
    state.watchers=(state.watchers||[]).filter(watcher=>watcher.bookId!==book.id);
  }
  function showConfirmation(booking,book) {
    openModal(`<div class="eyebrow">YOUR NEXT READ IS WAITING</div><h2 style="font:700 20px Manrope,sans-serif;margin:7px 0">Book reserved! 🎉</h2><p style="font-size:12px;color:#75817d;line-height:1.6">Your copy of <strong>${escapeHtml(book.title)}</strong> is set aside. Pick it up before your collection deadline.</p><div class="demo-note"><strong>Booking ID</strong><br>${escapeHtml(booking.id)}<br><br><strong>Collect by</strong><br>${formatDate(booking.deadline)}<br><br><strong>Find it at</strong><br>${escapeHtml(book.library)} · Floor ${escapeHtml(book.floor)}, Rack ${escapeHtml(book.rack)}, Row ${escapeHtml(book.row)}, Shelf ${escapeHtml(book.shelf)}</div><div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">Got it</button><button class="btn btn-outline" data-action="open-bookings">View bookings</button></div>`);
  }
  const translationDemos = {
    'bk-101':{Tamil:'வாழ்க்கைக்கும் மரணத்திற்கும் இடையில் ஒரு நூலகம் உள்ளது. அங்குள்ள ஒவ்வொரு புத்தகமும், வேறொரு வாழ்க்கையை முயற்சித்துப் பார்க்கும் வாய்ப்பை வழங்குகிறது.'},
    'bk-102':{Tamil:'நல்ல பழக்கங்களை உருவாக்கவும், தேவையற்ற பழக்கங்களை மாற்றவும், சிறிய மாற்றங்கள் எவ்வாறு சிறந்த பலன்களைத் தருகின்றன என்பதை அறியவும் உதவும் நடைமுறை வழிகாட்டி.'},
    'bk-106':{Tamil:'புதையலைத் தேடி பயணிக்கும் இளம் மேய்ப்பனின் கதை, தனது உள்ளத்தின் குரலைக் கேட்பதன் முக்கியத்துவத்தை எடுத்துரைக்கிறது.'}
  };
  function renderBookDetails() {
    const b=bookById(detailBookId);if(!b)return `<div class="panel empty-state"><strong>Book not found</strong><p>This title may have been removed from the demo catalog.</p><a class="btn btn-light btn-sm" href="#search">Back to catalog</a></div>`;
    const language=detailLanguage||'English',translation=language==='English'?b.description:translationDemos[b.id]?.[language];
    const translationBlock=detailLanguage?`<div class="translation-result"><div class="translation-heading">${language==='English'?'English description':`${escapeHtml(language)} demo translation`}</div><p>${translation?escapeHtml(translation):`A demo translation for ${escapeHtml(language)} is not available for this title. The original description remains available above.`}</p></div>`:'';
    const cover=b.image?`<img src="${escapeHtml(b.image)}" alt="Cover of ${escapeHtml(b.title)}">`:`<div class="cover-fallback cover-2">${escapeHtml(b.title)}</div>`;
    const related=sortedBooks(state.books.filter(book=>book.id!==b.id&&(book.category===b.category||book.author===b.author))).slice(0,3);
    return `<a class="text-link detail-back" href="#search">← Back to catalog</a><section class="book-detail-layout"><div class="detail-cover book-cover">${cover}</div><div class="book-detail-copy"><div class="eyebrow">SMARTLIB SAMPLE RECORD · ${escapeHtml(b.country||'Global')}</div><h1 class="page-title">${escapeHtml(b.title)}</h1><p class="page-subtitle">by <button class="inline-link" data-action="author-search" data-author="${escapeHtml(b.author)}">${escapeHtml(b.author)}</button> · ${escapeHtml(b.year||'Year unknown')} · ${escapeHtml(b.language||'English')}</p><div class="detail-description"><strong>About this book</strong><p>${escapeHtml(b.description||'Description not available in this demo.')}</p><small>Book description is catalogue metadata; full book text is not included.</small></div><div class="detail-facts"><span><strong>ISBN</strong>${escapeHtml(b.isbn||'Not listed')}</span><span><strong>Publisher</strong>${escapeHtml(b.publisher||'Not listed')}</span><span><strong>Publication date</strong>${escapeHtml(b.year||'Not listed')}</span><span><strong>Pages</strong>${escapeHtml(b.pages||'Not listed')}</span><span><strong>Rating & reviews</strong>${b.rating?`★ ${escapeHtml(b.rating)} · ${escapeHtml(b.reviewCount||0)} reviews`:'No verified rating or reviews'}</span><span><strong>Category</strong><a href="#category/${encodeURIComponent(categorySlug(b.category))}">${escapeHtml(b.category)}</a></span><span><strong>Country / language</strong>${escapeHtml(b.country||'Not listed')} · ${escapeHtml(b.language||'Not listed')}</span><span><strong>Formats</strong>${escapeHtml((b.formats||['Physical Book']).join(', '))} · ${escapeHtml(b.access||'Library access')}</span></div><div class="translation-controls"><label for="translation-language">Translate description</label><div><select id="translation-language">${['English','Tamil','Hindi','Telugu','Malayalam','Kannada','French','Spanish','Arabic','Chinese','Japanese'].map(item=>`<option ${item===language?'selected':''}>${item}</option>`).join('')}</select><button class="btn btn-light btn-sm" data-action="translate" data-id="${escapeHtml(b.id)}">Translate</button></div></div>${translationBlock}<div class="detail-location"><strong>${b.available?'Sample physical copy listed':'Sample physical copy currently unavailable'} · ${escapeHtml(b.library)}</strong><p>Floor ${escapeHtml(b.floor)} · Rack ${escapeHtml(b.rack)} · Row ${escapeHtml(b.row)} · Shelf ${escapeHtml(b.shelf)}</p><span>Sample demo inventory only. Online access is not implied by this record.</span></div><div class="detail-actions">${b.available?`<button class="btn btn-primary" data-action="reserve" data-id="${escapeHtml(b.id)}">Reserve book</button>`:`<button class="btn btn-outline" data-action="notify-available" data-id="${escapeHtml(b.id)}">Notify me when available</button>`}<a class="btn btn-outline" href="#scan">Scan or translate a page</a></div></div></section>${related.length?`<div class="section-heading"><div><h2>Related books</h2><p>More from ${escapeHtml(b.category)}</p></div></div><div class="book-grid">${related.map(bookCard).join('')}</div>`:''}`;
  }
  function openModal(html) { const layer=document.getElementById('modal-layer');layer.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${html}</div>`;layer.classList.add('open'); }
  function closeModal() { const layer=document.getElementById('modal-layer');layer.classList.remove('open');layer.innerHTML=''; }
  function showExternalBook(index) {
    const book=externalBooks[index];if(!book)return;
    const infoLink=safeWebUrl(book.infoLink,'https://books.google.com/');
    openModal(`<div class="modal-header"><h2>Google Books catalogue record</h2><button class="modal-close" data-action="close-modal" aria-label="Close">×</button></div><h3 style="font:700 16px Manrope,sans-serif">${escapeHtml(book.title)}</h3><p class="page-subtitle">by ${escapeHtml(book.author||'Author not listed')}</p><p style="font-size:11px;line-height:1.6;color:#6b748c">${escapeHtml(book.description||'No description provided by Google Books.')}</p><div class="detail-facts"><span><strong>ISBN</strong>${escapeHtml(book.isbn||'Not listed')}</span><span><strong>Publisher</strong>${escapeHtml(book.publisher)}</span><span><strong>Publication date</strong>${escapeHtml(book.year||'Not listed')}</span><span><strong>Pages</strong>${escapeHtml(book.pages||'Not listed')}</span><span><strong>Language</strong>${escapeHtml(book.language||'Not listed')}</span><span><strong>Categories</strong>${escapeHtml(book.categories||'Not listed')}</span><span><strong>Rating</strong>${book.rating?`★ ${escapeHtml(book.rating)} · ${escapeHtml(book.reviewCount)} reviews`:'No rating supplied by catalogue'}</span><span><strong>Digital access metadata</strong>${book.ebook?`E-book format listed · ${book.free?'Public domain':'access terms vary'}`:'No e-book format listed'}</span></div><div class="inline-notice">External bibliographic record only. SmartLib has not verified physical holdings, local availability, or lending rights.</div><div class="modal-actions"><a class="btn btn-primary" href="${escapeHtml(infoLink)}" target="_blank" rel="noopener">Open Google Books ↗</a><button class="btn btn-outline" data-action="close-modal">Close</button></div>`);
  }
  function bookForm(book={}) {
    const options=state.libraries.map(l=>`<option ${book.library===l.name?'selected':''}>${escapeHtml(l.name)}</option>`).join('');
    openModal(`<div class="modal-header"><h2>${book.id?'Edit book':'Add a book'}</h2><button class="modal-close" data-action="close-modal" aria-label="Close">×</button></div><form id="book-form" data-id="${escapeHtml(book.id||'')}"><div class="field"><label>Book title</label><input name="title" required maxlength="120" value="${escapeHtml(book.title||'')}"></div><div class="field"><label>Author</label><input name="author" required maxlength="100" value="${escapeHtml(book.author||'')}"></div><div class="field"><label>Description</label><textarea name="description" rows="3" maxlength="500">${escapeHtml(book.description||'')}</textarea></div><div class="field"><label>Category</label><input name="category" required maxlength="70" value="${escapeHtml(book.category||'')}" placeholder="e.g. Fiction"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="field"><label>Country</label><input name="country" maxlength="60" value="${escapeHtml(book.country||'')}"></div><div class="field"><label>Language</label><input name="language" maxlength="40" value="${escapeHtml(book.language||'English')}"></div><div class="field"><label>Publication year</label><input name="year" type="number" min="-500" max="2100" value="${escapeHtml(book.year||'')}"></div><div class="field"><label>ISBN</label><input name="isbn" maxlength="20" value="${escapeHtml(book.isbn||'')}"></div><div class="field"><label>Publisher</label><input name="publisher" maxlength="100" value="${escapeHtml(book.publisher||'')}"></div><div class="field"><label>Pages (optional)</label><input name="pages" type="number" min="1" value="${escapeHtml(book.pages||'')}"></div><div class="field"><label>Genre</label><input name="genre" maxlength="60" value="${escapeHtml(book.genre||book.category||'')}"></div><div class="field"><label>Format</label><select name="format">${['Physical Book','E-book','Audiobook'].map(format=>`<option ${((book.formats||['Physical Book']).includes(format)?format===(book.formats||['Physical Book'])[0]:false)?'selected':''}>${format}</option>`).join('')}</select></div></div><div class="field"><label>Access price class</label><select name="access">${['Library access','Free','Paid'].map(access=>`<option ${access===(book.access||'Library access')?'selected':''}>${access}</option>`).join('')}</select><span class="field-hint">Only use Free or Paid for verified digital-access terms.</span></div><div class="field"><label>Cover image URL (optional)</label><input name="image" type="url" value="${escapeHtml(book.image||'')}"></div><div class="field"><label>Library</label><select name="library" required>${options||'<option>Greenfield Campus Library</option>'}</select></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px"><div class="field"><label>Floor</label><input name="floor" required value="${escapeHtml(book.floor||'1')}"></div><div class="field"><label>Rack</label><input name="rack" required value="${escapeHtml(book.rack||'A1')}"></div><div class="field"><label>Row</label><input name="row" required value="${escapeHtml(book.row||'01')}"></div><div class="field"><label>Shelf</label><input name="shelf" required value="${escapeHtml(book.shelf||'01')}"></div></div><div class="field"><label style="display:flex;align-items:center;gap:8px"><input name="available" type="checkbox" style="width:auto" ${book.available===false?'':'checked'}> Available to reserve</label></div><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Save book</button></div></form>`);
  }
  function categoryForm(category,index=-1) {
    const color=categoryColor(category,index<0?categoriesList().length:index);
    openModal(`<div class="modal-header"><h2>${index<0?'Add a category':'Edit category'}</h2><button class="modal-close" data-action="close-modal" aria-label="Close">×</button></div><form id="category-form" data-index="${index}"><div class="field"><label>Category name</label><input name="name" required maxlength="70" value="${escapeHtml(category?.[0]||'')}"></div><div class="field"><label>Subcategories (comma separated)</label><input name="subcategories" required maxlength="180" value="${escapeHtml(category?.[1]||'')}"></div><div class="field"><label for="category-color">Design colour</label><input id="category-color" name="color" type="color" value="${color}" aria-label="Choose category colour"></div><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Save category</button></div></form>`);
  }
  function authorForm(author={}) {
    openModal(`<div class="modal-header"><h2>${author.name?'Edit author profile':'Add author profile'}</h2><button class="modal-close" data-action="close-modal" aria-label="Close">×</button></div><form id="author-form" data-original-name="${escapeHtml(author.name||'')}"><div class="field"><label>Author name</label><input name="name" required maxlength="100" value="${escapeHtml(author.name||'')}"></div><div class="field"><label>Country (verified profile detail)</label><input name="country" maxlength="80" value="${escapeHtml(author.country||'')}"></div><div class="field"><label>Biography</label><textarea name="bio" rows="4" maxlength="700">${escapeHtml(author.bio||'')}</textarea></div><div class="field"><label>Portrait URL (optional)</label><input name="photo" type="url" value="${escapeHtml(author.photo||'')}"></div><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Save profile</button></div></form>`);
  }
  function libraryForm(library={}) {
    openModal(`<div class="modal-header"><h2>${library.id?'Edit library':'Add a library'}</h2><button class="modal-close" data-action="close-modal" aria-label="Close">×</button></div><form id="library-form" data-id="${escapeHtml(library.id||'')}"><div class="field"><label>Library name</label><input name="name" required maxlength="100" value="${escapeHtml(library.name||'')}"></div><div class="field"><label>Address</label><input name="address" required maxlength="180" value="${escapeHtml(library.address||'')}"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="field"><label>Latitude</label><input name="lat" type="number" step="any" min="-90" max="90" required value="${escapeHtml(library.lat??'')}"></div><div class="field"><label>Longitude</label><input name="lng" type="number" step="any" min="-180" max="180" required value="${escapeHtml(library.lng??'')}"></div></div><p class="field-hint">Coordinates are used to show this library on the map.</p><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">${library.id?'Save changes':'Add library'}</button></div></form>`);
  }
  async function register(form) {
    const data=new FormData(form),name=String(data.get('name')).trim(),email=String(data.get('email')).trim().toLowerCase(),password=String(data.get('password'));
    if(password!==String(data.get('confirmPassword'))){toast('The passwords do not match.',true);return;}
    const interests=String(data.get('interests')||'').split(',').map(value=>value.trim()).filter(Boolean);
    try {
      const result=await apiRequest('/api/register',{method:'POST',body:JSON.stringify({name,email,phone:String(data.get('phone')||''),course:String(data.get('course')||''),interests,password})});
      await refreshState();routeTo('dashboard');toast(`Welcome to SmartLib! Your Student ID is ${result.studentId}.`);
    } catch(error) { toast(error.message||'Your account could not be created.',true); }
  }
  async function login(form,admin=false) {
    const data=new FormData(form),identity=String(data.get('identity')).trim(),password=String(data.get('password'));
    try {
      await apiRequest('/api/login',{method:'POST',body:JSON.stringify({identity,password,admin})});
      await refreshState();routeTo(admin?'admin':'dashboard');
      toast(admin?'Welcome to your library dashboard.':`Welcome back, ${user()?.name.split(' ')[0]||'reader'}!`);
    } catch(error) { toast(error.message||'Sign-in failed.',true); }
  }
  async function cancelReservation(id) {
    try {
      await apiRequest(`/api/reservations/${encodeURIComponent(id)}`,{method:'DELETE'});
      await refreshState();render();toast('Reservation cancelled.');
    } catch(error) { toast(error.message||'The reservation could not be cancelled.',true); }
  }
  async function markCollected(id) {
    try {
      await apiRequest(`/api/reservations/${encodeURIComponent(id)}/collect`,{method:'PATCH'});
      await refreshState();render();toast('Book marked as collected. A return reminder was sent to the student.');
    } catch(error) { toast(error.message||'Could not update this reservation.',true); }
  }
  async function markReturned(id) {
    try {
      const result=await apiRequest(`/api/reservations/${encodeURIComponent(id)}/return`,{method:'PATCH'});
      await refreshState();render();
      toast(result.fineAmount?`Book returned. Overdue fine: ₹${result.fineAmount}.`:'Book returned successfully.');
    } catch(error) { toast(error.message||'Could not record this return.',true); }
  }
  async function recordActivity(type,value) {
    if(!user())return;
    try { await apiRequest('/api/activity',{method:'POST',body:JSON.stringify({type,value})});await refreshState(); }
    catch(error) { console.error('Could not save reading activity:',error); }
  }
  async function toggleFavorite(id) {
    if(!user()){toast('Sign in to save favorite books.');routeTo('login');return;}
    const removing=(state.favorites||[]).includes(id);
    try {
      await apiRequest(removing?`/api/favorites/${encodeURIComponent(id)}`:'/api/favorites',{
        method:removing?'DELETE':'POST',
        ...(removing?{}:{body:JSON.stringify({bookId:id})})
      });
      await refreshState();render();toast(removing?'Removed from favorites.':'Added to favorites.');
    } catch(error) { toast(error.message||'Could not update your favorites.',true); }
  }
  async function signOut() {
    try { await apiRequest('/api/logout',{method:'POST'});await refreshState();routeTo('home');toast('You have been signed out.'); }
    catch(error) { toast(error.message||'Could not sign out.',true); }
  }
  async function removeStudent(id) {
    try { await apiRequest(`/api/students/${encodeURIComponent(id)}`,{method:'DELETE'});await refreshState();render();toast('Student account deactivated; reservation history was kept.'); }
    catch(error) { toast(error.message||'Could not remove this student.',true); }
  }
  function startupCatalog() {
    const defaults=freshState();
    try {
      const saved=JSON.parse(localStorage.getItem('smartlib.v1')||'null');
      if(!saved)return {books:defaults.books,libraries:defaults.libraries,categories:defaults.categories,authors:defaults.authors};
      const savedBooks=Array.isArray(saved.books)?saved.books:defaults.books;
      const books=savedBooks.map(book=>({...defaults.books.find(initial=>initial.id===book.id),...book}));
      if(saved.catalogVersion!==4)books.push(...defaults.books.filter(book=>!savedBooks.some(savedBook=>savedBook.id===book.id)));
      const categories=Array.isArray(saved.categories)?saved.categories:defaults.categories;
      const authors=Array.isArray(saved.authors)?saved.authors:defaults.authors;
      return {
        books,
        libraries:Array.isArray(saved.libraries)?saved.libraries:defaults.libraries,
        categories:[...categories,...(saved.catalogVersion===4?[]:defaults.categories.filter(item=>!categories.some(savedItem=>savedItem[0]===item[0])))],
        authors:[...authors,...(saved.catalogVersion===4?[]:defaults.authors.filter(item=>!authors.some(savedItem=>savedItem.name===item.name)))]
      };
    } catch(error) {
      console.error('Could not read the previous browser catalog:',error);
      return {books:defaults.books,libraries:defaults.libraries,categories:defaults.categories,authors:defaults.authors};
    }
  }
  function distanceKm(lat1,lon1,lat2,lon2) {
    const rad=n=>n*Math.PI/180,R=6371,dLat=rad(lat2-lat1),dLon=rad(lon2-lon1);
    const a=Math.sin(dLat/2)**2+Math.cos(rad(lat1))*Math.cos(rad(lat2))*Math.sin(dLon/2)**2;
    return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
  }
  function renderMap() {
    const container=document.getElementById('map-container');if(!container||!window.L)return;
    if(leafletMap){leafletMap.remove();leafletMap=null;}
    container.innerHTML='';
    const center=userPosition?[userPosition.lat,userPosition.lng]:(state.libraries.length?[state.libraries[0].lat,state.libraries[0].lng]:[0,0]);
    leafletMap=L.map(container).setView(center,userPosition?13:12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(leafletMap);
    state.libraries.forEach(lib=>L.marker([lib.lat,lib.lng]).addTo(leafletMap).bindPopup(`<div class="map-popup"><strong>${escapeHtml(lib.name)}</strong><br>${escapeHtml(lib.address)}<br><a target="_blank" rel="noopener" href="https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${userPosition?`${userPosition.lat}%2C${userPosition.lng}%3B`:''}${lib.lat}%2C${lib.lng}">Get directions ↗</a></div>`));
    if(userPosition)L.circleMarker([userPosition.lat,userPosition.lng],{radius:8,color:'#226b58',fillColor:'#d8ef91',fillOpacity:.9}).addTo(leafletMap).bindPopup('Your location');
    if(userPosition&&state.libraries.length){const points=state.libraries.map(l=>[l.lat,l.lng]);points.push(center);leafletMap.fitBounds(points,{padding:[35,35],maxZoom:14});}
    setTimeout(()=>leafletMap?.invalidateSize(),100);
  }
  function locate() {
    const error=document.getElementById('map-error');
    if(!navigator.geolocation){if(error)error.innerHTML='<div class="map-error">Location is not supported by this browser. You can still browse all listed libraries.</div>';return;}
    if(error)error.innerHTML='';
    navigator.geolocation.getCurrentPosition(position=>{userPosition={lat:position.coords.latitude,lng:position.coords.longitude};render();renderMap();toast('Nearby libraries are sorted by distance.');},err=>{const message=err.code===1?'Location permission was denied. Allow location access in your browser settings to see distances.':'We could not get your location right now. Please try again.';const node=document.getElementById('map-error');if(node)node.innerHTML=`<div class="map-error">${escapeHtml(message)}</div>`;},{enableHighAccuracy:false,timeout:10000,maximumAge:300000});
  }
  async function copyText(value) {
    if(!value){toast('There is no text to copy.',true);return;}
    try { await navigator.clipboard.writeText(value);toast('Text copied to clipboard.'); }
    catch(error) { toast('Clipboard access is unavailable in this browser context.',true); }
  }
  function downloadText(value,name) {
    if(!value){toast('There is no text to download.',true);return;}
    const url=URL.createObjectURL(new Blob([value],{type:'text/plain;charset=utf-8'})),link=document.createElement('a');
    link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  document.addEventListener('click',async event=>{
    const link=event.target.closest('a[data-route]');if(link){return;}
    const action=event.target.closest('[data-action]');if(!action)return;
    const {action:kind,id}=action.dataset;
    if(kind==='toggle-password'){
      const input=document.getElementById(action.dataset.target);
      if(!input)return;
      const show=input.type==='password';
      input.type=show?'text':'password';
      action.textContent=show?'Hide':'Show';
      action.setAttribute('aria-label',`${show?'Hide':'Show'} password`);
      action.setAttribute('aria-pressed',String(show));
    }
    else if(kind==='reserve'){closeModal();reserveBook(id);}
    else if(kind==='favorite-toggle')toggleFavorite(id);
    else if(kind==='details'){detailLanguage='';recordActivity('book_view',id);routeTo(`book/${encodeURIComponent(id)}`);}
    else if(kind==='translate'){detailLanguage=document.getElementById('translation-language')?.value||'English';render();}
    else if(kind==='notify-available')watchAvailability(id);
    else if(kind==='search'){searchTerm=document.getElementById('book-search')?.value||'';if(searchTerm.trim()){recentSearches=[searchTerm.trim(),...recentSearches.filter(term=>term.toLowerCase()!==searchTerm.trim().toLowerCase())].slice(0,5);recordActivity('search',searchTerm.trim());}render();}
    else if(kind==='use-search'){searchTerm=action.dataset.term||'';selectedLetter='';render();}
    else if(kind==='google-books')searchGoogleBooks();
    else if(kind==='google-author')searchGoogleBooks(`inauthor:${authorTerm}`);
    else if(kind==='world-catalog')searchGoogleBooks('world literature');
    else if(kind==='load-more-world')searchGoogleBooks(externalQuery,externalStartIndex,true);
    else if(kind==='external-details')showExternalBook(Number(action.dataset.index));
    else if(kind==='alphabet'){selectedLetter=action.dataset.letter;searchTerm='';externalBooks=[];externalStatus='';render();}
    else if(kind==='alphabet-clear'){selectedLetter='';render();}
    else if(kind==='author-search'||kind==='author-select'){authorTerm=action.dataset.author||'';authorYear='';authorCategory='All categories';authorLanguage='All languages';externalBooks=[];externalStatus='';routeTo('authors');if(currentRoute==='authors')render();}
    else if(kind==='author-submit'){authorTerm=document.getElementById('author-search')?.value.trim()||'';externalBooks=[];externalStatus='';render();}
    else if(kind==='scan-pages')recognizePages();
    else if(kind==='generate-explainer'){
      explainerText=document.getElementById('explainer-text')?.value.trim()||'';
      explainerLanguage=document.getElementById('explainer-language')?.value||explainerLanguage;
      explainerMode=document.getElementById('explainer-mode')?.value||explainerMode;
      explainerDuration=document.getElementById('explainer-duration')?.value||explainerDuration;
      if(!explainerText){toast('Paste or scan text before generating the explanation.',true);return;}
      explainerGenerated=true;explainerScene=0;render();
      toast('Demo explanation presentation generated.');
    }
    else if(kind==='generate-explainer-video')await generateAndSaveExplainerVideo();
    else if(kind==='use-scan-text'){
      explainerText=scanTranslation||scanResults;
      if(!explainerText.trim()){toast('Recognize or paste text in SmartScan first.',true);return;}
      explainerGenerated=false;render();
    }
    else if(kind==='open-explainer'){
      explainerText=document.getElementById('scan-original')?.value.trim()||scanTranslation||scanResults;
      explainerGenerated=false;
      if(!explainerText){toast('Recognize or enter text before opening the AI studio.',true);return;}
      routeTo('explainer');
    }
    else if(kind==='explainer-prev'||kind==='explainer-next'){
      const demo=generateExplainerDemo(explainerText);
      explainerScene=kind==='explainer-prev'?Math.max(0,explainerScene-1):Math.min(demo.scenes.length-1,explainerScene+1);
      const scene=demo.scenes[explainerScene];
      const sceneElement=document.getElementById('explainer-scene');
      if(sceneElement)sceneElement.innerHTML=`<span>${escapeHtml(scene.title)}</span><strong>${escapeHtml(demo.topic)}</strong><p>${escapeHtml(scene.text)}</p>`;
      const captions=document.getElementById('explainer-captions');
      if(captions)captions.textContent=scene.text;
      const position=document.getElementById('explainer-position');
      if(position)position.textContent=`Scene ${explainerScene+1} of ${demo.scenes.length}`;
    }
    else if(kind==='listen-explainer'){
      if(!explainerText.trim()){toast('Generate an explanation before listening.',true);return;}
      if(!('speechSynthesis' in window)){toast('Text-to-speech is not supported in this browser.',true);return;}
      const demo=generateExplainerDemo(explainerText);
      const utterance=new SpeechSynthesisUtterance(demo.explanation);window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
    }
    else if(kind==='submit-explainer-quiz'){
      const answers=(action.dataset.answer||'').split(',').map(Number);
      let score=0;
      answers.forEach((answer,index)=>{
        const selected=document.querySelector(`input[name="quiz-${index}"]:checked`);
        if(selected&&Number(selected.value)===answer)score++;
      });
      const result=document.getElementById('explainer-quiz-result');
      if(result)result.innerHTML=`<strong>You scored ${score} of ${answers.length}</strong>`;
      toast(`Quiz result: ${score} of ${answers.length}`);
    }
    else if(kind==='open-camera')openCamera();
    else if(kind==='close-camera')closeCamera();
    else if(kind==='capture-camera')captureCameraPage();
    else if(kind==='translate-scan')translateScannedText();
    else if(kind==='analyze-scan'){
      const text=document.getElementById('scan-original')?.value.trim()||scanResults.trim();
      if(!text){toast('Recognize or enter some text before analyzing it.',true);return;}
      scanResults=text;scanAnalysisVisible=true;render();
      document.getElementById('scan-analysis')?.scrollIntoView({behavior:'smooth',block:'center'});
    }
    else if(kind==='reader-source'){scanReaderSource=action.dataset.source==='translation'&&scanTranslation?'translation':'original';updateScanReader();}
    else if(kind==='reader-smaller'){scanReaderFontSize=Math.max(14,scanReaderFontSize-2);document.getElementById('reader-page')?.style.setProperty('--reader-size',`${scanReaderFontSize}px`);}
    else if(kind==='reader-larger'){scanReaderFontSize=Math.min(30,scanReaderFontSize+2);document.getElementById('reader-page')?.style.setProperty('--reader-size',`${scanReaderFontSize}px`);}
    else if(kind==='reader-theme'){scanReaderTheme=scanReaderTheme==='paper'?'night':'paper';const reader=document.getElementById('reader-page');if(reader)reader.className=`reader-page reader-${scanReaderTheme}`;action.textContent=scanReaderTheme==='paper'?'Warm page':'Light page';}
    else if(kind==='reader-listen'){
      const text=scanReaderSource==='translation'&&scanTranslation?scanTranslation:document.getElementById('scan-original')?.value||scanResults;
      if(!text.trim()){toast('Scan or enter some text before listening.',true);return;}
      if(!('speechSynthesis' in window)){toast('Text-to-speech is not supported in this browser.',true);return;}
      const sourceSpeechCodes={eng:'en',tam:'ta-IN',hin:'hi-IN',tel:'te-IN',mal:'ml-IN',kan:'kn-IN',fra:'fr-FR',spa:'es-ES',ara:'ar',chi_sim:'zh-CN',jpn:'ja-JP'};
      const language=scanReaderSource==='translation'?scanTargetLanguage:sourceSpeechCodes[scanSourceLanguage]||'en';
      const utterance=new SpeechSynthesisUtterance(text);utterance.lang=language;window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
    }
    else if(kind==='detect-language'){
      const text=document.getElementById('scan-original')?.value||'';
      if(!text.trim()){toast('Recognize or enter text before detecting its language.',true);return;}
      const detected=detectLanguageCode(text);scanSourceLanguage=detected.code;scanStatus=`Detected ${detected.code.toUpperCase()} (${detected.method}); verify the selection.`;render();
    }
    else if(kind==='copy-original')copyText(document.getElementById('scan-original')?.value||scanResults);
    else if(kind==='copy-translation')copyText(scanTranslation);
    else if(kind==='download-original')downloadText(document.getElementById('scan-original')?.value||scanResults,'smartlib-scan-original.txt');
    else if(kind==='download-translation')downloadText(scanTranslation,'smartlib-translation.txt');
    else if(kind==='speak-translation'){
      if(!scanTranslation){toast('Translate some text before listening.',true);return;}
      if(!('speechSynthesis' in window)){toast('Text-to-speech is not supported in this browser.',true);return;}
      const utterance=new SpeechSynthesisUtterance(scanTranslation);utterance.lang=document.getElementById('scan-target-language')?.value||'en';window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
    }
    else if(kind==='clear-search'){searchTerm='';searchCategory='All categories';searchAuthor='All authors';searchCountry='All countries';searchLanguage='All languages';searchYear='';searchPublisher='';searchIsbn='';searchFormat='All formats';searchGenre='All genres';searchAvailability='Any availability';searchAccess='Any access';searchRating='Any rating';selectedLetter='';externalBooks=[];externalStatus='';render();}
    else if(kind==='cancel-booking'||kind==='admin-cancel-booking')cancelReservation(id);
    else if(kind==='mark-collected')markCollected(id);
    else if(kind==='mark-returned')markReturned(id);
    else if(kind==='close-modal')closeModal();
    else if(kind==='open-bookings'){closeModal();routeTo('bookings');}
    else if(kind==='admin-tab'){adminTab=action.dataset.tab;adminFilter='';render();}
    else if(kind==='filter-admin'){adminFilter=document.getElementById('admin-filter')?.value||'';render();}
    else if(kind==='add-admin-item'){if(adminTab==='books')bookForm();else if(adminTab==='libraries')libraryForm();else if(adminTab==='categories')categoryForm();else if(adminTab==='authors')authorForm();}
    else if(kind==='edit-library')libraryForm(state.libraries.find(library=>library.id===id)||{});
    else if(kind==='edit-book')bookForm(bookById(id));
    else if(kind==='edit-category')categoryForm(categoriesList()[Number(action.dataset.index)],Number(action.dataset.index));
    else if(kind==='delete-category'){
      const index=Number(action.dataset.index),category=categoriesList()[index];
      if(!category)return;
      if(state.books.some(book=>book.category===category[0])){toast('Move or remove books in this category before deleting it.',true);return;}
      if(confirm(`Delete the ${category[0]} category?`)){state.categories.splice(index,1);if(await save()){render();toast('Category removed.');}}
    }
    else if(kind==='edit-author')authorForm(authorInfo(action.dataset.author)||{name:action.dataset.author});
    else if(kind==='delete-author'){state.authors=(state.authors||[]).filter(author=>author.name!==action.dataset.author);if(await save()){render();toast('Author profile removed; book records were kept.');}}
    else if(kind==='delete-book'){
      if(state.reservations.some(r=>r.bookId===id&&r.status!=='Cancelled')){toast('This book has an active booking or checkout. Resolve it before deleting the book.',true);return;}
      if(confirm('Delete this book from the catalog?')){state.books=state.books.filter(b=>b.id!==id);if(await save()){render();toast('Book removed from the catalog.');}}
    }
    else if(kind==='delete-student'){if(confirm('Deactivate this student account? Their reservation history will remain.'))removeStudent(id);}
    else if(kind==='delete-library'){if(confirm('Remove this library? Books assigned to it will keep their saved location.')){state.libraries=state.libraries.filter(l=>l.id!==id);if(await save()){render();toast('Library removed.');}}}
    else if(kind==='locate')locate();
    else if(kind==='show-all-map')renderMap();
  });
  document.addEventListener('submit',async event=>{
    if(event.target.id==='register-form'){event.preventDefault();register(event.target);}
    if(event.target.id==='login-form'){event.preventDefault();login(event.target,currentRoute==='admin');}
    if(event.target.id==='profile-form'){
      event.preventDefault();
      const data=new FormData(event.target);
      const interests=String(data.get('interests')||'').split(',').map(value=>value.trim()).filter(Boolean);
      try {
        await apiRequest('/api/profile',{method:'PUT',body:JSON.stringify({name:String(data.get('name')).trim(),email:String(data.get('email')).trim(),phone:String(data.get('phone')).trim(),course:String(data.get('course')||'').trim(),interests})});
        await refreshState();render();toast('Profile updated.');
      } catch(error) { toast(error.message||'Profile could not be updated.',true); }
    }
    if(event.target.id==='book-form'){
      event.preventDefault();const form=event.target,data=new FormData(form),id=form.dataset.id;
      const previous=id?bookById(id):null;
      const book={id:id||`bk-${Date.now()}`,title:String(data.get('title')).trim(),author:String(data.get('author')).trim(),description:String(data.get('description')||'').trim(),category:String(data.get('category')).trim(),country:String(data.get('country')||'').trim(),language:String(data.get('language')||'English').trim(),year:String(data.get('year')||'').trim(),isbn:String(data.get('isbn')||'').trim(),publisher:String(data.get('publisher')||'').trim(),pages:data.get('pages')?Number(data.get('pages')):null,genre:String(data.get('genre')||data.get('category')).trim(),formats:[String(data.get('format')||'Physical Book')],access:String(data.get('access')||'Library access'),rating:previous?.rating||null,reviewCount:previous?.reviewCount||0,image:String(data.get('image')).trim(),library:String(data.get('library')),floor:String(data.get('floor')).trim(),rack:String(data.get('rack')).trim(),row:String(data.get('row')).trim(),shelf:String(data.get('shelf')).trim(),available:data.get('available')==='on',source:'Admin managed record'};
      if(id)state.books=state.books.map(b=>b.id===id?book:b);else state.books.push(book);
      if(previous&&!previous.available&&book.available)notifyAvailability(book);
      if(await save()){closeModal();render();toast(id?'Book details updated.':'Book added to the catalog.');}
    }
    if(event.target.id==='category-form'){
      event.preventDefault();const form=event.target,data=new FormData(form),index=Number(form.dataset.index);
      const name=String(data.get('name')).trim(),subcategories=String(data.get('subcategories')).trim(),color=String(data.get('color')||'');
      if(!/^#[0-9a-f]{6}$/i.test(color)){toast('Choose a valid category colour.',true);return;}
      if(categoriesList().some((category,item)=>item!==index&&category[0].toLocaleLowerCase()===name.toLocaleLowerCase())){toast('A category with this name already exists.',true);return;}
      if(index<0)state.categories.push([name,subcategories,color]);
      else {
        const previousName=state.categories[index][0];
        state.categories[index]=[name,subcategories,color];
        if(previousName!==name)state.books.forEach(book=>{if(book.category===previousName)book.category=name;});
      }
      if(await save()){closeModal();render();toast(index<0?'Category added.':'Category updated.');}
    }
    if(event.target.id==='author-form'){
      event.preventDefault();const form=event.target,data=new FormData(form),originalName=form.dataset.originalName,name=String(data.get('name')).trim();
      const duplicate=(state.authors||[]).some(author=>author.name.toLocaleLowerCase()===name.toLocaleLowerCase()&&author.name!==originalName);
      if(duplicate){toast('An author profile with this name already exists.',true);return;}
      const profile={name,country:String(data.get('country')||'').trim(),bio:String(data.get('bio')||'').trim(),photo:String(data.get('photo')||'').trim()};
      const existingIndex=(state.authors||[]).findIndex(author=>author.name===originalName);
      if(existingIndex<0)state.authors.push(profile);else {
        state.authors[existingIndex]=profile;
        if(originalName&&originalName!==name)state.books.forEach(book=>{if(book.author===originalName)book.author=name;});
      }
      if(await save()){closeModal();render();toast('Author profile saved.');}
    }
    if(event.target.id==='library-form'){
      event.preventDefault();const form=event.target,data=new FormData(form),id=form.dataset.id;
      const previous=id?state.libraries.find(library=>library.id===id):null;
      const library={id:id||`lib-${Date.now()}`,name:String(data.get('name')).trim(),address:String(data.get('address')).trim(),lat:Number(data.get('lat')),lng:Number(data.get('lng'))};
      if(previous){state.libraries=state.libraries.map(item=>item.id===id?library:item);if(previous.name!==library.name)state.books.forEach(book=>{if(book.library===previous.name)book.library=library.name;});}
      else state.libraries.push(library);
      if(await save()){closeModal();render();toast(previous?'Library details updated.':'Library added.');}
    }
  });
  document.addEventListener('input',event=>{
    if(event.target.id==='book-search'){searchTerm=event.target.value;selectedLetter='';externalBooks=[];externalStatus='';const cursor=event.target.selectionStart;render();const input=document.getElementById('book-search');input?.focus();input?.setSelectionRange(cursor,cursor);}
    if(event.target.id==='admin-filter'){adminFilter=event.target.value;const cursor=event.target.selectionStart;render();const input=document.getElementById('admin-filter');input?.focus();input?.setSelectionRange(cursor,cursor);}
    if(event.target.id==='scan-original'){scanResults=event.target.value;scanTranslation='';scanReaderSource='original';const output=document.getElementById('scan-translation');if(output)output.value='';const mode=document.getElementById('translation-mode');if(mode)mode.textContent='Text edited · translate again';updateScanReader();}
  });
  document.addEventListener('change',event=>{
    if(event.target.id==='category-filter')searchCategory=event.target.value;
    if(event.target.id==='author-filter')searchAuthor=event.target.value;
    if(event.target.id==='country-filter')searchCountry=event.target.value;
    if(event.target.id==='language-filter')searchLanguage=event.target.value;
    if(event.target.id==='year-filter')searchYear=event.target.value.trim();
    if(event.target.id==='publisher-filter')searchPublisher=event.target.value;
    if(event.target.id==='isbn-filter')searchIsbn=event.target.value.trim();
    if(event.target.id==='format-filter')searchFormat=event.target.value;
    if(event.target.id==='genre-filter')searchGenre=event.target.value;
    if(event.target.id==='availability-filter')searchAvailability=event.target.value;
    if(event.target.id==='access-filter')searchAccess=event.target.value;
    if(event.target.id==='rating-filter')searchRating=event.target.value;
    if(event.target.id==='author-year-filter')authorYear=event.target.value.trim();
    if(event.target.id==='author-category-filter')authorCategory=event.target.value;
    if(event.target.id==='author-language-filter')authorLanguage=event.target.value;
    if(event.target.id==='scan-source-language')scanSourceLanguage=event.target.value;
    if(event.target.id==='scan-target-language')scanTargetLanguage=event.target.value;
    if(['category-filter','author-filter','country-filter','language-filter','year-filter','publisher-filter','isbn-filter','format-filter','genre-filter','availability-filter','access-filter','rating-filter','author-year-filter','author-category-filter','author-language-filter'].includes(event.target.id))render();
  });
  window.addEventListener('hashchange',render);
  document.getElementById('mobile-menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
  document.getElementById('profile-button').addEventListener('click',()=>{if(state.session)signOut();else routeTo('login');});
  document.getElementById('topbar-account').addEventListener('click',()=>{if(state.session)signOut();else routeTo('login');});
  document.getElementById('notification-button').addEventListener('click',()=>{
    let panel=document.getElementById('notification-panel');
    if(panel){panel.remove();return;}
    const student=user(),notes=student?state.notifications.filter(n=>n.studentId===student.id).slice(0,5):[];
    panel=document.createElement('section');panel.id='notification-panel';panel.className='notification-panel open';
    panel.innerHTML=`<h3>Notifications</h3>${notes.length?notes.map(noteRow).join(''):`<div class="empty-state" style="padding:18px 5px"><strong>${isAdmin()?'Admin updates appear here':'You’re all caught up'}</strong><p>${isAdmin()?'You can manage reservations in the admin dashboard.':'Sign in to receive reservation reminders.'}</p>${!state.session?'<a href="#login" class="text-link">Sign in →</a>':''}</div>`}`;
    document.body.appendChild(panel);
  });
  document.getElementById('modal-layer').addEventListener('click',event=>{if(event.target.id==='modal-layer')closeModal();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeModal();document.getElementById('notification-panel')?.remove();}});
  document.getElementById('current-year').textContent=String(new Date().getFullYear());
  render();
  (async()=>{
    try {
      let legacy=null;
      try { legacy=JSON.parse(localStorage.getItem('smartlib.v1')||'null'); }
      catch(error) { console.warn('Ignoring unreadable legacy browser data:',error); }
      const legacyAccounts=Array.isArray(legacy?.students)?legacy.students.length:0;
      await apiRequest('/api/bootstrap',{method:'POST',body:JSON.stringify(startupCatalog())});
      localStorage.removeItem('smartlib.v1');
      await refreshState();
      render();
      if(legacyAccounts)toast('Your old browser-only accounts were not imported. Please register again to use secure database-backed accounts.',true);
    } catch(error) {
      console.error('Could not connect to the SmartLib server:',error);
      toast(`Could not connect to the database server. Start it with “npm start”. ${error.message}`,true);
    }
  })();
})();
