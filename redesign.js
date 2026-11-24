import Lenis from "./vendor/lenis.mjs";
import("./hero-line-waves.js").catch((error) => {
  console.error("Hero line waves failed to initialize:", error);
  document
    .querySelector("[data-line-waves]")
    ?.classList.add("line-waves-fallback");
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");



if (!reducedMotion.matches) {
  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    syncTouch: false,
  });
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -92 });
    }),
  );
}

const header = document.querySelector("[data-header]");
const setHeaderState = () =>
  header?.classList.toggle("is-scrolled", scrollY > 32);
setHeaderState();
addEventListener("scroll", setHeaderState, { passive: true });

const menuData = {
  b2b: {
    title: "Business data built around your market.",
    text: "Find the companies, contacts and signals your revenue team needs.",
    links: [
      ["By industry", "ph-buildings", "industries.html"],
      ["By job function", "ph-users-three", "#services"],
      ["Company database", "ph-database", "#services"],
      ["Technology users", "ph-circuitry", "industries.html"],
      ["Company size and revenue", "ph-chart-bar", "#services"],
      ["Business locations", "ph-map-pin", "#industries"],
      ["By geography", "ph-globe", "#contact"],
      ["Custom B2B data", "ph-target", "#contact"],
    ],
  },
  services: {
    title: "Fix, complete and maintain your database.",
    text: "Scoped services for the records and workflows your team already owns.",
    links: [
      ["Data cleansing", "ph-broom", "#services"],
      ["Data enrichment", "ph-arrows-out-cardinal", "#services"],
      ["Data verification", "ph-seal-check", "#services"],
      ["Email appending", "ph-envelope-simple", "#contact"],
      ["Phone appending", "ph-phone", "#contact"],
      ["CRM enrichment", "ph-database", "#services"],
      ["Database reactivation", "ph-arrow-clockwise", "#services"],
      ["Ongoing maintenance", "ph-arrows-clockwise", "#process"],
    ],
  },
  b2c: {
    title: "Consumer audiences scoped to the campaign.",
    text: "Define the audience, market and delivery fields before the build begins.",
    links: [
      ["Consumer lists", "ph-users", "#contact"],
      ["Homeowner data", "ph-house-line", "#contact"],
      ["Lifestyle audiences", "ph-heart", "#contact"],
      ["Geographic lists", "ph-map-pin", "#contact"],
      ["Audience enhancement", "ph-sparkle", "#services"],
      ["Custom requests", "ph-chat-circle", "#contact"],
    ],
  },
  solutions: {
    title: "Data programs matched to the revenue job.",
    text: "Choose a starting point, then shape the scope around your systems and goals.",
    links: [
      ["Custom lead lists", "ph-list-magnifying-glass", "#services"],
      ["Lead generation", "ph-target", "#services"],
      ["CRM enrichment", "ph-database", "#services"],
      ["Data quality management", "ph-check-circle", "#process"],
      ["Database reactivation", "ph-arrow-clockwise", "#services"],
      ["Campaign preparation", "ph-paper-plane-tilt", "#process"],
      ["Niche datasets", "ph-buildings", "industries.html"],
      ["Talk to an expert", "ph-chat-circle", "#contact"],
    ],
  },
  resources: {
    title: "Make better decisions about business data.",
    text: "Guidance for evaluating quality, coverage, sourcing and maintenance.",
    links: [
      ["Data quality guide", "ph-seal-check", "#process"],
      ["Industry coverage", "ph-buildings", "industries.html"],
      ["How it works", "ph-path", "#process"],
      ["Frequently asked questions", "ph-question", "#faq"],
      ["Buying custom data", "ph-notebook", "#faq"],
      ["Compliance aware use", "ph-shield-check", "#faq"],
    ],
  },
  about: {
    title: "A requirement first data partner.",
    text: "Learn how eSalesData approaches coverage, verification and accountability.",
    links: [
      ["Why eSalesData", "ph-target", "#process"],
      ["Our process", "ph-path", "#process"],
      ["Quality approach", "ph-checks", "#process"],
      ["Industries", "ph-buildings", "industries.html"],
      ["Contact sales", "ph-envelope-simple", "#contact"],
      ["Request a quote", "ph-chat-circle", "#contact"],
    ],
  },
};
const linkDescriptions = {
  "By industry": "Healthcare, finance, technology and more",
  "By job function": "Reach the roles behind the decision",
  "Company database": "Firmographic account intelligence",
  "Technology users": "Installed platforms and infrastructure",
  "Company size and revenue": "Segment by scale and commercial fit",
  "Business locations": "Regional and multi site coverage",
  "By geography": "Build local or international audiences",
  "Custom B2B data": "Start from your exact requirement",
  "Data cleansing": "Standardize, deduplicate and suppress",
  "Data enrichment": "Complete missing business fields",
  "Data verification": "Apply automated and human checks",
  "Email appending": "Complete business contact channels",
  "Phone appending": "Add validated direct contact data",
  "CRM enrichment": "Prepare records for activation",
  "Database reactivation": "Repair dormant audience records",
  "Ongoing maintenance": "Refresh data as markets change",
  "Consumer lists": "Audience data tailored to the brief",
  "Homeowner data": "Property and household segments",
  "Lifestyle audiences": "Interest and demographic criteria",
  "Geographic lists": "Region, state and local coverage",
  "Audience enhancement": "Complete and standardize records",
  "Custom requests": "Scope specialist audience needs",
  "Custom lead lists": "Build a precise target audience",
  "Lead generation": "Move from criteria to usable records",
  "Data quality management": "Define and maintain acceptance rules",
  "Campaign preparation": "Deliver activation ready segments",
  "Niche datasets": "Reach specialist and thin markets",
  "Talk to an expert": "Scope the right data program",
  "Data quality guide": "Define useful acceptance criteria",
  "Industry coverage": "See how specifications change",
  "How it works": "Follow the delivery stages",
  "Frequently asked questions": "Understand timing, fit and scope",
  "Buying custom data": "Compare tailored and self serve models",
  "Compliance aware use": "Plan responsible activation",
  "Why eSalesData": "The requirement first approach",
  "Our process": "From brief to delivered data",
  "Quality approach": "People, tools and documented rules",
  Industries: "Specifications for specialist markets",
  "Contact sales": "Discuss an audience or data problem",
  "Request a quote": "Receive a scope tailored to your brief",
};
const triggers = [...document.querySelectorAll("[data-menu]")];
const megaWrap = document.querySelector("[data-mega-wrap]");
const megaPanel = document.querySelector("[data-mega-panel]");
const mobileNavQuery = matchMedia("(max-width: 760px)");
let activeMenu = null;
let closeTimer;
const resolveMenuHref = (href) =>
  document.body.dataset.page === "industries" &&
  href.startsWith("#") &&
  href !== "#contact"
    ? `index.html${href}`
    : href;
