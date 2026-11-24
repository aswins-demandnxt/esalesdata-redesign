import "./redesign.js";

const mapShapes = {
  us: {
    outline: "M28 70 63 50 103 52 137 40 181 47 218 43 251 55 294 55 329 76 320 96 295 110 282 135 263 145 256 173 244 198 234 177 226 139 200 132 178 124 154 136 129 130 110 113 83 106 57 92 34 91Z",
    boundaries: [
      "M83 53 88 105", "M137 42 144 132", "M190 46 184 126", "M246 55 229 139", "M37 88C104 78 166 88 226 82s76 2 94 13",
    ],
  },
  canada: {
    outline: "M31 99 49 67 82 58 103 32 128 53 161 38 192 51 222 31 252 48 283 46 329 70 320 105 286 114 261 102 234 121 204 110 177 125 145 109 118 123 91 109 61 119Z",
    boundaries: [
      "M89 59 92 109", "M134 52 141 108", "M180 43 181 120", "M228 39 232 116", "M53 91C114 80 175 92 318 83",
    ],
  },
  uk: {
    outline: "M181 26 202 42 197 66 213 82 202 108 211 133 194 151 191 184 174 213 159 191 166 166 151 145 164 119 154 96 170 74 164 49Z",
    boundaries: [
      "M166 72 198 69", "M160 117 207 111", "M160 146 201 145", "M170 177 191 183", "",
    ],
  },
  northAmerica: {
    outline: "M25 58 61 32 103 41 132 24 170 41 206 35 244 52 286 52 328 73 317 99 287 111 272 139 250 151 239 179 221 168 205 143 172 135 146 145 119 131 87 123 60 104 35 96 27 77ZM222 168 237 186 251 211 238 224 219 198 207 177Z",
    boundaries: [
      "M66 42 72 112", "M126 31 131 136", "M188 38 181 137", "M245 52 229 172", "M35 94C108 78 196 92 312 92",
    ],
  },
};

