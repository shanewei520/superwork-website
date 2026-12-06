(() => {
  "use strict";
  const section = document.getElementById("connections");
  if (!section) return;
  const map = section.querySelector(".connection-map"), svg = section.querySelector(".connection-lines"), core = map.querySelector(".connection-center"), toggle = section.querySelector(".connection-motion-toggle");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const ns = "http://www.w3.org/2000/svg";
  function drawConnections() {
    const bounds = map.getBoundingClientRect(), center = core.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
    svg.replaceChildren();
    map.querySelectorAll(".connection-node").forEach((node, index) => {
      const r = node.getBoundingClientRect(), left = r.left < center.left;
      const x = (left ? r.right : r.left) - bounds.left, y = r.top + r.height / 2 - bounds.top;
      const endX = (left ? center.left : center.right) - bounds.left, endY = center.top + center.height / 2 - bounds.top;
      const bend = x + (endX - x) * 0.55, d = `M${x} ${y} C${bend} ${y},${bend} ${endY},${endX} ${endY}`;
      for (const energy of [false, true]) {
        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", d);
        path.setAttribute("class", energy ? "connection-line-energy" : "connection-line-base");
        path.setAttribute("pathLength", "1");
        if (energy) path.style.setProperty("--route-delay", `${-index * 1.25}s`);
        svg.append(path);
      }
    });
  }
  let visible = false, paused = false;
  function sync() {
    section.classList.toggle("motion-active", visible && !document.hidden && !reduce.matches);
    section.classList.toggle("motion-paused", paused);
  }
  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    sync();
  }, { threshold: 0.12 });
  observer.observe(section);
  new ResizeObserver(drawConnections).observe(map);
  document.fonts.ready.then(drawConnections);
  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.textContent = paused ? "继续动效" : "暂停动效";
    toggle.setAttribute("aria-pressed", String(paused));
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  reduce.addEventListener("change", sync);
  drawConnections();
})();
