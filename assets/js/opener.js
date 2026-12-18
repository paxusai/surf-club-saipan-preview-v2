/* Surf Club opener controller ("Sunset Tide"). No dependencies.
   The scene itself is CSS; this file builds the small repeated bits (stars, bubbles,
   splash drops, letters), decides when to leave, flies the logo into the header badge,
   and cleans up so the homepage is exactly as it was. */
(function () {
  "use strict";

  var root = document.documentElement;
  var op = document.querySelector("[data-opener]");
  window.SCOpener = true;

  if (!root.classList.contains("sc-intro") || !op) {
    root.classList.remove("sc-intro");
    if (op) op.parentNode.removeChild(op);
    return;
  }

  var MIN_MS = 3900;   // full scene length
  var MAX_MS = 6500;   // never wait longer than this for the hero photo
  var FLIGHT_MS = 1000; // logo flight into the header
  var EXIT_MS = 1250;  // wave surge + drain (matches opener.css)
  var started = Date.now();
  var leaving = false;

  // Start every visit at the top: the opener hands off into the hero.
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  window.scrollTo(0, 0);

  function rand(a, b) { return a + Math.random() * (b - a); }
  function el(tag, cls, parent) { var n = document.createElement(tag); if (cls) n.className = cls; parent.appendChild(n); return n; }

  /* ---- build the small repeated pieces ---- */
  var stars = op.querySelector(".op-stars");
  for (var i = 0; i < 28; i++) {
    var s = el("i", "", stars);
    s.style.left = rand(2, 98).toFixed(1) + "%";
    s.style.top = (Math.pow(Math.random(), 1.6) * 100).toFixed(1) + "%";
    s.style.opacity = rand(.35, .9).toFixed(2);
    s.style.animationDelay = rand(0, 2.6).toFixed(2) + "s";
    if (Math.random() < .2) { s.style.width = s.style.height = "3px"; }
  }

  var bubbles = op.querySelector(".op-bubbles");
  for (var b = 0; b < 9; b++) {
    var bb = el("i", "", bubbles);
    var size = rand(4, 11).toFixed(0) + "px";
    bb.style.width = bb.style.height = size;
    bb.style.left = rand(4, 96).toFixed(1) + "%";
    bb.style.animationDelay = rand(.6, 3.2).toFixed(2) + "s";
    bb.style.animationDuration = rand(2.4, 3.8).toFixed(2) + "s";
  }

  Array.prototype.forEach.call(op.querySelectorAll(".op-splash"), function (sp, k) {
    for (var d = 0; d < 7; d++) {
      var dr = el("i", "", sp);
      var ang = rand(-155, -25) * Math.PI / 180;          // fan upward
      var dist = rand(18, 46);
      var dir = k === 0 ? -1 : 1;                          // spray away from the leap
      dr.style.setProperty("--dx", (Math.cos(ang) * dist * (Math.random() < .7 ? dir : -dir)).toFixed(1) + "px");
      dr.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
      var sz = rand(3, 7).toFixed(0) + "px";
      dr.style.width = dr.style.height = sz;
    }
  });

  var eyebrow = op.querySelector(".op-eyebrow");
  if (eyebrow) {
    var text = eyebrow.textContent;
    eyebrow.setAttribute("aria-label", text);
    eyebrow.textContent = "";
    for (var c = 0; c < text.length; c++) {
      var sp = el("span", "", eyebrow);
      sp.setAttribute("aria-hidden", "true");
      sp.textContent = text[c];
      sp.style.animationDelay = (2.25 + c * 0.022).toFixed(3) + "s";
    }
  }

  /* ---- when to leave ---- */
  var heroImg = document.querySelector(".hero-media img");
  var heroReady = !heroImg || (heroImg.complete && heroImg.naturalWidth > 0);
  if (!heroReady && heroImg) {
    var onHero = function () { heroReady = true; maybeLeave(); };
    heroImg.addEventListener("load", onHero, { once: true });
    heroImg.addEventListener("error", onHero, { once: true });
  }
  function maybeLeave() {
    var t = Date.now() - started;
    if (t >= MAX_MS || (t >= MIN_MS && heroReady)) leave();
  }
  setTimeout(maybeLeave, MIN_MS);
  setTimeout(maybeLeave, MAX_MS);

  /* ---- skip: tap/click anywhere, the button, or Esc / Enter / Space ---- */
  op.addEventListener("click", function () { leave(); });
  function onKey(e) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); leave(); }
  }
  document.addEventListener("keydown", onKey);

  /* ---- exit: tide drains, logo flies to the header ---- */
  function leave() {
    if (leaving) return;
    leaving = true;
    document.removeEventListener("keydown", onKey);
    op.classList.add("is-exiting");

    var logo = op.querySelector(".op-logo");
    var fill = op.querySelector(".op-logo .fill");
    var badge = op.querySelector(".op-badge");
    var target = document.querySelector(".site-header .logo-badge img");
    var flew = false;

    if (logo && fill && target && logo.animate) {
      var a = fill.getBoundingClientRect();
      var t = target.getBoundingClientRect();
      if (a.width > 0 && t.width > 0) {
        var sc = t.width / a.width;
        var dx = (t.left + t.width / 2) - (a.left + a.width / 2);
        var dy = (t.top + t.height / 2) - (a.top + a.height / 2);
        var ease = "cubic-bezier(.65, 0, .25, 1)";
        logo.animate([
          { transform: "translate3d(0, 0, 0) scale(1)" },
          { transform: "translate3d(0, " + (-12) + "px, 0) scale(1.03)", offset: .18 },
          { transform: "translate3d(" + dx + "px, " + dy + "px, 0) scale(" + sc + ")" }
        ], { duration: FLIGHT_MS, easing: ease, fill: "forwards" });
        badge.animate([
          { transform: "translate(-50%, -50%) scale(0)", opacity: 0 },
          { transform: "translate(-50%, -50%) scale(1)", opacity: 1 }
        ], { duration: FLIGHT_MS * .62, delay: FLIGHT_MS * .38, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "forwards" });
        fill.animate([
          { filter: "brightness(0) invert(1) drop-shadow(0 6px 24px rgba(3, 10, 30, .35))" },
          { filter: "brightness(1) invert(0) drop-shadow(0 0 0 rgba(3, 10, 30, 0))" }
        ], { duration: FLIGHT_MS * .5, delay: FLIGHT_MS * .45, easing: "ease-out", fill: "forwards" });
        flew = true;
      }
    }
    if (!flew && logo) {
      logo.style.transition = "opacity .5s"; logo.style.opacity = "0";
    }

    // The wave covers the screen at ~0.55s, then drains; the hero rises as it pulls back.
    setTimeout(function () { root.classList.add("sc-reveal"); }, 560);

    setTimeout(function () {
      // Logo has landed: the real header badge takes over in the same frame.
      root.classList.add("sc-landed");
      if (logo) logo.style.visibility = "hidden";
    }, FLIGHT_MS + 20);

    setTimeout(function () { if (op.parentNode) op.parentNode.removeChild(op); }, EXIT_MS + 60);

    setTimeout(function () {
      root.classList.remove("sc-intro", "sc-reveal", "sc-landed");
      try { if ("scrollRestoration" in history) history.scrollRestoration = "auto"; } catch (e) {}
    }, 2400);
  }
})();