// Editorial industry specifications shown in the hero research sheet.
const marketContent = {
  healthcare: {
    industry: "Healthcare",
    title: "Multi-site hospital groups",
    market: "United States",
    geography: "Southern states",
    organizations: "Hospitals · Health systems · Acute care networks",
    roles: "Operations directors · Procurement leaders · Facilities executives",
    criteria: ["Three or more facilities", "Acute care setting", "Director level and above"],
    mapTitle: "US South",
    mapCopy: "Facility footprint and care-setting coverage",
    mapShape: "us", areas: [[218, 139, 76, 34]],
    points: [[61, 61], [70, 58], [77, 64]],
  },
  banking: {
    industry: "Banking and finance", title: "Community and regional banks",
    market: "United States", geography: "Midwestern states",
    organizations: "Community banks · Regional banks · Credit unions",
    roles: "Risk leaders · Technology executives · Compliance directors",
    criteria: ["State charter", "Asset-size band", "VP level and above"],
    mapTitle: "US Midwest", mapCopy: "Charter type and state-level market coverage", mapShape: "us", areas: [[178, 91, 56, 38]], points: [[48, 39], [55, 42], [61, 36]],
  },
  manufacturing: {
    industry: "Manufacturing", title: "Food and beverage plants",
    market: "North America", geography: "United States and Canada",
    organizations: "Packaged food plants · Beverage producers · Contract manufacturers",
    roles: "Plant managers · Supply-chain leaders · Procurement heads",
    criteria: ["100+ employees", "Production category", "Operating location"],
    mapTitle: "North America", mapCopy: "Plant locations and production-category coverage", mapShape: "northAmerica", areas: [[146, 94, 86, 45], [238, 105, 50, 40]], points: [[34, 39], [52, 47], [70, 43]],
  },
  professionals: {
    industry: "Professional services", title: "Mid-size legal practices",
    market: "United Kingdom", geography: "Major English cities",
    organizations: "Law firms · Accounting practices · Advisory partnerships",
    roles: "Managing partners · COOs · Practice directors",
    criteria: ["Corporate practice area", "Mid-size firm", "City-level coverage"],
    mapTitle: "England", mapCopy: "Practice-area and major-city segmentation", mapShape: "uk", areas: [[181, 132, 33, 62]], points: [[50, 40], [52, 55], [48, 67]],
  },
  it: {
    industry: "Information technology", title: "Managed service providers",
    market: "Canada", geography: "National coverage",
    organizations: "MSPs · Cloud consultancies · Security providers",
    roles: "CTOs · Heads of delivery · Technology directors",
    criteria: ["Cloud and security services", "Mid-market headcount", "Growth stage"],
    mapTitle: "Canada", mapCopy: "Service mix and company-scale coverage", mapShape: "canada", areas: [[192, 88, 102, 38]], points: [[38, 36], [55, 42], [72, 37]],
  },
  telecom: {
    industry: "Telecommunications", title: "Regional broadband operators",
    market: "United States", geography: "Rural and suburban markets",
    organizations: "Fibre providers · Regional carriers · Broadband operators",
    roles: "Network directors · Vendor managers · Infrastructure leaders",
    criteria: ["Network type", "Service footprint", "Regional operator tier"],
    mapTitle: "Regional US", mapCopy: "Network footprint and service-area segmentation", mapShape: "us", areas: [[78, 84, 45, 31], [174, 91, 50, 35], [275, 94, 43, 36]], points: [[22, 38], [49, 40], [77, 41]],
  },
  education: {
    industry: "Education", title: "Community and technical colleges",
    market: "United States", geography: "Selected states",
    organizations: "Community colleges · Technical colleges · Public institutions",
    roles: "IT directors · Administrative leaders · Procurement heads",
    criteria: ["5,000–20,000 students", "Public institution", "State coverage"],
    mapTitle: "Selected US states", mapCopy: "Institution type and enrollment-band coverage", mapShape: "us", areas: [[112, 98, 58, 35], [250, 90, 48, 32]], points: [[31, 43], [66, 37], [76, 46]],
  },
  realEstate: {
    industry: "Real estate", title: "Commercial property managers",
    market: "United States", geography: "Sun Belt metros",
    organizations: "Property managers · Investment firms · Portfolio operators",
    roles: "Asset heads · Acquisition leaders · Portfolio directors",
    criteria: ["Office and retail portfolios", "Portfolio size", "Metro area"],
    mapTitle: "US Sun Belt", mapCopy: "Portfolio type and metropolitan-market coverage", mapShape: "us", areas: [[199, 145, 112, 28]], points: [[42, 58], [63, 62], [79, 60]],
  },
  construction: {
    industry: "Construction", title: "Specialty contractors",
    market: "United States", geography: "Pacific Northwest",
    organizations: "Mechanical contractors · Electrical contractors · Commercial builders",
    roles: "Estimators · Project executives · Purchasing managers",
    criteria: ["Commercial project work", "Revenue band", "Specialist trade"],
    mapTitle: "Pacific Northwest", mapCopy: "Trade specialization and regional coverage", mapShape: "us", areas: [[68, 68, 40, 30]], points: [[17, 27], [21, 34], [25, 29]],
  },
  logistics: {
    industry: "Freight and logistics", title: "Regional trucking fleets",
    market: "United States", geography: "Midwestern lanes",
    organizations: "Freight carriers · Regional fleets · Third-party logistics firms",
    roles: "Fleet managers · Operations directors · Safety leaders",
    criteria: ["50–500 trucks", "Operating lanes", "Regional fleet"],
    mapTitle: "US Midwest", mapCopy: "Fleet size and operating-lane coverage", mapShape: "us", areas: [[176, 96, 65, 36]], points: [[44, 42], [53, 38], [60, 45]],
  },
};

