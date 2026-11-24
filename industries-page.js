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

const sampleIndustrySelect = document.querySelector("[data-sample-industry]");
const sampleTable = document.querySelector(".delivery-sample table");
const sampleTableHead = sampleTable?.querySelector("[data-sample-head]");
const sampleTableRows = sampleTable?.querySelector("[data-sample-rows]");
const sampleTableCaption = sampleTable?.querySelector("[data-sample-caption]");
const sampleStatus = document.querySelector("[data-sample-status]");
const sampleFieldInputs = [
  ...document.querySelectorAll("[data-sample-field]"),
];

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