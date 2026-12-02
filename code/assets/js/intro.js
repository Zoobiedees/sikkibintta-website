/* =========================================================
   Intro:
   1. yellow screen, SikkiBINtta pops in
   2. Binttu waddles in and jumps onto BIN
   3. holds for 2 seconds
   4. Sikki + tta turn into trash, BIN + Binttu slide to the centre
   5. you bin the trash
   6. Binttu gives a thumbs up, then "Ayio" + the full logo appear in one line
   Timeline numbers are in seconds: tweak T to change pacing.
   ========================================================= */
(() => {
  const intro = document.getElementById('intro');
  if (!intro) return;
  const stage = intro.querySelector('.intro-stage');
  const P = { sikki: intro.querySelector('.p-sikki'), bin: intro.querySelector('.p-bin'), tta: intro.querySelector('.p-tta') };
  const bintu = intro.querySelector('.bintu');
  const ayio = intro.querySelector('.ayio');
  const finalLogo = intro.querySelector('.final-logo');
  const hint = intro.querySelector('.hint');
  const score = intro.querySelector('.score');
  const replayBtn = intro.querySelector('[data-replay]');

  // logo piece positions (fractions of the wordmark width) and height/width ratio
  const LOGO = { aspect: 0.2651, sikki: [0, 0.3924], bin: [0.3914, 0.3192], tta: [0.7071, 0.2929] };
  // Binttu poses: [file, share of image width that is the bin body, height/width, where the body starts]
  const POSE = {
    wave: ['assets/img/bintu-wave.png', 0.607, 548 / 700, 52 / 700],
    idle: ['assets/img/bintu-idle.png', 0.767, 668 / 700, 70 / 700],
    hold: ['assets/img/bintu-wrapper.png', 0.601, 527 / 700, 49 / 700],
    thumb: ['assets/img/bintu-thumb.png', 0.631, 563 / 700, 66 / 700]
  };
  const TALLEST = 1.28;   // tallest pose height ÷ body width
  Object.values(POSE).forEach(([src]) => { const i = new Image(); i.src = src; });

  const T = { logo: 0.4, walkStart: 1.3, walkEnd: 3.3, crouch: 3.55, land: 4.15, settle: 4.4, scatter: 6.15, centred: 7.0, hint: 7.1, finale: 1.0 };
  const GAP = 60;   // space between the instruction line and Binttu
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = (p) => p < 0 ? 0 : p > 1 ? 1 : p * p * (3 - 2 * p);

  let g, t0, items = [], state, drag = null, raf = 0, pose = '';

  function geo() {
    const W = stage.clientWidth, H = stage.clientHeight;
    let lw = W < 600 ? W * 0.9 : Math.min(W * 0.72, 840);
    // make sure Binttu (standing on BIN) stays at least GAP below the instruction line
    const hintBottom = hint.offsetTop + hint.offsetHeight + 14;
    let lh, ly, body, landBottom;
    for (let i = 0; i < 6; i++) {
      lh = lw * LOGO.aspect;
      body = LOGO.bin[1] * lw * 0.74;
      // during the game Binttu stands on the ground line (BIN is gone), so check the gap there
      ly = Math.max(H * 0.56 - lh / 2, hintBottom + GAP + body * TALLEST - lh * 0.9);
      if (ly + lh < H - 150) break;
      lw *= 0.88;   // short screens: shrink the logo until it fits
    }
    landBottom = ly + lh * 0.07;
    const lx = (W - lw) / 2;
    const piece = (k) => ({ x: lx + LOGO[k][0] * lw, w: LOGO[k][1] * lw });
    const s = piece('sikki'), b = piece('bin'), t = piece('tta');
    const ground = ly + lh * 0.9;
    const gx = Math.min(W - body - 16, t.x + t.w + 24);
    const landX = b.x + (b.w - body) / 2;
    return { W, H, lw, lh, lx, ly, s, b, t, body, landBottom, ground, gx, startX: W + 80, landX, centreShift: W / 2 - (landX + body / 2) };
  }

  function placePieces() {
    ['sikki', 'bin', 'tta'].forEach((k) => {
      const L = fin || { lw: g.lw, lx: g.lx, ly: g.ly };
      P[k].style.width = LOGO[k][1] * L.lw + 'px';
      P[k].style.transform = `translate(${L.lx + LOGO[k][0] * L.lw}px, ${L.ly}px)`;
    });
  }

  // finale: the same SikkiBINtta wordmark from the start (same size), with "Ayio" next to it.
  // Desktop: "Ayio" copies the footer's Ayio (same font, size, red) and sits on the left, the pair centred.
  // Phone: "Ayio" sits above the wordmark, a little smaller than it.
  let fin = null;   // finale layout for the wordmark pieces
  function placeFinale() {
    const phone = g.W < 600;
    // Sikki's letters fill the whole font size; the wordmark's letters are ~85% of its height.
    // Desktop: same letter height as SikkiBINtta. Phone: a bit smaller than it, sitting above.
    let lw = g.lw, size = phone ? g.lh * 0.66 : g.lh * 0.85;
    ayio.style.fontSize = size + 'px';
    let aw = ayio.offsetWidth, gap = size * 0.22;
    if (!phone) {                                   // shrink the whole line if it's too wide for the screen
      const k = Math.min(1, (g.W * 0.86) / (aw + gap + lw));
      lw *= k; size *= k; aw *= k; gap *= k;
      ayio.style.fontSize = size + 'px';
    }
    const lh = lw * LOGO.aspect, ly = g.ly + (g.lh - lh) / 2, ah = ayio.offsetHeight;
    const lx = phone ? (g.W - lw) / 2 : (g.W - (aw + gap + lw)) / 2 + aw + gap;
    fin = { lw, lh, lx, ly };
    if (phone) ayio.style.transform = `translate(${(g.W - ayio.offsetWidth) / 2}px, ${ly - ah - size * 0.1}px)`;
    else ayio.style.transform = `translate(${lx - gap - aw}px, ${ly + lh * 0.51 - ah / 2}px)`;
  }

  function setPose(name) { if (pose !== name) { pose = name; bintu.src = POSE[name][0]; } }

  function drawBintu(x, bottom, r, sx, sy) {
    const [, frac, ratio, left] = POSE[pose];
    const w = g.body / frac, h = w * ratio;
    bintu.style.width = w + 'px';
    bintu.style.transform = `translate(${x - w * left}px, ${bottom - h}px) rotate(${r}deg) scale(${sx}, ${sy})`;
  }

  function bintuAt(t) {
    if (t < T.walkStart) return [g.startX, g.ground, 0, 1, 1];
    if (t < T.walkEnd) { const p = (t - T.walkStart) / (T.walkEnd - T.walkStart), w = Math.sin(p * Math.PI * 9); return [lerp(g.startX, g.gx, p), g.ground - Math.abs(w) * 16, w * 8, 1, 1]; }
    if (t < T.crouch) return [g.gx, g.ground, 0, 1.12, 0.8];
    if (t < T.land) { const p = (t - T.crouch) / (T.land - T.crouch); return [lerp(g.gx, g.landX, p), lerp(g.ground, g.landBottom, p) - 240 * 4 * p * (1 - p), -18 * Math.sin(p * Math.PI), 0.95, 1.08]; }
    if (t < T.settle) return [g.landX, g.landBottom, 0, 1.14, 0.84];
    // little idle bounce while waiting on BIN
    if (t < T.scatter) return [g.landX, g.landBottom - Math.abs(Math.sin((t - T.settle) * 4)) * 4, 0, 1, 1];
    // BIN disappears: Binttu hops down to the ground and slides to the centre
    const p = ease((t - T.scatter) / (T.centred - T.scatter));
    const x = g.landX + g.centreShift * p;
    const y = lerp(g.landBottom, g.ground, p) - Math.sin(p * Math.PI) * 60;
    const land = t > T.centred && t < T.centred + 0.25;
    const gulp = state.gulpAt && t - state.gulpAt < 0.3;
    return [x, y, 0, land || gulp ? 1.12 : 1, land || gulp ? 0.86 : 1];
  }

  function spawn() {
    const cy = g.ly + g.lh * 0.3;
    return [
      { kind: 'wrap', label: 'Exhibit A: wrapper', x: g.s.x + g.s.w * 0.15, y: cy, r: -12, vx: -7, vy: -17, vr: -9 },
      { kind: 'cup', label: 'Exhibit B: chai cup', x: g.s.x + g.s.w * 0.6, y: cy, r: 8, vx: -2, vy: -21, vr: 7 },
      { kind: 'bottle', label: 'Exhibit C: bottle', x: g.t.x + g.t.w * 0.3, y: cy, r: -20, vx: 9, vy: -18, vr: 10 }
    ].map((it) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'trash';
      el.setAttribute('aria-label', it.label + '. Press to throw it in the bin.');
      el.innerHTML = TRASH_SVG[it.kind] + `<span class="lbl">${it.label}</span>`;
      stage.appendChild(el);
      const obj = Object.assign(it, { el, binned: false });
      el.addEventListener('pointerdown', (e) => down(obj, e));
      el.addEventListener('click', (e) => { if (e.detail === 0) throwToBin(obj); });
      return obj;
    });
  }

  function binRect() {
    const s = stage.getBoundingClientRect(), b = bintu.getBoundingClientRect();
    return { x: b.left - s.left, y: b.top - s.top, w: b.width, h: b.height };
  }
  const hit = (it, br) => { const cx = it.x + 60, cy = it.y + 55; return cx > br.x - 10 && cx < br.x + br.w + 10 && cy > br.y - 40 && cy < br.y + br.h * 0.6; };

  function throwToBin(it) {
    if (!state.playing || it.binned) return;
    const br = binRect(), t = 38, tx = br.x + br.w / 2 - 60, ty = br.y + 10;
    it.vx = (tx - it.x) / t; it.vy = (ty - it.y) / t - 0.5 * 0.7 * t; it.vr = 14;
  }
  const local = (e) => { const s = stage.getBoundingClientRect(); return { x: e.clientX - s.left, y: e.clientY - s.top }; };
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
    state.gulpAt = (performance.now() - t0) / 1000;
    const done = items.filter((i) => i.binned).length;
    score.textContent = done + '/3 in the bin';
    if (done === items.length) win(); else setPose('hold');
  }

  function win() {
    state.playing = false; state.won = true; state.wonAt = (performance.now() - t0) / 1000;
    intro.classList.remove('playing'); intro.classList.add('won');
    setPose('thumb');
  }

  function physics() {
    items.forEach((it) => {
      if (!it.binned && !(drag && drag.it === it)) {
        const floor = g.H - 130;
        if (!(it.vx === 0 && it.vy === 0 && it.y >= floor - 1)) {
          it.vy += 0.7; it.x += it.vx; it.y += it.vy; it.r += it.vr;
          if (it.y > floor) { it.y = floor; it.vy *= -0.45; it.vx *= 0.75; it.vr *= 0.6; if (Math.abs(it.vy) < 1.2) it.vy = 0; if (Math.abs(it.vx) < 0.2) it.vx = 0; }
          if (it.x < 0) { it.x = 0; it.vx *= -0.6; }
          if (it.x > g.W - 120) { it.x = g.W - 120; it.vx *= -0.6; }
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
      P.sikki.className = 'piece p-sikki poof'; P.tta.className = 'piece p-tta poof'; P.bin.className = 'piece p-bin poof';
      items = spawn();
    }
    if (!state.playing && !state.won && t >= T.hint) { state.playing = true; intro.classList.add('playing'); }
    if (state.won && !state.finale && t >= state.wonAt + T.finale) {
      state.finale = true; placeFinale(); intro.classList.add('finale');
      Object.keys(P).forEach((k) => { P[k].className = 'piece p-' + k + ' back'; });
    }

    if (t < T.land) setPose('wave');
    const [x, bottom, r, sx, sy] = bintuAt(t);
    drawBintu(x, bottom, r, sx, sy);
    placePieces();
    physics();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    cancelAnimationFrame(raf);
    items.forEach((i) => i.el.remove()); items = [];
    intro.classList.remove('playing', 'won', 'scattered', 'finale');
    Object.keys(P).forEach((k) => { P[k].className = 'piece p-' + k; });
    fin = null;
    state = { shown: false, landed: false, scattered: false, playing: false, won: false, finale: false };
    score.textContent = '0/3 in the bin';
    pose = ''; setPose('wave');
    g = geo();
    t0 = performance.now() - (reduce ? T.hint * 1000 : 0);
    raf = requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => {
    const old = g; g = geo();
    if (old) items.forEach((it) => { it.x *= g.W / old.W; it.y = Math.min(it.y, g.H - 130); });
    if (state && state.finale) placeFinale();
  });
  replayBtn.addEventListener('click', start);

  // pause when the intro is scrolled away
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!raf) raf = requestAnimationFrame(frame); }
    else { cancelAnimationFrame(raf); raf = 0; }
  }).observe(intro);

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (state && !state.playing && !state.won) g = geo(); });
  start();
})();
