/* Your Lawn Care Co. template: main.js. You normally never need to edit this file.
   Business info lives in js/site-config.js. */
(function () {
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---- 1. Fill business info from site-config.js ---- */
  function fill() {
    var map = {
      name: S.name, phone: S.phone, email: S.email, city: S.city, state: S.state,
      address: S.address, tagline: S.tagline, logoTop: S.logoTop, logoBottom: S.logoBottom, year: S.year
    };
    $$("[data-biz]").forEach(function (el) {
      var v = map[el.getAttribute("data-biz")];
      if (v !== undefined && v !== "") el.textContent = v;
    });
    $$("[data-biz-href]").forEach(function (el) {
      var k = el.getAttribute("data-biz-href");
      if (k === "tel" && S.phoneDigits) el.setAttribute("href", "tel:" + S.phoneDigits);
      if (k === "mail" && S.email) el.setAttribute("href", "mailto:" + S.email);
    });
    $$("[data-biz-hours]").forEach(function (ul) {
      if (!S.hours) return;
      ul.innerHTML = "";
      S.hours.forEach(function (h) {
        var li = document.createElement("li");
        var a = document.createElement("span"); a.textContent = h[0];
        var b = document.createElement("span"); b.textContent = h[1];
        li.appendChild(a); li.appendChild(b); ul.appendChild(li);
      });
    });
    $$("[data-biz-towns]").forEach(function (ul) {
      if (!S.towns) return;
      ul.innerHTML = "";
      S.towns.forEach(function (t) {
        var li = document.createElement("li");
        li.appendChild(document.createTextNode(t + " "));
        var sp = document.createElement("span"); sp.textContent = S.state; li.appendChild(sp);
        ul.appendChild(li);
      });
    });
    if (S.name) {
      $$(".logo").forEach(function (l) { l.setAttribute("aria-label", S.name); });
    }
  }
  fill();

  /* ---- 2. Header: solid after scroll, mobile menu ---- */
  var header = $(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var toggle = $(".nav-toggle"), panel = $("#mobile-nav");
  function setNav(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = !open; document.body.classList.toggle("nav-open", open);
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
    $$("a", panel).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1100) setNav(false); });
  }

  /* ---- 3. Reveal on scroll ---- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* ---- 4. Gallery lightbox ---- */
  var dlg = $("#work-dialog");
  if (dlg && dlg.showModal) {
    var items = $$("[data-full]"), idx = 0, full = $(".work-full", dlg);
    var show = function (i) { idx = (i + items.length) % items.length; full.src = items[idx].getAttribute("data-full"); full.alt = items[idx].getAttribute("data-alt") || ""; };
    items.forEach(function (b, i) { b.addEventListener("click", function () { show(i); dlg.showModal(); }); });
    $(".work-close", dlg).addEventListener("click", function () { dlg.close(); });
    $(".work-prev", dlg).addEventListener("click", function () { show(idx - 1); });
    $(".work-next", dlg).addEventListener("click", function () { show(idx + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* ---- 5. Quote forms (quick-quote box + full contact form) ---- */
  function usingService() {
    return S.formEndpoint && S.formEndpoint.indexOf("YOUR_FORM_ID") === -1 && /^https?:\/\//.test(S.formEndpoint);
  }
  $$("[data-quote-form]").forEach(function (form) {
    var status = $(".form-status", form);
    function say(msg, ok) { if (!status) return; status.hidden = false; status.className = "form-status " + (ok ? "ok" : "err"); status.textContent = msg; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var hp = form.elements["_gotcha"]; if (hp && hp.value) return;          // spam trap
      var data = {}; new FormData(form).forEach(function (v, k) { if (k !== "_gotcha") data[k] = v; });
      var lines = Object.keys(data).map(function (k) { return k.replace(/_/g, " ") + ": " + data[k]; });

      if (S.demoMode) { say("Demo mode: nothing was sent. On your own site this goes to your inbox.", true); form.reset(); return; }

      if (usingService()) {
        var btn = $("button[type=submit]", form); if (btn) btn.disabled = true;
        data._subject = "New quote request from " + (S.name || "your website");
        fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error("bad"); say("Thanks! We got your request and will be in touch within one business day.", true); form.reset(); })
          .catch(function () { say("Sorry, that did not send. Please call " + (S.phone || "us") + " or email " + (S.email || "us") + ".", false); })
          .then(function () { if (btn) btn.disabled = false; });
      } else {
        // Option A: no form service yet, so open the visitor's email app.
        var subj = encodeURIComponent("Quote request: " + (data.service || "lawn care"));
        location.href = "mailto:" + (S.email || "") + "?subject=" + subj + "&body=" + encodeURIComponent(lines.join("\n"));
        say("Your email app should open with the request filled in. If it does not, please call " + (S.phone || "us") + ".", true);
      }
    });
  });
})();
