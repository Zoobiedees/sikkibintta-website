/* =========================================================
   SikkiBINtta — shared bits used on every page
   - products list (edit names, prices, photos here)
   - "Your bin" cart (saved in the visitor's browser only)
   - nav + footer (one copy, injected into every page)
   ========================================================= */

document.documentElement.classList.add('js');

/* ---------- PRODUCTS: edit me ---------- */
const PRODUCTS = [
  {
    id: 'saw-tee',
    name: 'I Saw That Tee',
    price: 699,
    short: 'Big story on the front, a little “I saw that.” on the back.',
    desc: 'The whole moment wrapped around you: the flick, the wrapper, the eyes, and Binttu watching from the hem. A small “I saw that.” sits on the back.',
    colour: 'Black',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    photos: ['assets/img/products/saw-tee-1.jpg'],
    bg: '#DB1F27'
  },
  {
    id: 'binit-tee',
    name: 'Just Bin It Tee',
    price: 699,
    short: 'Clean front, a wrapper’s whole journey on the back.',
    desc: 'A small logo up front, and on the back the wrapper takes the long way round, all the way into the bin. Just bin it.',
    colour: 'White',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    photos: ['assets/img/products/binit-tee-1.jpg'],
    bg: '#334CA0'
  },
  {
    id: 'karma-tote',
    name: 'Karma’s a BIN Tote',
    price: 449,
    short: 'Carries your gloves, grabber and water bottle.',
    desc: 'Binttu pointing at the evidence. Big enough for your volunteer kit, your snacks, and the wrappers you carry home.',
    colour: 'Cream',
    sizes: ['One size'],
    photos: ['assets/img/products/karma-tote-1.jpg', 'assets/img/products/karma-tote-2.jpg', 'assets/img/products/karma-tote-3.jpg'],
    bg: '#F5CB37'
  },
  {
    id: 'trashy-tote',
    name: 'Don’t Be Trashy Tote',
    price: 449,
    short: 'Says it before you have to.',
    desc: 'A grumpy wrapper and a line that does the talking. Black canvas, made to be carried everywhere.',
    colour: 'Black',
    sizes: ['One size'],
    photos: ['assets/img/products/trashy-tote-1.jpg', 'assets/img/products/trashy-tote-2.jpg', 'assets/img/products/trashy-tote-3.jpg'],
    bg: '#010101'
  }
];
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN');

/* ---------- CART (localStorage) ---------- */
const Cart = {
  key: 'sikkibintta-bin',
  read() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { return []; } },
  write(items) { try { localStorage.setItem(this.key, JSON.stringify(items)); } catch (e) {} updateBinCount(); },
  add(id, size, qty) {
    const items = this.read();
    const hit = items.find((i) => i.id === id && i.size === size);
    if (hit) hit.qty += qty; else items.push({ id, size, qty });
    this.write(items);
  },
  count() { return this.read().reduce((a, i) => a + i.qty, 0); }
};
function updateBinCount() {
  document.querySelectorAll('.bin-count').forEach((el) => { const n = Cart.count(); el.textContent = n; el.dataset.n = n; });
}

/* ---------- NAV ---------- */
function navHTML(home) {
  const h = home ? '' : 'index.html';
  return `
  <nav class="nav" aria-label="Main">
    <div class="nav-in">
      <a class="nav-logo" href="${h || '#top'}" aria-label="SikkiBINtta home"><img src="assets/img/logo.png" alt="SikkiBINtta"></a>
      <button class="btn btn-outline btn-sm menu-btn" type="button" aria-expanded="false" aria-controls="nav-links">Menu</button>
      <div class="nav-links" id="nav-links">
        <a href="${h}#who">Who we are</a>
        <a href="${h}#what">What we do</a>
        <a href="${h}#mission">Mission</a>
        <a href="kit.html">Volunteer kit</a>
        <a href="${h}#binventory"><span class="red">Bin</span>ventory</a>
        <a href="#contact">Contact</a>
      </div>
      <div class="nav-actions">
        <a class="btn btn-black" href="cart.html">Your bin <span class="bin-count" data-n="0">0</span></a>
        <a class="btn btn-red" href="${h}#volunteer">Volunteer</a>
      </div>
    </div>
  </nav>`;
}

