// Progressive enhancement: all four placeholder entries remain readable without JS.
"use strict";

const category = document.querySelector("#category");
const guideSelect = document.querySelector("#guide-choice");
const selector = document.querySelector("#guide-selector");
const status = document.querySelector("#selection-status");
const guides = Array.from(document.querySelectorAll(".guide"));

function matchingGuides() {
  return guides.filter(guide => category.value === "all" || guide.dataset.category === category.value);
}

function showGuides() {
  const matching = matchingGuides();
  guides.forEach(guide => {
    guide.hidden = !matching.includes(guide) || (guideSelect.value !== "all" && guide.id !== guideSelect.value);
  });
  const count = guides.filter(guide => !guide.hidden).length;
  status.textContent = `Showing ${count} ${count === 1 ? "guide entry" : "guide entries"}. Detailed content and validation are pending.`;
}

function updateOptions() {
  guideSelect.replaceChildren(new Option("All guides in this category", "all"));
  matchingGuides().forEach(guide => {
    guideSelect.add(new Option(guide.querySelector("h2").textContent, guide.id));
  });
  showGuides();
}

function selectLinkedGuide() {
  const guide = guides.find(entry => `#${entry.id}` === window.location.hash);
  if (!guide) return;
  category.value = guide.dataset.category;
  updateOptions();
  guideSelect.value = guide.id;
  showGuides();
  guide.scrollIntoView();
}

category.addEventListener("change", updateOptions);
guideSelect.addEventListener("change", showGuides);
window.addEventListener("hashchange", selectLinkedGuide);
updateOptions();
selector.hidden = false;
selectLinkedGuide();