const tabs = [...document.querySelectorAll("[data-market-spec]")];
const panel = document.querySelector(".industry-spec-body");
const specificationBoard = document.querySelector("[data-spec-workbench]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeIndex = 0;

const activate = (index) => {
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
  const values = {
    "[data-spec-industry]": content.industry,
    "[data-spec-title]": content.title,
    "[data-spec-market]": content.market,
    "[data-spec-geography]": content.geography,
    "[data-spec-organizations]": content.organizations,
    "[data-spec-roles]": content.roles,
    "[data-spec-map-title]": content.mapTitle,
    "[data-spec-map-copy]": content.mapCopy,
  };
  Object.entries(values).forEach(([selector, value]) => {
    panel.querySelector(selector).textContent = value;
  });
  panel.querySelector("[data-spec-criteria]").replaceChildren(
    ...content.criteria.map((criterion) => {
      const item = document.createElement("li");
      item.textContent = criterion;
      return item;
    }),
  );
  panel.querySelectorAll("[data-spec-point]").forEach((point, pointIndex) => {
    const [x, y] = content.points[pointIndex];
    point.style.setProperty("--point-x", `${x}%`);
    point.style.setProperty("--point-y", `${y}%`);
  });
  const mapShape = mapShapes[content.mapShape];
  panel.querySelector("[data-map-outline]").setAttribute("d", mapShape.outline);
  panel.querySelectorAll("[data-map-boundary]").forEach((boundary, boundaryIndex) => {
    const path = mapShape.boundaries[boundaryIndex] || "";
    boundary.setAttribute("d", path);
    boundary.setAttribute("display", path ? "inline" : "none");
  });
  panel.querySelectorAll("[data-map-area]").forEach((area, areaIndex) => {
    const values = content.areas[areaIndex];
    area.setAttribute("display", values ? "inline" : "none");
    if (!values) return;
    const [cx, cy, rx, ry] = values;
    area.setAttribute("cx", cx);
    area.setAttribute("cy", cy);
    area.setAttribute("rx", rx);
    area.setAttribute("ry", ry);
  });
  tab.scrollIntoView({
    behavior: reducedMotion.matches ? "auto" : "smooth",
    block: "nearest",
    inline: "center",
  });
  panel.classList.remove("is-changing");
  if (!reducedMotion.matches) {
    void panel.offsetWidth;
    panel.classList.add("is-changing");
  }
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

const narrowingVisual = document.querySelector("[data-industry-narrowing]");

if (narrowingVisual) {
  const scopes = [
    { name: "Healthcare", audience: "Hospitals and clinics", filter: "Specialty and bed size", roles: "Clinical and procurement leads", group: "Grouped by specialty", layout: "clusters" },
    { name: "Banking and finance", audience: "Community and regional banks", filter: "Charter type and state", roles: "Risk and technology leaders", group: "Grouped by charter type", layout: "bands" },
    { name: "Manufacturing", audience: "Plants and OEMs", filter: "Process type and plant size", roles: "Operations and procurement heads", group: "Grouped by production type", layout: "lanes" },
    { name: "Professional services", audience: "Firms and practices", filter: "Practice area and headcount", roles: "Partners and managing directors", group: "Grouped by practice area", layout: "clusters" },
    { name: "IT", audience: "Software and service companies", filter: "Tech stack and company size", roles: "CIOs and engineering leaders", group: "Grouped by company size", layout: "bands" },
    { name: "Telecom", audience: "Fibre providers and regional carriers", filter: "Network type and service footprint", roles: "Network directors and vendor managers", group: "Grouped by service area", layout: "clusters" },
    { name: "Education", audience: "Colleges and school districts", filter: "Level and enrolment", roles: "Administrators and IT leads", group: "Grouped by enrolment band", layout: "bands" },
    { name: "Real estate", audience: "Brokerages and developers", filter: "Property type and market", roles: "Principals and portfolio heads", group: "Grouped by market", layout: "clusters" },
    { name: "Construction", audience: "Contractors and developers", filter: "Trade and project size", roles: "Owners and project executives", group: "Grouped by trade", layout: "lanes" },
    { name: "Logistics", audience: "Carriers and 3PLs", filter: "Mode and fleet size", roles: "Operations and fleet leaders", group: "Grouped by freight mode", layout: "lanes" },
  ];

  const canvas = narrowingVisual.querySelector("[data-narrowing-canvas]");
  const context = canvas.getContext("2d");
  const tabsHost = narrowingVisual.querySelector("[data-narrowing-tabs]");
  const nameNode = narrowingVisual.querySelector("[data-narrowing-name]");
  const groupNode = narrowingVisual.querySelector("[data-narrowing-group]");
  const countNode = narrowingVisual.querySelector("[data-narrowing-count]");
  const stepNodes = [...narrowingVisual.querySelectorAll("[data-narrowing-step]")];
  const valueNodes = [...narrowingVisual.querySelectorAll("[data-narrowing-value]")];
  const dotCount = 150;
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dots = Array.from({ length: dotCount }, () => ({
    rank: random(),
    audience: random(),
    filter: random(),
    role: random(),
    sourceX: random(),
    sourceY: random(),
    phase: random() * Math.PI * 2,
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    radius: 3,
    alpha: 1,
    color: [226, 194, 201],
    initialized: false,
    group: 0,
    order: 0,
  }));
  const colors = {
    idle: [226, 194, 201],
    soft: [236, 211, 216],
    active: [199, 43, 69],
    final: [94, 10, 26],
  };
  let width = 0;
  let height = 0;
  let activeScope = 0;
  let stage = 0;
  let displayedCount = 0;
  let timers = [];
  let isVisible = true;

  const matchesStage = (dot, currentStage) => {
    if (currentStage < 1) return true;
    if (currentStage === 1) return dot.audience < 0.72;
    if (currentStage === 2) return dot.audience < 0.72 && dot.filter < 0.5;
    return dot.audience < 0.72 && dot.filter < 0.5 && dot.role < 0.56;
  };

  const setLayout = (layout) => {
    const groupCount = layout === "bands" ? 5 : 4;
    const thresholds = layout === "bands" ? [0.12, 0.4, 0.7, 0.9, 1] : layout === "clusters" ? [0.3, 0.55, 0.8, 1] : [0.28, 0.52, 0.78, 1];
    const counts = new Array(groupCount).fill(0);
    dots.forEach((dot) => {
      dot.group = thresholds.findIndex((threshold) => dot.rank <= threshold);
      dot.order = counts[dot.group]++;
    });
    const top = 64;
    const bottom = height - 40;
    dots.forEach((dot) => {
      if (layout === "clusters") {
        const centers = [[0.24, 0.46], [0.62, 0.4], [0.4, 0.78], [0.8, 0.72]];
        const center = centers[dot.group];
        const radius = 6.4 * Math.sqrt(dot.order + 1);
        const angle = dot.order * 2.39996 + dot.group;
        dot.layoutX = width * center[0] + Math.cos(angle) * radius;
        dot.layoutY = Math.max(top, Math.min(bottom, height * center[1] * 0.92 + 14 + Math.sin(angle) * radius));
      } else if (layout === "bands") {
        const columnWidth = (width - 60) / groupCount;
        const centerX = 30 + columnWidth * (dot.group + 0.5);
        const spacing = Math.min(10, columnWidth / 4.2);
        dot.layoutX = centerX + ((dot.order % 3) - 1) * spacing;
        dot.layoutY = bottom - Math.floor(dot.order / 3) * spacing;
      } else {
        const laneY = top + 14 + ((bottom - top - 24) * dot.group) / (groupCount - 1);
        const largestGroup = Math.max(...counts);
        dot.layoutX = 30 + dot.order * ((width - 60) / largestGroup);
        dot.layoutY = laneY + Math.sin(dot.order * 0.55 + dot.group) * 7;
      }
    });
  };

  const resizeCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    dots.forEach((dot) => {
      dot.homeX = 24 + dot.sourceX * (width - 48);
      dot.homeY = 70 + dot.sourceY * (height - 120);
      if (!dot.initialized) {
        dot.x = dot.homeX;
        dot.y = dot.homeY;
        dot.initialized = true;
      }
    });
    setLayout(scopes[activeScope].layout);
  };

  const setStage = (nextStage) => {
    stage = nextStage;
    stepNodes.forEach((step) => {
      const stepNumber = Number(step.dataset.narrowingStep);
      step.classList.toggle("is-complete", stepNumber <= stage && stage > 0);
      step.classList.toggle("is-current", stepNumber === stage);
    });
  };

  const setScopeCopy = (scopeIndex, instant = false) => {
    const scope = scopes[scopeIndex];
    const update = () => {
      nameNode.textContent = scope.name;
      groupNode.textContent = scope.group;
      valueNodes[0].textContent = scope.audience;
      valueNodes[1].textContent = scope.filter;
      valueNodes[2].textContent = scope.roles;
      narrowingVisual.classList.remove("is-swapping");
    };
    if (instant || reducedMotion.matches) update();
    else {
      narrowingVisual.classList.add("is-swapping");
      window.setTimeout(update, 250);
    }
  };

  const clearSequence = () => {
    timers.forEach(window.clearTimeout);
    timers = [];
  };

  const schedule = (callback, delay) => {
    timers.push(window.setTimeout(callback, delay));
  };

  const playScope = (scopeIndex, instant = false) => {
    clearSequence();
    activeScope = (scopeIndex + scopes.length) % scopes.length;
    setStage(0);
    setScopeCopy(activeScope, instant);
    setLayout(scopes[activeScope].layout);
    tabButtons.forEach((button, index) => {
      const selected = index === activeScope;
      button.classList.toggle("is-complete", index <= activeScope);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    if (reducedMotion.matches) {
      setStage(3);
      return;
    }
    schedule(() => setStage(1), 1000);
    schedule(() => setStage(2), 2500);
    schedule(() => setStage(3), 4000);
    if (isVisible) schedule(() => playScope(activeScope + 1), 7000);
  };

  const tabButtons = scopes.map((scope, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-label", scope.name);
    button.title = scope.name;
    button.addEventListener("click", () => playScope(index));
    button.addEventListener("keydown", (event) => {
      let next = null;
      if (["ArrowRight", "ArrowDown"].includes(event.key)) next = activeScope + 1;
      if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = activeScope - 1;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = scopes.length - 1;
      if (next === null) return;
      event.preventDefault();
      const normalized = (next + scopes.length) % scopes.length;
      playScope(normalized);
      tabButtons[normalized].focus();
    });
    tabsHost.appendChild(button);
    return button;
  });

  const draw = (time) => {
    if (width && height) {
      context.clearRect(0, 0, width, height);
      const positionEase = reducedMotion.matches ? 1 : 0.075;
      const colorEase = reducedMotion.matches ? 1 : 0.1;
      let recordsInView = 0;
      dots.forEach((dot) => {
        const included = matchesStage(dot, stage);
        let targetColor = colors.idle;
        let targetAlpha = 0.95;
        let targetRadius = 2.8;
        if (stage > 0) {
          targetColor = included ? (stage === 3 ? colors.final : colors.active) : colors.soft;
          targetAlpha = included ? 1 : stage === 1 ? 0.7 : stage === 2 ? 0.4 : 0.28;
          targetRadius = included ? (stage === 3 ? 4.4 : 3.5) : 2.3;
        }
        if (stage === 0) {
          dot.targetX = dot.homeX + Math.sin(time * 0.0007 + dot.phase) * 7;
          dot.targetY = dot.homeY + Math.cos(time * 0.0006 + dot.phase) * 7;
        } else {
          dot.targetX = dot.layoutX;
          dot.targetY = dot.layoutY;
        }
        dot.x += (dot.targetX - dot.x) * positionEase;
        dot.y += (dot.targetY - dot.y) * positionEase;
        dot.radius += (targetRadius - dot.radius) * colorEase;
        dot.alpha += (targetAlpha - dot.alpha) * colorEase;
        dot.color = dot.color.map((channel, index) => channel + (targetColor[index] - channel) * colorEase);
        context.globalAlpha = dot.alpha;
        context.fillStyle = `rgb(${dot.color.map(Math.round).join(",")})`;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fill();
        if (included) recordsInView += 1;
      });
      context.globalAlpha = 1;
      displayedCount += (recordsInView - displayedCount) * 0.15;
      countNode.textContent = String(Math.round(displayedCount));
    }
    window.requestAnimationFrame(draw);
  };

  new ResizeObserver(resizeCanvas).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (!isVisible) clearSequence();
    else playScope(activeScope, true);
  }, { threshold: 0.25 }).observe(narrowingVisual);

  resizeCanvas();
  playScope(0, true);
  window.requestAnimationFrame(draw);
}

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

const sampleIndustrySelect = document.querySelector("[data-sample-industry]");
const sampleTable = document.querySelector(".delivery-sample table");
const sampleTableHead = sampleTable?.querySelector("[data-sample-head]");
const sampleTableRows = sampleTable?.querySelector("[data-sample-rows]");
const sampleTableCaption = sampleTable?.querySelector("[data-sample-caption]");
const sampleStatus = document.querySelector("[data-sample-status]");
const sampleFieldInputs = [
  ...document.querySelectorAll("[data-sample-field]"),
];

const sampleDropdown = document.querySelector("[data-sample-dropdown]");
if (sampleDropdown && sampleIndustrySelect) {
  const trigger = sampleDropdown.querySelector(".delivery-sample-select-trigger");
  const menu = sampleDropdown.querySelector("[data-sample-dropdown-menu]");
  const valueNode = sampleDropdown.querySelector("[data-sample-dropdown-value]");
  let closeTimer;

  const optionButtons = [...sampleIndustrySelect.options].map((nativeOption) => {
    const option = document.createElement("button");
    const label = document.createElement("span");
    const check = document.createElement("i");
    option.type = "button";
    option.setAttribute("role", "option");
    option.dataset.value = nativeOption.value;
    option.setAttribute("aria-selected", String(nativeOption.selected));
    label.textContent = nativeOption.textContent;
    check.className = "ph ph-check";
    check.setAttribute("aria-hidden", "true");
    option.append(label, check);
    menu.appendChild(option);
    return option;
  });

  const selectedIndex = () => Math.max(0, optionButtons.findIndex(
    (option) => option.getAttribute("aria-selected") === "true",
  ));

  const openDropdown = (focusOption = false) => {
    window.clearTimeout(closeTimer);
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    sampleDropdown.classList.add("is-open");
    window.requestAnimationFrame(() => menu.classList.add("is-open"));
    if (focusOption) optionButtons[selectedIndex()]?.focus();
  };

  const closeDropdown = (returnFocus = false) => {
    trigger.setAttribute("aria-expanded", "false");
    sampleDropdown.classList.remove("is-open");
    menu.classList.remove("is-open");
    closeTimer = window.setTimeout(() => {
      menu.hidden = true;
    }, reducedMotion.matches ? 0 : 220);
    if (returnFocus) trigger.focus();
  };

  const chooseOption = (option) => {
    optionButtons.forEach((item) => item.setAttribute(
      "aria-selected",
      String(item === option),
    ));
    sampleIndustrySelect.value = option.dataset.value;
    valueNode.textContent = option.querySelector("span").textContent;
    sampleIndustrySelect.dispatchEvent(new Event("change", { bubbles: true }));
    closeDropdown(true);
  };

  trigger.addEventListener("click", () => {
    if (trigger.getAttribute("aria-expanded") === "true") closeDropdown();
    else openDropdown();
  });

  trigger.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    openDropdown(true);
  });

  optionButtons.forEach((option) => {
    option.addEventListener("click", () => chooseOption(option));
    option.addEventListener("keydown", (event) => {
      const currentIndex = optionButtons.indexOf(option);
      let nextIndex = currentIndex;
      if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % optionButtons.length;
      else if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + optionButtons.length) % optionButtons.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = optionButtons.length - 1;
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseOption(option);
        return;
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeDropdown(true);
        return;
      } else if (event.key === "Tab") {
        closeDropdown();
        return;
      } else return;
      event.preventDefault();
      optionButtons[nextIndex].focus();
    });
  });

  document.addEventListener("click", (event) => {
    if (!sampleDropdown.contains(event.target)) closeDropdown();
  });
}

