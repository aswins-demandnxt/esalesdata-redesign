import Lenis from "./vendor/lenis.mjs";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const iconMarkup = (name) =>
  `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
const resolveNavHref = (href) => {
  if (document.body.dataset.page === "industries" && href === "#contact")
    return href;
  return href.startsWith("#") && document.body.dataset.page !== "home"
    ? `index.html${href}`
    : href;
};

const themeColor = getComputedStyle(document.documentElement)
  .getPropertyValue("--linen")
  .trim();
document
  .querySelector('meta[name="theme-color"]')
  ?.setAttribute("content", themeColor);

function setupSmoothScroll() {
  if (reducedMotion.matches) return;
  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    syncTouch: false,
  });
  const frame = (time) => {
    lenis.raf(time);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("href");
      if (!target || target === "#") return;
      const node = document.querySelector(target);
      if (!node) return;
      event.preventDefault();
      lenis.scrollTo(node, { offset: -76 });
    });
  });
}

const menuData = {
  b2b: {
    label: "B2B Data",
    href: "industries.html",
    title: "Business data built around your market.",
    description:
      "Find the companies, contacts and signals your revenue team needs.",
    links: [
      [
        "By industry",
        "Healthcare, finance, technology and more",
        "industries.html",
      ],
      ["By job function", "Reach the roles behind the decision", "#paths"],
      ["Company database", "Firmographic account intelligence", "#paths"],
      [
        "Technology users",
        "Installed platforms and infrastructure",
        "#industries",
      ],
      [
        "Company size and revenue",
        "Segment by scale and commercial fit",
        "#paths",
      ],
      ["Business locations", "Regional and multi-site coverage", "#industries"],
      ["By geography", "Build local or international audiences", "#contact"],
      ["Custom B2B data", "Start from your exact requirement", "#contact"],
    ],
  },
  services: {
    label: "Data Services",
    href: "#paths",
    title: "Fix, complete and maintain your database.",
    description:
      "Scoped services for the records and workflows your team already owns.",
    links: [
      ["Data cleansing", "Standardize, deduplicate and suppress", "#paths"],
      ["Data enrichment", "Complete missing business fields", "#paths"],
      ["Data verification", "Apply automated and human checks", "#trust"],
      ["Email appending", "Complete business contact channels", "#contact"],
      ["Phone appending", "Add validated direct contact data", "#contact"],
      ["CRM enrichment", "Prepare records for activation", "#paths"],
      ["Database reactivation", "Repair dormant audience records", "#paths"],
      ["Ongoing maintenance", "Refresh data as markets change", "#process"],
    ],
  },
  b2c: {
    label: "B2C Data",
    href: "#contact",
    title: "Consumer audiences scoped to the campaign.",
    description:
      "Define the audience, market and delivery fields before the build begins.",
    links: [
      ["Consumer lists", "Audience data tailored to the brief", "#contact"],
      ["Homeowner data", "Property and household segments", "#contact"],
      ["Lifestyle audiences", "Interest and demographic criteria", "#contact"],
      ["Geographic lists", "Region, state and local coverage", "#contact"],
      ["Audience enhancement", "Complete and standardize records", "#paths"],
      ["Custom requests", "Scope specialist audience needs", "#contact"],
    ],
  },
  solutions: {
    label: "Solutions",
    href: "#paths",
    title: "Data programs matched to the revenue job.",
    description:
      "Choose a starting point, then shape the scope around your systems and goals.",
    links: [
      ["Custom lead lists", "Build a precise target audience", "#paths"],
      ["Lead generation", "Move from criteria to usable records", "#paths"],
      ["CRM enrichment", "Improve coverage inside your systems", "#paths"],
      [
        "Data quality management",
        "Define and maintain acceptance rules",
        "#trust",
      ],
      ["Database reactivation", "Recover value from older records", "#paths"],
      ["Campaign preparation", "Deliver activation-ready segments", "#process"],
      [
        "Niche datasets",
        "Reach specialist and thin markets",
        "industries.html",
      ],
      ["Talk to an expert", "Scope the right data program", "#contact"],
    ],
  },
  resources: {
    label: "Resources",
    href: "#faq",
    title: "Make better decisions about business data.",
    description:
      "Guidance for evaluating quality, coverage, sourcing and maintenance.",
    links: [
      ["Data quality guide", "Define useful acceptance criteria", "#trust"],
      ["Industry coverage", "See how specifications change", "industries.html"],
      ["How it works", "Follow the four delivery stages", "#process"],
      [
        "Frequently asked questions",
        "Understand timing, fit and scope",
        "#faq",
      ],
      ["Buying custom data", "Compare tailored and self-serve models", "#faq"],
      ["Compliance-aware use", "Plan responsible activation", "#faq"],
    ],
  },
  about: {
    label: "About",
    href: "#trust",
    title: "A requirement-first data partner.",
    description:
      "Learn how eSalesData approaches coverage, verification and accountability.",
    links: [
      ["Why eSalesData", "The requirement-first approach", "#trust"],
      ["Our process", "From brief to delivered data", "#process"],
      ["Quality approach", "People, tools and documented rules", "#trust"],
      [
        "Industries",
        "Specifications for specialist markets",
        "industries.html",
      ],
      ["Contact sales", "Discuss an audience or data problem", "#contact"],
      ["Request a quote", "Receive a scope tailored to your brief", "#contact"],
    ],
  },
};

function menuIconFor(title) {
  const label = title.toLowerCase();
  const rules = [
    [/cleans|enrich|maintenance|reactivation|enhancement/, "refresh"],
    [/verif|quality|compliance/, "verify"],
    [/email|contact/, "mail"],
    [/phone|job function|decision-maker/, "users"],
    [/technology|platform|crm|database|company/, "database"],
    [/industry|geograph|location|audience|lead|list/, "target"],
    [/guide|frequently|how it works|buying|process/, "brief"],
    [/quote|expert|custom request/, "message"],
    [/campaign|delivery/, "delivery"],
  ];
  return rules.find(([pattern]) => pattern.test(label))?.[1] || "arrow-right";
}

function menuMarkup(menu) {
  return `<div class="mega-content">
    <div class="mega-intro"><h2>${menu.title}</h2><p>${menu.description}</p></div>
    <div class="mega-links">${menu.links.map(([title, text, href]) => `<a class="mega-link" href="${resolveNavHref(href)}">${iconMarkup(menuIconFor(title))}<span class="mega-link-copy"><strong>${title}</strong><span>${text}</span></span></a>`).join("")}</div>
  </div>`;
}

function setupNavigation() {
  const triggers = [...document.querySelectorAll("[data-menu]")];
  const wrap = document.querySelector("[data-mega-wrap]");
  const panel = document.querySelector("[data-mega-panel]");
  const toggle = document.querySelector(".nav-toggle");
  const mobile = document.querySelector(".mobile-navigation");
  if (!triggers.length || !wrap || !panel || !toggle || !mobile) return;

  let active = null;
  let closeTimer = 0;
  const setExpanded = (name) =>
    triggers.forEach((trigger) =>
      trigger.setAttribute(
        "aria-expanded",
        String(trigger.dataset.menu === name),
      ),
    );

  const openMenu = (name) => {
    const next = menuData[name];
    if (!next) return;
    window.clearTimeout(closeTimer);
    const wasOpen = !wrap.hidden;
    const oldHeight = wasOpen ? wrap.getBoundingClientRect().height : 0;
    setExpanded(name);
    active = name;
    if (!wasOpen) {
      panel.innerHTML = menuMarkup(next);
      wrap.hidden = false;
      const newHeight = panel.scrollHeight;
      wrap.style.height = "0px";
      requestAnimationFrame(() => {
        wrap.style.height = `${newHeight}px`;
      });
      window.setTimeout(() => {
        wrap.style.height = "auto";
      }, 430);
      return;
    }
    if (oldHeight) wrap.style.height = `${oldHeight}px`;
    panel.innerHTML = menuMarkup(next);
    const content = panel.firstElementChild;
    content?.classList.add("is-swapping");
    const newHeight = panel.scrollHeight;
    requestAnimationFrame(() => {
      wrap.style.height = `${newHeight}px`;
    });
    window.setTimeout(() => {
      wrap.style.height = "auto";
      content?.classList.remove("is-swapping");
    }, 430);
  };

  const closeMenu = (immediate = false) => {
    window.clearTimeout(closeTimer);
    const close = () => {
      setExpanded(null);
      active = null;
      const startHeight = wrap.getBoundingClientRect().height;
      wrap.style.height = `${startHeight}px`;
      requestAnimationFrame(() => {
        wrap.style.height = "0px";
      });
      window.setTimeout(() => {
        if (!active) {
          wrap.hidden = true;
          wrap.style.height = "";
        }
      }, 340);
    };
    if (immediate) close();
    else closeTimer = window.setTimeout(close, 150);
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("mouseenter", () =>
      openMenu(trigger.dataset.menu),
    );
    trigger.addEventListener("focus", () => openMenu(trigger.dataset.menu));
    trigger.addEventListener("click", () => openMenu(trigger.dataset.menu));
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu(true);
        trigger.focus();
      }
    });
  });
  document
    .querySelector(".primary-nav")
    ?.addEventListener("mouseleave", () => closeMenu());
  wrap.addEventListener("mouseenter", () => window.clearTimeout(closeTimer));
  wrap.addEventListener("mouseleave", () => closeMenu());
  wrap.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu(true);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-header]")) closeMenu(true);
  });

  mobile.innerHTML = `${Object.values(menuData)
    .map(
      (menu) =>
        `<a href="${resolveNavHref(menu.href)}"><span>${menu.label}</span><svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M4 9h10M10 5l4 4-4 4"/></svg></a>`,
    )
    .join(
      "",
    )}<a class="button" href="${resolveNavHref("#contact")}">Request a tailored quote</a>`;
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    mobile.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  });
  mobile.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    toggle.setAttribute("aria-expanded", "false");
    mobile.hidden = true;
    document.body.classList.remove("menu-open");
  });
}

