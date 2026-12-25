/*
  SHOW OR HIDE PROJECTS

  true  = visitors see the project
  false = the project is hidden, but nothing is deleted

  Change the word after the colon, save, and publish.
*/
var SHOW_PROJECTS = {
  "Compass Mapper": true,
  "Amdocs Outages": true,
  "Amdocs Go Store": true,
  "Pocket": true,
  "OneTwoFree": false
};

/* ---- No need to change anything below this line ---- */
(function () {
  var PAGES = {
    "Compass Mapper": "mapping_app_case_study_v2",
    "Amdocs Outages": "amdocs-outages",
    "Amdocs Go Store": "amdocs-go-store",
    "Pocket": "pocket",
    "OneTwoFree": "onetwofree"
  };

  // Runs in <head>, so hidden projects never flash on screen.
  var css = "";
  Object.keys(PAGES).forEach(function (name) {
    if (SHOW_PROJECTS[name] !== false) return;
    var page = PAGES[name];
    css += '[data-project="' + page + '"],' +              // homepage
           '.project-cover[href="' + page + '.html"]' +    // "You may also like"
           "{display:none !important}";
  });
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // Homepage only: keep the left/right rhythm and heading right for what is left.
  document.addEventListener("DOMContentLoaded", function () {
    var more = document.querySelector(".more-work");
    if (!more) return;
    var shown = Array.prototype.filter.call(
      more.querySelectorAll("[data-project]"),
      function (el) { return getComputedStyle(el).display !== "none"; }
    );
    shown.forEach(function (el, i) { el.classList.toggle("is-flipped", i % 2 === 1); });
    more.hidden = shown.length === 0;
    if (SHOW_PROJECTS["Compass Mapper"] === false) {
      more.querySelector("h2").textContent = "Selected work";
    }
  });
})();
