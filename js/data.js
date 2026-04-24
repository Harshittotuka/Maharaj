/* ==========================================================
   Data Layer
   - Sample/seed data for gallery, locations, events
   - Google Drive & Firebase helpers (ready to wire)
   - Caching via localStorage
   ========================================================== */

// ---------- CONFIG ----------
const CONFIG = {
  USE_DUMMY_MEDIA: true,
  // Replace with real Google API key and folder IDs per category.
  GDRIVE: {
    apiKey: '', // e.g. 'AIzaSy...'
    folders: {
      photos: '',      // Google Drive folder ID containing sub-folders = albums
      videos: '',
      events: '',
      pravachans: '',
    },
  },
  FIREBASE: {
    enabled: false,
    config: {
      apiKey: '',
      authDomain: '',
      databaseURL: '',
      projectId: '',
    },
    // Path in Realtime DB
    path: 'vidyasagar/live',
  },
  GOOGLE_MAPS_EMBED_KEY: '', // optional; fallback uses free embed (no key)
  CACHE_TTL: 10 * 60 * 1000, // 10 minutes
};

// ---------- Tiny cache helper ----------
const Cache = {
  get(key) {
    try {
      const raw = localStorage.getItem('vs-cache:' + key);
      if (!raw) return null;
      const { t, v } = JSON.parse(raw);
      if (Date.now() - t > CONFIG.CACHE_TTL) return null;
      return v;
    } catch { return null; }
  },
  set(key, v) {
    try { localStorage.setItem('vs-cache:' + key, JSON.stringify({ t: Date.now(), v })); }
    catch {}
  },
};