/* ---------- FOOTER ---------- */
const FAQS = [
  ['Do I need any experience?', 'Nope. Your orientation covers what to say, what not to do and when to walk away.'],
  ['What if someone gets annoyed?', 'You step back. Volunteers never argue, follow or film anyone. Your safety comes first.'],
  ['What if there’s no bin nearby?', 'We suggest holding on to it till the next bin. We only point to bins we’ve actually checked.'],
  ['Do I pick up other people’s trash?', 'Only small, safe things like wrappers, with gloves or a grabber. Never anything sharp or dirty.'],
  ['Can my college or shop get involved?', 'Yes! Write to us. Shops can help by showing the way to a nearby bin.']
];
function footerHTML() {
  return `
  <footer class="footer" id="contact">
    <div class="wrap">
      <div class="foot-grid">
        <div class="foot-copy reveal">
          <span class="eyebrow plain on-dark">Contact &amp; questions</span>
          <h2 class="h2">Let’s talk <span class="red">trash.</span></h2>
          <p>Drop us a line (not a wrapper). Colleges, shops, residents’ groups, curious people: say hi.</p>
          <p class="contact-line">Email: <a href="mailto:sikkibintta@gmail.com">sikkibintta@gmail.com</a></p>
          <p class="contact-line">Instagram: <a href="https://www.instagram.com/sikki.bintta/" target="_blank" rel="noopener">@sikki.bintta</a></p>
        </div>
        <div class="faqs reveal">
          ${FAQS.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}
        </div>
      </div>
      <div class="rain-zone" aria-label="A little game: tap to rain trash into Binttu">
        <button class="rain-btn sikki" type="button"><span class="red">Ayio</span> SikkiBINtta</button>
        <p class="rain-hint sub">Go on, tap it.</p>
        <div class="rain-bin"><img src="assets/img/bintu-peek.png" alt="Binttu the bin, peeking"></div>
      </div>
      <div class="foot-base"><span>Volunteer-run · Bengaluru</span><span>Binttu is watching. Kindly.</span></div>
    </div>
  </footer>`;
}

/* little trash SVGs, reused by the intro and the footer */
const TRASH_SVG = {
  wrap: '<svg viewBox="0 0 150 110" aria-hidden="true"><path d="M8 40 L22 30 L18 18 L36 24 L60 10 L92 16 L118 8 L124 24 L142 30 L132 46 L144 62 L128 72 L134 90 L108 86 L84 102 L56 92 L30 100 L28 82 L6 74 L18 58 Z" fill="#DB1F27" stroke="#010101" stroke-width="4" stroke-linejoin="round"/><path d="M40 54 L60 40 L66 56 L88 42 L96 58 L112 48" fill="none" stroke="#FAF6ED" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  cup: '<svg viewBox="0 0 150 110" aria-hidden="true"><path d="M48 14 L104 14 L96 100 L56 100 Z" fill="#FAF6ED" stroke="#010101" stroke-width="4" stroke-linejoin="round"/><path d="M60 14 L64 100 M76 14 L76 100 M92 14 L88 100" stroke="#DB1F27" stroke-width="7"/><path d="M42 12 L110 12" stroke="#010101" stroke-width="7" stroke-linecap="round"/></svg>',
  bottle: '<svg viewBox="0 0 150 110" aria-hidden="true"><path d="M12 46 L36 40 L50 50 L78 36 L104 46 L118 40 L122 34 L140 36 L140 64 L122 66 L118 60 L102 66 L80 58 L52 72 L36 62 L12 66 Z" fill="#334CA0" stroke="#010101" stroke-width="4" stroke-linejoin="round"/><path d="M50 50 L52 72 M78 36 L80 58" stroke="#010101" stroke-width="4"/><path d="M24 50 L40 48" stroke="#FAF6ED" stroke-width="6" stroke-linecap="round"/></svg>'
};