const menuMarkup = (data) =>
  `<div class="mega-content"><div class="mega-intro"><h2>${data.title}</h2><p>${data.text}</p></div><div class="mega-links">${data.links.map(([label, icon, href]) => `<a href="${resolveMenuHref(href)}"><i class="ph ${icon}" aria-hidden="true"></i><span><strong>${label}</strong><small>${linkDescriptions[label] || ""}</small></span></a>`).join("")}</div></div>`;
const mobileMenuMarkup = (data) =>
  data.links
    .map(
      ([label, icon, href]) =>
        `<a href="${resolveMenuHref(href)}"><i class="ph ${icon}" aria-hidden="true"></i><span>${label}</span><i class="ph ph-arrow-up-right" aria-hidden="true"></i></a>`,
    )
    .join("");
const toggleMobileMenu = (trigger) => {
  const name = trigger.dataset.menu;
  const open = trigger.getAttribute("aria-expanded") !== "true";
  document.querySelectorAll(".mobile-submenu").forEach((panel) => {
    panel.hidden = true;
    panel.previousElementSibling?.setAttribute("aria-expanded", "false");
  });
  let panel = trigger.nextElementSibling;
  if (!panel?.classList.contains("mobile-submenu")) {
    panel = document.createElement("div");
    panel.className = "mobile-submenu";
    panel.id = `mobile-${name}-menu`;
    panel.innerHTML = mobileMenuMarkup(menuData[name]);
    trigger.insertAdjacentElement("afterend", panel);
    trigger.setAttribute("aria-controls", panel.id);
  }
  panel.hidden = !open;
  trigger.setAttribute("aria-expanded", String(open));
};
const renderMenu = (name) => {
  const data = menuData[name];
  if (!data || !megaWrap || !megaPanel) return;
  clearTimeout(closeTimer);
  const wasOpen = !megaWrap.hidden;
  const oldHeight = wasOpen ? megaWrap.getBoundingClientRect().height : 0;
  triggers.forEach((item) =>
    item.setAttribute("aria-expanded", String(item.dataset.menu === name)),
  );
  activeMenu = name;
  if (!wasOpen) {
    megaPanel.innerHTML = menuMarkup(data);
    megaWrap.hidden = false;
    megaWrap.style.height = "0px";
    requestAnimationFrame(
      () => (megaWrap.style.height = `${megaPanel.scrollHeight}px`),
    );
    setTimeout(() => {
      if (activeMenu) megaWrap.style.height = "auto";
    }, 430);
    return;
  }
  megaWrap.style.height = `${oldHeight}px`;
  megaPanel.innerHTML = menuMarkup(data);
  const content = megaPanel.firstElementChild;
  content?.classList.add("is-swapping");
  requestAnimationFrame(
    () => (megaWrap.style.height = `${megaPanel.scrollHeight}px`),
  );
  setTimeout(() => {
    if (activeMenu) megaWrap.style.height = "auto";
    content?.classList.remove("is-swapping");
  }, 430);
};
const closeMenu = (immediate = false) => {
  clearTimeout(closeTimer);
  const close = () => {
    triggers.forEach((item) => item.setAttribute("aria-expanded", "false"));
    activeMenu = null;
    megaWrap.style.height = `${megaWrap.getBoundingClientRect().height}px`;
    requestAnimationFrame(() => (megaWrap.style.height = "0px"));
    setTimeout(() => {
      if (!activeMenu) {
        megaWrap.hidden = true;
        megaWrap.style.height = "";
      }
    }, 340);
  };
  immediate ? close() : (closeTimer = setTimeout(close, 150));
};
triggers.forEach((trigger) => {
  trigger.addEventListener("mouseenter", () => {
    if (!mobileNavQuery.matches) renderMenu(trigger.dataset.menu);
  });
  trigger.addEventListener("focus", () => {
    if (!mobileNavQuery.matches) renderMenu(trigger.dataset.menu);
  });
  trigger.addEventListener("click", () => {
    if (mobileNavQuery.matches) {
      toggleMobileMenu(trigger);
      return;
    }
    activeMenu === trigger.dataset.menu
      ? closeMenu(true)
      : renderMenu(trigger.dataset.menu);
  });
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu(true);
      trigger.focus();
    }
  });
});
header?.addEventListener("mouseleave", () => closeMenu());
megaWrap?.addEventListener("mouseenter", () => clearTimeout(closeTimer));
megaWrap?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu(true);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("[data-header]")) closeMenu(true);
});

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menu?.classList.toggle("is-open", open);
  document.body.style.overflow = open ? "hidden" : "";
  if (!open) {
    document
      .querySelectorAll(".mobile-submenu")
      .forEach((panel) => (panel.hidden = true));
    triggers.forEach((trigger) =>
      trigger.setAttribute("aria-expanded", "false"),
    );
  }
});
menu?.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuButton?.setAttribute("aria-expanded", "false");
  menu.classList.remove("is-open");
  document.body.style.overflow = "";
});
const ledger = document.querySelector(".requirement-ledger");
if (ledger) {
  const stages = [...ledger.querySelectorAll(".workspace-stages>div")];
  const rows = [...ledger.querySelectorAll(".data-row")];
  const progress = ledger.querySelector(".ledger-progress i");
  const log = ledger.querySelector(".ledger-foot span");
  const messages = [
    "Mapping audience criteria",
    "Matching sources and required fields",
    "Automated and human review",
    "Preparing the CRM ready delivery",
  ];
  let visible = false,
    start = performance.now(),
    activeStep = -1,
    logTimer;
  const setStep = (step) => {
    if (step === activeStep) return;
    activeStep = step;
    stages.forEach((item, index) => {
      item.classList.toggle("active", index === step);
      item.classList.toggle("complete", index < step);
    });
    rows.forEach((row, index) => {
      row.classList.toggle("current", index === step);
      row.classList.toggle("ready", index < step);
      row.querySelector("b").textContent =
        index < step ? "Ready" : index === step ? "Reviewing" : "Queued";
    });
    log.classList.add("is-switching");
    clearTimeout(logTimer);
    logTimer = setTimeout(() => {
      log.textContent = messages[step];
      log.classList.remove("is-switching");
    }, 160);
  };
  const update = (time) => {
    if (visible && !document.hidden && !reducedMotion.matches) {
      const elapsed = (time - start) % 7600;
      const step = Math.min(3, Math.floor(elapsed / 1600));
      setStep(step);
      progress.style.transform = `scaleX(${Math.min(1, elapsed / 6400)})`;
      if (elapsed > 7400) start = time;
    }
    requestAnimationFrame(update);
  };
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        start = performance.now();
        activeStep = -1;
      }
    },
    { threshold: 0.1 },
  ).observe(ledger);
  requestAnimationFrame(update);
}
const reveal = document.querySelector("[data-reveal]");
if (reveal) {
  reveal.innerHTML = reveal.textContent
    .trim()
    .split(/\s+/)
    .map((word) => `<span class="word">${word}</span>`)
    .join(" ");
  const words = [...reveal.querySelectorAll(".word")];
  if (reducedMotion.matches)
    words.forEach((word) => word.classList.add("is-visible"));
  else
    new IntersectionObserver(
      ([entry], observer) => {
        if (!entry.isIntersecting) return;
        words.forEach((word, index) =>
          setTimeout(() => word.classList.add("is-visible"), index * 65),
        );
        observer.disconnect();
      },
      { threshold: 0.45 },
    ).observe(reveal);
}
document.querySelectorAll("[data-process-timeline]").forEach((timeline) => {
  const flow = timeline.querySelector(".process-timeline__flow");
  const glow = timeline.querySelector(".process-timeline__glow");
  const steps = [...timeline.querySelectorAll(".process-timeline__step")];
  if (!flow || !glow || !steps.length || reducedMotion.matches) return;

  let target = 0;
  let frameId;
  let frameUntil = 0;
  let timers = [];

  const nodeY = (index) => {
    const nodeRect = steps[index]
      .querySelector(".process-timeline__node")
      .getBoundingClientRect();
    const flowRect = flow.getBoundingClientRect();
    return nodeRect.top - flowRect.top + nodeRect.height / 2;
  };
  const moveGlow = (time) => {
    const destination = nodeY(target);
    const current = Number(glow.dataset.y || 0);
    const next = current + (destination - current) * 0.05;
    glow.dataset.y = String(next);
    glow.style.transform = `translateY(${next + flow.offsetTop - 170}px)`;
    if (time < frameUntil || Math.abs(destination - next) > 0.5)
      frameId = requestAnimationFrame(moveGlow);
    else frameId = undefined;
  };
  const track = (index) => {
    target = index;
    frameUntil = performance.now() + 1400;
    if (!frameId) frameId = requestAnimationFrame(moveGlow);
  };
  const later = (delay, callback) => timers.push(setTimeout(callback, delay));
  const setState = (active) =>
    steps.forEach((step, index) => {
      step.classList.toggle("is-active", index === active);
      step.classList.toggle("is-done", index < active);
    });
  const run = () => {
    timers.forEach(clearTimeout);
    timers = [];
    timeline.classList.remove("is-finale");
    steps.forEach((step) =>
      step.classList.remove("is-in", "is-active", "is-done"),
    );
    glow.dataset.y = String(nodeY(0));
    const duration = 3200;
    const start = 500;
    steps.forEach((step, index) => {
      later(start + index * duration, () => {
        step.classList.add("is-in");
        setState(index);
        timeline.classList.add("is-live");
        if (steps[index + 1])
          later(900, () => steps[index + 1].classList.add("is-in"));
        track(index);
        later(500, () => track(index));
      });
    });
    const end = start + steps.length * duration;
    later(end, () => {
      steps.forEach((step) => {
        step.classList.remove("is-active");
        step.classList.add("is-done");
      });
      timeline.classList.add("is-finale");
    });
    later(end + 2600, () =>
      steps.forEach((step) =>
        step.classList.remove("is-in", "is-active", "is-done"),
      ),
    );
    later(end + 3400, run);
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      run();
      observer.disconnect();
    },
    { threshold: 0.2 },
  );
  observer.observe(timeline);
  window.addEventListener("resize", () => track(target));
});

