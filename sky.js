/* ---------- the sky: a star-trail time-lapse over the mountain ----------
   Stars turn around a celestial pole above the frame. Each star is drawn as an arc whose tail fades,
   so the trails grow in as the "exposure" starts and then keep turning. Now and then a shooting star. */
(function sky() {
  const canvas = document.querySelector(".sky");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TINTS = ["255,255,255", "255,255,255", "233,226,255", "201,182,255", "214,228,255"];
  let w = 0, h = 0, dpr = 1, pole = { x: 0, y: 0 }, stars = [], running = false, last = 0, t0 = 0, raf = 0;
  let meteor = null, nextMeteor = 4000;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pole = { x: w * 0.66, y: -h * 0.08 };
    const far = Math.hypot(Math.max(pole.x, w - pole.x), h - pole.y);
    const count = Math.round(Math.min(900, (w * h) / 2400));
    stars = Array.from({ length: count }, () => {
      const r = Math.sqrt(Math.random()) * far * 1.05 + 4;
      const big = Math.random() < 0.08;
      return {
        r, a: Math.random() * Math.PI * 2,
        size: big ? 1.1 + Math.random() * 0.9 : 0.35 + Math.random() * 0.6,
        alpha: big ? 0.75 + Math.random() * 0.25 : 0.25 + Math.random() * 0.45,
        tint: TINTS[(Math.random() * TINTS.length) | 0],
        tw: Math.random() * Math.PI * 2,
      };
    });
  }

  function draw(now) {
    const dt = Math.min(now - last, 50); last = now;
    const age = (now - t0) / 1000;
    const speed = 0.045;                                     // radians per second
    const trail = still ? 0.12 : Math.min(0.5, 0.04 + age * 0.06); // trails grow in like a long exposure
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    for (const s of stars) {
      if (!still) s.a += speed * dt / 1000;
      const tw = 0.82 + 0.18 * Math.sin(now / 900 + s.tw);
      const segs = 5;
      for (let i = 0; i < segs; i++) {
        const a1 = s.a - trail * (1 - i / segs), a2 = s.a - trail * (1 - (i + 1) / segs);
        ctx.beginPath();
        ctx.arc(pole.x, pole.y, s.r, a1, a2);
        ctx.strokeStyle = `rgba(${s.tint},${(s.alpha * ((i + 1) / segs) ** 2 * 0.7).toFixed(3)})`;
        ctx.lineWidth = s.size;
        ctx.stroke();
      }
      const x = pole.x + Math.cos(s.a) * s.r, y = pole.y + Math.sin(s.a) * s.r;
      if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue;
      ctx.beginPath();
      ctx.arc(x, y, s.size * 0.9, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.tint},${(s.alpha * tw).toFixed(3)})`;
      ctx.fill();
    }
    if (!still) {
      nextMeteor -= dt;
      if (!meteor && nextMeteor <= 0) {
        const ang = Math.PI * (0.12 + Math.random() * 0.12);
        meteor = { x: w * (0.35 + Math.random() * 0.55), y: h * (0.02 + Math.random() * 0.2), vx: -Math.cos(ang), vy: Math.sin(ang), life: 0, dur: 900 + Math.random() * 500, len: 140 + Math.random() * 120 };
        nextMeteor = 6000 + Math.random() * 7000;
      }
      if (meteor) {
        meteor.life += dt;
        const p = meteor.life / meteor.dur, d = p * 520;
        const hx = meteor.x + meteor.vx * d, hy = meteor.y + meteor.vy * d;
        const tx = hx - meteor.vx * meteor.len * Math.min(1, p * 3), ty = hy - meteor.vy * meteor.len * Math.min(1, p * 3);
        const fade = Math.sin(Math.PI * Math.min(p, 1));
        const g = ctx.createLinearGradient(hx, hy, tx, ty);
        g.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`); g.addColorStop(0.3, `rgba(201,182,255,${0.5 * fade})`); g.addColorStop(1, "rgba(201,182,255,0)");
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.stroke();
        if (p >= 1) meteor = null;
      }
    }
    if (running && !still) raf = requestAnimationFrame(draw);
  }

  function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(draw); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  resize();
  t0 = performance.now(); last = t0;
  draw(t0);
  requestAnimationFrame(() => canvas.classList.add("on"));
  if (still) return;
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (!running) draw(performance.now()); }, 150); });
  let inView = true;
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView && !document.hidden ? start() : stop(); }).observe(canvas);
  document.addEventListener("visibilitychange", () => (document.hidden || !inView ? stop() : start()));
})();
