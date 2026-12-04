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
      'hero.title': 'Ideas become reality.',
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
      'p1.tag': "Parent brand", 'p1.desc': "The brand that brings all my products together.",
      'p2.tag': 'Digital product', 'p2.desc': "A product designed to be simple and easy to use.",
      'p4.tag': 'Point-of-sale system', 'p4.desc': "A point-of-sale system for selling quickly and simply.",
      'p3.tag': 'Tools for merchants', 'p3.desc': "The merchant side of Zoky — tools to help businesses reach customers.",
      'vision.label': 'Vision', 'vision.quote': 'A world where anyone with an idea has the tools to make it real.',
      'v1.t': 'Simplicity', 'v1.d': 'Remove the unnecessary. The best products feel obvious.',
      'v2.t': 'Craft', 'v2.d': 'Details matter. Quality is built in, never added later.',
      'v3.t': 'Impact', 'v3.d': "Technology should make real lives better.",
      'journey.label': 'Journey', 'journey.title': 'From idea to impact.',
      'j1.t': 'Curiosity', 'j1.d': "Curiosity about technology, AI and how ideas become products.",
      'j2.t': 'Starting Norswor', 'j2.d': "Started building one brand to bring my products together.",
      'j3.t': 'Zoky', 'j3.d': "Building a product that puts a simple experience first.",
      'j4.t': 'Zoky Merchant', 'j4.d': 'Extending Zoky to merchants with tools built for their business.',
      'j5.t': 'Posel POS', 'j5.d': 'Bringing simple, reliable point-of-sale to businesses.',
      'j6.t': "What's next", 'j6.d': 'Keep building, keep learning — and turn the next idea into reality.',
      'contact.label': 'Contact', 'contact.title': "Have an idea? Let's talk.",
      'contact.lead': "Open to collaborations and conversations.",
      'footer.rights': 'All rights reserved.', 'footer.top': 'Back to top ↑'
    },
    th: {
      skip: 'ข้ามไปยังเนื้อหา',
      'nav.about': 'เกี่ยวกับ', 'nav.projects': 'โปรเจกต์', 'nav.vision': 'วิสัยทัศน์', 'nav.journey': 'เส้นทาง', 'nav.contact': 'ติดต่อ',
      'hero.eyebrow': "ผู้ก่อตั้ง Norswor · สร้างผลงานด้วย AI",
      'hero.title': 'ไอเดียกลายเป็นจริง',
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
      'p1.tag': "แบรนด์หลัก", 'p1.desc': "แบรนด์ที่รวมผลิตภัณฑ์ทั้งหมดของผมไว้ด้วยกัน",
      'p2.tag': 'ผลิตภัณฑ์ดิจิทัล', 'p2.desc': "ผลิตภัณฑ์ที่ออกแบบให้เรียบง่ายและใช้งานง่าย",
      'p4.tag': 'ระบบขายหน้าร้าน (POS)', 'p4.desc': "ระบบขายหน้าร้านที่ช่วยให้ขายได้รวดเร็วและง่าย",
      'p3.tag': 'เครื่องมือสำหรับร้านค้า', 'p3.desc': "ฝั่งร้านค้าของ Zoky — เครื่องมือที่ช่วยให้ธุรกิจเข้าถึงลูกค้า",
      'vision.label': 'วิสัยทัศน์', 'vision.quote': 'โลกที่ทุกคนที่มีไอเดียมีเครื่องมือที่จะทำให้มันเป็นจริงได้',
      'v1.t': 'ความเรียบง่าย', 'v1.d': 'ตัดสิ่งที่ไม่จำเป็นออก ผลิตภัณฑ์ที่ดีที่สุดให้ความรู้สึกเป็นธรรมชาติ',
      'v2.t': 'ความประณีต', 'v2.d': 'รายละเอียดสำคัญ คุณภาพต้องอยู่ในตัวผลงานตั้งแต่ต้น',
      'v3.t': 'ผลกระทบ', 'v3.d': "เทคโนโลยีควรทำให้ชีวิตผู้คนดีขึ้นจริง",
      'journey.label': 'เส้นทาง', 'journey.title': 'จากไอเดียสู่ผลลัพธ์',
      'j1.t': 'ความอยากรู้', 'j1.d': "ความอยากรู้เรื่องเทคโนโลยี AI และวิธีที่ไอเดียกลายเป็นผลิตภัณฑ์",
      'j2.t': 'เริ่มสร้าง Norswor', 'j2.d': "เริ่มลงมือสร้างแบรนด์เดียวที่รวมผลิตภัณฑ์ของผมไว้ด้วยกัน",
      'j3.t': 'Zoky', 'j3.d': "สร้างผลิตภัณฑ์ที่ให้ความสำคัญกับประสบการณ์ที่เรียบง่าย",
      'j4.t': 'Zoky Merchant', 'j4.d': 'ขยาย Zoky สู่ร้านค้า ด้วยเครื่องมือที่สร้างเพื่อธุรกิจของพวกเขา',
      'j5.t': 'Posel POS', 'j5.d': 'นำระบบขายหน้าร้านที่เรียบง่ายและเชื่อถือได้สู่ธุรกิจ',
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

  /* ---------- hero particle network ---------- */
  var cv = document.getElementById('bg');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (cv && cv.getContext && !reduce) {
    var ctx = cv.getContext('2d'), W, H, pts = [], mouse = { x: -999, y: -999 }, running = true;
    function size() {
      var dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, (W * H) / 16000));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 });
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = 'rgba(127,176,255,.7)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.3, 0, 6.283); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q2 = pts[j], dx = p.x - q2.x, dy = p.y - q2.y, d = dx * dx + dy * dy;
          if (d < 14000) {
            ctx.strokeStyle = 'rgba(77,141,255,' + (0.22 * (1 - d / 14000)) + ')';
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
          }
        }
        var mx = p.x - mouse.x, my = p.y - mouse.y, md = mx * mx + my * my;
        if (md < 20000) {
          ctx.strokeStyle = 'rgba(255,255,255,' + (0.3 * (1 - md / 20000)) + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }
    size();
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    if (fine) {
      cv.parentElement.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
      cv.parentElement.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var vis = es[0].isIntersecting;
        if (vis && !running) { running = true; requestAnimationFrame(frame); } else if (!vis) running = false;
      }).observe(cv);
    }
    requestAnimationFrame(frame);
  }
})();