document.querySelectorAll("[data-req-builder]").forEach((builder) => {
  (() => {
    const groups = [
      {
        label: "Industry",
        options: [
          "Manufacturing",
          "Healthcare",
          "Financial services",
          "Professional services",
        ],
      },
      {
        label: "Region",
        options: ["North America", "EMEA", "APAC", "Latin America"],
      },
      {
        label: "Technology installed",
        options: ["SAP", "Oracle", "Salesforce", "Microsoft Dynamics"],
      },
      {
        label: "Decision-maker role",
        options: ["Procurement", "IT", "Operations", "Finance"],
      },
    ];
    const scenarios = [
      [0, 0, 0, 0],
      [1, 1, 2, 1],
      [2, 0, 1, 3],
    ];
    const stages = [
      "Full database",
      "Industry matched",
      "Region matched",
      "Technology matched",
      "Your verified list",
    ];
    const notes = [
      "Choose filters to shape your list",
      "Industry set",
      "Region set",
      "Technology set",
      "Role set",
    ];
    const keep = [1, 0.6, 0.34, 0.16, 0.06];
    const columns = 16;
    const cellCount = columns * 6;
    const widths = ["64%", "50%"];
    const card = builder.querySelector("[data-builder-card]");
    const filters = builder.querySelector("[data-builder-filters]");
    const grid = builder.querySelector("[data-builder-grid]");
    const stage = builder.querySelector("[data-builder-stage]");
    const note = builder.querySelector("[data-builder-note]");
    const tray = builder.querySelector("[data-builder-tray]");
    const rows = builder.querySelector("[data-builder-rows]");
    const cursor = builder.querySelector("[data-builder-cursor]");
    const pauseButton = builder.querySelector("[data-builder-pause]");
    const progressItems = [
      ...builder.querySelectorAll("[data-builder-progress] span"),
    ];
    if (
      !card ||
      !filters ||
      !grid ||
      !stage ||
      !note ||
      !tray ||
      !rows ||
      !cursor
    )
      return;

    const chips = [];
    const groupElements = [];
    const cells = [];
    let paused = false;
    let running = false;

    groups.forEach((group, groupIndex) => {
      const box = document.createElement("div");
      box.className = "req-builder__group";
      groupElements[groupIndex] = box;
      const label = document.createElement("div");
      label.className = "req-builder__group-label";
      label.textContent = group.label;
      const chipRow = document.createElement("div");
      chipRow.className = "req-builder__chips";
      chips[groupIndex] = group.options.map((option) => {
        const chip = document.createElement("span");
        chip.className = "req-builder__chip";
        chip.textContent = option;
        chipRow.appendChild(chip);
        return chip;
      });
      box.append(label, chipRow);
      filters.appendChild(box);
    });
    for (let index = 0; index < cellCount; index += 1) {
      const dot = document.createElement("i");
      grid.appendChild(dot);
      cells.push(dot);
    }
    for (let index = 0; index < widths.length; index += 1) {
      const row = document.createElement("div");
      row.className = "req-builder__row";
      row.innerHTML = `<b></b><div><s style="width:${widths[index]}"></s><small></small></div><em><svg width="11" height="11" viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-6.5" fill="none" stroke="#0E3B22" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Verified</em>`;
      rows.appendChild(row);
    }
    const subtitles = rows.querySelectorAll("small");
    const orderedRanks = (seed) => {
      const values = [];
      let state = seed;
      for (let index = 0; index < cellCount; index += 1) values.push(index);
      for (let index = cellCount - 1; index > 0; index -= 1) {
        state = (state * 1664525 + 1013904223) % 4294967296;
        const swapIndex = state % (index + 1);
        [values[index], values[swapIndex]] = [values[swapIndex], values[index]];
      }
      const ranks = [];
      values.forEach((cell, rank) => {
        ranks[cell] = rank;
      });
      return ranks;
    };
    const render = (step, ranks, selected, focal) => {
      const limit = Math.round(keep[step] * cellCount);
      cells.forEach((cell, index) => {
        const distance = Math.hypot(
          (index % columns) - focal[0],
          Math.floor(index / columns) - focal[1],
        );
        cell.style.transitionDelay = `${step ? distance * 35 : 0}ms`;
        const hit = step > 0 && ranks[index] < limit;
        cell.classList.toggle("is-hit", hit);
        cell.classList.toggle("is-off", step > 0 && !hit);
      });
      grid.classList.toggle("is-final", step === 4);
      stage.classList.add("is-swapping");
      window.setTimeout(() => {
        stage.textContent = stages[step];
        stage.classList.remove("is-swapping");
      }, 200);
      note.textContent = notes[step];
      progressItems.forEach((item, index) => {
        item.classList.toggle("is-current", index === Math.min(step, 3));
        item.classList.toggle("is-complete", index < step);
      });
      if (selected) {
        const role = groups[3].options[selected[3]];
        const subtitleCopy = [
          `${role} · ${groups[1].options[selected[1]]}`,
          `${role} · ${groups[0].options[selected[0]]}`,
        ];
        subtitleCopy.forEach((copy, index) => {
          if (subtitles[index]) subtitles[index].textContent = copy;
        });
      }
      tray.classList.toggle("is-showing", step === 4);
    };
    const wait = (milliseconds) =>
      new Promise((resolve) => {
        let elapsed = 0;
        const timer = window.setInterval(() => {
          if (!paused) elapsed += 50;
          if (elapsed >= milliseconds) {
            window.clearInterval(timer);
            resolve();
          }
        }, 50);
      });
    const moveTo = (element, xFactor, yFactor) => {
      const target = element.getBoundingClientRect();
      const bounds = card.getBoundingClientRect();
      cursor.style.transform = `translate(${target.left - bounds.left + target.width * xFactor}px,${target.top - bounds.top + target.height * yFactor}px)`;
    };
    const tap = () => {
      cursor.classList.remove("is-clicking");
      void cursor.offsetWidth;
      cursor.classList.add("is-clicking");
    };
    const select = (groupIndex, optionIndex) => {
      chips[groupIndex].forEach((chip, index) =>
        chip.classList.toggle("is-on", index === optionIndex),
      );
      groupElements[groupIndex].classList.add("is-done");
    };
    const clear = () => {
      chips.forEach((set) =>
        set.forEach((chip) => chip.classList.remove("is-on")),
      );
      groupElements.forEach((group) => group.classList.remove("is-done"));
    };
    const run = async () => {
      if (running) return;
      running = true;
      let scenarioIndex = 0;
      while (builder.isConnected) {
        const selected = scenarios[scenarioIndex % scenarios.length];
        const ranks = orderedRanks(7 + scenarioIndex * 13);
        const focal = [
          3 + Math.floor((scenarioIndex * 5) % 10),
          2 + ((scenarioIndex * 2) % 4),
        ];
        clear();
        render(0, ranks, selected, focal);
        cursor.style.transition = "opacity 400ms var(--ease)";
        cursor.style.transform = `translate(40px,${card.offsetHeight - 60}px)`;
        void cursor.offsetWidth;
        cursor.style.transition = "";
        await wait(1100);
        cursor.classList.add("is-visible");
        for (let groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
          moveTo(chips[groupIndex][selected[groupIndex]], 0.6, 0.62);
          await wait(1050);
          tap();
          await wait(180);
          select(groupIndex, selected[groupIndex]);
          await wait(420);
          render(groupIndex + 1, ranks, selected, focal);
          await wait(1100);
        }
        await wait(3600);
        cursor.classList.remove("is-visible");
        await wait(500);
        scenarioIndex += 1;
      }
    };
    pauseButton?.addEventListener("click", () => {
      paused = !paused;
      pauseButton.setAttribute("aria-pressed", String(paused));
      pauseButton.textContent = paused ? "Play animation" : "Pause animation";
    });
    if (reducedMotion.matches) {
      if (pauseButton) pauseButton.hidden = true;
      const selected = scenarios[0];
      selected.forEach((optionIndex, groupIndex) =>
        select(groupIndex, optionIndex),
      );
      render(4, orderedRanks(7), selected, [4, 3]);
    } else {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          run();
          observer.disconnect();
        },
        { threshold: 0.2 },
      );
      observer.observe(builder);
    }
  })();
});
document.querySelectorAll(".faq-list summary span").forEach((icon) => {
  icon.className = "ph ph-plus";
  icon.textContent = "";
});
document.querySelectorAll(".faq-list details").forEach((details) => {
  const summary = details.querySelector("summary");
  const content = details.querySelector("p");
  const icon = summary?.querySelector("span");
  if (!summary || !content) return;
  const syncIcon = () => {
    if (icon) icon.className = `ph ${details.open ? "ph-minus" : "ph-plus"}`;
  };
  syncIcon();
  details.addEventListener("toggle", syncIcon);
  let animation;
  let contentAnimation;
  summary.addEventListener("click", (event) => {
    if (reducedMotion.matches) return;
    event.preventDefault();
    animation?.cancel();
    contentAnimation?.cancel();
    const startHeight = details.offsetHeight;
    if (details.open) {
      animation = details.animate(
        [
          { height: `${startHeight}px` },
          { height: `${summary.offsetHeight}px` },
        ],
        { duration: 260, easing: "cubic-bezier(.4,0,1,1)" },
      );
      contentAnimation = content.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-6px)" },
        ],
        {
          duration: 260,
          easing: "cubic-bezier(.4,0,1,1)",
          fill: "forwards",
        },
      );
      animation.onfinish = () => {
        details.open = false;
        details.style.height = "";
        contentAnimation?.cancel();
      };
    } else {
      details.open = true;
      const endHeight = summary.offsetHeight + content.scrollHeight;
      animation = details.animate(
        [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
        { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" },
      );
      contentAnimation = content.animate(
        [
          { opacity: 0, transform: "translateY(-6px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" },
      );
      animation.onfinish = () => {
        details.style.height = "";
      };
    }
  });
});
const testimonialCarousel = document.querySelector(
  "[data-testimonial-carousel]",
);
if (testimonialCarousel) {
  const slides = [
    ...testimonialCarousel.querySelectorAll(".testimonial-slide"),
  ];
  const previous = testimonialCarousel.querySelector(
    "[data-testimonial-previous]",
  );
  const next = testimonialCarousel.querySelector("[data-testimonial-next]");
  const status = testimonialCarousel.querySelector("[data-testimonial-status]");
  let activeIndex = 0;
  let timer;
  let isVisible = false;
  let isSwitching = false;
  let isHovered = false;
  let isFocusWithin = false;

  if (status) status.textContent = `1 of ${slides.length}`;

  const stopRotation = () => clearInterval(timer);
  const startRotation = () => {
    stopRotation();
    if (
      reducedMotion.matches ||
      isHovered ||
      isFocusWithin ||
      !isVisible ||
      document.hidden ||
      slides.length < 2
    )
      return;
    timer = setInterval(() => showSlide(activeIndex + 1, 1), 6000);
  };

  const showSlide = async (requestedIndex, direction) => {
    if (isSwitching || slides.length < 2) return;
    const nextIndex = (requestedIndex + slides.length) % slides.length;
    if (nextIndex === activeIndex) return;
    isSwitching = true;
    stopRotation();

    const outgoing = slides[activeIndex];
    const incoming = slides[nextIndex];
    incoming.classList.add("is-active");

    if (!reducedMotion.matches) {
      const outgoingAnimation = outgoing.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: `translateY(${-100 * direction}%)` },
        ],
        {
          duration: 700,
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "both",
        },
      );
      const incomingAnimation = incoming.animate(
        [
          { opacity: 0, transform: `translateY(${100 * direction}%)` },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 700,
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "both",
        },
      );
      await Promise.allSettled([
        outgoingAnimation.finished,
        incomingAnimation.finished,
      ]);
      outgoingAnimation.cancel();
      incomingAnimation.cancel();
    }

    outgoing.classList.remove("is-active");
    activeIndex = nextIndex;
    status.textContent = `${activeIndex + 1} of ${slides.length}`;
    isSwitching = false;
    startRotation();
  };

  previous?.addEventListener("click", () => showSlide(activeIndex - 1, -1));
  next?.addEventListener("click", () => showSlide(activeIndex + 1, 1));
  testimonialCarousel.addEventListener("mouseenter", () => {
    isHovered = true;
    stopRotation();
  });
  testimonialCarousel.addEventListener("mouseleave", () => {
    isHovered = false;
    startRotation();
  });
  testimonialCarousel.addEventListener("focusin", () => {
    isFocusWithin = true;
    stopRotation();
  });
  testimonialCarousel.addEventListener("focusout", (event) => {
    if (testimonialCarousel.contains(event.relatedTarget)) return;
    isFocusWithin = false;
    startRotation();
  });
  document.addEventListener("visibilitychange", startRotation);

  new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      startRotation();
    },
    { threshold: 0.35 },
  ).observe(testimonialCarousel);
}

