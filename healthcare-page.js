import "./redesign.js";

const marketField = document.querySelector("#market");

// Rows and buttons that scope a specific audience fill the form field.
document.querySelectorAll("[data-health-segment]").forEach((link) => {
  link.addEventListener("click", () => {
    if (marketField) marketField.value = link.dataset.healthSegment;
  });
});

const visual = document.querySelector("[data-hc-visual]");
const counterNodes = visual
  ? [...visual.querySelectorAll("[data-hc-counter]")]
  : [];
const pauseButton = visual?.querySelector("[data-hc-pause]");
const clockNode = visual?.querySelector(".hc-database");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Must match the CSS timeline in healthcare.css: a 16s loop in which the
// stats card starts fading in at 54% and is readable by about 60%.
const LOOP_MS = 16000;
const COUNTER_AT = 0.57;
const COUNT_MS = 1250;

let counterTimer = 0;
let counterFrame = 0;

const stopCounters = () => {
  window.clearTimeout(counterTimer);
  window.cancelAnimationFrame(counterFrame);
};

const showFinalCounters = () => {
  stopCounters();
  counterNodes.forEach((node) => {
    node.textContent = node.dataset.hcCounter;
  });
};

const runCounters = () => {
  const start = performance.now();
  const tick = (time) => {
    const progress = Math.min(1, (time - start) / COUNT_MS);
    const eased = 1 - Math.pow(1 - progress, 4);
    counterNodes.forEach((node) => {
      node.textContent = String(
        Math.round(Number(node.dataset.hcCounter) * eased),
      );
    });
    if (progress < 1) counterFrame = requestAnimationFrame(tick);
  };
  counterNodes.forEach((node) => {
    node.textContent = "0";
  });
  counterFrame = requestAnimationFrame(tick);
};

// Position inside the CSS loop, read from the animation itself so the
// counters stay in step with it however the visual was started or resumed.
const loopPosition = () => {
  const animation = clockNode?.getAnimations()[0];
  return animation ? Number(animation.currentTime) % LOOP_MS : 0;
};

const scheduleCounters = () => {
  stopCounters();
  const wait = COUNTER_AT * LOOP_MS - loopPosition();
  if (wait <= 0) {
    showFinalCounters();
    return;
  }
  counterTimer = window.setTimeout(runCounters, wait);
};

if (visual && counterNodes.length) {
  if (reducedMotion.matches) {
    showFinalCounters();
  } else {
    // Every loop restart re-arms the counters.
    clockNode.addEventListener("animationiteration", scheduleCounters);
    scheduleCounters();

    // Pause the loop (and the counters) while the visual is off-screen.
    new IntersectionObserver(
      ([entry]) => {
        const offscreen = !entry.isIntersecting;
        visual.classList.toggle("is-offscreen", offscreen);
        if (offscreen) showFinalCounters();
        else if (!visual.classList.contains("is-paused")) scheduleCounters();
      },
      { threshold: 0.2 },
    ).observe(visual);

    // User-controlled pause (WCAG 2.2.2): paused shows the finished scene.
    pauseButton?.addEventListener("click", () => {
      const paused = !visual.classList.contains("is-paused");
      visual.classList.toggle("is-paused", paused);
      pauseButton.setAttribute("aria-pressed", String(paused));
      pauseButton.setAttribute(
        "aria-label",
        paused ? "Play animation" : "Pause animation",
      );
      pauseButton
        .querySelector("i")
        ?.classList.replace(
          paused ? "ph-pause" : "ph-play",
          paused ? "ph-play" : "ph-pause",
        );
      if (paused) {
        showFinalCounters();
      } else {
        // Animations restart from 0 when the paused class is removed.
        requestAnimationFrame(scheduleCounters);
      }
    });
  }
}

// Audience finder: one category visible at a time.
const tabs = [...document.querySelectorAll("[data-health-tab]")];
const panels = [...document.querySelectorAll("[data-health-panel]")];

const select = (index, focus = false) => {
  const next = (index + tabs.length) % tabs.length;
  tabs.forEach((tab, i) => {
    const active = i === next;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    if (panels[i]) panels[i].hidden = !active;
  });
  if (focus) tabs[next].focus();
};

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => select(index));
  tab.addEventListener("keydown", (event) => {
    const keys = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key], true);
  });
});