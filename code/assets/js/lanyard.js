/* =========================================================
   Lanyard band: one lanyard lying on a table, curving across
   the screen. Where it twists over, you see its black back.
   The design keeps sliding along it.
   Swap the strip in assets/img/lanyard.jpg to change the design.
   ========================================================= */
(() => {
  const band = document.querySelector('.lanyard-band');
  if (!band) return;
  const cv = band.querySelector('canvas'), ctx = cv.getContext('2d');
  const tex = new Image(); tex.src = 'assets/img/lanyard.jpg';
  const back = new Image(); back.src = 'assets/img/lanyard-back.jpg';   // the inside/back of the lanyard
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, dpr = 1, offset = 0, last = 0, raf = 0, visible = true;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = band.clientWidth; H = band.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(time) {
    const dt = last ? Math.min(50, time - last) : 16; last = time;
    if (!reduce) offset += dt * 0.06;          // speed of the design sliding along
    ctx.clearRect(0, 0, W, H);
    if (!tex.complete || !tex.naturalWidth) { raf = requestAnimationFrame(draw); return; }

    const ribbon = Math.min(96, H * 0.42);     // ribbon width when flat
    const scale = ribbon / tex.naturalHeight;
    const step = 2;
    const ph = time * 0.00025;
    for (let x = -step; x < W + step; x += step) {
      const k = x / W;
      const y = H / 2 + Math.sin(k * Math.PI * 2.2 + ph) * H * 0.16;     // the curve on the table
      const twist = 0.3 + 0.7 * Math.cos(k * Math.PI * 3.1 - ph * 1.4 + 0.6); // how flat/turned it is (mostly face-up)
      const h = Math.max(2, ribbon * Math.abs(twist));
      // soft shadow on the table
      ctx.fillStyle = 'rgba(1,1,1,0.10)';
      ctx.fillRect(x, y - h / 2 + 10, step + 0.6, h);
      if (twist > 0) {
        const u = (((x + offset) / scale) % tex.naturalWidth + tex.naturalWidth) % tex.naturalWidth;
        ctx.drawImage(tex, u, 0, Math.max(1, step / scale), tex.naturalHeight, x, y - h / 2, step + 0.6, h);
        ctx.fillStyle = `rgba(1,1,1,${(1 - twist) * 0.35})`;             // shading as it turns
        ctx.fillRect(x, y - h / 2, step + 0.6, h);
      } else {
        if (back.complete && back.naturalWidth) {                           // the back of the lanyard (striped side)
          const bs = ribbon / back.naturalHeight;
          const ub = ((((x + offset) / bs) % back.naturalWidth) + back.naturalWidth) % back.naturalWidth;
          ctx.drawImage(back, ub, 0, Math.max(1, step / bs), back.naturalHeight, x, y - h / 2, step + 0.6, h);
          ctx.fillStyle = `rgba(1,1,1,${0.15 + (1 - Math.abs(twist)) * 0.3})`;
          ctx.fillRect(x, y - h / 2, step + 0.6, h);
        } else {
          ctx.fillStyle = '#010101';
          ctx.fillRect(x, y - h / 2, step + 0.6, h);
        }
        ctx.fillStyle = 'rgba(250,246,237,0.55)';                           // thin edges so it shows on dark sections
        ctx.fillRect(x, y - h / 2, step + 0.6, 1.5);
        ctx.fillRect(x, y + h / 2 - 1.5, step + 0.6, 1.5);
        ctx.fillStyle = `rgba(255,255,255,${Math.abs(twist) * 0.08})`;
        ctx.fillRect(x, y - h / 2, step + 0.6, h * 0.3);
      }
    }
    if (visible && !reduce) raf = requestAnimationFrame(draw);
  }

  size();
  window.addEventListener('resize', () => { size(); if (reduce) draw(performance.now()); });
  tex.onload = () => { if (reduce) draw(performance.now()); };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !reduce) { last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  }).observe(band);
  raf = requestAnimationFrame(draw);
})();
