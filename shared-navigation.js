(() => {
  "use strict";
  const header = document.querySelector(".unified-header");
  if (!header) return;
  const toggle = header.querySelector(".menu-toggle"), nav = header.querySelector(".nav-links");
  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  header.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia("(min-width: 701px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
  let intendedSection = "", intendedUntil = 0;
  nav.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", () => {
    intendedSection = link.hash.slice(1);
    intendedUntil = performance.now() + 1500;
  }));
  const targets = [...nav.querySelectorAll("a")].map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const sectionMap = { scenarios: "scenes", scenes: "scenarios", connections: "process", process: "connections", control: "control", download: "download", questions: "control" };
  document.querySelectorAll(".version-switch a:not([aria-current]),.edition-switch-link").forEach((link) => link.addEventListener("click", () => {
    const sections = [...document.querySelectorAll("main>section,footer[id]")];
    const reached = sections.filter((section) => section.getBoundingClientRect().top <= innerHeight * 0.4);
    const current = reached[reached.length - 1];
    const url = new URL(link.href);
    const chapter = performance.now() < intendedUntil ? intendedSection : current == null ? void 0 : current.id;
    if (chapter && sectionMap[chapter]) url.hash = sectionMap[chapter];
    link.href = url.href;
  }));
  let frame = 0;
  function update() {
    frame = 0;
    const reached = targets.filter((section) => section.getBoundingClientRect().top <= innerHeight * 0.4);
    const current = reached[reached.length - 1];
    nav.querySelectorAll("a").forEach((link) => {
      const active = !!current && link.hash === "#" + current.id;
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  update();
})();
