/* store.js – donations, coin ledger, daily tasks and redeemed prizes.
   Everything is kept in localStorage (demo only – no server).
   Coins are stored as integer HUNDREDTHS (50 = 0.5 coin) to avoid floating-point errors. */
window.AB = window.AB || {};

(function () {
  const KEY = "angatbuhay.demo.v1";
  const RATE = { share: 50, ad: 20, adMax: 10 }; /* 0.5 coin, 0.2 coin, max 10 ads/day (= 2 coins) */
  let mem = null; /* fallback when localStorage is blocked */

  const blank = () => ({ donations: [], ledger: [], shareDate: "", adsDate: "", adsCount: 0 });
  const dayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s && typeof s === "object") return Object.assign(blank(), s);
      }
    } catch (e) { /* corrupted or blocked – fall through */ }
    return mem || blank();
  }

  function write(s) {
    mem = s;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
    window.dispatchEvent(new CustomEvent("ab:change"));
  }

  const uid = (p) => p + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();

  const store = {
    RATE,
    dayKey,

    /* ---- coins ---- */
    coinsFor: (amount) => { const n = Number(amount); return Number.isFinite(n) ? Math.max(0, Math.floor(n * 10 + 1e-9)) : 0; }, /* ₱10 = 1 coin = 100 hundredths */
    fmt: (h) => (h / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 }),
    balance: () => read().ledger.reduce((sum, e) => sum + e.amount, 0),
    ledger: () => read().ledger.slice().reverse(),

    /* ---- donations ---- */
    donations: () => read().donations.slice(),
    totalDonated: () => read().donations.reduce((sum, d) => sum + d.amount, 0),

    donate(d) {
      const s = read();
      const coins = store.coinsFor(d.amount);
      const rec = {
        id: uid("D"),
        name: d.name, age: d.age, email: d.email,
        amount: Number(d.amount),
        type: d.type, /* "Specific" | "Nonspecific" */
        projectId: d.projectId || "",
        projectTitle: d.projectTitle || "",
        date: new Date().toISOString(),
        coins
      };
      s.donations.push(rec);
      s.ledger.push({
        id: uid("L"), kind: "donation", amount: coins, date: rec.date,
        label: d.type === "Specific" ? `Donation · ${d.projectTitle}` : "Donation · Nonspecific"
      });
      write(s);
      return rec;
    },

    /* ---- daily tasks ---- */
    shareDone: () => read().shareDate === dayKey(),
    adsWatched: () => { const s = read(); return s.adsDate === dayKey() ? s.adsCount : 0; },

    claimShare() {
      const s = read();
      if (s.shareDate === dayKey()) return { ok: false, msg: "You already earned today's share reward. Come back tomorrow!" };
      s.shareDate = dayKey();
      s.ledger.push({ id: uid("L"), kind: "share", amount: RATE.share, date: new Date().toISOString(), label: "Shared Angat Buhay link" });
      write(s);
      return { ok: true, amount: RATE.share };
    },

    claimAd() {
      const s = read();
      if (s.adsDate !== dayKey()) { s.adsDate = dayKey(); s.adsCount = 0; }
      if (s.adsCount >= RATE.adMax) return { ok: false, msg: "You've reached today's ad limit (10 ads = 2 coins)." };
      s.adsCount += 1;
      s.ledger.push({ id: uid("L"), kind: "ad", amount: RATE.ad, date: new Date().toISOString(), label: `Watched ad #${s.adsCount}` });
      write(s);
      return { ok: true, amount: RATE.ad };
    },

    /* ---- prizes ---- */
    redeem(prizeId) {
      const prize = (AB.PRIZES || []).find((p) => p.id === prizeId);
      if (!prize) return { ok: false, msg: "Prize not found." };
      const s = read();
      const bal = s.ledger.reduce((sum, e) => sum + e.amount, 0);
      const cost = prize.cost * 100;
      if (bal < cost) return { ok: false, msg: `You need ${store.fmt(cost - bal)} more coins for ${prize.name}.` };
      s.ledger.push({ id: uid("L"), kind: "redeem", amount: -cost, date: new Date().toISOString(), label: `Redeemed · ${prize.name}` });
      write(s);
      return { ok: true, prize };
    },

    reset() {
      mem = null;
      try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      window.dispatchEvent(new CustomEvent("ab:change"));
    }
  };

  /* keep header coin in sync across tabs */
  window.addEventListener("storage", (e) => { if (e.key === KEY) window.dispatchEvent(new CustomEvent("ab:change")); });

  AB.store = store;
})();