function setupVerificationRun() {
  const ledger = document.querySelector("[data-ledger]");
  if (!ledger) return;
  const steps = [...ledger.querySelectorAll("[data-ledger-step]")];
  const status = ledger.querySelector("[data-ledger-status]");
  const log = ledger.querySelector("[data-ledger-log]");
  const progress = ledger.querySelector("[data-ledger-progress]");
  const schemaRows = [...ledger.querySelectorAll("[data-schema-row]")];
  let visible = false;
  let lastValue = -1;
  let start = performance.now();

  const update = (value) => {
    const rounded = Math.round(value);
    if (rounded === lastValue) return;
    lastValue = rounded;
    steps.forEach((step, index) => {
      const threshold = Number(step.dataset.threshold);
      const nextThreshold = Number(steps[index + 1]?.dataset.threshold ?? 101);
      step.classList.toggle(
        "is-active",
        value >= threshold && value < nextThreshold,
      );
      step.classList.toggle("is-complete", value >= nextThreshold);
    });
    schemaRows.forEach((row) => {
      const threshold = Number(row.dataset.threshold);
      const complete = Number(row.dataset.complete);
      const current = value >= threshold && value < complete;
      const ready = value >= complete;
      row.classList.toggle("is-current", current);
      row.classList.toggle("is-ready", ready);
      const rowStatus = row.querySelector("[data-schema-status]");
      if (rowStatus)
        rowStatus.textContent = ready
          ? "Ready"
          : current
            ? "Checking"
            : "Queued";
    });
    progress.style.width = `${value}%`;
    if (value < 20) {
      status.textContent = "Defining the audience";
      log.textContent = "Mapping audience criteria";
    } else if (value < 40) {
      status.textContent = "Mapping sources";
      log.textContent = "Matching sources to required fields";
    } else if (value < 60) {
      status.textContent = "Verifying records";
      log.textContent = "Applying automated checks and human review";
    } else if (value < 80) {
      status.textContent = "Structuring delivery";
      log.textContent = "Preparing the agreed fields and statuses";
    } else if (value < 96) {
      status.textContent = "Preparing activation";
      log.textContent = "Formatting the CRM-ready handoff";
    } else {
      status.textContent = "Specification complete";
      log.textContent = "Ready for scoping";
    }
  };

  if (reducedMotion.matches) {
    update(100);
    return;
  }
  const syncCircuitMotion = () => {
    const paused = !visible || document.hidden;
    ledger.classList.toggle("is-paused", paused);
  };
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      syncCircuitMotion();
      if (visible)
        start = performance.now() - (Math.max(lastValue, 0) / 100) * 6500;
    },
    { threshold: 0.05 },
  ).observe(ledger);
  document.addEventListener("visibilitychange", syncCircuitMotion);
  const run = (time) => {
    if (visible && !document.hidden) {
      const elapsed = (time - start) % 8000;
      const value = elapsed < 6500 ? (elapsed / 6500) * 100 : 100;
      update(value);
      if (elapsed > 7900) {
        update(0);
        start = time;
      }
    }
    requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
}

