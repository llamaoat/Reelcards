/* The animated setup guides in "Get Reelcards" on the website: a small phone or computer that acts out the steps
   written under it. The screens are drawn, not real screenshots, so they stay simple and don't go out of date with
   every phone update. The written steps say everything the picture does, so the picture is hidden from screen readers.

   Each scene is {s: which written step (from 0), c: the caption, h: the screen, d: how long it stays}. A finger (or a
   mouse pointer) goes to the scene's [data-t] and taps it, which puts "hit" on the screen: the CSS shows what happens. */
const Guide = (function(){
"use strict";
const ICON = '<img class="g-ic" src="icons/icon-192.png" alt="">';
const line = w => '<i class="g-ln" style="width:' + w + '%"></i>';
const page = '<div class="g-site">' + ICON + '<b>Reelcards</b>' + line(80) + line(60);
const sw = t => '<i class="g-sw"' + (t ? ' data-t' : '') + '></i>';
const welcome = '<div class="g-sea"><b>Revise without trying</b>' + line(85) + line(65) + '<span class="g-btn" data-t>Get started</span></div>';
const feed = (bar) => '<div class="g-feed">' + (bar || '') + '<div class="g-vid"><i></i></div><div class="g-card"><small>Biology</small><b>What does the mitochondria do?</b><span>Tap to see the answer</span></div></div>';
const safari = (inner, t, url) => '<div class="g-fill">' + inner + '</div><div class="g-tool"><span class="g-url">' + (url || 'reelcards') + '</span><span class="g-dots"' + (t ? ' data-t' : '') + '>•••</span></div>';
const apps = n => Array.from({length:n}, (_, i) => '<i class="g-app" style="--h:' + (i*47 % 360) + '"></i>').join("");
const browser = (url, inner) => '<div class="g-win"><div class="g-tabs"><i></i><i></i><i></i><span>' + url + '</span></div>' + inner + '</div>';

const iphone = [
  {s:0, c:"Open this page in Safari", h:safari(page + '<span class="g-btn">Get Reelcards</span></div>')},
  {s:1, c:"Tap •••, then Share. On older iPhones, just tap Share", h:safari(page + '</div><div class="g-pop"><span>Share</span><span>Bookmarks</span></div>', true)},
  {s:1, c:"Scroll down and tap Add to Home Screen", h:'<div class="g-fill g-dim">' + page + '</div></div><div class="g-sheet"><span>Copy</span><span>Add Bookmark</span><span data-t class="g-row">Add to Home Screen <b>+</b></span></div>'},
  {s:1, c:"Leave Open as Web App on, then tap Add", h:'<div class="g-form"><div class="g-head"><span>Cancel</span><b data-t>Add</b></div>' + ICON + '<span class="g-row">Reelcards</span><span class="g-row on">Open as Web App ' + sw() + '</span></div>'},
  {s:2, c:"Open Reelcards from your Home Screen", h:'<div class="g-home">' + apps(7) + '<span class="g-mine" data-t>' + ICON + 'Reelcards</span></div>'},
  {s:2, c:"Tap Get started", h:welcome},
  {s:2, c:"That's it. Tap the icon whenever you want a card", h:feed(), d:3600}
];
const android = [
  {s:0, c:"Tap Download the app. If your phone warns you, tap Download anyway", h:'<div class="g-fill">' + page + '<span class="g-btn" data-t>Download the app</span></div></div><div class="g-ask"><b>File might be harmful</b><span>Download anyway</span></div>'},
  {s:1, c:"Open the file and tap Install", h:'<div class="g-fill g-dim"></div><div class="g-ask up">' + ICON + '<b>Install Reelcards?</b><span data-t>Install</span></div>'},
  {s:2, c:"Open Reelcards and tap Get started", h:welcome},
  {s:3, c:"Tap Switch it on, then agree", h:'<div class="g-form"><b>Switch it on</b>' + line(90) + line(80) + line(55) + '<span class="g-btn" data-t>Switch it on</span></div>'},
  {s:3, c:"In Accessibility, turn on Reelcards", h:'<div class="g-form"><b>Accessibility</b><span class="g-row">Text size</span><span class="g-row">Captions</span><span class="g-row">Reelcards ' + sw(true) + '</span></div>'},
  {s:4, c:"Scroll as usual. A card slips in every few videos", h:feed(), d:3600}
];
const computer = [
  {s:0, c:"Unzip the file, and keep the folder somewhere safe", h:'<div class="g-desk"><span class="g-file" data-t><i class="g-zip"></i>Reelcards-extension.zip</span><span class="g-file g-new"><i class="g-fold"></i>Reelcards-extension</span></div>'},
  {s:1, c:"Open chrome://extensions and switch on Developer mode", h:browser("chrome://extensions", '<div class="g-ext"><span class="g-row">Extensions<em>Developer mode ' + sw(true) + '</em></span><span class="g-btn g-load">Load unpacked</span></div>')},
  {s:2, c:"Click Load unpacked and choose the folder", h:browser("chrome://extensions", '<div class="g-ext"><span class="g-row on">Extensions<em>Developer mode ' + sw() + '</em></span><span class="g-btn" data-t>Load unpacked</span><span class="g-pick"><i class="g-fold"></i>Reelcards-extension</span></div>')},
  {s:3, c:"The welcome page opens, already set up. Pick a site", h:browser("Reelcards", '<div class="g-sea wide"><b>Open one and scroll</b><span class="g-btn" data-t>YouTube Shorts</span></div>')},
  {s:3, c:"Your first video brings a card", h:browser("youtube.com/shorts", feed()), d:3600}
];
/* the Safari extension: shown once it has a link to install it from (SAFARI_LINK in app.js) */
const safariExt = [
  {s:0, c:"Tap Add to Safari and install Reelcards", h:'<div class="g-fill">' + page + '<span class="g-btn" data-t>Install</span></div></div>'},
  {s:1, c:"In Settings, go to Apps, Safari, Extensions, Reelcards. Switch it on and allow the sites", h:'<div class="g-form"><b>Reelcards</b><span class="g-row">Allow Extension ' + sw(true) + '</span><span class="g-row g-ok">youtube.com <em>Allow</em></span><span class="g-row g-ok">tiktok.com <em>Allow</em></span></div>', d:4200},
  {s:2, c:"Open YouTube Shorts in Safari. A card comes up by itself", h:safari(feed(), false, 'youtube.com'), d:3600}
];
const SCENES = {iphone, android, computer, safari: safariExt};
const STILL = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* box: the empty element; name: which guide; list: the <ol> of written steps; auto: start by itself when it's in view */
function make(box, name, list, auto){
  const scenes = SCENES[name], laptop = name === "computer";
  let at = 0, playing = false, seen = false, timers = [];
  box.className = "guide";
  box.innerHTML = '<div class="g-stage" aria-hidden="true"><div class="g-dev ' + (laptop ? "g-lap" : "g-ph") + '"><div class="g-scr"></div><i class="g-tap' + (laptop ? " g-mouse" : "") + '"></i></div></div>' +
    '<p class="g-cap"></p><div class="g-ctl"><button type="button" class="g-play"></button><div class="g-pips">' +
    scenes.map((s, i) => '<button type="button" data-i="' + i + '" aria-label="' + (i + 1) + " of " + scenes.length + ": " + s.c + '"></button>').join("") + '</div></div>';
  const $ = s => box.querySelector(s), scr = $(".g-scr"), tap = $(".g-tap"), items = list ? [...list.children] : [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms)), stop = () => { timers.forEach(clearTimeout); timers = []; };
  function label(){ const b = $(".g-play"); b.textContent = playing ? "Pause" : at === scenes.length - 1 ? "Watch again" : "Play"; b.classList.toggle("on", playing); }
  function aim(){ const t = scr.querySelector("[data-t]"); if (!t) { tap.style.opacity = 0; return; }
    const r = t.getBoundingClientRect(), d = $(".g-dev").getBoundingClientRect();
    tap.style.opacity = 1; tap.style.transform = "translate(" + (r.left - d.left + r.width*(r.width > 50 ? .82 : .6)) + "px," + (r.top - d.top + r.height*.7) + "px)"; }
  function show(i){
    stop(); at = i; const s = scenes[i];
    scr.innerHTML = '<div class="g-s">' + s.h + '</div>'; tap.classList.remove("hit"); tap.style.opacity = 0;
    $(".g-cap").innerHTML = "<b>" + (s.s + 1) + "</b> " + s.c;
    box.querySelectorAll(".g-pips button").forEach((b, k) => { b.classList.toggle("on", k === i); if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    items.forEach((li, k) => li.classList.toggle("now", k === s.s && (playing || seen)));
    const hit = () => { const g = scr.firstChild; if (g) g.classList.add("hit"); };
    label();
    if (STILL()) { hit(); return; }                       // no movement: the screen as it ends up, moved on by hand
    const hasTap = s.h.indexOf("data-t") >= 0;
    if (hasTap) { later(aim, 800); later(() => { tap.classList.add("hit"); hit(); }, 1650); later(() => { tap.style.opacity = 0; }, 2350); } else later(hit, 1000);
    if (playing) later(() => show((i + 1) % scenes.length), s.d || (hasTap ? 3300 : 2600));
  }
  function play(on){ playing = on; if (on) { seen = true; show(at === scenes.length - 1 ? 0 : at); } else { stop(); label(); } }
  box.addEventListener("click", e => {
    const p = e.target.closest("[data-i]");
    if (p) { seen = true; playing = false; show(+p.dataset.i); }
    else if (e.target.closest(".g-play")) { if (STILL()) { seen = true; show((at + 1) % scenes.length); } else play(!playing); auto = false; }
    if (p) auto = false;
  });
  show(0);
  if (STILL()) { $(".g-play").textContent = "Next step"; label = () => { $(".g-play").textContent = "Next step"; }; return; }
  // only moves while it's on screen, and the ones for other devices wait to be asked
  if ("IntersectionObserver" in window) new IntersectionObserver(es => {
    const vis = es[0].isIntersecting;
    if (vis && auto && !playing) play(true);
    else if (!vis && playing) { play(false); auto = true; }
  }, {threshold:.5}).observe($(".g-stage"));
}
return {make, SCENES};
})();
