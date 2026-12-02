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
    photos: ['assets/img/products/saw-tee-front.jpg', 'assets/img/products/saw-tee-front-2.jpg', 'assets/img/products/saw-tee-back.jpg', 'assets/img/products/saw-tee-1.jpg'],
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
    photos: ['assets/img/products/binit-tee-front.jpg', 'assets/img/products/binit-tee-back.jpg', 'assets/img/products/binit-tee-1.jpg'],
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
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
      </button>
      <div class="nav-links" id="nav-links">
        <a href="${h}#who">Who we are</a>
        <a href="${h}#what">What we do</a>
        <a href="${h}#mission">Mission</a>
        <a href="kit.html">Volunteer kit</a>
        <a href="${h}#binventory"><span class="red">Bin</span>ventory</a>
        <a href="#contact">Contact</a>
      </div>
      <div class="nav-actions">
        <a class="btn btn-black bin-btn" href="cart.html" aria-label="Your bin">
          <svg class="bin-ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6 7l1.2 13h9.6L18 7M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="bin-txt">Your bin</span> <span class="bin-count" data-n="0">0</span>
        </a>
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
        <button class="rain-btn sikki" type="button" aria-label="Ayio SikkiBINtta. Tap BIN to bin the trash."><span class="red" data-part="ayio">Ayio</span> <span data-part="sikki">Sikki</span><span class="red" data-part="bin">BIN</span><span data-part="tta">tta</span></button>
        <p class="rain-hint sub">Go on, tap the BIN.</p>
        <div class="rain-side">
          <div class="rain-bin"><img src="assets/img/bintu-peek.png" alt="Binttu the bin, peeking"></div>
          <p class="rain-cap">Binttu is watching. Kindly.</p>
        </div>
      </div>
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
  const initBin = () => setPose(bin, 'peek');
  if (bin.complete) initBin(); else bin.addEventListener('load', initBin, { once: true });
  // what Binttu says as the pile grows (edit freely). [up to this many pieces, line]
  const SAYS = [
    [10, (n) => `Go on, bin them! ${n} in.`],
    [25, (n) => `${n} pieces, okay okay.`],
    [40, (n) => `Omg ${n}!`],
    [60, (n) => `${n}?! Binttu is getting full.`],
    [90, (n) => `${n}. You’re a legend, macha.`],
    [120, (n) => `${n}! Okay, Binttu needs a nap.`],
    [160, (n) => `${n}. Nap cancelled. Keep going.`],
    [200, (n) => `${n}?! BBMP should hire you.`],
    [250, (n) => `${n}. Binttu has seen things.`],
    [320, (n) => `${n}! Is this your full-time job now?`],
    [400, (n) => `${n}. Binttu is calling his mom.`],
    [500, (n) => `${n}! Certified Bengaluru hero.`],
    [Infinity, (n) => `${n}. Okay you win. Ayio!`]
  ];
  const OOPS = ['Oops, missed it!', 'Whoops, all on the floor.', 'Binttu blinked. Zero.', 'Air ball, macha.'];
  const kinds = ['wrap', 'cup', 'bottle'];
  let total = 0, timer;
  const WRONG = ['Not there! Tap the BIN.', 'Trash everywhere. Aim for the BIN, macha.', 'Ayio, that’s littering. Try BIN.', 'Binttu is judging you. Tap BIN.'];
  btn.addEventListener('click', (e) => {
    const part = (e.target.closest('[data-part]') || {}).dataset?.part || 'bin';
    const toBin = part === 'bin';
    const count = 5 + Math.floor(Math.random() * 10);           // 5 to 14 pieces each tap
    const allMiss = toBin && Math.random() < 0.1;               // even on BIN, sometimes all miss
    const zr = zone.getBoundingClientRect();
    const ox = e.clientX ? e.clientX - zr.left : zr.width * 0.3, oy = e.clientY ? e.clientY - zr.top : 80;
    let left = count, made = 0, missed = 0;
    setPose(bin, toBin ? 'wrapper' : 'shrug');
    for (let i = 0; i < count; i++) {
      const d = document.createElement('span');
      const kind = TRASH_SVG[kinds[Math.floor(Math.random() * 3)]];
      d.innerHTML = kind;
      d.style.animationDelay = (i * 0.07).toFixed(2) + 's';
      let miss;
      if (toBin) {
        miss = allMiss || Math.random() < 0.2;
        d.className = 'drop' + (miss ? ' missed' : '');
        d.style.left = (3 + Math.random() * 72) + '%';
      } else {                                                   // flies off in every direction from where you tapped
        miss = true;
        d.className = 'drop scatter';
        d.style.left = ox - 22 + 'px'; d.style.top = oy - 20 + 'px';
        const ang = Math.random() * Math.PI * 2, dist = 300 + Math.random() * 500;
        d.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
        d.style.setProperty('--dy', Math.sin(ang) * dist * 0.7 + 'px');
        d.style.setProperty('--rot', (Math.random() * 1080 - 540) + 'deg');
      }
      d.addEventListener('animationend', () => {
        d.remove(); left--;
        if (miss) missed++; else { made++; total++; }
        if (!left) {
          const line = SAYS.find(([max]) => total <= max)[1](total);
          hint.textContent = !toBin ? WRONG[Math.floor(Math.random() * WRONG.length)]
            : made === 0 ? OOPS[Math.floor(Math.random() * OOPS.length)] + ` Still ${total}.`
            : missed ? `+${made}! Oops, ${missed} missed. ${line}` : `+${made}! ${line}`;
          clearTimeout(timer);
          timer = setTimeout(() => setPose(bin, !toBin || made === 0 ? 'shrug' : (total % 2 ? 'thumb' : 'self')), 120);
        }
      });
      zone.appendChild(d);
    }
  });
}

