(function () {
  'use strict';
  var S = window.SlideBG;
  var PAGE = 48;
  var CATS = ['همه', 'مینیمال', 'گرادیان', 'هندسی', 'خلاقانه', 'کسب‌وکار', 'آموزشی'];
  var CAT_EN = { 'همه': 'All', 'مینیمال': 'Minimal', 'گرادیان': 'Gradient', 'هندسی': 'Geometric',
                 'خلاقانه': 'Creative', 'کسب‌وکار': 'Business', 'آموزشی': 'Education' };

  var I18N = {
    fa: {
      docTitle: 'SlideBG | ۳۰۰۰ پس‌زمینه مدرن پاورپوینت',
      brand: 'SlideBG', brandSub: 'پس‌زمینه‌های پاورپوینت',
      navGallery: 'گالری', navHow: 'راهنمای استفاده', random: '🎲 شانسی',
      badge: '✨ ۳۰۰۰ پس‌زمینه آماده ارائه',
      heroTitle: 'ارائه‌ات رو با یه پس‌زمینه<br><span class="grad-text">تمیز و مدرن</span> شروع کن',
      heroText: 'از بین ۳۰۰۰ طرح مدرن انتخاب کن، با متن نمونه پیش‌نمایشش رو ببین و با کیفیت Full HD یا 4K دانلودش کن. رایگان، بدون ثبت‌نام، بدون واترمارک.',
      searchPh: 'جستجو: شماره طرح، اسم طرح یا دسته… مثلاً ۱۲۵ یا مینیمال', search: 'جستجو',
      statDesigns: 'طرح', statLayouts: 'چیدمان', statPalettes: 'ترکیب رنگی', statQuality: 'کیفیت دانلود',
      moodAll: 'همه', moodLight: 'روشن', moodDark: 'تیره', favorites: '♥ علاقه‌مندی‌ها',
      empty: 'چیزی پیدا نشد 😕 یه جستجوی دیگه امتحان کن.',
      howTitle: 'چطور توی پاورپوینت استفاده کنم؟',
      step1Title: 'انتخاب کن', step1Text: 'طرح دلخواهت رو پیدا کن و روش بزن تا پیش‌نمایش بزرگش رو با متن نمونه ببینی.',
      step2Title: 'دانلود کن', step2Text: 'با دکمه دانلود، عکس پس‌زمینه با کیفیت Full HD یا 4K روی دستگاهت ذخیره می‌شه.',
      step3Title: 'بذار روی اسلاید',
      step3Text: 'توی پاورپوینت: زبانه <b>Design</b> ← <b>Format Background</b> ← گزینه <b>Picture or texture fill</b> ← عکس دانلودشده رو انتخاب کن و <b>Apply to All</b> رو بزن.',
      footer1: 'SlideBG — ۳۰۰۰ پس‌زمینه مدرن پاورپوینت، رایگان برای همه 🎨',
      footer2: 'همه طرح‌ها مستقیم توی مرورگر تو ساخته می‌شن؛ برای همین دانلودها همیشه باکیفیت و بدون واترمارکن.',
      sampleTitle: 'عنوان ارائه شما', sampleText: 'این متن نمونه است تا خوانایی پس‌زمینه را بسنجید.',
      sampleToggle: 'نمایش متن نمونه روی پیش‌نمایش',
      dlHd: '⬇ دانلود Full HD', dl4k: '⬇ دانلود 4K',
      prev: '→ طرح قبلی', next: 'طرح بعدی ←',
      designs: 'طرح', preview: 'پیش‌نمایش', designNo: 'طرح', of: 'از',
      loadMore: 'نمایش بیشتر', moreDesigns: 'طرح دیگر',
      category: 'دسته', dark: 'تیره', light: 'روشن',
      favAdded: 'به علاقه‌مندی‌ها اضافه شد ♥', favRemoved: 'از علاقه‌مندی‌ها حذف شد',
      downloadStarted: 'دانلود طرح', started: 'شروع شد ⬇',
      themeDark: 'تم تیره روشن شد 🌙', themeLight: 'تم روشن شد ☀️',
      langBtn: 'EN'
    },
    en: {
      docTitle: 'SlideBG | 3000 Modern PowerPoint Backgrounds',
      brand: 'SlideBG', brandSub: 'PowerPoint Backgrounds',
      navGallery: 'Gallery', navHow: 'How to use', random: '🎲 Random',
      badge: '✨ 3000 presentation-ready backgrounds',
      heroTitle: 'Start your presentation with a<br><span class="grad-text">clean, modern</span> background',
      heroText: 'Pick from 3000 modern designs, preview each one with sample text, and download it in Full HD or 4K. Free, no sign-up, no watermark.',
      searchPh: 'Search by number, name or category… e.g. 125 or minimal', search: 'Search',
      statDesigns: 'designs', statLayouts: 'layouts', statPalettes: 'color palettes', statQuality: 'download quality',
      moodAll: 'All', moodLight: 'Light', moodDark: 'Dark', favorites: '♥ Favorites',
      empty: 'Nothing found 😕 Try another search.',
      howTitle: 'How do I use it in PowerPoint?',
      step1Title: 'Pick a design', step1Text: 'Find a design you like and click it to see a large preview with sample text.',
      step2Title: 'Download it', step2Text: 'The download button saves the background image in Full HD or 4K on your device.',
      step3Title: 'Put it on your slides',
      step3Text: 'In PowerPoint: <b>Design</b> tab → <b>Format Background</b> → <b>Picture or texture fill</b> → choose the downloaded image, then click <b>Apply to All</b>.',
      footer1: 'SlideBG — 3000 modern PowerPoint backgrounds, free for everyone 🎨',
      footer2: 'Every design is generated right in your browser, so downloads are always crisp and watermark-free.',
      sampleTitle: 'Your Presentation Title', sampleText: 'This is sample text so you can check readability.',
      sampleToggle: 'Show sample text on the preview',
      dlHd: '⬇ Download Full HD', dl4k: '⬇ Download 4K',
      prev: '← Previous', next: 'Next →',
      designs: 'designs', preview: 'Preview', designNo: 'Design', of: 'of',
      loadMore: 'Show more', moreDesigns: 'more designs',
      category: 'Category', dark: 'Dark', light: 'Light',
      favAdded: 'Added to favorites ♥', favRemoved: 'Removed from favorites',
      downloadStarted: 'Downloading design', started: '⬇',
      themeDark: 'Dark theme on 🌙', themeLight: 'Light theme on ☀️',
      langBtn: 'فارسی'
    }
  };

  var lang = 'fa';
  try { lang = localStorage.getItem('slidebg-lang') || 'fa'; } catch (e) {}
  if (lang !== 'en') lang = 'fa';
  function t(key) { return I18N[lang][key] || key; }
  function num(n) { return n.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US'); }
  function designName(d) { return lang === 'fa' ? d.name : d.nameEn; }
  function designCats(d) { return lang === 'fa' ? d.cats : d.catsEn; }

  var state = { cat: 'همه', mood: 'all', query: '', favOnly: false, shown: PAGE };
  var filtered = [];

  // deterministic shuffle so the gallery feels varied but stable between visits
  var order = S.CATALOG.slice();
  (function shuffle() {
    var seed = 987654321;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
  })();

  /* favorites */
  var favs = new Set();
  try { favs = new Set(JSON.parse(localStorage.getItem('slidebg-favs') || '[]')); } catch (e) {}
  function saveFavs() {
    try { localStorage.setItem('slidebg-favs', JSON.stringify(Array.from(favs))); } catch (e) {}
  }

  var $ = function (id) { return document.getElementById(id); };
  var grid = $('grid'), resultCount = $('resultCount'), loadMoreBtn = $('loadMore'), emptyMsg = $('emptyMsg');

  function toast(msg) {
    var el = $('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  /* hero previews: three hand-picked good-looking designs */
  [40, 812, 1].forEach(function (id, i) {
    var cv = document.querySelector('.hc' + (i + 1));
    if (cv) S.drawDesign(cv.getContext('2d'), cv.width, cv.height, S.designById(id));
  });

  /* category chips */
  var chipsWrap = $('catChips');
  function buildChips() {
    chipsWrap.innerHTML = '';
    CATS.forEach(function (cat) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip' + (cat === state.cat ? ' active' : '');
      b.textContent = lang === 'fa' ? cat : CAT_EN[cat];
      b.addEventListener('click', function () {
        state.cat = cat; state.shown = PAGE;
        chipsWrap.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('active', c === b); });
        applyFilters();
      });
      chipsWrap.appendChild(b);
    });
  }

  /* mood segmented */
  $('moodSeg').addEventListener('click', function (e) {
    var btn = e.target.closest('button'); if (!btn) return;
    state.mood = btn.dataset.mood; state.shown = PAGE;
    this.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', b === btn); });
    applyFilters();
  });

  $('favToggle').addEventListener('click', function () {
    state.favOnly = !state.favOnly; state.shown = PAGE;
    this.setAttribute('aria-pressed', String(state.favOnly));
    applyFilters();
  });

  function normalizeDigits(s) {
    return s.replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
            .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  }
  var searchTimer;
  $('searchInput').addEventListener('input', function () {
    clearTimeout(searchTimer);
    var v = this.value;
    searchTimer = setTimeout(function () {
      state.query = normalizeDigits(v.trim()).toLowerCase(); state.shown = PAGE; applyFilters();
    }, 220);
  });
  $('heroSearch').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
  });

  function applyFilters() {
    var q = state.query;
    filtered = order.filter(function (d) {
      if (state.cat !== 'همه' && d.cats.indexOf(state.cat) === -1) return false;
      if (state.mood === 'dark' && !d.dark) return false;
      if (state.mood === 'light' && d.dark) return false;
      if (state.favOnly && !favs.has(d.id)) return false;
      if (q) {
        var hay = (d.id + ' ' + d.name + ' ' + d.nameEn + ' ' + d.cats.join(' ') + ' ' +
                   d.catsEn.join(' ') + ' تیره روشن dark light').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    render();
  }

  /* lazy thumbnail painting */
  var painter = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var cv = en.target;
      S.drawDesign(cv.getContext('2d'), cv.width, cv.height, S.designById(+cv.dataset.id));
      painter.unobserve(cv);
    });
  }, { rootMargin: '400px' });

  function paletteDots(d) {
    return [d.palette.primary, d.palette.secondary, d.palette.accent].map(function (c) {
      return '<i style="background:' + S.col(c) + '"></i>';
    }).join('');
  }

  function render() {
    resultCount.textContent = num(filtered.length) + ' ' + t('designs');
    emptyMsg.hidden = filtered.length > 0;
    var slice = filtered.slice(0, state.shown);
    grid.innerHTML = slice.map(function (d) {
      return '<article class="card">' +
        '<div class="card-thumb" data-open="' + d.id + '" role="button" tabindex="0" aria-label="' + t('preview') + ' ' + num(d.id) + '">' +
          '<canvas width="640" height="360" data-id="' + d.id + '"></canvas>' +
          '<div class="card-overlay"><span>' + t('preview') + '</span></div>' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-info">' +
            '<div class="card-title">' + designName(d) + '</div>' +
            '<div class="card-sub"><span class="palette-dots">' + paletteDots(d) + '</span>' +
            '<span>' + t('designNo') + ' ' + num(d.id) + ' ' + t('of') + ' ' + num(S.TOTAL) + '</span></div>' +
          '</div>' +
          '<button class="icon-btn fav-btn' + (favs.has(d.id) ? ' is-fav' : '') + '" data-fav="' + d.id + '" type="button" aria-label="♥">♥</button>' +
          '<button class="icon-btn dl-btn" data-dl="' + d.id + '" type="button" aria-label="⬇">⬇</button>' +
        '</div></article>';
    }).join('');
    grid.querySelectorAll('canvas').forEach(function (cv) { painter.observe(cv); });
    var remaining = filtered.length - state.shown;
    loadMoreBtn.hidden = remaining <= 0;
    if (remaining > 0) loadMoreBtn.textContent = t('loadMore') + ' (' + num(remaining) + ' ' + t('moreDesigns') + ')';
  }

  loadMoreBtn.addEventListener('click', function () {
    state.shown += PAGE; render();
  });

  var current = null;
  function toggleFav(id) {
    if (favs.has(id)) { favs.delete(id); toast(t('favRemoved')); }
    else { favs.add(id); toast(t('favAdded')); }
    saveFavs();
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(function (b) {
      b.classList.toggle('is-fav', favs.has(id));
    });
    if (current && current.id === id) $('modalFav').classList.toggle('is-fav', favs.has(id));
    if (state.favOnly) applyFilters();
  }

  grid.addEventListener('click', function (e) {
    var fav = e.target.closest('[data-fav]');
    if (fav) { toggleFav(+fav.dataset.fav); return; }
    var dl = e.target.closest('[data-dl]');
    if (dl) { download(S.designById(+dl.dataset.dl), 1920, 1080); return; }
    var open = e.target.closest('[data-open]');
    if (open) openModal(S.designById(+open.dataset.open));
  });
  grid.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var open = e.target.closest('[data-open]');
    if (open) openModal(S.designById(+open.dataset.open));
  });

  /* download */
  function download(design, w, h) {
    var cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    S.drawDesign(cv.getContext('2d'), w, h, design);
    var a = document.createElement('a');
    a.download = 'slidebg-' + String(design.id).padStart(4, '0') + '-' + w + 'x' + h + '.png';
    a.href = cv.toDataURL('image/png');
    document.body.appendChild(a); a.click(); a.remove();
    toast(t('downloadStarted') + ' ' + num(design.id) + ' ' + t('started'));
  }

  /* modal */
  var backdrop = $('modalBackdrop');
  function openModal(design) {
    current = design;
    var cv = $('modalCanvas');
    S.drawDesign(cv.getContext('2d'), cv.width, cv.height, design);
    $('modalTitle').textContent = designName(design);
    $('modalSub').textContent = t('designNo') + ' ' + num(design.id) + ' ' + t('of') + ' ' + num(S.TOTAL) +
      ' • ' + t('category') + ': ' + designCats(design).join(lang === 'fa' ? '، ' : ', ') +
      ' • ' + (design.dark ? t('dark') : t('light'));
    $('sampleText').className = 'sample-text ' + (design.dark ? 'on-dark' : 'on-light');
    $('sampleText').style.display = $('sampleToggle').checked ? '' : 'none';
    $('modalFav').classList.toggle('is-fav', favs.has(design.id));
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
    current = null;
  }
  $('modalClose').addEventListener('click', closeModal);
  backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (backdrop.hidden) return;
    if (e.key === 'Escape') closeModal();
    var fwd = lang === 'fa' ? 'ArrowLeft' : 'ArrowRight';
    var back = lang === 'fa' ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === fwd) step(1);
    if (e.key === back) step(-1);
  });
  function step(dir) {
    if (!current) return;
    var idx = filtered.findIndex(function (d) { return d.id === current.id; });
    var list = idx === -1 ? order : filtered;
    if (idx === -1) idx = list.findIndex(function (d) { return d.id === current.id; });
    var next = list[(idx + dir + list.length) % list.length];
    if (next) openModal(next);
  }
  $('nextBtn').addEventListener('click', function () { step(1); });
  $('prevBtn').addEventListener('click', function () { step(-1); });
  $('sampleToggle').addEventListener('change', function () {
    $('sampleText').style.display = this.checked ? '' : 'none';
  });
  $('modalFav').addEventListener('click', function () { if (current) toggleFav(current.id); });
  $('dlHd').addEventListener('click', function () { if (current) download(current, 1920, 1080); });
  $('dl4k').addEventListener('click', function () { if (current) download(current, 3840, 2160); });

  $('randomBtnTop').addEventListener('click', function () {
    openModal(S.designById(1 + Math.floor(Math.random() * S.TOTAL)));
  });

  /* dark / light theme */
  var themeBtn = $('themeToggle');
  function paintThemeBtn() {
    themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? '☀️' : '🌙';
  }
  paintThemeBtn();
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('slidebg-theme', next); } catch (e) {}
    paintThemeBtn();
    toast(next === 'dark' ? t('themeDark') : t('themeLight'));
  });

  /* language fa / en */
  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = t('docTitle');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.placeholder = t(el.dataset.i18nPh);
    });
    document.querySelectorAll('[data-num]').forEach(function (el) {
      el.textContent = num(+el.dataset.num);
    });
    $('langToggle').textContent = t('langBtn');
    buildChips();
    applyFilters();
    if (current) openModal(current);
  }
  $('langToggle').addEventListener('click', function () {
    lang = lang === 'fa' ? 'en' : 'fa';
    try { localStorage.setItem('slidebg-lang', lang); } catch (e) {}
    applyLanguage();
    toast(lang === 'en' ? 'Language switched to English 🌍' : 'زبان فارسی شد 🌍');
  });

  applyLanguage();
})();