const sampleFieldDefinitions = [
  { key: "organization", label: "Organization" },
  { key: "contact", label: "Contact" },
  { key: "jobTitle", label: "Job title" },
  { key: "email", label: "Business email" },
  { key: "phone", label: "Phone" },
  { key: "location", label: "City, state" },
  { key: "companySize", label: "Company size" },
  { key: "industryDetail", label: "Industry detail" },
  { key: "reviewStatus", label: "Review state (example)" },
];

const illustrativeReviewStates = [
  "Example: reviewed",
  "Example: pending",
  "Example: reviewed",
  "Example: for review",
];

const createSampleRecords = (organizations, contacts, titles, locations, sizes, details) =>
  organizations.map((organization, index) => ({
    organization,
    contact: contacts[index],
    jobTitle: titles[index],
    email: `${contacts[index].toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.+|\.+$/g, "")}@example.com`,
    phone: `(202) 555-01${String(index + 1).padStart(2, "0")}`,
    location: locations[index],
    companySize: sizes[index],
    industryDetail: details[index],
    reviewStatus: illustrativeReviewStates[index],
  }));

const sampleIndustryData = {
  logistics: {
    label: "Freight & Logistics",
    detailLabel: "Service segment",
    records: createSampleRecords(
      ["Northwind Freight Ltd", "Meridian Haulage", "Blue Ridge Distribution", "Cedar Route Logistics"],
      ["Daniel Foster", "Priya Shah", "Marcus Lee", "Olivia Brooks"],
      ["Head of Operations", "Procurement Director", "Fleet Operations Manager", "VP, Supply Chain"],
      ["Dallas, TX", "Chicago, IL", "Atlanta, GA", "Denver, CO"],
      ["201–500", "501–1,000", "51–200", "1,001–5,000"],
      ["Regional freight carrier", "Intermodal transport", "Third-party logistics", "Dedicated fleet services"],
    ),
  },
  healthcare: {
    label: "Healthcare",
    detailLabel: "Care setting",
    records: createSampleRecords(
      ["Harborview Medical Group", "Northline Health Partners", "Meridian Care Network", "Cedar Grove Clinics"],
      ["Sarah Mitchell", "David Chen", "Rachel Adams", "Victor Patel"],
      ["Director of Procurement", "VP, Supply Chain", "Director of Operations", "Practice Administrator"],
      ["Seattle, WA", "Boston, MA", "Austin, TX", "Portland, OR"],
      ["201–500", "1,001–5,000", "501–1,000", "51–200"],
      ["Regional hospital", "Multi-site health system", "Ambulatory care", "Specialty clinics"],
    ),
  },
  banking: {
    label: "Banking & Finance",
    detailLabel: "Institution type",
    records: createSampleRecords(
      ["Summit Ridge Capital", "Granite Harbor Bank", "Pinecrest Financial Group", "Cedar Valley Credit Union"],
      ["Emily Foster", "Andrew Kim", "Nina Rodriguez", "Thomas Reed"],
      ["Head of Technology", "Chief Information Officer", "VP, Risk Operations", "Director of Procurement"],
      ["New York, NY", "Chicago, IL", "Miami, FL", "Minneapolis, MN"],
      ["201–500", "1,001–5,000", "501–1,000", "51–200"],
      ["Investment advisory", "Community banking", "Financial services", "Credit union"],
    ),
  },
  manufacturing: {
    label: "Manufacturing",
    detailLabel: "Production focus",
    records: createSampleRecords(
      ["Crestline Components", "Redwood Industrial Systems", "Atlantic Motion Works", "Pine Harbor Materials"],
      ["Michael Torres", "Lauren Patel", "James Walker", "Maya Brooks"],
      ["Director of Procurement", "VP, Operations", "Supply Chain Manager", "Plant Director"],
      ["Cleveland, OH", "Milwaukee, WI", "Charlotte, NC", "Grand Rapids, MI"],
      ["201–500", "501–1,000", "51–200", "1,001–5,000"],
      ["Precision components", "Industrial equipment", "Motion systems", "Packaging materials"],
    ),
  },
  professionals: {
    label: "Professional Services",
    detailLabel: "Practice area",
    records: createSampleRecords(
      ["Westbridge Legal Group", "Cedar Hill Advisory", "Northstar Accounting Partners", "Summit Gate Counsel"],
      ["Avery Collins", "Jordan Rivera", "Morgan Blake", "Taylor Kim"],
      ["Managing Partner", "Chief Operating Officer", "Managing Director", "Director of Business Development"],
      ["Boston, MA", "London, UK", "Toronto, ON", "Denver, CO"],
      ["51–200", "11–50", "201–500", "51–200"],
      ["Corporate law", "Management consulting", "Accounting", "Commercial litigation"],
    ),
  },
  it: {
    label: "IT & Technology",
    detailLabel: "Service focus",
    records: createSampleRecords(
      ["Northstar Cloud Services", "Pinecrest Systems Group", "Blue Harbor Networks", "Cedar Stack Solutions"],
      ["Casey Morgan", "Riley Thompson", "Samir Desai", "Jamie Chen"],
      ["Chief Technology Officer", "VP, Service Delivery", "Director of IT", "Head of Security"],
      ["Toronto, ON", "Vancouver, BC", "Denver, CO", "Raleigh, NC"],
      ["51–200", "201–500", "11–50", "501–1,000"],
      ["Cloud managed services", "IT consulting", "Network security", "Software services"],
    ),
  },
  telecom: {
    label: "Telecommunications",
    detailLabel: "Network type",
    records: createSampleRecords(
      ["Cedar Valley Broadband", "Northline Fibre Networks", "Summit Ridge Telecom", "Bluewater Communications"],
      ["Alex Bennett", "Robin Singh", "Cameron Price", "Drew Wilson"],
      ["Director of Network Operations", "VP, Engineering", "Procurement Manager", "Head of Field Services"],
      ["Boise, ID", "Calgary, AB", "Columbus, OH", "Tampa, FL"],
      ["51–200", "201–500", "501–1,000", "51–200"],
      ["Regional broadband", "Fibre provider", "Wireless operator", "Telecom infrastructure"],
    ),
  },
  education: {
    label: "Education",
    detailLabel: "Institution type",
    records: createSampleRecords(
      ["Pine Valley Community College", "North Harbor Technical Institute", "Cedar Grove Learning Network", "Summit Ridge University"],
      ["Jamie Parker", "Devin Brooks", "Morgan Ellis", "Taylor Nguyen"],
      ["VP, Administration", "Director of IT", "Chief Operating Officer", "Procurement Director"],
      ["Madison, WI", "Portland, ME", "Phoenix, AZ", "Columbus, OH"],
      ["201–500", "51–200", "501–1,000", "1,001–5,000"],
      ["Community college", "Technical institute", "Education services", "Public university"],
    ),
  },
  realEstate: {
    label: "Real Estate",
    detailLabel: "Property focus",
    records: createSampleRecords(
      ["Cedar Key Property Group", "Northline Commercial Realty", "Summit Harbor Management", "Blue Ridge Property Partners"],
      ["Reese Morgan", "Parker Shah", "Cameron Lewis", "Skylar James"],
      ["VP, Asset Management", "Director of Acquisitions", "Property Operations Director", "Managing Partner"],
      ["Dallas, TX", "Charlotte, NC", "Miami, FL", "Phoenix, AZ"],
      ["51–200", "201–500", "11–50", "51–200"],
      ["Commercial property", "Office and retail", "Multifamily", "Industrial real estate"],
    ),
  },
  construction: {
    label: "Construction",
    detailLabel: "Trade focus",
    records: createSampleRecords(
      ["North Harbor Mechanical", "Cedar Ridge Contractors", "Summit Line Electric", "Pinecrest Building Group"],
      ["Logan Hayes", "Harper Patel", "Elliot James", "Rowan Miller"],
      ["Operations Director", "VP, Project Delivery", "Estimating Manager", "Owner"],
      ["Seattle, WA", "Portland, OR", "Salt Lake City, UT", "Boise, ID"],
      ["51–200", "201–500", "11–50", "201–500"],
      ["Mechanical contracting", "Commercial construction", "Electrical contractor", "General contractor"],
    ),
  },
};

