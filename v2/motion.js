(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const easing = "cubic-bezier(.2,.8,.2,1)";
  const tabs = [...document.querySelectorAll("[role=tab]")];
  const tablist = document.querySelector(".work-tabs");
  const workStage = document.querySelector(".work-stage");
  const sceneDuration = 6e3;
  let activeTab = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
  let rotationTimer = null, countdown = null, stageVisible = false, keyboardHold = false, stageSeen = false;
  const transitions = /* @__PURE__ */ new Set();
  function track(animation, collection) {
    collection.add(animation);
    const finish = () => collection.delete(animation);
    if (animation.finished) animation.finished.then(finish, finish);
    else {
      animation.onfinish = finish;
      animation.oncancel = finish;
    }
  }
  tabs.forEach((tab) => {
    const line = document.createElement("span");
    line.className = "tab-countdown";
    line.setAttribute("aria-hidden", "true");
    tab.append(line);
  });
  function clearTransitions() {
    for (const animation of transitions) animation.cancel();
    transitions.clear();
  }
  function animate(element, frames, duration, delay = 0) {
    if (!element || reduce.matches) return;
    const animation = element.animate(frames, { duration, delay, easing, fill: "backwards" });
    track(animation, transitions);
  }
  function animatePanel(panel) {
    animate(panel, [{ opacity: 0.45 }, { opacity: 1 }], 220);
    panel.querySelectorAll(".source-file").forEach((file, i) => {
      const resting = getComputedStyle(file).transform;
      animate(file, [{ transform: "translate3d(-18px,8px,0) rotate(0deg)", opacity: 0.3 }, { transform: resting, opacity: 1 }], 650, i * 70);
    });
    animate(panel.querySelector(".organized-window"), [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], 750, 180);
    panel.querySelectorAll(".organized-row").forEach((row, i) => {
      animate(row, [{ opacity: 0.3, transform: "translateX(12px)" }, { opacity: 1, transform: "translateX(0)" }], 420, 330 + i * 100);
      animate(row.querySelector("svg"), [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], 320, 550 + i * 110);
    });
    animate(panel.querySelector(".organized-note"), [{ opacity: 0.2 }, { opacity: 1 }], 450, 650);
  }
  function stopRotation() {
    clearTimeout(rotationTimer);
    rotationTimer = null;
    countdown == null ? void 0 : countdown.cancel();
    countdown = null;
  }
  function scheduleRotation() {
    stopRotation();
    if (!stageVisible || document.hidden || reduce.matches || keyboardHold) return;
    countdown = tabs[activeTab].querySelector(".tab-countdown").animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: sceneDuration, easing: "linear", fill: "forwards" });
    rotationTimer = setTimeout(() => selectTab(tabs[(activeTab + 1) % tabs.length]), sceneDuration);
  }
  function selectTab(tab, focus = false) {
    clearTransitions();
    activeTab = tabs.indexOf(tab);
    tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
    });
    if (focus) tab.focus();
    else if (!reduce.matches) animatePanel(document.getElementById(tab.getAttribute("aria-controls")));
    scheduleRotation();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", (event) => {
      keyboardHold = event.detail === 0;
      selectTab(tab, keyboardHold);
    });
    tab.addEventListener("keydown", (event) => {
      keyboardHold = true;
      stopRotation();
      let next;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next !== void 0) {
        event.preventDefault();
        selectTab(tabs[next], true);
      }
    });
  });
  tablist.addEventListener("focusout", () => queueMicrotask(() => {
    if (!tablist.contains(document.activeElement)) {
      keyboardHold = false;
      scheduleRotation();
    }
  }));
  new IntersectionObserver((entries) => {
    stageVisible = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.2;
    if (stageVisible && !stageSeen) {
      stageSeen = true;
      animatePanel(document.getElementById(tabs[activeTab].getAttribute("aria-controls")));
    }
    scheduleRotation();
  }, { threshold: 0.2 }).observe(workStage);
  const scene = document.getElementById("task-demo");
  const progress = scene.querySelector(".demo-progress i");
  const tasks = [...scene.querySelectorAll("[data-task]")];
  const status = scene.querySelector(".draft-note");
  const heroFlows = [
    {
      title: "差旅报销，自动填写",
      input: "票据与行程",
      detail: "PDF · ZIP · 铁路电子客票",
      result: "已保存，待你提交",
      tasks: [["整理票据", "识别日期、金额和路线"], ["匹配出差申请", "按申请日期归集费用"], ["生成报销草稿", "保留原件，等待你的核对"]]
    },
    {
      title: "周报邮件，自动汇总",
      input: "本周周报邮件",
      detail: "项目进展 · 风险 · 下周计划",
      result: "已汇总，重点一目了然",
      tasks: [["收集周报邮件", "按时间范围归集项目周报"], ["提炼风险与进展", "找出阻塞和需要你拍板的事"], ["生成周报摘要", "保留邮件依据，方便回看"]]
    },
    {
      title: "招聘进展，自动跟进",
      input: "招聘消息与简历",
      detail: "BOSS 消息 · 简历 · 面试评价",
      result: "已整理，招聘进展可查看",
      tasks: [["跟进招聘消息", "按已保存的规则接着跟进"], ["收集候选人简历", "下载 PDF 原件，同步到飞书"], ["归集各轮面评", "集中整理，保留评价原文"]]
    }
  ];
  let step = 0, flowIndex = 0, heroVisible = false, heroTimer = null;
  const heroTransitions = /* @__PURE__ */ new Set();
  function clearHeroTransitions() {
    for (const animation of heroTransitions) animation.cancel();
    heroTransitions.clear();
  }
  function paintFlow(enter = false) {
    const flow = heroFlows[flowIndex];
    scene.setAttribute("aria-label", `${flow.title}的工作流演示`);
    scene.querySelector(".workspace-title h3").textContent = flow.title;
    scene.querySelector(".workspace-eyebrow").textContent = `工作流演示 · ${String(flowIndex + 1).padStart(2, "0")} / 03`;
    scene.querySelector(".input-ticket b").textContent = flow.input;
    scene.querySelector(".input-ticket small").textContent = flow.detail;
    tasks.forEach((task, i) => {
      task.querySelector("b").textContent = flow.tasks[i][0];
      task.querySelector("small").textContent = flow.tasks[i][1];
    });
    clearHeroTransitions();
    if (!enter || reduce.matches) return;
    scene.querySelectorAll(".input-ticket>div,.workspace-title,.execution-list,.execution-bottom").forEach((element, i) => {
      const animation = element.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 320, delay: i * 50, easing, fill: "backwards" });
      track(animation, heroTransitions);
    });
  }
  const milestones = [
    ["pending", "pending", "pending"],
    ["working", "pending", "pending"],
    ["done", "pending", "pending"],
    ["done", "working", "pending"],
    ["done", "done", "pending"],
    ["done", "done", "working"],
    ["done", "done", "done"]
  ];
  function paintHero() {
    tasks.forEach((task, i) => {
      const state = milestones[step][i];
      task.dataset.state = state;
      task.querySelector(".execution-state").textContent = state === "pending" ? "等待中" : state === "working" ? "处理中" : "已完成";
    });
    status.textContent = step === 6 ? heroFlows[flowIndex].result : step === 0 ? "等待处理" : "AI 正在自动处理";
    progress.style.transform = `scaleX(${Math.max(0.03, step / 6)})`;
  }
  function stopHero() {
    clearTimeout(heroTimer);
    heroTimer = null;
    scene.classList.remove("demo-running");
  }
  function syncHero() {
    stopHero();
    if (reduce.matches) {
      step = 6;
      paintHero();
      return;
    }
    if (!heroVisible || document.hidden) return;
    scene.classList.add("demo-running");
    heroTimer = setTimeout(() => {
      if (step === 6) {
        flowIndex = (flowIndex + 1) % heroFlows.length;
        step = 0;
        paintFlow(true);
      } else step++;
      paintHero();
      syncHero();
    }, step === 6 ? 2200 : step === 0 ? 650 : 750);
  }
  new IntersectionObserver((entries) => {
    heroVisible = entries[0].isIntersecting;
    syncHero();
  }, { threshold: 0.2 }).observe(scene);
  document.addEventListener("visibilitychange", () => {
    syncHero();
    scheduleRotation();
  });
  reduce.addEventListener("change", () => {
    clearTransitions();
    clearHeroTransitions();
    syncHero();
    scheduleRotation();
  });
  if (reduce.matches) step = 6;
  paintFlow();
  paintHero();
})();
