# Acharya Vidyasagar — Devotional Digital Space

A bilingual (English / हिन्दी) tribute website for **Acharya Shri Vidyasagar Ji Maharaj**, built with pure HTML, CSS and vanilla JavaScript.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, spiritual quote, quick links, latest updates |
| `gallery.html` | Album-style media archive with lightbox (Photos / Videos / Events / Pravachans) |
| `location.html` | Live yatra tracking on Google Maps + timeline |
| `events.html` | Past, current and upcoming events with year / location filters |
| `about.html` | Biography, six guiding principles, life journey |
| `portfolio.html` | Achievements, stats and notable works |
| `admin.html` | Simple admin console (Locations, Events, Content) |

## Features

- **Bilingual** — one-click EN ⇄ हिं toggle, persisted. All UI strings live in `js/i18n.js`.
- **Dark mode** — soft spiritual theme, persisted.
- **Responsive & mobile-friendly** — grid + flex layouts, mobile nav drawer.
- **Lazy-loaded images** + reveal-on-scroll animations.
- **Lightbox viewer** for photos and embedded videos.
- **Timeline** component re-used by Events and Location pages.
- **SEO** — semantic HTML, meta tags, Open Graph, JSON-LD `Person` schema.
- **Admin CRUD** (client-side, `localStorage`) for locations, events and content. Data seeds automatically from `SAMPLE` on first load.

## Wiring real data (optional)

Edit `js/data.js` → `CONFIG`:

```js
CONFIG.GDRIVE.apiKey = 'YOUR_GOOGLE_API_KEY';
CONFIG.GDRIVE.folders = {
  photos:     'FOLDER_ID_1',
  videos:     'FOLDER_ID_2',
  events:     'FOLDER_ID_3',
  pravachans: 'FOLDER_ID_4',
};

CONFIG.FIREBASE.enabled = true;
CONFIG.FIREBASE.config  = { apiKey, authDomain, databaseURL, projectId };
CONFIG.FIREBASE.path    = 'vidyasagar/live';
```

**Google Drive folder convention**
```
photos/
  album-1/
    img1.jpg
    img2.jpg
  album-2/
    ...
```
Each top-level folder per category contains album sub-folders; each album contains the media. Folders & files must be publicly viewable (or shared with the API key's project).

**Firebase Realtime DB payload** (at `CONFIG.FIREBASE.path`):
```json
{
  "name": { "en": "Chandragiri Tirth", "hi": "चन्द्रगिरि तीर्थ" },
  "city": { "en": "Dongargarh, CG", "hi": "डोंगरगढ़" },
  "lat": 21.1877, "lng": 80.7504,
  "stay": 7,
  "updated": "2026-04-24T09:00:00",
  "notes": { "en": "…", "hi": "…" }
}
```

The on-ground seva team pushes this object from any mobile Firebase client; the site subscribes and updates in real time.

## Local preview

Just open `index.html` in any modern browser — no build step.

For best results (clean paths, no CORS issues with local fetches) serve statically:

```bash
# any simple server, e.g.
python -m http.server 8080
# then browse to http://localhost:8080
```

## Structure

```
maharaj/
├── index.html
├── gallery.html
├── location.html
├── events.html
├── about.html
├── portfolio.html
├── admin.html
├── css/
│   └── style.css
└── js/
    ├── i18n.js     — translations (EN / HI)
    ├── data.js     — sample data + Drive / Firebase wrappers + localStorage store
    └── main.js     — shared header / footer, theme, language, menu, reveal
```

---

_"Live Ahimsa. Practice Truth." — ॐ_