function setupRain(root) {
  const zone = root.querySelector('.rain-zone'); if (!zone) return;
  const btn = zone.querySelector('.rain-btn'), hint = zone.querySelector('.rain-hint'), bin = zone.querySelector('.rain-bin img');
  // what Binttu says as the pile grows (edit freely)
  const SAYS = [
    (n) => `Go on, bin them! ${n} pieces.`,
    (n) => `${n} pieces, okay okay.`,
    (n) => `Omg ${n}!`,
    (n) => `${n}?! Binttu is getting full.`,
    (n) => `${n}. You’re a legend, macha.`,
    (n) => `${n}! Okay, Binttu needs a nap.`,
    (n) => `${n}. Stop, this is beautiful.`
  ];
  const kinds = ['wrap', 'cup', 'bottle'];
  let total = 0, round = 0, timer;
  btn.addEventListener('click', () => {
    zone.querySelectorAll('.drop').forEach((d) => d.remove());
    const count = 8 + Math.floor(Math.random() * 13);   // 8 to 20 pieces each time
    for (let i = 0; i < count; i++) {
      const d = document.createElement('span');
      d.className = 'drop';
      d.style.left = (3 + Math.random() * 72) + '%';
      d.style.animationDelay = (i * 0.07 + Math.random() * 0.1).toFixed(2) + 's';
      d.innerHTML = TRASH_SVG[kinds[Math.floor(Math.random() * 3)]];
      zone.appendChild(d);
    }
    total += count;
    bin.src = 'assets/img/bintu-wrapper.png';
    clearTimeout(timer);
    timer = setTimeout(() => {
      bin.src = round % 2 ? 'assets/img/bintu-thumb.png' : 'assets/img/bintu-self.png';
      hint.textContent = SAYS[Math.min(round, SAYS.length - 1)](total);
      round++;
    }, 1700);
  });
}

/* ---------- every "BIN" in red ---------- */
function redBins(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (/BIN/.test(n.nodeValue) && !n.parentElement.closest('.red, script, style, title, .no-red') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT)
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((n) => {
    const frag = document.createDocumentFragment();
    n.nodeValue.split(/(BIN)/).forEach((part) => {
      if (part === 'BIN') { const s = document.createElement('span'); s.className = 'red'; s.textContent = 'BIN'; frag.appendChild(s); }
      else if (part) frag.appendChild(document.createTextNode(part));
    });
    n.replaceWith(frag);
  });
}

/* ---------- Binttu easter eggs: hover/tap any Binttu ---------- */
const POSES = ['idle', 'magnify', 'salute', 'point', 'wave', 'shrug', 'self', 'scratch', 'thumb', 'wrapper', 'torch'];
const SAY = { 4: 'Keep going…', 8: 'Hehe, that tickles', 12: 'Stop tapping so much!', 16: 'Okay okay, I’m awake', 22: 'Binttu needs a break', 30: 'You found the secret. Ayio!' };
function setupBintuFun() {
  let taps = 0;
  const say = (img, text) => {
    const b = document.createElement('span'); b.className = 'bintu-say'; b.textContent = text;
    document.body.appendChild(b);
    const r = img.getBoundingClientRect();
    b.style.left = Math.max(8, Math.min(window.innerWidth - b.offsetWidth - 8, r.left + r.width * 0.55)) + window.scrollX + 'px';
    b.style.top = r.top + window.scrollY - b.offsetHeight - 6 + 'px';
    setTimeout(() => { b.classList.add('bye'); setTimeout(() => b.remove(), 320); }, 1600);
  };
  const other = (src) => { let p; do { p = POSES[Math.floor(Math.random() * POSES.length)]; } while (src.includes('bintu-' + p + '.')); return `assets/img/bintu-${p}.png`; };
  document.querySelectorAll('.bintu-fun').forEach((img) => {
    img.dataset.home = img.getAttribute('src');
    img.addEventListener('mouseenter', () => { img.src = other(img.src); });
    img.addEventListener('mouseleave', () => { img.src = img.dataset.home; });
    img.addEventListener('click', () => {
      taps++;
      img.src = other(img.src);
      img.classList.remove('boing'); void img.offsetWidth; img.classList.add('boing');
      if (SAY[taps]) say(img, SAY[taps]);
    });
  });
}