const customSelect = document.querySelector("[data-custom-select]");
if (customSelect) {
  const trigger = customSelect.querySelector(".custom-select-trigger");
  const menu = customSelect.querySelector(".custom-select-menu");
  const options = [...menu.querySelectorAll('[role="option"]')];
  const valueText = customSelect.querySelector("[data-select-value]");
  const input = customSelect.querySelector('input[type="hidden"]');
  let closeTimer;

  const selectedIndex = () =>
    Math.max(
      0,
      options.findIndex(
        (option) => option.getAttribute("aria-selected") === "true",
      ),
    );

  const openSelect = (focusOption = false) => {
    clearTimeout(closeTimer);
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    customSelect.classList.add("is-open");
    requestAnimationFrame(() => menu.classList.add("is-open"));
    if (focusOption) options[selectedIndex()]?.focus();
  };

  const closeSelect = (returnFocus = false) => {
    trigger.setAttribute("aria-expanded", "false");
    customSelect.classList.remove("is-open");
    menu.classList.remove("is-open");
    closeTimer = setTimeout(
      () => {
        menu.hidden = true;
      },
      reducedMotion.matches ? 0 : 240,
    );
    if (returnFocus) trigger.focus();
  };

  const chooseOption = (option) => {
    options.forEach((item) =>
      item.setAttribute("aria-selected", String(item === option)),
    );
    input.value = option.dataset.value;
    valueText.textContent = option.dataset.value;
    closeSelect(true);
  };

  trigger.addEventListener("click", () => {
    if (trigger.getAttribute("aria-expanded") === "true") closeSelect();
    else openSelect();
  });
  trigger.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    openSelect(true);
  });
  options.forEach((option) => {
    option.addEventListener("click", () => chooseOption(option));
    option.addEventListener("keydown", (event) => {
      const currentIndex = options.indexOf(option);
      let nextIndex = currentIndex;
      if (event.key === "ArrowDown")
        nextIndex = (currentIndex + 1) % options.length;
      else if (event.key === "ArrowUp")
        nextIndex = (currentIndex - 1 + options.length) % options.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = options.length - 1;
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseOption(option);
        return;
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeSelect(true);
        return;
      } else if (event.key === "Tab") {
        closeSelect();
        return;
      } else return;
      event.preventDefault();
      options[nextIndex].focus();
    });
  });
  document.addEventListener("click", (event) => {
    if (!customSelect.contains(event.target)) closeSelect();
  });
}