/* ---------- every "BIN" in red ---------- */
function redBins(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (/BIN/.test(n.nodeValue) && !n.parentElement.closest('.red, .btn, script, style, title, .no-red') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT)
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

/* ---------- Binttu poses that keep the same size + spot ----------
   [body width as share of image width, body centre as share of image width, image w, image h] */
const POSE_M = {"idle": [0.7671, 0.4836, 700, 668], "magnify": [0.7257, 0.4643, 700, 639], "salute": [0.6843, 0.4193, 700, 599], "point": [0.6129, 0.3993, 700, 547], "wave": [0.6071, 0.3779, 700, 548], "shrug": [0.6143, 0.4929, 700, 537], "self": [0.7243, 0.4736, 700, 659], "scratch": [0.7486, 0.44, 700, 679], "thumb": [0.6314, 0.41, 700, 563], "wrapper": [0.6014, 0.3707, 700, 527], "torch": [0.5314, 0.3257, 700, 485], "peek": [0.8975, 0.4564, 527, 700]};
const poseOf = (src) => (src.match(/bintu-([a-z]+)\./) || [])[1];
function bodyIn(W, H, m) {            // where the body sits when the pose is drawn "contain" in a W×H box
  const s = Math.min(W / m[2], H / m[3]);
  const left = (W - s * m[2]) / 2;
  return { width: s * m[2] * m[0], centre: left + m[1] * s * m[2] };
}
function setPose(img, pose) {
  if (!img.dataset.boxW) {                                   // lock the box from the first pose
    if (!img.offsetWidth) return;
    img.dataset.boxW = img.offsetWidth; img.dataset.boxH = img.offsetHeight; img.dataset.home = poseOf(img.getAttribute('src'));
    img.style.width = img.offsetWidth + 'px'; img.style.height = img.offsetHeight + 'px';
    img.style.objectFit = 'contain'; img.style.objectPosition = '50% 100%'; img.style.transformOrigin = '50% 100%';
  }
  const W = +img.dataset.boxW, H = +img.dataset.boxH;
  const home = bodyIn(W, H, POSE_M[img.dataset.home]), now = bodyIn(W, H, POSE_M[pose]);
  const k = home.width / now.width;
  const dx = home.centre - (W / 2 + (now.centre - W / 2) * k);
  img.src = `assets/img/bintu-${pose}.png`;
  img.style.transform = `translateX(${dx.toFixed(1)}px) scale(${k.toFixed(3)})`;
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
  const other = (img) => { const cur = poseOf(img.src); let p; do { p = POSES[Math.floor(Math.random() * POSES.length)]; } while (p === cur); return p; };
  document.querySelectorAll('.bintu-fun').forEach((img) => {
    const init = () => setPose(img, poseOf(img.getAttribute('src')));
    if (img.complete) init(); else img.addEventListener('load', init, { once: true });
    img.addEventListener('mouseenter', () => setPose(img, other(img)));
    img.addEventListener('mouseleave', () => setPose(img, img.dataset.home));
    img.addEventListener('click', () => {
      taps++;
      setPose(img, other(img));
      img.classList.remove('boing'); void img.offsetWidth; img.classList.add('boing');
      if (SAY[taps]) say(img, SAY[taps]);
    });
  });
}

/* ---------- a tiny Binttu wandering along one section's bottom edge ---------- */
function setupWalker() {
  const spots = [...document.querySelectorAll('.walkable')];
  if (!spots.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // always on the homepage; on other pages only sometimes
  if (document.body.dataset.page !== 'home' && Math.random() < 0.5) return;
  const sec = spots[Math.floor(Math.random() * spots.length)];   // one random section per visit
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'walker'; btn.setAttribute('aria-label', 'A tiny Binttu wandering by. Tap to say hi.');
  btn.innerHTML = '<img src="assets/img/bintu-idle.png" alt="">';
  const img = btn.querySelector('img');
  let x = 0, dir = Math.random() < 0.5 ? 1 : -1, mode = 'walk', speed = 1, pause = 0, hop = 26, t = 0, raf = 0, running = false;
  const W = () => sec.clientWidth;
  function tick() {
    t += 1;
    if (mode === 'walk') {
      if (pause > 0) { pause--; }
      else {
        x += speed * dir;
        if (Math.random() < 0.004) pause = 60 + Math.random() * 80;              // stops to look around
        if (Math.random() < 0.006 && hop <= 0) hop = 26;                          // little jump
        if (x > W() - 70 || x < 6) { dir *= -1; x = Math.max(6, Math.min(W() - 70, x)); }   // turns around at the edges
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
  x = sec.clientWidth * (0.15 + Math.random() * 0.6);         // pops up somewhere visible with a hop
  btn.style.transform = `translate(${x}px, 0)`;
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
function toast(html) {  /* layout: picture + text, button underneath */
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
