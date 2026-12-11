/* rewards.js – Angat Rewards: balance, daily tasks (share / ads), prizes and activity */
document.addEventListener("DOMContentLoaded", () => {
  const { $, escape: esc, toast, store } = AB;
  const R = store.RATE;
  const MAX_ADS_COINS = (R.ad * R.adMax) / 100;

  /* ---------- Rendering ---------- */
  function render() {
    const bal = store.balance();
    $("#bal").textContent = store.fmt(bal);

    const shared = store.shareDone();
    const ads = store.adsWatched();
    const adsFull = ads >= R.adMax;

    $("#earn").innerHTML = `
      <div class="earn-card">
        <h4>Share link</h4>
        <div class="reward">+${store.fmt(R.share)} coin · once a day</div>
        <div class="status">${shared ? AB.ico.check + " Done for today. Come back tomorrow!" : "Share Angat Buhay with a friend to earn."}</div>
        <button type="button" class="btn round" data-act="share"${shared ? " aria-disabled=\"true\"" : ""}>${shared ? "Claimed" : "Share link"}</button>
      </div>
      <div class="earn-card">
        <h4>Watch ads</h4>
        <div class="reward">+${store.fmt(R.ad)} coin per ad · max ${MAX_ADS_COINS} coins (${R.adMax} ads)</div>
        <div class="bar" role="img" aria-label="${ads} of ${R.adMax} ads watched"><i style="width:${(ads / R.adMax) * 100}%"></i></div>
        <div class="status">${ads} / ${R.adMax} ads today · ${store.fmt(ads * R.ad)} / ${MAX_ADS_COINS} coins</div>
        <button type="button" class="btn round" data-act="ad"${adsFull ? " aria-disabled=\"true\"" : ""}>${adsFull ? "Limit reached" : "Watch ad"}</button>
      </div>
      <div class="earn-card">
        <h4>Donate</h4>
        <div class="reward">₱10 = 1 coin</div>
        <div class="status">Every peso you give to our Bayanihan programs earns coins.</div>
        <button type="button" class="btn round" data-donate>Donate now</button>
      </div>`;

    $("#prizes").innerHTML = AB.PRIZES.map((p) => {
      const cost = p.cost * 100;
      const can = bal >= cost;
      return `
        <div class="prize${can ? "" : " locked"}">
          <div class="icon" aria-hidden="true">${p.image ? `<img class="pimg" src="${p.image}" alt="" loading="lazy" onerror="this.remove()">` : ""}<span class="em">${p.icon}</span></div>
          <h4>${esc(p.name)}</h4>
          <div class="cost">${p.cost.toLocaleString("en-US")} coins</div>
          <div class="bar" role="img" aria-label="${Math.min(100, Math.floor((bal / cost) * 100))}% of the coins needed"><i style="width:${Math.min(100, (bal / cost) * 100)}%"></i></div>
          <div class="need">${can ? "You have enough coins!" : `Need ${store.fmt(cost - bal)} more`}</div>
          <button type="button" class="btn round" data-redeem="${esc(p.id)}">Redeem</button>
        </div>`;
    }).join("");

    const items = store.ledger().slice(0, 12);
    $("#activity").innerHTML = items.length
      ? items.map((l) => `
          <li><div>${esc(l.label)}<small>${AB.fmtDate(l.date, true)}</small></div>
          <span class="${l.amount >= 0 ? "plus" : "minus"}">${l.amount >= 0 ? "+" : "−"}${store.fmt(Math.abs(l.amount))}</span></li>`).join("")
      : `<li><div>No activity yet. Donate, share or watch an ad to start earning coins!</div></li>`;
  }

  /* ---------- Helpers ---------- */
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall back */ }
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { /* ignore */ }
    ta.remove();
    return ok;
  }

  function reward(r, what) {
    if (!r.ok) { toast(r.msg); return false; }
    toast(`+${store.fmt(r.amount)} coin earned for ${what}!`);
    return true;
  }

  /* ---------- Share link ---------- */
  function openShare() {
    if (store.shareDone()) return toast("You already earned today's share reward. Come back tomorrow!");
    const url = new URL("index.html", location.href).href;
    const text = "Join the Bayanihan Spirit with Angat Buhay!";
    const dlg = AB.dialog({
      label: "Share link",
      html: `
        <h3 class="dlg-title">Share Angat Buhay</h3>
        <p class="dlg-sub">Share this link with a friend and earn ${store.fmt(R.share)} coin (once a day).</p>
        <div class="share-row">
          <input class="field" id="share-url" readonly value="${esc(url)}" aria-label="Link to share">
        </div>
        <div class="share-btns">
          <button type="button" class="btn navy dlg-btn" data-s="copy">Copy link</button>
          <a class="btn dlg-btn" data-s="fb" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">Facebook</a>
          <a class="btn dlg-btn" data-s="x" target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}">X</a>
          ${navigator.share ? '<button type="button" class="btn dlg-btn" data-s="native">Share…</button>' : ""}
        </div>
        <hr class="dlg-rule">
        <div class="dlg-actions"><button type="button" class="btn dlg-btn" data-s="close">Close</button></div>`
    });
    const done = () => { reward(store.claimShare(), "sharing"); dlg.close(); };

    dlg.addEventListener("click", async (ev) => {
      const b = ev.target.closest("[data-s]");
      if (!b) return;
      const k = b.dataset.s;
      if (k === "close") return dlg.close();
      if (k === "copy") {
        if (await copyText(url)) done();
        else { $("#share-url").select(); toast("Couldn't copy automatically – press Ctrl+C, then share it"); }
      } else if (k === "native") {
        try { await navigator.share({ title: "Angat Buhay", text, url }); done(); } catch (e) { toast("Share cancelled – no coins earned"); }
      } else { setTimeout(done, 300); } /* fb / x open in a new tab via the link itself */
    });
  }

  /* ---------- Watch ad (5-second simulated ad) ---------- */
  function openAd() {
    if (store.adsWatched() >= R.adMax) return toast("You've reached today's ad limit (10 ads = 2 coins).");
    const SECONDS = 5;
    let left = SECONDS, timer;
    const dlg = AB.dialog({
      label: "Watch ad",
      onClose: () => clearInterval(timer),
      html: `
        <h3 class="dlg-title">Sponsored</h3>
        <div class="ad-box has-video">
          <video autoplay muted playsinline preload="auto" aria-label="Sponsored video"><source src="video/ad.mp4" type="video/mp4"></video>
          <button type="button" class="ad-snd" data-snd aria-label="Turn sound on">${AB.ico.volOff}</button>
          <div class="ad-fb" hidden>Your ad could be here<br><small>Demo placeholder</small></div>
        </div>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${SECONDS}" aria-valuenow="0" id="ad-bar"><i style="width:0"></i></div>
        <p class="dlg-sub" id="ad-msg" style="margin-top:10px" aria-live="polite">Please wait ${SECONDS}s to earn your coin…</p>
        <div class="dlg-actions">
          <button type="button" class="btn navy dlg-btn" data-a="claim" disabled>Claim ${store.fmt(R.ad)} coin</button>
          <button type="button" class="btn dlg-btn" data-a="close">Close</button>
        </div>`
    });
    const claim = $("[data-a=claim]", dlg);
    /* the ad video (video/ad.mp4, 5 s). If it can't load, fall back to the placeholder box. */
    const vid = $("video", dlg), snd = $("[data-snd]", dlg);
    vid.addEventListener("error", () => { vid.remove(); snd.remove(); $(".ad-fb", dlg).hidden = false; $(".ad-box", dlg).classList.remove("has-video"); }, true);
    snd.addEventListener("click", () => { vid.muted = !vid.muted; snd.innerHTML = vid.muted ? AB.ico.volOff : AB.ico.volOn; vid.play().catch(() => {}); });
    timer = setInterval(() => {
      left -= 1;
      const bar = $("#ad-bar", dlg);
      bar.setAttribute("aria-valuenow", SECONDS - left);
      bar.firstElementChild.style.width = ((SECONDS - left) / SECONDS) * 100 + "%";
      if (left <= 0) {
        clearInterval(timer);
        claim.disabled = false;
        $("#ad-msg", dlg).textContent = "Thanks for watching! Claim your coin.";
        claim.focus();
      } else $("#ad-msg", dlg).textContent = `Please wait ${left}s to earn your coin…`;
    }, 1000);

    dlg.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-a]");
      if (!b) return;
      if (b.dataset.a === "close") return dlg.close();
      if (left > 0) return; /* can't skip */
      reward(store.claimAd(), "watching an ad");
      dlg.close();
    });
  }

  /* ---------- Redeem ---------- */
  function openRedeem(id) {
    const prize = AB.PRIZES.find((p) => p.id === id);
    if (!prize) return;
    const bal = store.balance();
    const cost = prize.cost * 100;
    if (bal < cost) return toast(`You need ${store.fmt(cost - bal)} more coins for ${prize.name}.`);

    const dlg = AB.dialog({
      label: "Redeem prize",
      html: `
        <h3 class="dlg-title">Redeem ${esc(prize.name)}?</h3>
        <p class="dlg-sub">${prize.icon} This will use <b>${prize.cost.toLocaleString("en-US")} coins</b>.<br>Your balance after: <b>${store.fmt(bal - cost)}</b> coins.</p>
        <div class="dlg-actions">
          <button type="button" class="btn navy dlg-btn" data-r="yes">Confirm</button>
          <button type="button" class="btn dlg-btn" data-r="no">Cancel</button>
        </div>`
    });
    dlg.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-r]");
      if (!b) return;
      if (b.dataset.r === "yes") {
        const r = store.redeem(id);
        toast(r.ok ? `${r.prize.name} redeemed! (Demo – nothing will be shipped)` : r.msg);
      }
      dlg.close();
    });
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest("[data-act]");
    if (a && a.closest("#earn")) return a.dataset.act === "share" ? openShare() : openAd();
    const r = ev.target.closest("[data-redeem]");
    if (r) openRedeem(r.dataset.redeem);
  });
  window.addEventListener("ab:change", render);

  render();
});
