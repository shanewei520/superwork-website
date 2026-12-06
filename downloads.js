(() => {
  "use strict";
  const controls = [...document.querySelectorAll(".sw-download")];
  const ua = navigator.userAgent || "";
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua) || /Mac/i.test(navigator.platform || "") && navigator.maxTouchPoints > 1;
  const current = mobile ? null : /Windows/i.test(ua + " " + navigator.platform) ? "windows" : /Mac/i.test(ua + " " + navigator.platform) ? "mac" : null;
  const panels = new Map(controls.map((control) => [control, control.querySelector(".sw-download-panel")]));
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  function close(control, restore = false) {
    control.dataset.open = "false";
    panels.get(control).hidden = true;
    panels.get(control).dataset.open = "false";
    const primary = control.querySelector("[data-sw-primary]");
    primary.setAttribute("aria-expanded", "false");
    if (restore) primary.focus();
  }
  function position(control) {
    var _a;
    const panel = panels.get(control);
    const trigger = control.querySelector("[data-sw-primary]").getBoundingClientRect();
    const gap = 12, edge = 16, width = Math.min(380, innerWidth - edge * 2);
    panel.style.width = width + "px";
    panel.style.maxHeight = Math.max(120, innerHeight - edge * 2) + "px";
    let x = trigger.right + gap, y = trigger.top;
    if (control.classList.contains("sw-download--compact")) {
      x = trigger.right - width;
      y = Math.max(trigger.bottom + gap, ((_a = control.closest("header")) == null ? void 0 : _a.getBoundingClientRect().bottom) || 0);
    } else if (x + width > innerWidth - edge) {
      x = trigger.left - width - gap;
      if (x < edge) {
        x = trigger.left;
        y = trigger.bottom + gap;
      }
    }
    const height = panel.getBoundingClientRect().height;
    if (y + height > innerHeight - edge) y = Math.max(edge, trigger.top - height - gap);
    x = Math.max(edge, Math.min(x, innerWidth - edge - width));
    y = Math.max(edge, Math.min(y, innerHeight - edge - height));
    panel.style.left = x + "px";
    panel.style.top = y + "px";
  }
  function open(control) {
    controls.filter((other) => other !== control).forEach((other) => close(other));
    control.dataset.open = "true";
    panels.get(control).hidden = false;
    panels.get(control).dataset.open = "true";
    control.querySelector("[data-sw-primary]").setAttribute("aria-expanded", "true");
    position(control);
  }
  for (const control of controls) {
    const primary = control.querySelector("[data-sw-primary]"), panel = panels.get(control);
    const compact = control.classList.contains("sw-download--compact");
    control.dataset.enhanced = "true";
    close(control);
    document.body.append(panel);
    let leaveTimer, openedOnHover = false;
    for (const option of panel.querySelectorAll("[data-sw-platform]")) {
      option.querySelector(".sw-download-current").hidden = option.dataset.swPlatform !== current;
      if (option.dataset.swPlatform === current && primary.tagName === "A") {
        primary.href = option.href;
        primary.download = option.download;
      }
    }
    control.addEventListener("pointerenter", () => {
      clearTimeout(leaveTimer);
      if (fine.matches) {
        if (compact && control.dataset.open !== "true") openedOnHover = true;
        open(control);
      }
    });
    for (const element of [control, panel]) {
      element.addEventListener("pointerenter", () => clearTimeout(leaveTimer));
      element.addEventListener("pointerleave", () => {
        if (fine.matches) leaveTimer = setTimeout(() => {
          openedOnHover = false;
          close(control);
        }, 180);
      });
      element.addEventListener("focusout", (event) => {
        if (event.relatedTarget && !control.contains(event.relatedTarget) && !panel.contains(event.relatedTarget)) close(control);
      });
    }
    primary.addEventListener("click", (event) => {
      if (compact || !current || mobile || !fine.matches) {
        event.preventDefault();
        if (compact && openedOnHover) {
          openedOnHover = false;
          open(control);
        } else control.dataset.open === "true" ? close(control) : open(control);
      }
    });
    control.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(control, true);
      }
      if ((event.key === "ArrowDown" || event.key === " ") && event.target === primary) {
        event.preventDefault();
        open(control);
        panel.querySelector("a").focus();
      }
    });
    panel.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(control, true);
      }
    });
    panel.addEventListener("click", (event) => {
      if (event.target.closest("a")) close(control);
    });
  }
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".sw-download") && !event.target.closest(".sw-download-panel")) controls.forEach((control) => close(control));
  });
  for (const event of ["scroll", "resize"]) addEventListener(event, () => {
    for (const control of controls) if (control.dataset.open === "true") position(control);
  }, { passive: true });
})();
