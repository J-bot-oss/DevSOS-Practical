// Progressive enhancement: all four guides remain readable without JavaScript.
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
  status.textContent = `Showing ${count} ${count === 1 ? "guide" : "guides"}. Platform troubleshooting trials and learner review are pending.`;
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
  if (!guide) {
    // An unknown/cleared guide link should not leave a stale filtered view.
    // The skip link is different: retain selection when it targets main content.
    if (window.location.hash !== "#main") {
      category.value = "all";
      updateOptions();
    }
    return;
  }
  category.value = guide.dataset.category;
  updateOptions();
  guideSelect.value = guide.id;
  showGuides();
  guide.scrollIntoView();
  guide.focus({ preventScroll: true });
}

// Keep the address aligned with selection, without moving keyboard focus or
// adding a browser-history entry for every arrow-key change in a native select.
function updateAddress() {
  const hash = guideSelect.value === "all" ? "" : `#${guideSelect.value}`;
  try {
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
  } catch {
    // Some browsers restrict history updates for file URLs. Filtering still works.
  }
}

category.addEventListener("change", () => {
  updateOptions();
  updateAddress();
});
guideSelect.addEventListener("change", () => {
  showGuides();
  updateAddress();
});
window.addEventListener("hashchange", selectLinkedGuide);
updateOptions();
selector.hidden = false;
selectLinkedGuide();