if (
  sampleIndustrySelect &&
  sampleTable &&
  sampleTableHead &&
  sampleTableRows &&
  sampleTableCaption
) {
  let pendingRender;
  let renderVersion = 0;

  const renderSample = ({ enteringField = null } = {}) => {
    const industry = sampleIndustryData[sampleIndustrySelect.value];
    if (!industry) return;

    const selectedFields = sampleFieldDefinitions.filter((field) =>
      sampleFieldInputs.some(
        (input) => input.dataset.sampleField === field.key && input.checked,
      ),
    );
    if (!selectedFields.length) return;

    const version = ++renderVersion;
    const updateTable = () => {
      if (version !== renderVersion) return;
      sampleTableCaption.textContent = `Illustrative ${industry.label} records`;
      sampleTableHead.replaceChildren(
        ...selectedFields.map((field) => {
          const heading = document.createElement("th");
          heading.scope = "col";
          heading.dataset.field = field.key;
          heading.textContent =
            field.key === "industryDetail"
              ? industry.detailLabel
              : field.label;
          if (field.key === enteringField) heading.classList.add("is-entering");
          return heading;
        }),
      );
      sampleTableRows.replaceChildren(
        ...industry.records.map((record) => {
          const row = document.createElement("tr");
          selectedFields.forEach((field) => {
            const cell = document.createElement("td");
            cell.dataset.field = field.key;
            cell.textContent = record[field.key];
            if (field.key === enteringField) cell.classList.add("is-entering");
            row.append(cell);
          });
          return row;
        }),
      );
      requestAnimationFrame(() => sampleTable.classList.remove("is-changing"));
    };

    window.clearTimeout(pendingRender);
    if (reducedMotion.matches) {
      updateTable();
      return;
    }

    sampleTable.classList.add("is-changing");
    pendingRender = window.setTimeout(updateTable, 140);
  };

  sampleIndustrySelect.addEventListener("change", () => renderSample());
  sampleFieldInputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (!sampleFieldInputs.some((field) => field.checked)) {
        input.checked = true;
        if (sampleStatus) sampleStatus.textContent = "Choose at least one field for the preview.";
        return;
      }

      if (sampleStatus) sampleStatus.textContent = "";
      renderSample({
        enteringField: input.checked ? input.dataset.sampleField : null,
      });
    });
  });

  renderSample();
}