const industryContent = {
  technology: {
    title: "Technology growth accounts",
    description:
      "Build coverage around company stage, installed platforms and the roles that influence the buying decision.",
    fields: [
      ["Firmographic", "Size, funding stage"],
      ["Technographic", "Platform and infrastructure signals"],
      ["Contact", "Title, seniority and function"],
    ],
  },
  healthcare: {
    title: "Provider and health business audiences",
    description:
      "Distinguish care settings, specialties and accountable decision-makers before contact verification begins.",
    fields: [
      ["Firmographic", "Specialty, practice size"],
      ["Technographic", "Systems and equipment category"],
      ["Contact", "Credentialed decision-makers"],
    ],
  },
  finance: {
    title: "Financial services audiences",
    description:
      "Segment firms by business model and platform signals, then identify the licensed or operational decision-maker.",
    fields: [
      ["Firmographic", "Firm type and size"],
      ["Technographic", "Accounting and CRM platforms"],
      ["Contact", "Licensed decision-makers"],
    ],
  },
  manufacturing: {
    title: "Industrial account coverage",
    description:
      "Map facilities and operating systems alongside procurement, operations and plant leadership roles.",
    fields: [
      ["Firmographic", "Sub-industry, plant and employee size"],
      ["Technographic", "ERP and operations systems"],
      ["Contact", "Operations and procurement roles"],
    ],
  },
  professional: {
    title: "Specialist firm audiences",
    description:
      "Define firms by practice area and operating tools, then map partners and managing roles.",
    fields: [
      ["Firmographic", "Practice area, firm size"],
      ["Technographic", "Practice-management tools"],
      ["Contact", "Partners and managing roles"],
    ],
  },
};

