(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  /* ---------- i18n ---------- */
  var T = {
    en: {
      skip: 'Skip to content',
      'nav.about': 'About', 'nav.projects': 'Projects', 'nav.vision': 'Vision', 'nav.journey': 'Journey', 'nav.contact': 'Contact',
      'hero.eyebrow': "Founder of Norswor · Building with AI",
      'hero.t1': 'Ideas become', 'hero.t2': 'reality.',
      'hero.lead': "I'm Warren Norswor. I use AI to turn ideas into real products, one step at a time.",
      'hero.cta1': 'Explore projects', 'hero.cta2': 'Get in touch',
      'about.label': 'About me', 'about.title': "Turning ideas into real things.",
      'about.p1': "Hello, I'm Worapon Padsena, known as WARREN, founder of Norswor.",
      'about.p2': "I'm interested in technology, artificial intelligence (AI), innovation, business and creating career opportunities. I'm not a professional developer — I use AI as my main tool to build. I believe in taking action: I have dreams I want to make real, not just to think about or imagine, but to move forward and turn what I set out to do into reality.",
      'about.p3': "Norswor began in 2026, the year I started building: one brand to bring my products together, with a goal of making things that are simple and genuinely useful.",
      'phil.label': 'My Philosophy', 'phil.quote': '"Dream it. Build it. Make it real."', 'phil.desc': "A dream isn't just something we wish for — it's something we can start doing.",
      'about.s1': "Products", 'about.s2': 'Founder-led', 'about.s3': 'Curiosity',
      'projects.label': 'Projects', 'projects.title': "Things I'm building.",
      'card.visit': 'Visit',
      'p1.tag': "Technology ecosystem", 'p1.desc': "A technology ecosystem focused on developing digital products, innovation and AI, turning ideas into technology that works in the real world and benefits people around the globe.",
      'p2.tag': "Online food ordering platform", 'p2.desc': "An online food-ordering platform that connects customers, restaurants and delivery services. It makes ordering faster and more convenient, and gives restaurants the chance to reach more customers.",
      'p4.tag': "POS & business management", 'p4.desc': "A point-of-sale and business management system that helps shops manage products, sales, payments and stock more easily. Designed for many kinds of business, from small shops to more complex operations.",
      'p3.tag': "Restaurant management system", 'p3.desc': "A store-management system for restaurants on the Zoky platform. It helps manage orders, menus and store status, and track sales, through a system designed to be easy to use.",
      'vision.label': 'Vision', 'vision.quote': 'A world where anyone with an idea has the tools to make it real.',
      'v1.t': 'Simplicity', 'v1.d': 'Remove the unnecessary. The best products feel obvious.',
      'v2.t': 'Craft', 'v2.d': 'Details matter. Quality is built in, never added later.',
      'v3.t': 'Impact', 'v3.d': "Technology should make real lives better.",
      'journey.label': 'Journey', 'journey.title': 'From idea to impact.',
      'j1.t': 'Curiosity', 'j1.d': "Curiosity about technology, AI and how ideas become products.",
      'j2.t': 'Starting Norswor', 'j2.d': "Started building one brand to bring my products together.",
      'j3.t': 'Zoky', 'j3.d': "Building an online food-ordering platform that connects customers, restaurants and delivery.",
      'j4.t': 'Zoky Merchant', 'j4.d': "Extending Zoky with a store-management system for restaurants.",
      'j5.t': 'Posel POS', 'j5.d': "Building a point-of-sale and business management system for shops.",
      'j6.t': "What's next", 'j6.d': 'Keep building, keep learning — and turn the next idea into reality.',
      'contact.label': 'Contact', 'contact.title': "Have an idea? Let's talk.",
      'contact.lead': "Open to collaborations and conversations.",
      'footer.rights': 'All rights reserved.', 'footer.top': 'Back to top ↑'
    },
    th: {
      skip: 'ข้ามไปยังเนื้อหา',
      'nav.about': 'เกี่ยวกับ', 'nav.projects': 'โปรเจกต์', 'nav.vision': 'วิสัยทัศน์', 'nav.journey': 'เส้นทาง', 'nav.contact': 'ติดต่อ',
      'hero.eyebrow': "ผู้ก่อตั้ง Norswor · สร้างผลงานด้วย AI",
      'hero.t1': 'ไอเดีย', 'hero.t2': 'กลายเป็นจริง',
      'hero.lead': "ผม Warren Norswor ผมใช้ AI เปลี่ยนไอเดียให้เป็นผลิตภัณฑ์จริง ทีละก้าว",
      'hero.cta1': 'ดูโปรเจกต์', 'hero.cta2': 'ติดต่อผม',
      'about.label': 'เกี่ยวกับผม', 'about.title': "ลงมือทำให้ไอเดียกลายเป็นของจริง",
      'about.p1': "สวัสดี ผมชื่อ Worapon Padsena หรือที่รู้จักในชื่อ WARREN ผู้ก่อตั้ง Norswor",
      'about.p2': "ผมสนใจเทคโนโลยี ปัญญาประดิษฐ์ (AI) นวัตกรรม ธุรกิจ และการสร้างโอกาสทางอาชีพ ผมไม่ได้เป็นนักพัฒนามืออาชีพ แต่ใช้ AI เป็นเครื่องมือหลักในการสร้างงาน ผมเชื่อในการลงมือทำ และมีความฝันที่อยากทำให้เกิดขึ้นจริง ไม่ใช่เพียงแค่คิดหรือจินตนาการ แต่ต้องการก้าวไปข้างหน้าและทำให้สิ่งที่ตั้งใจไว้กลายเป็นความจริง",
      'about.p3': "Norswor เริ่มต้นในปี 2026 ปีที่ผมเริ่มลงมือสร้าง เป็นแบรนด์เดียวที่รวมผลิตภัณฑ์ของผมไว้ด้วยกัน โดยตั้งใจทำสิ่งที่เรียบง่ายและมีประโยชน์จริง",
      'phil.label': 'ปรัชญาของผม', 'phil.quote': '"Dream it. Build it. Make it real."', 'phil.desc': 'ความฝันไม่ใช่เพียงสิ่งที่อยากให้เกิดขึ้น แต่เป็นสิ่งที่เราสามารถเริ่มต้นลงมือทำได้',
      'about.s1': "ผลิตภัณฑ์", 'about.s2': 'นำโดยผู้ก่อตั้ง', 'about.s3': 'ความอยากรู้อยากเห็น',
      'projects.label': 'โปรเจกต์', 'projects.title': 'สิ่งที่ผมกำลังสร้าง',
      'card.visit': 'เปิดเว็บ',
      'p1.tag': "ระบบนิเวศเทคโนโลยี", 'p1.desc': "ระบบนิเวศเทคโนโลยีที่มุ่งพัฒนาผลิตภัณฑ์ดิจิทัล นวัตกรรม และ AI เพื่อเปลี่ยนแนวคิดให้กลายเป็นเทคโนโลยีที่ใช้งานได้จริง และสร้างประโยชน์ให้กับผู้คนทั่วโลก",
      'p2.tag': "แพลตฟอร์มสั่งอาหารออนไลน์", 'p2.desc': "แพลตฟอร์มสั่งอาหารออนไลน์ที่เชื่อมต่อลูกค้า ร้านอาหาร และบริการจัดส่งเข้าด้วยกัน ช่วยให้การสั่งอาหารสะดวกและรวดเร็วยิ่งขึ้น พร้อมเปิดโอกาสให้ร้านอาหารเข้าถึงลูกค้าได้มากขึ้น",
      'p4.tag': "ระบบขายหน้าร้านและบริหารธุรกิจ", 'p4.desc': "ระบบขายหน้าร้านและบริหารจัดการธุรกิจ ที่มุ่งช่วยให้ร้านค้าจัดการสินค้า การขาย การชำระเงิน และสต็อกสินค้าได้ง่ายขึ้น ออกแบบมาเพื่อรองรับธุรกิจหลากหลายประเภท ตั้งแต่ร้านค้าขนาดเล็กไปจนถึงธุรกิจที่มีการจัดการซับซ้อน",
      'p3.tag': "ระบบจัดการร้านอาหาร", 'p3.desc': "ระบบจัดการร้านค้าสำหรับร้านอาหารที่เข้าร่วมแพลตฟอร์ม Zoky ช่วยให้ร้านค้าจัดการคำสั่งซื้อ เมนูอาหาร สถานะร้านค้า และติดตามยอดขายได้อย่างสะดวก ผ่านระบบที่ออกแบบให้ใช้งานง่าย",
      'vision.label': 'วิสัยทัศน์', 'vision.quote': 'โลกที่ทุกคนที่มีไอเดียมีเครื่องมือที่จะทำให้มันเป็นจริงได้',
      'v1.t': 'ความเรียบง่าย', 'v1.d': 'ตัดสิ่งที่ไม่จำเป็นออก ผลิตภัณฑ์ที่ดีที่สุดให้ความรู้สึกเป็นธรรมชาติ',
      'v2.t': 'ความประณีต', 'v2.d': 'รายละเอียดสำคัญ คุณภาพต้องอยู่ในตัวผลงานตั้งแต่ต้น',
      'v3.t': 'ผลกระทบ', 'v3.d': "เทคโนโลยีควรทำให้ชีวิตผู้คนดีขึ้นจริง",
      'journey.label': 'เส้นทาง', 'journey.title': 'จากไอเดียสู่ผลลัพธ์',
      'j1.t': 'ความอยากรู้', 'j1.d': "ความอยากรู้เรื่องเทคโนโลยี AI และวิธีที่ไอเดียกลายเป็นผลิตภัณฑ์",
      'j2.t': 'เริ่มสร้าง Norswor', 'j2.d': "เริ่มลงมือสร้างแบรนด์เดียวที่รวมผลิตภัณฑ์ของผมไว้ด้วยกัน",
      'j3.t': 'Zoky', 'j3.d': "สร้างแพลตฟอร์มสั่งอาหารออนไลน์ที่เชื่อมต่อลูกค้า ร้านอาหาร และการจัดส่ง",
      'j4.t': 'Zoky Merchant', 'j4.d': "ต่อยอด Zoky ด้วยระบบจัดการร้านค้าสำหรับร้านอาหาร",
      'j5.t': 'Posel POS', 'j5.d': "สร้างระบบขายหน้าร้านและบริหารจัดการธุรกิจสำหรับร้านค้า",
      'j6.t': 'ก้าวต่อไป', 'j6.d': 'สร้างต่อ เรียนรู้ต่อ — และทำให้ไอเดียถัดไปเป็นจริง',
      'contact.label': 'ติดต่อ', 'contact.title': 'มีไอเดียไหม? มาคุยกัน',
      'contact.lead': "เปิดรับความร่วมมือและการพูดคุย",
      'footer.rights': 'สงวนลิขสิทธิ์', 'footer.top': 'กลับขึ้นด้านบน ↑'
    }
  };
  var meta = {
    en: ['Warren Norswor — Founder of Norswor', "Warren Norswor is the founder of Norswor. Ideas become reality — explore Norswor, Zoky, Zoky Merchant and Posel POS."],
    th: ['Warren Norswor — ผู้ก่อตั้ง Norswor', 'Warren Norswor ผู้ก่อตั้ง Norswor ไอเดียกลายเป็นจริง — พบกับ Norswor, Zoky, Zoky Merchant และ Posel POS']
  };
  var langBtns = document.querySelectorAll('[data-lang]');

  function setLang(l, save) {
    if (!T[l]) l = 'en';
    doc.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = T[l][el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    document.title = meta[l][0];
    var d = document.querySelector('meta[name=description]');
    if (d) d.setAttribute('content', meta[l][1]);
    if (save) { try { localStorage.setItem('lang', l); } catch (e) {} }
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang, true); }); });

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  var pref = q || saved || ((navigator.language || '').toLowerCase().indexOf('th') === 0 ? 'th' : 'en');
  if (pref !== 'en') setLang(pref, false);

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- nav ---------- */
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  var links = document.getElementById('links');
  var bar = document.getElementById('progress');
  function toggleMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { toggleMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') toggleMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleMenu(false); });

  var ticking = false;
  function onScroll() {
    nav.classList.toggle('solid', window.scrollY > 30);
    var h = doc.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* active link */
  var sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          links.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- card glow + tilt ---------- */
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
    });
  });
})();
