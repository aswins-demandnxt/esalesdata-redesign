import "./redesign.js";

const marketContent = {
  healthcare: {
    title: "Healthcare provider specification",
    fields: [
      [
        "Provider profile",
        "Type, specialty and care setting",
        "Category checked",
      ],
      [
        "Operating systems",
        "Clinical systems and equipment",
        "Sources checked",
      ],
      [
        "Decision roles",
        "Clinical, operations and procurement",
        "Role confirmed",
      ],
    ],
  },
  banking: {
    title: "Banking and Finance specification",
    fields: [
      [
        "Institution profile",
        "Type, scale and market focus",
        "Registry checked",
      ],
      ["Platform signals", "Core banking, finance and CRM", "Sources compared"],
      ["Decision roles", "Risk, operations and technology", "Role confirmed"],
    ],
  },
  manufacturing: {
    title: "Manufacturing account specification",
    fields: [
      [
        "Company profile",
        "Sub-industry, facilities and scale",
        "Sources checked",
      ],
      [
        "Operating systems",
        "ERP, plant and supply systems",
        "Technology confirmed",
      ],
      [
        "Decision roles",
        "Plant, operations and procurement",
        "Title confirmed",
      ],
    ],
  },
  professionals: {
    title: "Professionals firm specification",
    fields: [
      ["Firm profile", "Practice area, structure and scale", "Sources checked"],
      ["Client systems", "Practice and client platforms", "Platform confirmed"],
      [
        "Decision roles",
        "Partners, practice and operations",
        "Title confirmed",
      ],
    ],
  },
  it: {
    title: "IT company specification",
    fields: [
      ["Company profile", "Size, business model and market", "Sources checked"],
      ["Technology stack", "Cloud, CRM and infrastructure", "Sources compared"],
      ["Decision roles", "IT, engineering and operations", "Title confirmed"],
    ],
  },
  telecom: {
    title: "Telecom operator specification",
    fields: [
      [
        "Operator profile",
        "Type, footprint and service scope",
        "Sources checked",
      ],
      [
        "Network signals",
        "Network and service environment",
        "Sources compared",
      ],
      [
        "Decision roles",
        "Network, operations and procurement",
        "Role confirmed",
      ],
    ],
  },
  education: {
    title: "Education institution specification",
    fields: [
      [
        "Institution profile",
        "Type, level and enrollment context",
        "Category checked",
      ],
      [
        "Learning systems",
        "Administrative and learning platforms",
        "Sources checked",
      ],
      [
        "Decision roles",
        "Administration, IT and procurement",
        "Role confirmed",
      ],
    ],
  },
  realEstate: {
    title: "Real Estate firm specification",
    fields: [
      [
        "Firm profile",
        "Property focus, portfolio and market",
        "Sources checked",
      ],
      [
        "Operating systems",
        "Property and asset platforms",
        "Platform confirmed",
      ],
      [
        "Decision roles",
        "Acquisition, asset and operations",
        "Title confirmed",
      ],
    ],
  },
  construction: {
    title: "Construction company specification",
    fields: [
      ["Company profile", "Trade, project type and scale", "Sources checked"],
      [
        "Project signals",
        "Active markets and operating systems",
        "Sources compared",
      ],
      [
        "Decision roles",
        "Estimating, projects and purchasing",
        "Role confirmed",
      ],
    ],
  },
  logistics: {
    title: "Logistics network specification",
    fields: [
      [
        "Network profile",
        "Fleet, modes and service footprint",
        "Sources checked",
      ],
      [
        "Operating systems",
        "Fleet, warehouse and transport tools",
        "Platform confirmed",
      ],
      [
        "Decision roles",
        "Operations, supply chain and procurement",
        "Title confirmed",
      ],
    ],
  },
};

const tabs = [...document.querySelectorAll("[data-market-spec]")];
const panel = document.querySelector(".specification-detail");
const specificationBoard = document.querySelector("[data-spec-workbench]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileLayout = window.matchMedia("(max-width: 760px)");
let activeIndex = 0;
let cycleTimer;
let boardIsVisible = false;

const scheduleNext = () => {
  window.clearTimeout(cycleTimer);
  if (!boardIsVisible || reducedMotion.matches) return;
  cycleTimer = window.setTimeout(() => activate(activeIndex + 1, true), 4000);
};

const activate = (index, automatic = false) => {
  if (!panel || !tabs.length) return;
  activeIndex = (index + tabs.length) % tabs.length;
  const tab = tabs[activeIndex];
  const content = marketContent[tab.dataset.marketSpec];
  tabs.forEach((item, itemIndex) => {
    const selected = itemIndex === activeIndex;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", tab.id);
  panel.querySelector("[data-spec-title]").textContent = content.title;
  panel.querySelector("[data-spec-fields]").innerHTML = content.fields
    .map(
      ([group, criteria, review]) =>
        `<div><strong>${group}</strong><span>${criteria}</span><em>${review}</em></div>`,
    )
    .join("");
  panel.querySelector("[data-spec-status]").textContent =
    `${tab.textContent.trim()} selected`;
  panel.classList.remove("is-changing");
  void panel.offsetWidth;
  panel.classList.add("is-changing");
  if (automatic && mobileLayout.matches) {
    tab.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }
  scheduleNext();
};

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activate(index));
  tab.addEventListener("keydown", (event) => {
    let next = null;
    if (["ArrowRight", "ArrowDown"].includes(event.key)) next = activeIndex + 1;
    if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = activeIndex - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    activate(next);
    tabs[(next + tabs.length) % tabs.length].focus();
  });
});

activate(0);

if (specificationBoard && !reducedMotion.matches) {
  new IntersectionObserver(
    ([entry]) => {
      boardIsVisible = entry.isIntersecting;
      scheduleNext();
    },
    { threshold: 0.3 },
  ).observe(specificationBoard);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) window.clearTimeout(cycleTimer);
  else scheduleNext();
});

document.querySelectorAll("[data-scope-market]").forEach((link) =>
  link.addEventListener("click", () => {
    const interest = document.querySelector("#interest");
    const market = document.querySelector("#market");
    if (interest) {
      interest.value = "Industry-specific dataset";
      const customSelect = interest.closest("[data-custom-select]");
      const visibleValue = customSelect?.querySelector("[data-select-value]");
      if (visibleValue) visibleValue.textContent = interest.value;
      customSelect?.querySelectorAll('[role="option"]').forEach((option) => {
        option.setAttribute(
          "aria-selected",
          String(option.dataset.value === interest.value),
        );
      });
    }
    if (market) market.value = link.dataset.scopeMarket;
  }),
);