const marketSpecificationContent = {
  technology: {
    title: "Technology account specification",
    description:
      "Coverage shaped around company stage, installed platforms and the roles involved in adoption.",
    fields: [
      ["Company profile", "Stage, size and business model", "Source review"],
      [
        "Technology signals",
        "Cloud, CRM and infrastructure",
        "Cross-source check",
      ],
      [
        "Decision roles",
        "IT, engineering and revenue operations",
        "Title verification",
      ],
    ],
    status: "Technology specification selected",
  },
  healthcare: {
    title: "Healthcare provider specification",
    description:
      "Provider type, specialty and care setting are defined before clinical and operational contacts are mapped.",
    fields: [
      [
        "Provider profile",
        "Specialty, care setting and size",
        "Classification review",
      ],
      [
        "Operating systems",
        "Clinical systems and equipment",
        "Source confirmation",
      ],
      [
        "Decision roles",
        "Clinical, operations and procurement",
        "Role verification",
      ],
    ],
    status: "Healthcare specification selected",
  },
  finance: {
    title: "Financial services specification",
    description:
      "Institutions are separated by business model and market focus before platform and role coverage is applied.",
    fields: [
      [
        "Institution profile",
        "Type, scale and market focus",
        "Registry review",
      ],
      [
        "Platform signals",
        "Core, finance and CRM systems",
        "Cross-source check",
      ],
      [
        "Decision roles",
        "Risk, operations and technology",
        "Role verification",
      ],
    ],
    status: "Financial services specification selected",
  },
  manufacturing: {
    title: "Manufacturing account specification",
    description:
      "Facility context and operating systems are mapped alongside plant, procurement and operations leadership.",
    fields: [
      [
        "Company profile",
        "Sub-industry, facilities and scale",
        "Source review",
      ],
      [
        "Operating systems",
        "ERP, plant and supply systems",
        "Technology check",
      ],
      [
        "Decision roles",
        "Plant, operations and procurement",
        "Title verification",
      ],
    ],
    status: "Manufacturing specification selected",
  },
  retail: {
    title: "Retail and ecommerce specification",
    description:
      "Businesses are defined by category, channel and footprint before commerce platforms and growth roles are reviewed.",
    fields: [
      [
        "Business profile",
        "Category, footprint and sales model",
        "Source review",
      ],
      ["Commerce signals", "Commerce, POS and fulfillment", "Platform check"],
      [
        "Decision roles",
        "Merchandising, growth and ecommerce",
        "Title verification",
      ],
    ],
    status: "Retail specification selected",
  },
};

