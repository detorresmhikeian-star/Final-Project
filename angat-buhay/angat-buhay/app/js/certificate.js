/* certificate.js – Donator's Certificate (only after at least one donation) */
document.addEventListener("DOMContentLoaded", () => {
  const { $, escape: esc, store } = AB;
  const root = $("#cert-root");
  const list = store.donations();

  if (!list.length) {
    root.innerHTML = `
      <div class="empty">
        <div class="big" aria-hidden="true">${AB.ico.doc}</div>
        <h3>No certificate yet…</h3>
        <p>Make a donation to receive your Donator's Certificate.</p>
        <button type="button" class="btn round small" data-donate>Donate now</button>
      </div>`;
    return;
  }

  const last = list[list.length - 1];
  const total = store.totalDonated();
  const no = "AB-" + last.id.slice(1, 9);

  root.innerHTML = `
    <div class="cert" id="cert">
      <div class="org">ANGAT BUHAY · ANGAT PINAS, INC.</div>
      <h1>Donator's Certificate</h1>
      <p class="lead">This certificate is proudly presented to</p>
      <div class="name">${esc(last.name)}</div>
      <p>in heartfelt gratitude for sharing the Bayanihan spirit through your generous donation${list.length > 1 ? "s" : ""} totaling</p>
      <p class="amount">${AB.peso(total)}</p>
      <p>${list.length} donation${list.length > 1 ? "s" : ""} · latest on ${AB.fmtDate(last.date)}</p>
      <div class="sign"><div>Angat Buhay Team</div><div>${AB.fmtDate(last.date)}</div></div>
      <div class="no">Certificate no. ${esc(no)} · Demo certificate</div>
    </div>
    <div class="actions no-print">
      <button type="button" class="btn navy round small" id="print">Print / Save as PDF</button>
      <a class="btn round small" href="reports.html">See reports</a>
    </div>`;

  $("#print").addEventListener("click", () => window.print());
});
