(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const scenes = /* @__PURE__ */ new Map();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
      const renderer = scenes.get(entry.target);
      if (renderer) renderer.visible = entry.isIntersecting;
    }
    schedule();
  }, { threshold: 0.05 });
  document.querySelectorAll("main>section,footer").forEach((section) => observer.observe(section));
  const displaySeen = /* @__PURE__ */ new WeakSet();
  const displayObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || reduced.matches || displaySeen.has(entry.target)) continue;
      displaySeen.add(entry.target);
      entry.target.animate([{ clipPath: "inset(0 0 100% 0)", transform: "translateY(14px)" }, { clipPath: "inset(0)", transform: "translateY(0)" }], { duration: 850, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  }, { threshold: 0.5 });
  document.querySelectorAll(".finale-wordmark").forEach((display) => displayObserver.observe(display));
  class ParticleSurface {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.mode = canvas.dataset.particles;
      this.visible = false;
      this.time = 0;
      this.resize = this.resize.bind(this);
      this.sizeObserver = new ResizeObserver(this.resize);
      this.sizeObserver.observe(canvas);
    }
    resize() {
      const box = this.canvas.getBoundingClientRect();
      this.w = box.width;
      this.h = box.height;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      this.canvas.width = Math.round(this.w * ratio);
      this.canvas.height = Math.round(this.h * ratio);
      this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      this.draw();
    }
    draw() {
      const { ctx, w, h, time: t } = this;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      if (this.mode === "vault") {
        this.drawVault();
        return;
      }
      const cols = w < 600 ? 66 : 115, rows = w < 600 ? 27 : 40;
      const closing = this.mode === "wave";
      for (let row = 0; row < rows; row++) {
        const v = row / (rows - 1);
        for (let col = 0; col < cols; col++) {
          const u = col / (cols - 1), x = u * w;
          const ripple = Math.sin(u * 7.4 + t * 0.5 + v * 2.4) * Math.cos(u * 2.2 - t * 0.25 + v * 1.5);
          const y = closing ? h * 0.7 + (v - 0.5) * h * 0.38 + ripple * h * 0.12 + Math.sin(u * 5.3 - t * 0.36) * h * 0.08 : h * 0.5 + (v - 0.5) * h * 0.63 + ripple * h * 0.16;
          const edge = Math.pow(Math.sin(Math.PI * u), 0.65) * Math.pow(Math.sin(Math.PI * v), 0.4);
          const shine = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(u * 8 - t * 0.7 + v * 3), 3);
          ctx.fillStyle = `rgba(167,227,190,${edge * (0.25 + shine * 0.7)})`;
          ctx.beginPath();
          ctx.arc(x, y, (0.6 + shine * 0.85) * (w < 600 ? 0.85 : 1), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!closing) this.drawRoutes();
    }
    drawVault() {
      const { ctx, w, h, time: t } = this, r = Math.min(w * 0.34, h * 0.405), cx = w * 0.5, cy = h * 0.5;
      const angle = t * 0.15, tilt = 0.35;
      function point(lat, lon, scale = 1) {
        const a = lon + angle, x = Math.cos(lat) * Math.cos(a), y = Math.sin(lat), z = Math.cos(lat) * Math.sin(a);
        return { x: cx + x * r * scale, y: cy + (y * Math.cos(tilt) - z * Math.sin(tilt)) * r * scale, z };
      }
      for (const front of [false, true]) {
        for (let meridian = 0; meridian < 18; meridian++) {
          const lon = meridian / 18 * Math.PI * 2;
          ctx.beginPath();
          let drawing = false;
          for (let step = 0; step <= 70; step++) {
            const p = point(-Math.PI / 2 + step / 70 * Math.PI, lon);
            if (p.z >= 0 !== front) {
              drawing = false;
              continue;
            }
            drawing ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
            drawing = true;
          }
          ctx.strokeStyle = front ? "rgba(63,114,80,.23)" : "rgba(63,114,80,.07)";
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
        for (let band = 1; band < 10; band++) {
          const lat = -Math.PI / 2 + band / 10 * Math.PI;
          ctx.beginPath();
          let drawing = false;
          for (let step = 0; step <= 110; step++) {
            const p = point(lat, step / 110 * Math.PI * 2);
            if (p.z >= 0 !== front) {
              drawing = false;
              continue;
            }
            drawing ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
            drawing = true;
          }
          ctx.strokeStyle = front ? "rgba(63,114,80,.29)" : "rgba(63,114,80,.08)";
          ctx.stroke();
        }
      }
      for (let track = 0; track < 2; track++) {
        ctx.beginPath();
        for (let step = 0; step <= 120; step++) {
          const a = step / 120 * Math.PI * 2, x = Math.cos(a) * r * 1.18, y = Math.sin(a) * r * 0.46;
          const rotation = track === 0 ? -0.45 : 0.7;
          const px = cx + x * Math.cos(rotation) - y * Math.sin(rotation), py = cy + x * Math.sin(rotation) + y * Math.cos(rotation);
          step ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.strokeStyle = "rgba(63,114,80,.16)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        for (let tail = 0; tail < 18; tail++) {
          const a = t * (track === 0 ? 0.37 : -0.29) + track * 2 - tail * 0.014, x = Math.cos(a) * r * 1.18, y = Math.sin(a) * r * 0.46, rotation = track === 0 ? -0.45 : 0.7;
          ctx.fillStyle = `rgba(49,110,70,${(1 - tail / 18) * 0.7})`;
          ctx.beginPath();
          ctx.arc(cx + x * Math.cos(rotation) - y * Math.sin(rotation), cy + x * Math.sin(rotation) + y * Math.cos(rotation), tail === 0 ? 2.5 : 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    drawRoutes() {
      const { ctx, w, h, time: t } = this;
      const positions = w < 600 ? [[0.16, 0.17], [0.1, 0.7], [0.86, 0.17], [0.9, 0.7]] : [[0.2, 0.27], [0.13, 0.72], [0.85, 0.3], [0.88, 0.72]];
      positions.forEach(([u, v], index) => {
        const x = u * w, y = v * h, cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = "rgba(168,229,192,.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x + (cx - x) * 0.5, y, cx, cy, cx, cy);
        ctx.stroke();
        const phase = (t * 0.19 + index * 0.24) % 1;
        for (let j = 0; j < 12; j++) {
          const k = (phase + j * 6e-3) % 1, inv = 1 - k;
          const bx = inv * inv * inv * x + 3 * inv * inv * k * (x + (cx - x) * 0.5) + 3 * inv * k * k * cx + k * k * k * cx;
          const by = inv * inv * inv * y + 3 * inv * inv * k * y + 3 * inv * k * k * cy + k * k * k * cy;
          ctx.fillStyle = `rgba(199,255,217,${(1 - j / 12) * 0.8})`;
          ctx.beginPath();
          ctx.arc(bx, by, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
  }
  document.querySelectorAll("[data-particles]").forEach((canvas) => {
    const renderer = new ParticleSurface(canvas);
    scenes.set(canvas.closest("section,footer"), renderer);
  });
  let frame = 0, lastTime = 0;
  function schedule() {
    if (!frame && !reduced.matches && !document.hidden && [...scenes.values()].some((r) => r.visible)) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function tick(now) {
    frame = 0;
    if (reduced.matches || document.hidden) return;
    const delta = Math.min((now - lastTime) / 1e3, 0.05);
    lastTime = now;
    let active = false;
    for (const renderer of scenes.values()) if (renderer.visible) {
      renderer.time += delta;
      renderer.draw();
      active = true;
    }
    if (active) frame = requestAnimationFrame(tick);
  }
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", () => {
    for (const renderer of scenes.values()) {
      renderer.time = 0;
      renderer.draw();
    }
    if (!reduced.matches) schedule();
  });
})();