/* ---------- a tiny Binttu wandering along one section's bottom edge ---------- */
function setupWalker() {
  const spots = [...document.querySelectorAll('.walkable')];
  if (!spots.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sec = spots[Math.floor(Math.random() * spots.length)];   // one random section per visit
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'walker'; btn.setAttribute('aria-label', 'A tiny Binttu wandering by. Tap to say hi.');
  btn.innerHTML = '<img src="assets/img/bintu-idle.png" alt="">';
  const img = btn.querySelector('img');
  let x = -80, dir = 1, mode = 'walk', speed = 0.9, pause = 0, hop = 0, t = 0, raf = 0, running = false;
  const W = () => sec.clientWidth;
  function tick() {
    t += 1;
    if (mode === 'walk') {
      if (pause > 0) { pause--; }
      else {
        x += speed * dir;
        if (Math.random() < 0.004) pause = 60 + Math.random() * 80;              // stops to look around
        if (Math.random() < 0.006 && hop <= 0) hop = 26;                          // little jump
        if (x > W() + 80 || x < -80) { dir *= -1; x = Math.max(-80, Math.min(W() + 80, x)); }
      }
    } else if (mode === 'flee') {
      x += 9 * dir;
      if (x > W() + 120 || x < -120) { btn.remove(); cancelAnimationFrame(raf); return; }
    }
    const bob = pause > 0 && mode === 'walk' ? 0 : Math.abs(Math.sin(t * (mode === 'flee' ? 0.6 : 0.22))) * 5;
    const h = hop > 0 ? Math.sin((26 - hop) / 26 * Math.PI) * 22 : 0; if (hop > 0) hop--;
    const tilt = pause > 0 && mode === 'walk' ? 0 : Math.sin(t * (mode === 'flee' ? 0.6 : 0.22)) * 9;
    btn.style.transform = `translate(${x}px, ${-(bob + h)}px)`;
    img.style.transform = `scaleX(${dir}) rotate(${tilt * dir}deg)`;
    raf = requestAnimationFrame(tick);
  }
  btn.addEventListener('click', () => {
    if (mode === 'flee') return;
    mode = 'shy'; img.src = 'assets/img/bintu-peek.png';
    setTimeout(() => {                                                            // gets shy, then runs off
      mode = 'flee'; img.src = 'assets/img/bintu-wave.png';
      dir = x > W() / 2 ? 1 : -1;
    }, 500);
  });
  sec.appendChild(btn);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
  }, { rootMargin: '0px 0px -15% 0px' }).observe(sec);
}

/* ---------- nav: underline the section you're in ---------- */
function setupActiveNav() {
  const links = [...document.querySelectorAll('.nav-links a')];
  const page = document.body.dataset.page;
  const set = (a) => links.forEach((l) => l.classList.toggle('active', l === a));
  const base = page === 'kit' ? links.find((a) => a.getAttribute('href') === 'kit.html')
    : page === 'product' ? links.find((a) => a.getAttribute('href').endsWith('#binventory')) : null;
  const targets = links.map((a) => {
    const id = a.getAttribute('href').split('#')[1];
    const el = id && document.getElementById(id);
    return el && (page === 'home' || id === 'contact') ? [a, el] : null;
  }).filter(Boolean);
  const update = () => {
    const line = window.innerHeight * 0.35;
    let cur = null;
    targets.forEach(([a, el]) => { const r = el.getBoundingClientRect(); if (r.top <= line && r.bottom > line) cur = a; });
    set(cur || base);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- toast ---------- */
function toast(html) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = html; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const home = document.body.dataset.page === 'home';
  const navSlot = document.getElementById('nav-slot');
  if (navSlot) navSlot.outerHTML = navHTML(home);
  const footSlot = document.getElementById('footer-slot');
  if (footSlot) footSlot.outerHTML = footerHTML();
  setupRain(document);
  redBins(document.body);
  setupBintuFun();
  setupWalker();
  setupActiveNav();
  updateBinCount();

  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu-btn');
  if (menu) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  const onScroll = () => nav && nav.classList.toggle('scrolled', nav.getBoundingClientRect().top <= 0 && window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* scroll-in motion (content is always visible; it just slides up) */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
});