// ---------- SEED / SAMPLE DATA ----------
// Used when APIs are not yet configured so the UI still feels complete.
const SAMPLE = {
  highlights: [
    {
      date: { en: '24 April 2026', hi: '24 अप्रैल 2026' },
      title: {
        en: 'Pravachan at Dongargarh',
        hi: 'डोंगरगढ़ में प्रवचन'
      },
      text: {
        en: 'A profound discourse on the nature of the soul and the path of self-realization.',
        hi: 'आत्मा के स्वरूप एवं आत्म-साक्षात्कार के मार्ग पर गहन प्रवचन।'
      }
    },
    {
      date: { en: '18 April 2026', hi: '18 अप्रैल 2026' },
      title: { en: 'Vihar to Kundalpur', hi: 'कुण्डलपुर विहार' },
      text: {
        en: 'The sangh commenced a seven-day vihar towards the sacred land of Kundalpur.',
        hi: 'संघ ने पावन भूमि कुण्डलपुर की ओर सात दिवसीय विहार प्रारम्भ किया।'
      }
    },
    {
      date: { en: '12 April 2026', hi: '12 अप्रैल 2026' },
      title: { en: 'Mahavir Jayanti Celebrations', hi: 'महावीर जयंती उत्सव' },
      text: {
        en: 'Thousands gathered to receive darshan and blessings on the auspicious occasion.',
        hi: 'पावन अवसर पर हजारों श्रद्धालुओं ने दर्शन एवं आशीर्वाद प्राप्त किया।'
      }
    }
  ],

  locations: [
    {
      id: 'l1', status: 'current',
      name: { en: 'Chandragiri Tirth, Dongargarh', hi: 'चन्द्रगिरि तीर्थ, डोंगरगढ़' },
      city: { en: 'Chhattisgarh, India', hi: 'छत्तीसगढ़, भारत' },
      lat: 21.1877, lng: 80.7504,
      stay: 7, updated: '2026-04-24T09:00:00',
      notes: { en: 'Daily pravachan at 8:00 AM. Darshan timings 5:00 AM – 7:00 PM.',
               hi: 'प्रातः 8:00 बजे प्रवचन। दर्शन समय 5:00 से 19:00 बजे।' }
    },
    {
      id: 'l2', status: 'next',
      name: { en: 'Kundalpur Mandir', hi: 'कुण्डलपुर मन्दिर' },
      city: { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' },
      lat: 23.3672, lng: 79.5500,
      stay: 15, updated: '2026-04-24T09:00:00',
      notes: { en: 'Expected arrival 2 May 2026.', hi: 'संभावित आगमन 2 मई 2026।' }
    },
    {
      id: 'l3', status: 'past',
      name: { en: 'Sanganer, Jaipur', hi: 'सांगानेर, जयपुर' },
      city: { en: 'Rajasthan', hi: 'राजस्थान' },
      lat: 26.8189, lng: 75.7884,
      stay: 12, updated: '2026-03-15T09:00:00',
      notes: { en: 'Held vidhan on 10 March.', hi: '10 मार्च को विधान सम्पन्न।' }
    },
    {
      id: 'l4', status: 'past',
      name: { en: 'Shravanabelagola', hi: 'श्रवणबेलगोला' },
      city: { en: 'Karnataka', hi: 'कर्नाटक' },
      lat: 12.8569, lng: 76.4855,
      stay: 20, updated: '2026-02-20T09:00:00',
      notes: { en: 'Sacred stay at Chandragiri hill.', hi: 'चन्द्रगिरि पर्वत पर पावन ठहराव।' }
    },
    {
      id: 'l5', status: 'past',
      name: { en: 'Mahavirji Tirth', hi: 'महावीरजी तीर्थ' },
      city: { en: 'Rajasthan', hi: 'राजस्थान' },
      lat: 26.8872, lng: 77.0333,
      stay: 10, updated: '2026-01-18T09:00:00',
      notes: { en: 'Discourse series on Samayasara.', hi: 'समयसार पर प्रवचन श्रृंखला।' }
    }
  ],

  events: [
    {
      id: 'e1', status: 'upcoming',
      date: '2026-05-02',
      title: { en: 'Kundalpur Pratishtha Mahotsav', hi: 'कुण्डलपुर प्रतिष्ठा महोत्सव' },
      location: { en: 'Kundalpur, MP', hi: 'कुण्डलपुर, मध्य प्रदेश' },
      desc: { en: 'Grand consecration ceremony with abhishek, vidhan and pravachan.',
              hi: 'भव्य प्रतिष्ठा समारोह — अभिषेक, विधान एवं प्रवचन।' }
    },
    {
      id: 'e2', status: 'upcoming',
      date: '2026-05-20',
      title: { en: 'Nirvana Laddu Vitran', hi: 'निर्वाण लड्डू वितरण' },
      location: { en: 'Kundalpur', hi: 'कुण्डलपुर' },
      desc: { en: 'Traditional distribution with sangh members and devotees.',
              hi: 'संघ एवं श्रद्धालुओं के साथ पारम्परिक वितरण।' }
    },
    {
      id: 'e3', status: 'live',
      date: '2026-04-24',
      title: { en: 'Daily Pravachan — Dongargarh', hi: 'दैनिक प्रवचन — डोंगरगढ़' },
      location: { en: 'Chandragiri Tirth', hi: 'चन्द्रगिरि तीर्थ' },
      desc: { en: 'Morning pravachan series on Moksha Marg.',
              hi: 'मोक्ष मार्ग पर प्रातःकालीन प्रवचन श्रृंखला।' }
    },
    {
      id: 'e4', status: 'past',
      date: '2026-04-12',
      title: { en: 'Mahavir Jayanti', hi: 'महावीर जयंती' },
      location: { en: 'Sanganer', hi: 'सांगानेर' },
      desc: { en: 'Auspicious celebration of the birth of Bhagwan Mahavir.',
              hi: 'भगवान महावीर के जन्म का पावन उत्सव।' }
    },
    {
      id: 'e5', status: 'past',
      date: '2026-03-10',
      title: { en: 'Panchkalyanak Vidhan', hi: 'पंचकल्याणक विधान' },
      location: { en: 'Jaipur', hi: 'जयपुर' },
      desc: { en: 'Five-day ceremonial vidhan attended by thousands.',
              hi: 'पाँच दिवसीय विधान — हजारों की सहभागिता।' }
    },
    {
      id: 'e6', status: 'past',
      date: '2025-12-20',
      title: { en: 'Sanyam Diwas', hi: 'संयम दिवस' },
      location: { en: 'Shravanabelagola', hi: 'श्रवणबेलगोला' },
      desc: { en: 'Anniversary of acharya diksha, observed with reverence.',
              hi: 'आचार्य दीक्षा की वर्षगाँठ — श्रद्धापूर्वक मनाई गई।' }
    }
  ],

  albums: [
    {
      id: 'a1', category: 'photos',
      title: { en: 'Sacred Darshan', hi: 'पावन दर्शन' },
      cover: 'assets/placeholders/photo-1.svg',
      items: [
        'assets/placeholders/photo-1.svg',
        'assets/placeholders/photo-2.svg',
        'assets/placeholders/photo-3.svg',
        'assets/placeholders/photo-1.svg',
      ]
    },
    {
      id: 'a2', category: 'photos',
      title: { en: 'Vihar Moments', hi: 'विहार के क्षण' },
      cover: 'assets/placeholders/photo-2.svg',
      items: [
        'assets/placeholders/photo-2.svg',
        'assets/placeholders/photo-3.svg',
        'assets/placeholders/photo-1.svg',
      ]
    },
    {
      id: 'a3', category: 'videos',
      title: { en: 'Pravachan Highlights', hi: 'प्रवचन के मुख्य अंश' },
      cover: 'assets/placeholders/video-1.svg',
      items: [
        'assets/placeholders/video-1.svg',
        'assets/placeholders/photo-2.svg',
      ]
    },
    {
      id: 'a4', category: 'events',
      title: { en: 'Mahavir Jayanti 2026', hi: 'महावीर जयंती 2026' },
      cover: 'assets/placeholders/event-1.svg',
      items: [
        'assets/placeholders/event-1.svg',
        'assets/placeholders/photo-1.svg',
      ]
    },
    {
      id: 'a5', category: 'events',
      title: { en: 'Panchkalyanak Pratishtha', hi: 'पंचकल्याणक प्रतिष्ठा' },
      cover: 'assets/placeholders/event-1.svg',
      items: [
        'assets/placeholders/event-1.svg',
        'assets/placeholders/photo-3.svg',
      ]
    },
    {
      id: 'a6', category: 'pravachans',
      title: { en: 'Moksha Marg Series', hi: 'मोक्ष मार्ग श्रृंखला' },
      cover: 'assets/placeholders/pravachan-1.svg',
      items: [
        'assets/placeholders/pravachan-1.svg',
        'assets/placeholders/photo-2.svg',
      ]
    },
    {
      id: 'a7', category: 'pravachans',
      title: { en: 'Samayasara Chintan', hi: 'समयसार चिंतन' },
      cover: 'assets/placeholders/pravachan-1.svg',
      items: [
        'assets/placeholders/pravachan-1.svg',
        'assets/placeholders/photo-1.svg',
      ]
    }
  ],

  books: [
    { en: 'Mookmati Mahakavya', hi: 'मूकमाटी महाकाव्य', meta: { en: 'Epic poem, 1988', hi: 'महाकाव्य, 1988' } },
    { en: 'Niranjan Shatak', hi: 'निरंजन शतक', meta: { en: 'Devotional verses', hi: 'भक्ति पद' } },
    { en: 'Bharat Ko Sambodhan', hi: 'भारत को सम्बोधन', meta: { en: 'Discourses on culture', hi: 'संस्कृति पर प्रवचन' } },
    { en: 'Tattvarthasutra Commentary', hi: 'तत्त्वार्थसूत्र टीका', meta: { en: 'Scriptural commentary', hi: 'शास्त्रीय टीका' } },
    { en: 'Daya Kalyanakari', hi: 'दया कल्याणकारी', meta: { en: 'On compassion', hi: 'करुणा पर' } },
    { en: 'Samaysar Anushilan', hi: 'समयसार अनुशीलन', meta: { en: 'Study & reflection', hi: 'अध्ययन एवं चिन्तन' } }
  ],

  lifeJourney: [
    { year: '1946', t: { en: 'Birth in Sadalga', hi: 'सदलगा में जन्म' },
      d: { en: 'Born as Vidyadhar on 10 October in Sadalga village, Karnataka.',
           hi: '10 अक्टूबर को कर्नाटक के सदलगा ग्राम में विद्याधर के रूप में जन्म।' } },
    { year: '1967', t: { en: 'Kshullak Diksha', hi: 'क्षुल्लक दीक्षा' },
      d: { en: 'Received kshullak diksha under Acharya Jnanasagar Ji.',
           hi: 'आचार्य ज्ञानसागर जी से क्षुल्लक दीक्षा प्राप्त की।' } },
    { year: '1968', t: { en: 'Muni Diksha', hi: 'मुनि दीक्षा' },
      d: { en: 'Accepted full muni diksha in Ajmer at the age of 21.',
           hi: 'अजमेर में 21 वर्ष की आयु में मुनि दीक्षा स्वीकार।' } },
    { year: '1972', t: { en: 'Acharya Pad', hi: 'आचार्य पद' },
      d: { en: 'Anointed as Acharya by Acharya Jnanasagar Ji.',
           hi: 'आचार्य ज्ञानसागर जी द्वारा आचार्य पद पर प्रतिष्ठित।' } },
    { year: '1988', t: { en: 'Mookmati Mahakavya', hi: 'मूकमाटी महाकाव्य' },
      d: { en: 'Composition of the celebrated epic poem Mookmati.',
           hi: 'प्रसिद्ध महाकाव्य मूकमाटी की रचना।' } },
    { year: '2024', t: { en: 'Samadhi Maran', hi: 'समाधि मरण' },
      d: { en: 'Attained samadhi at Chandragiri, Dongargarh on 18 February.',
           hi: '18 फरवरी को डोंगरगढ़, चन्द्रगिरि में समाधि।' } }
  ],

  portfolioStats: [
    { num: '50+', label: { en: 'Years of Sadhana', hi: 'साधना के वर्ष' }, icon: '☸' },
    { num: '30+', label: { en: 'Published Works', hi: 'प्रकाशित कृतियाँ' }, icon: '✍' },
    { num: '1000+', label: { en: 'Pravachans', hi: 'प्रवचन' }, icon: '🕉' },
    { num: '75,000+ km', label: { en: 'Pad Vihar', hi: 'पाद विहार' }, icon: '☙' }
  ]
};

const DUMMY_MEDIA = {
  photos: [
    'assets/placeholders/photo-1.svg',
    'assets/placeholders/photo-2.svg',
    'assets/placeholders/photo-3.svg',
  ],
  videos: [
    'assets/placeholders/video-1.svg',
    'assets/placeholders/photo-2.svg',
  ],
  events: [
    'assets/placeholders/event-1.svg',
    'assets/placeholders/photo-1.svg',
  ],
  pravachans: [
    'assets/placeholders/pravachan-1.svg',
    'assets/placeholders/photo-3.svg',
  ],
};

function pickDummyAsset(category, index) {
  const pool = DUMMY_MEDIA[category] || DUMMY_MEDIA.photos;
  return pool[index % pool.length];
}

function applyDummyMedia() {
  if (!CONFIG.USE_DUMMY_MEDIA) return;
  SAMPLE.albums = SAMPLE.albums.map((album, albumIndex) => {
    const items = album.items.map((item, idx) => {
      if (typeof item === 'string') return pickDummyAsset(album.category, idx);
      return pickDummyAsset(album.category, idx);
    });
    return {
      ...album,
      cover: pickDummyAsset(album.category, albumIndex),
      items,
    };
  });
}

applyDummyMedia();

// ---------- Google Drive API wrapper ----------
// Folder convention:
//   category folder → contains album sub-folders → each album contains images/videos
async function fetchDriveAlbums(category) {
  const cached = Cache.get('albums:' + category);
  if (cached) return cached;

  const folderId = CONFIG.GDRIVE.folders[category];
  const apiKey = CONFIG.GDRIVE.apiKey;
  if (!folderId || !apiKey) return null;

  try {
    const albumsRes = await fetch(
      `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+mimeType='application/vnd.google-apps.folder'&key=${apiKey}&fields=files(id,name)`
    );
    const albumsJson = await albumsRes.json();
    const albums = await Promise.all(
      (albumsJson.files || []).map(async (folder) => {
        const itemsRes = await fetch(
          `https://www.googleapis.com/drive/v3/files?q='${folder.id}'+in+parents&key=${apiKey}&fields=files(id,name,mimeType,thumbnailLink)`
        );
        const itemsJson = await itemsRes.json();
        const items = (itemsJson.files || []).map((f) => {
          const isVideo = /video/.test(f.mimeType);
          const url = `https://drive.google.com/uc?export=view&id=${f.id}`;
          return isVideo
            ? { type: 'video', src: `https://drive.google.com/file/d/${f.id}/preview`, poster: f.thumbnailLink }
            : url;
        });
        return {
          id: folder.id,
          category,
          title: { en: folder.name, hi: folder.name },
          cover: items[0] && typeof items[0] === 'string' ? items[0] : (items[0]?.poster || ''),
          items,
        };
      })
    );
    Cache.set('albums:' + category, albums);
    return albums;
  } catch (e) {
    console.warn('Drive fetch failed:', e);
    return null;
  }
}

async function loadAllAlbums() {
  if (CONFIG.USE_DUMMY_MEDIA) {
    return SAMPLE.albums;
  }
  const cats = ['photos', 'videos', 'events', 'pravachans'];
  const out = [];
  for (const c of cats) {
    const fetched = await fetchDriveAlbums(c);
    if (fetched && fetched.length) out.push(...fetched);
    else out.push(...SAMPLE.albums.filter((a) => a.category === c));
  }
  return out;
}

// ---------- Firebase live location wrapper ----------
async function subscribeLiveLocation(onUpdate) {
  if (!CONFIG.FIREBASE.enabled) {
    // simulate a periodic update with sample current
    const current = SAMPLE.locations.find((l) => l.status === 'current');
    onUpdate(current);
    return () => {};
  }
  try {
    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js');
    const { getDatabase, ref, onValue } = await import('https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js');
    const app = initializeApp(CONFIG.FIREBASE.config);
    const db = getDatabase(app);
    const r = ref(db, CONFIG.FIREBASE.path);
    const unsub = onValue(r, (snap) => onUpdate(snap.val()));
    return unsub;
  } catch (e) {
    console.warn('Firebase init failed:', e);
  }
}

// ---------- Admin persistence (localStorage-backed) ----------
const Store = {
  key(kind) { return 'vs-store:' + kind; },
  read(kind, fallback = []) {
    try {
      const raw = localStorage.getItem(this.key(kind));
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  write(kind, value) {
    localStorage.setItem(this.key(kind), JSON.stringify(value));
  },
  seedIfEmpty() {
    if (!localStorage.getItem(this.key('locations'))) this.write('locations', SAMPLE.locations);
    if (!localStorage.getItem(this.key('events'))) this.write('events', SAMPLE.events);
    if (!localStorage.getItem(this.key('content'))) this.write('content', []);
  }
};

Store.seedIfEmpty();

// pick translation based on current lang
function pick(obj) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  const lang = (typeof I18N_STATE !== 'undefined' && I18N_STATE.lang) || 'en';
  return obj[lang] || obj.en || '';
}