function setupTabs({
  selector,
  panelSelector,
  content,
  render,
  interval = 5200,
}) {
  const tabs = [...document.querySelectorAll(selector)];
  const panel = document.querySelector(panelSelector);
  if (!tabs.length || !panel) return;
  let index = tabs.findIndex(
    (tab) => tab.getAttribute("aria-selected") === "true",
  );
  let timer = 0;
  let visible = false;

  const activate = (nextIndex, user = false) => {
    index = (nextIndex + tabs.length) % tabs.length;
    const tab = tabs[index];
    tabs.forEach((item, itemIndex) => {
      const selected = itemIndex === index;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      item.classList.toggle("is-active", selected);
    });
    panel.setAttribute("aria-labelledby", tab.id);
    render(
      content[
        tab.dataset.path || tab.dataset.industry || tab.dataset.marketSpec
      ],
      panel,
    );
    panel.classList.remove("is-changing");
    void panel.offsetWidth;
    panel.classList.add("is-changing");
    window.setTimeout(() => panel.classList.remove("is-changing"), 430);
    if (user) restart(9000);
    else restart();
  };
  const restart = (delay = interval) => {
    window.clearTimeout(timer);
    if (visible && !document.hidden && !reducedMotion.matches)
      timer = window.setTimeout(() => activate(index + 1), delay);
  };
  tabs.forEach((tab, tabIndex) => {
    tab.addEventListener("click", () => activate(tabIndex, true));
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (["ArrowRight", "ArrowDown"].includes(event.key)) next = index + 1;
      if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = index - 1;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      activate(next, true);
      tabs[(next + tabs.length) % tabs.length].focus();
    });
  });
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
      else window.clearTimeout(timer);
    },
    { threshold: 0.1 },
  ).observe(panel.closest("section") || panel);
}

function setupIndustryTabs() {
  setupTabs({
    selector: "[data-industry]",
    panelSelector: "#industry-panel",
    content: industryContent,
    interval: 4600,
    render: (item, panel) => {
      panel.querySelector("[data-industry-title]").textContent = item.title;
      panel.querySelector("[data-industry-description]").textContent =
        item.description;
      const fieldIcons = {
        Firmographic: "database",
        Technographic: "scope",
        Contact: "users",
      };
      panel.querySelector("[data-industry-fields]").innerHTML = item.fields
        .map(
          ([term, value]) =>
            `<div><dt>${iconMarkup(fieldIcons[term] || "check")}${term}</dt><dd>${value}</dd><span>${iconMarkup("check")}Required</span></div>`,
        )
        .join("");
    },
  });
}

