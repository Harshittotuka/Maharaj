/* ==========================================================
   i18n — Bilingual (English / Hindi) translations
   ========================================================== */

const I18N = {
  en: {
    // Brand
    'brand.name': 'Acharya Vidyasagar',
    'brand.sub': 'Maharaj Ji',
    'brand.salutation': 'Pujya Guruvar',

    // Navigation
    'nav.home': 'Home',
    'nav.gallery': 'Gallery',
    'nav.location': 'Live Location',
    'nav.events': 'Events',
    'nav.about': 'About',
    'nav.portfolio': 'Portfolio',
    'nav.admin': 'Admin',
    'nav.menu': 'Menu',

    // Theme
    'theme.toggle': 'Toggle theme',
    'theme.light': 'Light',
    'theme.dark': 'Dark',

    // Home — Hero
    'home.eyebrow': 'A Digital Spiritual Space',
    'home.title': 'In the presence of <span class="accent">boundless serenity</span>',
    'home.quote': '"The soul\'s true nature is realized only when the fire of penance is kindled within."',
    'home.cta.journey': 'Explore His Journey',
    'home.cta.live': 'Live Location',
    'home.badge': 'Digambar Jain Acharya',

    // Home — Updates
    'home.updates.eyebrow': 'Latest Updates',
    'home.updates.title': 'Recent reflections & highlights',
    'home.updates.subtitle': 'Stay connected with Maharaj Ji\'s journey, pravachans, and sacred events.',

    // Home — Quicklinks
    'home.quick.eyebrow': 'Explore',
    'home.quick.title': 'Paths of Devotion',
    'home.quick.gallery.t': 'Sacred Moments',
    'home.quick.gallery.d': 'Photos, videos & pravachans',
    'home.quick.location.t': 'Current Presence',
    'home.quick.location.d': 'Live yatra tracking',
    'home.quick.events.t': 'Timeline & Events',
    'home.quick.events.d': 'Past, present and upcoming',
    'home.quick.about.t': 'Life & Teachings',
    'home.quick.about.d': 'Biography & philosophy',

    // Gallery
    'gallery.eyebrow': 'Media Archive',
    'gallery.title': 'Sacred Memories',
    'gallery.subtitle': 'A living archive of Maharaj Ji\'s divine presence — photos, videos, events, and pravachans.',
    'gallery.filter.all': 'All',
    'gallery.filter.photos': 'Photos',
    'gallery.filter.videos': 'Videos',
    'gallery.filter.events': 'Events',
    'gallery.filter.pravachans': 'Pravachans',
    'gallery.back': 'Back to Albums',
    'gallery.items': 'items',
    'gallery.empty': 'No albums found in this category.',
    'gallery.source': 'Media synced from Google Drive',

    // Location
    'loc.eyebrow': 'Vihar Yatra',
    'loc.title': 'Current Presence',
    'loc.subtitle': 'Follow Maharaj Ji\'s sacred journey in real time, shared by the travelling seva team.',
    'loc.current': 'Current Location',
    'loc.next': 'Next Destination',
    'loc.previous': 'Previous Stay',
    'loc.live': 'Live',
    'loc.stay': 'Stay',
    'loc.days': 'days',
    'loc.timeline.title': 'Yatra Timeline',
    'loc.timeline.subtitle': 'A chronological record of sacred visits.',
    'loc.updated': 'Updated',
    'loc.connection.note': 'Live data streams from the on-ground team via Firebase.',

    // Events
    'events.eyebrow': 'Events & Yatra',
    'events.title': 'Sacred Gatherings',
    'events.subtitle': 'Filter events by year or location and explore every important occasion.',
    'events.filter.all': 'All Events',
    'events.filter.upcoming': 'Upcoming',
    'events.filter.past': 'Past',
    'events.status.upcoming': 'Upcoming',
    'events.status.past': 'Concluded',
    'events.status.live': 'Live Now',

    // About
    'about.eyebrow': 'Biography',
    'about.title': 'Acharya Shri Vidyasagar Ji Maharaj',
    'about.subtitle': 'A luminous soul, a walking scripture of non-attachment and scholarship.',
    'about.intro.p1': 'Acharya Shri Vidyasagar Ji Maharaj was one of the most revered Digambar Jain monks of the modern era — a poet, linguist, philosopher and ascetic whose life embodied the purest ideals of Jainism.',
    'about.intro.p2': 'Born as Vidyadhar on 10 October 1946 in Sadalga village of Karnataka, he renounced worldly life at a young age under the tutelage of Acharya Jnanasagar Ji, and was later honored with the title of Acharya in 1972.',
    'about.intro.p3': 'His spiritual practice — marked by silent vihar on foot across the length and breadth of Bharat — inspired millions to walk the path of Ahimsa, self-discipline, and inner realization.',
    'about.principles.title': 'Guiding Principles',
    'about.p1.t': 'Ahimsa',
    'about.p1.d': 'Non-violence in thought, word and action as the supreme dharma.',
    'about.p2.t': 'Aparigraha',
    'about.p2.d': 'Non-possession — freeing oneself from all attachment.',
    'about.p3.t': 'Satya',
    'about.p3.d': 'Speaking only that which is truthful and beneficial.',
    'about.p4.t': 'Tap',
    'about.p4.d': 'Austerity and penance to purify the soul.',
    'about.p5.t': 'Svadhyaya',
    'about.p5.d': 'Self-study and scriptural reflection as daily practice.',
    'about.p6.t': 'Karuna',
    'about.p6.d': 'Boundless compassion for every living being.',
    'about.journey.title': 'Life Journey',
    'about.journey.subtitle': 'Milestones in the path of an awakened soul.',

    // Portfolio
    'portfolio.eyebrow': 'Contributions',
    'portfolio.title': 'Legacy & Impact',
    'portfolio.subtitle': 'Glimpses of Maharaj Ji\'s literary, spiritual and social contributions across decades.',
    'portfolio.books.title': 'Notable Works',
    'portfolio.books.subtitle': 'A selection of published writings, translations and commentaries.',

    // Admin
    'admin.title': 'Admin Console',
    'admin.subtitle': 'Manage locations, events and page content. Media is synced automatically from Google Drive.',
    'admin.tab.locations': 'Locations',
    'admin.tab.events': 'Events',
    'admin.tab.content': 'Content',
    'admin.save': 'Save',
    'admin.add': 'Add',
    'admin.edit': 'Edit',
    'admin.delete': 'Delete',
    'admin.cancel': 'Cancel',
    'admin.loc.name': 'Mandir / Place Name',
    'admin.loc.city': 'City / State',
    'admin.loc.lat': 'Latitude',
    'admin.loc.lng': 'Longitude',
    'admin.loc.stay': 'Stay Duration (days)',
    'admin.loc.status': 'Status',
    'admin.loc.status.current': 'Current',
    'admin.loc.status.next': 'Next',
    'admin.loc.status.past': 'Past',
    'admin.loc.notes': 'Notes',
    'admin.evt.title': 'Event Title',
    'admin.evt.date': 'Date',
    'admin.evt.location': 'Location',
    'admin.evt.desc': 'Description',
    'admin.evt.status': 'Status',
    'admin.content.page': 'Page',
    'admin.content.section': 'Section Key',
    'admin.content.value': 'Content',
    'admin.saved': 'Saved successfully',
    'admin.empty': 'No entries yet.',

    // Footer
    'footer.tag': 'A humble digital offering in devotion to the blessed feet of Pujya Gurudev.',
    'footer.explore': 'Explore',
    'footer.connect': 'Connect',
    'footer.languages': 'Languages',
    'footer.copy': '© 2026 — A devotional archive. All content maintained with reverence.',
    'footer.ahimsa': 'Live Ahimsa. Practice Truth.',

    // Misc
    'common.readmore': 'Read more',
    'common.loading': 'Loading…',
  },

  hi: {
    'brand.name': 'आचार्य विद्यासागर',
    'brand.sub': 'महाराज जी',
    'brand.salutation': 'पूज्य गुरुवर',

    'nav.home': 'मुख्य',
    'nav.gallery': 'गैलरी',
    'nav.location': 'वर्तमान स्थान',
    'nav.events': 'आयोजन',
    'nav.about': 'परिचय',
    'nav.portfolio': 'अवदान',
    'nav.admin': 'एडमिन',
    'nav.menu': 'मेनू',

    'theme.toggle': 'थीम बदलें',
    'theme.light': 'प्रकाश',
    'theme.dark': 'अंधकार',

    'home.eyebrow': 'एक आध्यात्मिक डिजिटल धाम',
    'home.title': 'असीम <span class="accent">शांति</span> की छाया में',
    'home.quote': '"आत्मा का सच्चा स्वरूप तब ही प्रकट होता है, जब तप की अग्नि भीतर प्रज्वलित होती है।"',
    'home.cta.journey': 'उनकी यात्रा देखें',
    'home.cta.live': 'लाइव स्थान',
    'home.badge': 'दिगम्बर जैन आचार्य',

    'home.updates.eyebrow': 'नवीनतम अपडेट',
    'home.updates.title': 'हाल के प्रसंग एवं मुख्य क्षण',
    'home.updates.subtitle': 'महाराज जी की यात्रा, प्रवचन एवं पावन आयोजनों से जुड़े रहें।',

    'home.quick.eyebrow': 'खोजें',
    'home.quick.title': 'भक्ति के मार्ग',
    'home.quick.gallery.t': 'पावन क्षण',
    'home.quick.gallery.d': 'चित्र, वीडियो एवं प्रवचन',
    'home.quick.location.t': 'वर्तमान उपस्थिति',
    'home.quick.location.d': 'लाइव विहार यात्रा',
    'home.quick.events.t': 'समय-रेखा एवं आयोजन',
    'home.quick.events.d': 'पूर्व, वर्तमान एवं आगामी',
    'home.quick.about.t': 'जीवन एवं उपदेश',
    'home.quick.about.d': 'जीवनी एवं दर्शन',

    'gallery.eyebrow': 'मीडिया संग्रह',
    'gallery.title': 'पावन स्मृतियाँ',
    'gallery.subtitle': 'महाराज जी की दिव्य उपस्थिति का सजीव संग्रह — चित्र, वीडियो, आयोजन एवं प्रवचन।',
    'gallery.filter.all': 'सभी',
    'gallery.filter.photos': 'चित्र',
    'gallery.filter.videos': 'वीडियो',
    'gallery.filter.events': 'आयोजन',
    'gallery.filter.pravachans': 'प्रवचन',
    'gallery.back': 'एल्बम पर वापस',
    'gallery.items': 'वस्तुएँ',
    'gallery.empty': 'इस श्रेणी में कोई एल्बम नहीं मिला।',
    'gallery.source': 'मीडिया Google Drive से समन्वयित',

    'loc.eyebrow': 'विहार यात्रा',
    'loc.title': 'वर्तमान स्थान',
    'loc.subtitle': 'ज़मीनी सेवा दल द्वारा साझा की गई महाराज जी की पावन यात्रा को वास्तविक समय में देखें।',
    'loc.current': 'वर्तमान स्थान',
    'loc.next': 'अगला गंतव्य',
    'loc.previous': 'पूर्व ठहराव',
    'loc.live': 'लाइव',
    'loc.stay': 'ठहराव',
    'loc.days': 'दिन',
    'loc.timeline.title': 'यात्रा समय-रेखा',
    'loc.timeline.subtitle': 'पावन यात्रा का कालानुक्रमिक अभिलेख।',
    'loc.updated': 'अद्यतन',
    'loc.connection.note': 'लाइव डेटा Firebase के माध्यम से सेवा दल से प्राप्त होता है।',

    'events.eyebrow': 'आयोजन एवं यात्रा',
    'events.title': 'पावन सभाएँ',
    'events.subtitle': 'वर्ष या स्थान के अनुसार आयोजन देखें तथा महत्वपूर्ण अवसरों का अनुभव करें।',
    'events.filter.all': 'सभी आयोजन',
    'events.filter.upcoming': 'आगामी',
    'events.filter.past': 'पूर्व',
    'events.status.upcoming': 'आगामी',
    'events.status.past': 'सम्पन्न',
    'events.status.live': 'चल रहा है',

    'about.eyebrow': 'जीवनी',
    'about.title': 'आचार्य श्री विद्यासागर जी महाराज',
    'about.subtitle': 'एक दीप्त आत्मा — वैराग्य एवं विद्वत्ता की जीवंत शास्त्र रूप।',
    'about.intro.p1': 'आचार्य श्री विद्यासागर जी महाराज आधुनिक युग के सर्वाधिक पूजनीय दिगम्बर जैन मुनियों में से एक थे — कवि, भाषाविद, दार्शनिक एवं तपस्वी, जिनका जीवन जैन धर्म के शुद्धतम आदर्शों का मूर्त रूप था।',
    'about.intro.p2': 'कर्नाटक के सदलगा ग्राम में 10 अक्टूबर 1946 को विद्याधर के रूप में जन्मे, उन्होंने अल्पायु में ही आचार्य ज्ञानसागर जी के श्रीचरणों में दीक्षा लेकर सांसारिक जीवन का त्याग किया; सन् 1972 में उन्हें आचार्य पदवी से विभूषित किया गया।',
    'about.intro.p3': 'उनकी साधना — भारत के कोने-कोने में पाद-विहार एवं मौन — ने करोड़ों को अहिंसा, आत्मसंयम एवं आत्म-अनुभूति के मार्ग पर प्रेरित किया।',
    'about.principles.title': 'मार्गदर्शक सिद्धान्त',
    'about.p1.t': 'अहिंसा',
    'about.p1.d': 'मन, वचन एवं कर्म में अहिंसा ही परम धर्म है।',
    'about.p2.t': 'अपरिग्रह',
    'about.p2.d': 'समस्त परिग्रहों से मुक्ति — आसक्ति का त्याग।',
    'about.p3.t': 'सत्य',
    'about.p3.d': 'केवल सत्य एवं हितकारी वचनों का ही उच्चारण।',
    'about.p4.t': 'तप',
    'about.p4.d': 'आत्मा की शुद्धि हेतु तप एवं साधना।',
    'about.p5.t': 'स्वाध्याय',
    'about.p5.d': 'दैनिक स्वाध्याय एवं शास्त्र चिंतन।',
    'about.p6.t': 'करुणा',
    'about.p6.d': 'समस्त प्राणियों के प्रति अनन्त करुणा।',
    'about.journey.title': 'जीवन यात्रा',
    'about.journey.subtitle': 'एक जागृत आत्मा के मार्ग के प्रमुख मील-स्तम्भ।',

    'portfolio.eyebrow': 'अवदान',
    'portfolio.title': 'विरासत एवं प्रभाव',
    'portfolio.subtitle': 'दशकों में महाराज जी के साहित्यिक, आध्यात्मिक एवं सामाजिक अवदानों की झलक।',
    'portfolio.books.title': 'प्रमुख कृतियाँ',
    'portfolio.books.subtitle': 'प्रकाशित रचनाओं, अनुवादों एवं टीकाओं का चयन।',

    'admin.title': 'एडमिन पटल',
    'admin.subtitle': 'स्थान, आयोजन एवं सामग्री का प्रबंधन करें। मीडिया Google Drive से स्वतः समन्वयित होता है।',
    'admin.tab.locations': 'स्थान',
    'admin.tab.events': 'आयोजन',
    'admin.tab.content': 'सामग्री',
    'admin.save': 'सहेजें',
    'admin.add': 'जोड़ें',
    'admin.edit': 'संशोधन',
    'admin.delete': 'हटाएँ',
    'admin.cancel': 'रद्द करें',
    'admin.loc.name': 'मंदिर / स्थान का नाम',
    'admin.loc.city': 'नगर / प्रदेश',
    'admin.loc.lat': 'अक्षांश',
    'admin.loc.lng': 'देशांतर',
    'admin.loc.stay': 'ठहराव (दिन)',
    'admin.loc.status': 'स्थिति',
    'admin.loc.status.current': 'वर्तमान',
    'admin.loc.status.next': 'आगामी',
    'admin.loc.status.past': 'पूर्व',
    'admin.loc.notes': 'टिप्पणी',
    'admin.evt.title': 'आयोजन का नाम',
    'admin.evt.date': 'दिनांक',
    'admin.evt.location': 'स्थान',
    'admin.evt.desc': 'विवरण',
    'admin.evt.status': 'स्थिति',
    'admin.content.page': 'पृष्ठ',
    'admin.content.section': 'अनुभाग कुंजी',
    'admin.content.value': 'सामग्री',
    'admin.saved': 'सफलतापूर्वक सहेजा गया',
    'admin.empty': 'अभी कोई प्रविष्टि नहीं।',

    'footer.tag': 'पूज्य गुरुदेव के श्रीचरणों में समर्पित एक विनम्र डिजिटल अर्पण।',
    'footer.explore': 'खोजें',
    'footer.connect': 'सम्पर्क',
    'footer.languages': 'भाषाएँ',
    'footer.copy': '© 2026 — एक भक्तिमय संग्रह। समस्त सामग्री श्रद्धापूर्वक संरक्षित।',
    'footer.ahimsa': 'अहिंसा जियो। सत्य धारो।',

    'common.readmore': 'और पढ़ें',
    'common.loading': 'लोड हो रहा है…',
  }
};

const I18N_STATE = {
  lang: localStorage.getItem('vs-lang') || 'en',
  get dict() { return I18N[this.lang]; }
};

function t(key, fallback) {
  return I18N_STATE.dict[key] || I18N.en[key] || fallback || key;
}

function applyI18n(root = document) {
  document.body.setAttribute('lang', I18N_STATE.lang);
  document.documentElement.setAttribute('lang', I18N_STATE.lang);

  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (el.hasAttribute('data-i18n-html')) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });

  const langCurrent = document.querySelector('.lang-current');
  if (langCurrent) langCurrent.textContent = I18N_STATE.lang === 'en' ? 'EN' : 'हिं';

  document.dispatchEvent(new CustomEvent('lang:changed', { detail: { lang: I18N_STATE.lang } }));
}

function setLang(lang) {
  I18N_STATE.lang = lang;
  localStorage.setItem('vs-lang', lang);
  applyI18n();
}

function toggleLang() {
  setLang(I18N_STATE.lang === 'en' ? 'hi' : 'en');
}
