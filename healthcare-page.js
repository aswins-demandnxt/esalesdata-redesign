import "./redesign.js";

const marketField = document.querySelector("#market");

document.querySelectorAll("[data-health-segment]").forEach((link) => {
  link.addEventListener("click", () => {
    if (marketField) marketField.value = link.dataset.healthSegment;
  });
});
