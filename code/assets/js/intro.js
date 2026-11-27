/* =========================================================
   Intro: Bintu walks in, jumps on BIN, Sikki + tta turn into
   trash, BIN slides to the centre, you bin the trash, and the
   logo comes back with an "Ayo".
   Timeline numbers are in seconds — tweak them to change pacing.
   ========================================================= */
(() => {
  const intro = document.getElementById('intro');
  if (!intro) return;
  const stage = intro.querySelector('.intro-stage');
  const P = { sikki: intro.querySelector('.p-sikki'), bin: intro.querySelector('.p-bin'), tta: intro.querySelector('.p-tta') };
  const bintu = intro.querySelector('.bintu');
  const ayo = intro.querySelector('.ayo');
  const score = intro.querySelector('.score');
  const replayBtn = intro.querySelector('[data-replay]');

  // logo piece positions (fractions of the full wordmark width) and its height/width ratio
  const LOGO = { aspect: 0.2651, sikki: [0, 0.3924], bin: [0.3914, 0.3192], tta: [0.7071, 0.2929] };
  // Bintu poses: file + how much of the image width the bin body takes up (keeps the body the same size)
  const POSE = {
    wave: ['assets/img/bintu-wave.png', 0.607, 548 / 700, 52 / 700],
    idle: ['assets/img/bintu-idle.png', 0.767, 668 / 700, 70 / 700],
    hold: ['assets/img/bintu-wrapper.png', 0.601, 527 / 700, 49 / 700],
    thumb: ['assets/img/bintu-thumb.png', 0.631, 563 / 700, 66 / 700]
  };
  Object.values(POSE).forEach(([src]) => { const i = new Image(); i.src = src; });

  const T = { logo: 0.4, walkStart: 1.3, walkEnd: 3.3, crouch: 3.55, land: 4.15, settle: 4.4, scatter: 4.6, centred: 5.4, hint: 5.5 };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = (p) => p < 0 ? 0 : p > 1 ? 1 : p * p * (3 - 2 * p);

  let g, t0, items = [], state, drag = null, raf, pose = '';

  function geo() {
    const W = stage.clientWidth, H = stage.clientHeight;
    const lw = Math.min(W * 0.72, 840), lh = lw * LOGO.aspect;
    const lx = (W - lw) / 2, ly = H * 0.58 - lh / 2;
    const piece = (k) => ({ x: lx + LOGO[k][0] * lw, w: LOGO[k][1] * lw });
    const s = piece('sikki'), b = piece('bin'), t = piece('tta');
    const body = b.w * 0.74;                      // width of Bintu's body
    const landBottom = ly + lh * 0.07;           // Bintu stands on top of BIN
    const ground = ly + lh * 0.9;                // letters' baseline
    const gx = Math.min(W - body - 16, t.x + t.w + 24);
    return { W, H, lw, lh, lx, ly, s, b, t, body, landBottom, ground, gx, startX: W + 80, landX: b.x + (b.w - body) / 2, centreShift: W / 2 - (b.x + b.w / 2) };
  }

  function placePieces(shift) {
    [['sikki', g.s, 0], ['bin', g.b, shift], ['tta', g.t, 0]].forEach(([k, p, sh]) => {
      const el = P[k];
      el.style.width = p.w + 'px';
      el.style.transform = `translate(${p.x + sh}px, ${g.ly}px)`;
    });
    const size = parseFloat(getComputedStyle(ayo).fontSize) || 100;
    ayo.style.transform = `translate(${g.lx - size * 0.15}px, ${g.ly - size * 1.05}px) rotate(-6deg)`;
  }

  function setPose(name) {
    if (pose === name) return;
    pose = name; bintu.src = POSE[name][0];
  }

  function drawBintu(x, bottom, r, sx, sy) {
    const [, frac, ratio, left] = POSE[pose];
    const w = g.body / frac, h = w * ratio;
    const bodyLeft = x - w * left;
    bintu.style.width = w + 'px';
    bintu.style.transform = `translate(${bodyLeft}px, ${bottom - h}px) rotate(${r}deg) scale(${sx}, ${sy})`;
  }

  function bintuAt(t) {
    if (t < T.walkStart) return [g.startX, g.ground, 0, 1, 1];
    if (t < T.walkEnd) { const p = (t - T.walkStart) / (T.walkEnd - T.walkStart), w = Math.sin(p * Math.PI * 9); return [lerp(g.startX, g.gx, p), g.ground - Math.abs(w) * 16, w * 8, 1, 1]; }
    if (t < T.crouch) return [g.gx, g.ground, 0, 1.12, 0.8];
    if (t < T.land) { const p = (t - T.crouch) / (T.land - T.crouch); return [lerp(g.gx, g.landX, p), lerp(g.ground, g.landBottom, p) - 240 * 4 * p * (1 - p), -18 * Math.sin(p * Math.PI), 0.95, 1.08]; }
    if (t < T.settle) return [g.landX, g.landBottom, 0, 1.14, 0.84];
    return [g.landX, g.landBottom, 0, 1, 1];
  }

  function spawn() {
    const cy = g.ly + g.lh * 0.3;
    return [
      { kind: 'wrap', label: 'Exhibit A: wrapper', x: g.s.x + g.s.w * 0.15, y: cy, r: -12, vx: -7, vy: -17, vr: -9 },
      { kind: 'cup', label: 'Exhibit B: chai cup', x: g.s.x + g.s.w * 0.6, y: cy, r: 8, vx: -2, vy: -21, vr: 7 },
      { kind: 'bottle', label: 'Exhibit C: bottle', x: g.t.x + g.t.w * 0.3, y: cy, r: -20, vx: 9, vy: -18, vr: 10 }
    ].map((it, i) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'trash';
      el.setAttribute('aria-label', it.label + '. Press to throw it in the bin.');
      el.innerHTML = TRASH_SVG[it.kind] + `<span class="lbl">${it.label}</span>`;
      stage.appendChild(el);
      const obj = Object.assign(it, { el, binned: false, id: i });
      el.addEventListener('pointerdown', (e) => down(obj, e));
      el.addEventListener('click', (e) => { if (e.detail === 0) throwToBin(obj); });
      return obj;
    });
  }

  function binRect() {
    const s = stage.getBoundingClientRect(), b = bintu.getBoundingClientRect(), l = P.bin.getBoundingClientRect();
    return { x: Math.min(b.left, l.left) - s.left, y: b.top - s.top, w: Math.max(b.right, l.right) - Math.min(b.left, l.left), h: l.bottom - b.top };
  }
  const hit = (it, br) => { const cx = it.x + 60, cy = it.y + 55; return cx > br.x - 10 && cx < br.x + br.w + 10 && cy > br.y - 40 && cy < br.y + br.h * 0.6; };

  function throwToBin(it) {
    if (!state.playing || it.binned) return;
    const br = binRect(), t = 38, tx = br.x + br.w / 2 - 60, ty = br.y + 10;
    it.vx = (tx - it.x) / t; it.vy = (ty - it.y) / t - 0.5 * 0.7 * t; it.vr = 14;
  }
  function local(e) { const s = stage.getBoundingClientRect(); return { x: e.clientX - s.left, y: e.clientY - s.top }; }
  function down(it, e) {
    if (!state.playing || it.binned) return;
    e.preventDefault();
    try { it.el.setPointerCapture(e.pointerId); } catch (er) {}
    const p = local(e);
    drag = { it, ox: p.x - it.x, oy: p.y - it.y, sx: p.x, sy: p.y, lx: p.x, ly: p.y, vx: 0, vy: 0, moved: false };
  }
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = local(e);
    if (Math.abs(p.x - drag.sx) + Math.abs(p.y - drag.sy) > 6) drag.moved = true;
    drag.vx = p.x - drag.lx; drag.vy = p.y - drag.ly; drag.lx = p.x; drag.ly = p.y;
    drag.it.x = p.x - drag.ox; drag.it.y = p.y - drag.oy; drag.it.vx = drag.it.vy = 0;
  });
  const up = () => {
    if (!drag) return;
    const { it, moved, vx, vy } = drag; drag = null;
    if (!moved) { throwToBin(it); return; }
    it.vx = Math.max(-40, Math.min(40, vx * 1.2)); it.vy = Math.max(-40, Math.min(40, vy * 1.2)); it.vr = vx * 0.8;
    if (hit(it, binRect())) bin(it);
  };
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);

  function bin(it) {
    it.binned = true; it.el.classList.add('binned');
    P.bin.classList.remove('squash'); void P.bin.offsetWidth; P.bin.classList.add('squash');
    const done = items.filter((i) => i.binned).length;
    score.textContent = done + '/3 in the bin';
    if (done === items.length) win(); else setPose('hold');
  }

  function win() {
    state.playing = false; state.won = true; state.wonAt = (performance.now() - t0) / 1000;
    intro.classList.remove('playing'); intro.classList.add('won');
    setPose('thumb');
    P.sikki.className = 'piece p-sikki back'; P.tta.className = 'piece p-tta back';
  }

  function physics() {
    const H = g.H, W = g.W;
    items.forEach((it) => {
      if (!it.binned && !(drag && drag.it === it)) {
        const floor = H - 130;
        if (!(it.vx === 0 && it.vy === 0 && it.y >= floor - 1)) {
          it.vy += 0.7; it.x += it.vx; it.y += it.vy; it.r += it.vr;
          if (it.y > floor) { it.y = floor; it.vy *= -0.45; it.vx *= 0.75; it.vr *= 0.6; if (Math.abs(it.vy) < 1.2) it.vy = 0; if (Math.abs(it.vx) < 0.2) it.vx = 0; }
          if (it.x < 0) { it.x = 0; it.vx *= -0.6; }
          if (it.x > W - 120) { it.x = W - 120; it.vx *= -0.6; }
          if (it.y < -160) it.vy = Math.abs(it.vy);
          if (state.playing && it.vy > 0 && hit(it, binRect())) bin(it);
        }
      }
      it.el.style.transform = `translate(${it.x}px, ${it.y}px) rotate(${it.r}deg)`;
    });
  }

  function frame() {
    const t = (performance.now() - t0) / 1000;
    if (!state.shown && t >= T.logo) { state.shown = true; Object.values(P).forEach((el) => el.classList.add('show')); }
    if (!state.landed && t >= T.land) { state.landed = true; setPose('idle'); P.bin.classList.remove('show'); P.bin.classList.add('squash'); }
    if (!state.scattered && t >= T.scatter) {
      state.scattered = true; intro.classList.add('scattered');
      P.sikki.className = 'piece p-sikki poof'; P.tta.className = 'piece p-tta poof';
      items = spawn();
    }
    if (!state.playing && !state.won && t >= T.hint) { state.playing = true; intro.classList.add('playing'); }

    // BIN + Bintu slide to the centre while you play, then back when you win
    let shift = 0;
    if (state.won) shift = g.centreShift * (1 - ease((t - state.wonAt) / 0.8));
    else if (t >= T.scatter) shift = g.centreShift * ease((t - T.scatter) / (T.centred - T.scatter));

    if (t < T.land) setPose('wave');
    const [x, bottom, r, sx, sy] = bintuAt(t);
    drawBintu(x + (t >= T.land ? shift : 0), bottom, r, sx, sy);
    placePieces(shift);
    physics();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    cancelAnimationFrame(raf);
    items.forEach((i) => i.el.remove()); items = [];
    intro.classList.remove('playing', 'won', 'scattered');
    Object.entries(P).forEach(([k, el]) => { el.className = 'piece p-' + k; });
    state = { shown: false, landed: false, scattered: false, playing: false, won: false };
    score.textContent = '0/3 in the bin';
    pose = ''; setPose('wave');
    g = geo();
    t0 = performance.now() - (reduce ? T.hint * 1000 : 0);
    raf = requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => { const old = g; g = geo(); if (old) items.forEach((it) => { it.x *= g.W / old.W; it.y = Math.min(it.y, g.H - 130); }); });
  replayBtn.addEventListener('click', start);

  // pause the loop when the intro is off-screen
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!raf) raf = requestAnimationFrame(frame); }
    else { cancelAnimationFrame(raf); raf = 0; }
  }).observe(intro);

  start();
})();
