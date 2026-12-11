/* layout.js – shared header, footer, toast, dialogs, coin popover, profile panel,
   donation-method chooser and "coming soon" handling.
   Injected with JS so every page shares one copy (works from file:// too). */
window.AB = window.AB || {};

(function () {
  const $ = (s, root = document) => root.querySelector(s);
  AB.$ = $;
  AB.$$ = (s, root = document) => [...root.querySelectorAll(s)];

  /* Escape text before putting it into innerHTML */
  AB.escape = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  AB.peso = (n) => "₱" + Number(n).toLocaleString("en-PH", { maximumFractionDigits: 2 });
  AB.fmtDate = (iso, withTime) =>
    new Date(iso).toLocaleString("en-PH", withTime
      ? { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }
      : { year: "numeric", month: "long", day: "numeric" });

  /* ---------- Toast ---------- */
  let toastTimer;
  AB.toast = (message) => {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  };

  /* ---------- Dialog helper (native <dialog>: focus trap + Esc for free) ---------- */
  AB.dialog = ({ label, html, className = "", onClose }) => {
    const dlg = document.createElement("dialog");
    dlg.className = "dlg " + className;
    dlg.setAttribute("aria-label", label);
    dlg.innerHTML = `<div class="dlg-body">${html}</div>`;
    document.body.appendChild(dlg);
    dlg.addEventListener("close", () => { dlg.remove(); if (onClose) onClose(); });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); /* backdrop click */
    dlg.showModal();
    return dlg;
  };

  /* ---------- Donation method chooser (Specific / Nonspecific) ---------- */
  AB.openDonateChooser = () => {
    let choice = "";
    const hints = {
      specific: "You'll pick the project you want to help.",
      nonspecific: "Your gift goes where help is needed most."
    };
    const dlg = AB.dialog({
      label: "Choose your donation method",
      className: "dlg-choose",
      html: `
        <h3 class="dlg-title">Choose your donation method</h3>
        <p class="dlg-sub">Select a convenient option to support our Bayanihan programs.</p>
        <div class="choice" role="radiogroup" aria-label="Donation method">
          <button type="button" class="choice-opt" role="radio" aria-checked="false" data-choice="specific">Specific</button>
          <button type="button" class="choice-opt" role="radio" aria-checked="false" data-choice="nonspecific">Nonspecific</button>
        </div>
        <div class="error dlg-msg" id="choice-msg" aria-live="polite"></div>
        <hr class="dlg-rule">
        <div class="dlg-actions">
          <button type="button" class="btn navy dlg-btn" data-act="continue">Continue</button>
          <button type="button" class="btn dlg-btn" data-act="cancel">Cancel</button>
        </div>`
    });
    const msg = $("#choice-msg", dlg);

    dlg.addEventListener("click", (e) => {
      const opt = e.target.closest(".choice-opt");
      if (opt) {
        choice = opt.dataset.choice;
        AB.$$(".choice-opt", dlg).forEach((b) => b.setAttribute("aria-checked", String(b === opt)));
        msg.classList.remove("is-error");
        msg.textContent = hints[choice];
        return;
      }
      const act = e.target.closest("[data-act]");
      if (!act) return;
      if (act.dataset.act === "cancel") return dlg.close();
      /* Continue */
      if (!choice) {
        msg.classList.add("is-error");
        msg.textContent = "Please choose a donation method to continue.";
        return;
      }
      location.href = choice === "specific" ? "projects.html" : "form.html?mode=nonspecific";
    });
  };

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-donate]");
    if (!el) return;
    e.preventDefault();
    AB.openDonateChooser();
  });

  /* ---------- Header ---------- */
  const NAV = [
    { label: "Home", href: "index.html", pages: ["home"] },
    { label: "About Us" },
    { label: "The Team" },
    { label: "Be Involved", href: "donate.html", pages: ["donate", "form", "thanks", "projects"] },
    { label: "Our Stories" },
    { label: "Operations" },
    { label: "Resources" }
  ];

  const USER_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.6 3-6 7-6s7 2.4 7 6"/><path d="M9 20v-1.6M15 20v-1.6" opacity="0"/></svg>`;

  function headerHTML(page) {
    const links = NAV.map((item) =>
      item.href
        ? `<a href="${item.href}" class="${item.pages.includes(page) ? "active" : ""}"${item.pages.includes(page) ? ' aria-current="page"' : ""}>${item.label}</a>`
        : `<a href="#" data-soon>${item.label}</a>`
    ).join("");

    return `
      <header class="site-header">
        <a class="logo" href="index.html" aria-label="Angat Buhay home"><img src="img/logo.png" alt="Angat Buhay" onerror="this.outerHTML='ANGAT<br><b>BUHAY</b>'"></a>
        <input type="search" id="search" placeholder="Search…" aria-label="Search">
        <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
        <nav class="main-nav" id="main-nav" aria-label="Main">${links}</nav>

        <div class="coin-wrap" id="coin-wrap">
          <button type="button" class="coin-btn" id="coin-btn" aria-label="Angat Rewards coins" aria-expanded="false" aria-controls="coin-pop">
            <span class="coin" aria-hidden="true"></span>
          </button>
          <div class="coin-pop" id="coin-pop" role="status">
            <h3>Angat Rewards</h3>
            <p class="coin-line">Angat Buhay Coins: <span id="coin-bal">0</span></p>
            <a class="coin-link" href="rewards.html">Check Available Rewards?</a>
          </div>
        </div>

        <a class="support" href="#" data-soon>SUPPORT OUR PROGRAMS!</a>

        <button type="button" class="profile-btn" id="profile-btn" aria-label="Open profile menu" aria-haspopup="dialog" aria-expanded="false">${USER_ICON}</button>
      </header>`;
  }

  function profileHTML() {
    return `
      <div class="profile-overlay" id="profile-overlay">
        <aside class="profile-panel" id="profile-panel" role="dialog" aria-modal="true" aria-label="Profile menu">
          <div class="pp-top">
            <div><div class="pp-hello">Mabuhay!</div><div class="pp-name">${AB.escape(AB.USER.name)}</div></div>
            <button type="button" class="profile-btn pp-avatar" id="pp-close" aria-label="Close profile menu">${USER_ICON}</button>
          </div>
          <nav class="pp-nav" aria-label="Profile">
            <a href="#" data-soon>Profile</a>
            <a href="rewards.html">Rewards</a>
            <a href="reports.html">Reports</a>
            <a href="certificate.html">Certificate</a>
          </nav>
          <div class="pp-bottom">
            <a href="#" id="pp-reset" class="pp-small">Reset demo data</a>
            <a href="#" id="pp-logout">Log out</a>
          </div>
        </aside>
      </div>`;
  }

  /* ---------- Footer ---------- */
  function footerHTML() {
    return `
      <footer class="site-footer">
        <div class="inner">
          <div>
            <p>Angat Buhay is a non-government organization accredited by the Philippine Council for NGO Certification (PCNC) and certified with ISO 9001:2015 – Quality management systems, ensuring its commitment to transparency, accountability, and operational excellence.</p>
            <p>Angat Buhay operates under Angat Pinas, Inc. with address located at 84 Cordillera, Barangay Lourdes, Sta. Mesa Heights, Quezon City and TIN 611-202-691.</p>
            <p>Contact us at: <b>info@angatbuhay.ph</b></p>
          </div>
          <div class="social">
            <a href="https://www.facebook.com/angatbuhaypilipinas" target="_blank" rel="noopener" aria-label="Facebook">${AB.ico.facebook}</a>
            <a href="mailto:partnerships@angatbuhay.ph" aria-label="Email">${AB.ico.mail}</a>
            <a href="https://www.instagram.com/angatbuhay/" target="_blank" rel="noopener" aria-label="Instagram">${AB.ico.instagram}</a>
            <a href="https://www.tiktok.com/@angatbuhaypinas" target="_blank" rel="noopener" aria-label="TikTok">${AB.ico.tiktok}</a>
            <a href="https://x.com/angatbuhay_ph" target="_blank" rel="noopener" aria-label="X">${AB.ico.x}</a>
          </div>
        </div>
      </footer>
      <div class="copyright">Copyright ${new Date().getFullYear()}. Angat Pinas Inc. All rights reserved. | Powered by Pixelzero Digital Solutions</div>
      <div id="toast" class="toast" role="status" aria-live="polite"></div>`;
  }

  /* ---------- Coin popover ---------- */
  function refreshCoin() {
    const el = $("#coin-bal");
    if (el && AB.store) el.textContent = AB.store.fmt(AB.store.balance());
  }

  function setupCoin() {
    const wrap = $("#coin-wrap");
    const btn = $("#coin-btn");
    const pop = $("#coin-pop");
    if (!wrap) return;

    /* on small screens the popover is fixed, so place it under the header */
    const place = () => pop.style.setProperty("--pop-top", btn.getBoundingClientRect().bottom + 10 + "px");
    const setOpen = (open) => {
      if (open) place();
      wrap.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };

    wrap.addEventListener("mouseenter", place);
    btn.addEventListener("click", () => setOpen(!wrap.classList.contains("open")));
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("ab:change", refreshCoin);
    refreshCoin();
  }

  /* ---------- Profile panel ---------- */
  function setupProfile() {
    const overlay = $("#profile-overlay");
    const openBtn = $("#profile-btn");
    if (!overlay) return;
    let lastFocus = null;

    const open = () => {
      lastFocus = document.activeElement;
      overlay.classList.add("open");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      setTimeout(() => $("#pp-close").focus(), 50);
    };
    const close = () => {
      overlay.classList.remove("open");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };

    openBtn.addEventListener("click", open);
    $("#pp-close").addEventListener("click", close);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay.classList.contains("open")) close(); });

    $("#pp-logout").addEventListener("click", (e) => {
      e.preventDefault();
      close();
      AB.toast("Logged out (demo only – your donations and coins are kept)");
    });

    $("#pp-reset").addEventListener("click", (e) => {
      e.preventDefault();
      close();
      const dlg = AB.dialog({
        label: "Reset demo data",
        html: `
          <h3 class="dlg-title">Reset demo data?</h3>
          <p class="dlg-sub">This clears all donations, coins and redeemed prizes saved in this browser.</p>
          <div class="dlg-actions">
            <button type="button" class="btn navy dlg-btn" data-act="yes">Yes, reset</button>
            <button type="button" class="btn dlg-btn" data-act="no">Cancel</button>
          </div>`
      });
      dlg.addEventListener("click", (ev) => {
        const act = ev.target.closest("[data-act]");
        if (!act) return;
        if (act.dataset.act === "yes") {
          AB.store.reset();
          dlg.close();
          AB.toast("Demo data cleared");
          setTimeout(() => location.reload(), 600);
        } else dlg.close();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    $("#site-header").innerHTML = headerHTML(page);
    $("#site-footer").innerHTML = footerHTML();
    document.body.insertAdjacentHTML("beforeend", profileHTML());
    setupCoin();
    setupProfile();
    setupNav();
  });

  /* ---------- Mobile menu (hamburger) ---------- */
  function setupNav() {
    const hdr = $(".site-header"), btn = $("#nav-toggle");
    const set = (open) => {
      hdr.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    btn.addEventListener("click", () => set(!hdr.classList.contains("nav-open")));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && hdr.classList.contains("nav-open")) { set(false); btn.focus(); } });
  }

  /* ---------- Search: on other pages, Enter jumps to Home with the query ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.target.id !== "search" || document.body.dataset.page === "home") return;
    const q = e.target.value.trim();
    if (q) location.href = "index.html?q=" + encodeURIComponent(q);
  });

  /* ---------- "Coming soon" placeholders ----------
     Any element with data-soon shows a toast instead of navigating. */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-soon]");
    if (!el) return;
    e.preventDefault();
    AB.toast(el.dataset.soon || "Coming soon – not in the design yet");
  });

  /* Make div-based "buttons" keyboard accessible (Enter / Space) */
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches('[role="button"]')) {
      e.preventDefault();
      e.target.click();
    }
  });
})();
