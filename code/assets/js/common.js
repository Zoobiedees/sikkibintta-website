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
    desc: 'The whole moment wrapped around you: the flick, the wrapper, the eyes, and Bintu watching from the hem. A small “I saw that.” sits on the back.',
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
    desc: 'Bintu pointing at the evidence. Big enough for your volunteer kit, your snacks, and the wrappers you carry home.',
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
      <div class="rain-zone" aria-label="A little game: tap to rain trash into Bintu">
        <button class="rain-btn sikki" type="button"><span class="red">Ayo</span> SikkiBINtta</button>
        <p class="rain-hint sub">Go on, tap it.</p>
        <div class="rain-bin"><img src="assets/img/bintu-idle.png" alt="Bintu the bin"></div>
      </div>
      <div class="foot-base"><span>Volunteer-run · Yelahanka, Bengaluru</span><span>Bintu is watching. Kindly.</span></div>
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
  let total = 0, timer;
  btn.addEventListener('click', () => {
    zone.querySelectorAll('.drop').forEach((d) => d.remove());
    const kinds = ['wrap', 'cup', 'bottle'];
    for (let i = 0; i < 12; i++) {
      const d = document.createElement('span');
      d.className = 'drop';
      d.style.left = (4 + ((i * 37) % 70)) + '%';
      d.style.animationDelay = (i * 0.09) + 's';
      d.innerHTML = TRASH_SVG[kinds[i % 3]];
      zone.appendChild(d);
    }
    total += 12;
    bin.src = 'assets/img/bintu-wrapper.png';
    clearTimeout(timer);
    timer = setTimeout(() => {
      bin.src = 'assets/img/bintu-thumb.png';
      hint.textContent = total + ' pieces binned. Again?';
    }, 1900);
  });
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