const form = document.querySelector("[data-quote-form]");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.querySelector("#work-email");
  const error = form.querySelector("#email-error,[data-email-error]");
  const status = form.querySelector(".form-status");
  if (!email.validity.valid) {
    email.setAttribute("aria-invalid", "true");
    if (error) error.textContent = "Enter a valid work email to continue.";
    status.textContent = "Please correct the highlighted field.";
    email.focus();
    return;
  }
  email.setAttribute("aria-invalid", "false");
  if (error) error.textContent = "";
  const interest = form.querySelector("#interest").value;
  const market = form.querySelector("#market")?.value.trim();
  const context = form.querySelector("#context").value.trim();
  status.textContent =
    "Opening your email client with the requirement prepared.";
  location.href = `mailto:sales@esalesdata.com?subject=${encodeURIComponent(`eSalesData requirement: ${interest}`)}&body=${encodeURIComponent([`Work email: ${email.value}`, `Need: ${interest}`, market ? `Market: ${market}` : null, `Context: ${context || "Not provided"}`].filter(Boolean).join("\n"))}`;
});
form?.querySelector("#work-email")?.addEventListener("input", (event) => {
  if (event.target.validity.valid) {
    event.target.setAttribute("aria-invalid", "false");
    const error = form.querySelector("#email-error,[data-email-error]");
    if (error) error.textContent = "";
  }
});
document
  .querySelector("[data-year]")
  ?.replaceChildren(String(new Date().getFullYear()));