function setupIndustryWorkbench() {
  setupTabs({
    selector: "[data-market-spec]",
    panelSelector: ".specification-detail",
    content: marketSpecificationContent,
    interval: 5000,
    render: (item, panel) => {
      panel.querySelector("[data-spec-title]").textContent = item.title;
      panel.querySelector("[data-spec-description]").textContent =
        item.description;
      panel.querySelector("[data-spec-fields]").innerHTML = item.fields
        .map(
          ([group, criteria, review]) =>
            `<div><strong>${group}</strong><span>${criteria}</span><em>${review}</em></div>`,
        )
        .join("");
      panel.querySelector("[data-spec-status]").textContent = item.status;
    },
  });
}

function setupTimeline() {
  const timeline = document.querySelector("[data-timeline]");
  const progress = document.querySelector("[data-timeline-progress]");
  const steps = [...document.querySelectorAll("[data-timeline-step]")];
  if (!timeline || !progress || !steps.length) return;
  const thresholds = [0.1, 0.36, 0.63, 0.88];
  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const start = window.innerHeight * 0.78;
    const end = window.innerHeight * 0.28;
    const amount = clamp(
      (start - rect.top) / (start - end + rect.height * 0.18),
      0,
      1,
    );
    const mobile = window.innerWidth <= 760;
    progress.style.width = mobile ? "100%" : `${amount * 100}%`;
    progress.style.height = mobile ? `${amount * 100}%` : "100%";
    steps.forEach((step, index) =>
      step.classList.toggle("is-connected", amount >= thresholds[index]),
    );
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function setupAccordions() {
  document.querySelectorAll(".faq-list details").forEach((details) => {
    const summary = details.querySelector("summary");
    const content = details.querySelector("p");
    summary.addEventListener("click", (event) => {
      if (reducedMotion.matches) return;
      event.preventDefault();
      const startHeight = details.offsetHeight;
      if (details.open) {
        const endHeight = summary.offsetHeight;
        details.animate(
          { height: [`${startHeight}px`, `${endHeight}px`] },
          { duration: 240, easing: "cubic-bezier(.4,0,1,1)" },
        ).onfinish = () => {
          details.open = false;
          details.style.height = "";
        };
      } else {
        details.open = true;
        const endHeight = summary.offsetHeight + content.scrollHeight;
        details.animate(
          { height: [`${startHeight}px`, `${endHeight}px`] },
          { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" },
        ).onfinish = () => {
          details.style.height = "";
        };
      }
    });
  });
}

function setupForm() {
  const form = document.querySelector("[data-quote-form]");
  if (!form) return;
  const email = form.querySelector("#work-email");
  const error = form.querySelector("[data-email-error]");
  const status = form.querySelector("[data-form-status]");
  const interest = form.querySelector("#interest");
  const context = form.querySelector("#context");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = email.validity.valid;
    email.setAttribute("aria-invalid", String(!valid));
    email.closest("[data-field]").classList.toggle("has-error", !valid);
    error.textContent = valid ? "" : "Enter a valid work email to continue.";
    if (!valid) {
      status.textContent = "Please check the highlighted field.";
      return;
    }
    const subject = `eSalesData requirement: ${interest.value}`;
    const body = [
      `Work email: ${email.value}`,
      `Need: ${interest.value}`,
      `Context: ${context.value.trim() || "Not provided"}`,
    ].join("\n");
    status.textContent =
      "Opening your email client with the requirement prepared.";
    window.location.href = `mailto:sales@esalesdata.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  email.addEventListener("input", () => {
    if (email.validity.valid) {
      email.setAttribute("aria-invalid", "false");
      email.closest("[data-field]").classList.remove("has-error");
      error.textContent = "";
    }
  });
}

function setupIndustryScopeLinks() {
  const context = document.querySelector("#context");
  const interest = document.querySelector("#interest");
  if (!context || !interest) return;
  document.querySelectorAll("[data-scope-market]").forEach((link) => {
    link.addEventListener("click", () => {
      interest.value = "Industry-specific dataset";
      context.value = `Industry: ${link.dataset.scopeMarket}`;
    });
  });
}

document.querySelector("[data-year]").textContent = String(
  new Date().getFullYear(),
);
setupSmoothScroll();
setupNavigation();
setupVerificationRun();
setupIndustryTabs();
setupIndustryWorkbench();
setupTimeline();
setupAccordions();
setupForm();
setupIndustryScopeLinks();
