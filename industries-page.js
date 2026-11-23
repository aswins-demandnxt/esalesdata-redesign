import "./redesign.js";

// Example briefs showing how a requirement might be phrased.
const marketContent = {
  healthcare: {
    title: "Multi-site hospital groups, US South",
    fields: [
      ["Audience", "Hospital and health-system operators", "Three or more facilities"],
      ["Narrowed by", "Care setting and region", "Acute care, southern states"],
      ["Reaching", "Operations and procurement leads", "Director level and above"],
    ],
  },
  banking: {
    title: "Community banks, Midwest",
    fields: [
      ["Audience", "Community and regional banks", "Under a set asset size"],
      ["Narrowed by", "Charter type and state", "State-chartered, Midwest"],
      ["Reaching", "Risk and technology leaders", "VP level and above"],
    ],
  },
  manufacturing: {
    title: "Food and beverage plants, North America",
    fields: [
      ["Audience", "Food and beverage manufacturers", "Plants with 100+ employees"],
      ["Narrowed by", "Sub-industry and location", "Packaged foods, US and Canada"],
      ["Reaching", "Plant and supply chain managers", "Manager level and above"],
    ],
  },
  professionals: {
    title: "Mid-size law firms, England",
    fields: [
      ["Audience", "Law and accounting firms", "Mid-sized practices"],
      ["Narrowed by", "Practice area and city", "Corporate law, major cities"],
      ["Reaching", "Managing partners and COOs", "Firm leadership"],
    ],
  },
  it: {
    title: "Managed service providers, Canada",
    fields: [
      ["Audience", "Managed service providers", "Growing mid-market firms"],
      ["Narrowed by", "Services offered and headcount", "Cloud and security services"],
      ["Reaching", "CTOs and heads of delivery", "Technology leadership"],
    ],
  },
  telecom: {
    title: "Regional broadband operators",
    fields: [
      ["Audience", "Regional broadband and fibre providers", "Operators outside the top tier"],
      ["Narrowed by", "Network type and footprint", "Fibre, rural and suburban"],
      ["Reaching", "Network and vendor management leads", "Director level"],
    ],
  },
  education: {
    title: "Community colleges, US",
    fields: [
      ["Audience", "Community and technical colleges", "Public institutions"],
      ["Narrowed by", "Enrollment band and state", "5,000 to 20,000 students"],
      ["Reaching", "IT and administrative leaders", "Director level and above"],
    ],
  },
  realEstate: {
    title: "Commercial property managers, Sun Belt",
    fields: [
      ["Audience", "Commercial property firms", "Office and retail portfolios"],
      ["Narrowed by", "Portfolio size and metro area", "Texas and Florida metros"],
      ["Reaching", "Asset and acquisition heads", "VP level and above"],
    ],
  },
  construction: {
    title: "Specialty contractors, Pacific Northwest",
    fields: [
      ["Audience", "Mechanical and electrical contractors", "Commercial project work"],
      ["Narrowed by", "Trade and revenue band", "Mid-sized firms"],
      ["Reaching", "Estimators and project executives", "Owner or manager level"],
    ],
  },
  logistics: {
    title: "Regional trucking fleets, Midwest",
    fields: [
      ["Audience", "Trucking and freight carriers", "Regional fleets"],
      ["Narrowed by", "Fleet size and lanes", "50 to 500 trucks"],
      ["Reaching", "Fleet and operations managers", "Manager level and above"],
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
      ([label, value, detail]) =>
        `<div><em>${label}</em><strong>${value}</strong><span>${detail}</span></div>`,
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