const requirementFlow = document.querySelector("[data-requirement-flow]");
if (requirementFlow) {
  const scenarios = [
    {
      values: ["Healthcare", "North America", "Decision makers"],
      summary: "Healthcare · North America",
    },
    {
      values: ["Manufacturing", "EMEA", "Procurement leads"],
      summary: "Manufacturing · EMEA",
    },
    {
      values: ["Banking and Finance", "APAC", "Finance leaders"],
      summary: "Banking and Finance · APAC",
    },
  ];
  const rows = [...requirementFlow.querySelectorAll("[data-flow-row]")];
  const values = [...requirementFlow.querySelectorAll("[data-flow-value]")];
  const connectors = [
    ...requirementFlow.querySelectorAll("[data-flow-connector]"),
  ];
  const matching = requirementFlow.querySelector("[data-flow-matching]");
  const matchingBadge = requirementFlow.querySelector("[data-matching-badge]");
  const resultsBadge = requirementFlow.querySelector("[data-results-badge]");
  const steps = [...requirementFlow.querySelectorAll("[data-flow-steps] > span")];
  const checks = [...requirementFlow.querySelectorAll("[data-flow-check]")];
  const echo = requirementFlow.querySelector("[data-flow-echo]");
  const delay = (duration) =>
    new Promise((resolve) => window.setTimeout(resolve, duration));
  let started = false;

  for (let index = 0; index < 28; index += 1) {
    requirementFlow
      .querySelector("[data-flow-matrix]")
      .append(document.createElement("i"));
  }

  const setBadge = (badge, text, ready = false) => {
    badge.textContent = text;
    badge.classList.toggle("is-ready", ready);
    badge.classList.toggle("is-selected", !ready && text !== "Idle");
  };

  const finishScenario = (scenario) => {
    values.forEach((value, index) => {
      value.textContent = scenario.values[index];
    });
    rows.forEach((row) => row.classList.add("is-active"));
    connectors.forEach((connector) => {
      connector.classList.remove("is-running");
      connector.classList.add("is-complete");
    });
    matching.classList.remove("is-busy");
    setBadge(matchingBadge, "Done", true);
    setBadge(resultsBadge, "Ready", true);
    steps.forEach((step) => step.classList.add("is-active"));
    checks.forEach((check) => check.classList.add("is-complete"));
    echo.textContent = scenario.summary;
  };

  const runFlow = async () => {
    let scenarioIndex = 0;
    while (requirementFlow.isConnected && !reducedMotion.matches) {
      const scenario = scenarios[scenarioIndex % scenarios.length];
      rows.forEach((row) => row.classList.remove("is-active", "is-swapping"));
      connectors.forEach((connector) =>
        connector.classList.remove("is-running", "is-complete"),
      );
      matching.classList.remove("is-busy");
      steps.forEach((step) => step.classList.remove("is-active"));
      checks.forEach((check) => check.classList.remove("is-complete"));
      setBadge(matchingBadge, "Idle");
      setBadge(resultsBadge, "Pending");

      rows.forEach((row) => row.classList.add("is-swapping"));
      await delay(240);
      values.forEach((value, index) => {
        value.textContent = scenario.values[index];
      });
      rows.forEach((row) => row.classList.remove("is-swapping"));
      await delay(280);

      for (const row of rows) {
        row.classList.add("is-active");
        await delay(380);
      }

      connectors[0].classList.add("is-running");
      await delay(1000);
      connectors[0].classList.remove("is-running");
      connectors[0].classList.add("is-complete");
      matching.classList.add("is-busy");
      setBadge(matchingBadge, "Matching");
      for (const step of steps) {
        step.classList.add("is-active");
        await delay(420);
      }

      matching.classList.remove("is-busy");
      setBadge(matchingBadge, "Done", true);
      connectors[1].classList.add("is-running");
      await delay(1000);
      connectors[1].classList.remove("is-running");
      connectors[1].classList.add("is-complete");
      setBadge(resultsBadge, "Ready", true);
      echo.textContent = scenario.summary;
      for (const check of checks) {
        check.classList.add("is-complete");
        await delay(400);
      }
      await delay(2200);
      scenarioIndex += 1;
    }
  };

  const startFlow = () => {
    if (reducedMotion.matches) {
      finishScenario(scenarios[0]);
      return;
    }
    if (started) return;
    started = true;
    runFlow();
  };

  if (reducedMotion.matches) finishScenario(scenarios[0]);
  else {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      startFlow();
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(requirementFlow);
  }

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) finishScenario(scenarios[0]);
  });
}

const servicesSection = document.querySelector(".services");

if (servicesSection) {
  const servicesObserver = new IntersectionObserver(
    ([entry]) => {
      servicesSection.classList.toggle(
        "is-active",
        entry.isIntersecting && !reducedMotion.matches,
      );
    },
    { threshold: 0.2 },
  );

  if (!reducedMotion.matches) servicesObserver.observe(servicesSection);
  else servicesSection.classList.remove("is-active");

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      servicesSection.classList.remove("is-active");
      servicesObserver.disconnect();
    } else {
      servicesObserver.observe(servicesSection);
    }
  });
}
