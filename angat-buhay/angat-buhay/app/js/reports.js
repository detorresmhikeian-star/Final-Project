/* reports.js – shows where the donor's money is going (only for projects they donated to) */
document.addEventListener("DOMContentLoaded", () => {
  const { $, store } = AB;
  const root = $("#rep-root");
  const donations = store.donations();

  if (!donations.length) {
    root.innerHTML = `
      <div class="empty">
        <div class="big" aria-hidden="true">${AB.ico.chart}</div>
        <h3>No reports yet…</h3>
        <p>Once you make a donation, you'll see here how your money is being used.</p>
        <button type="button" class="btn round small" data-donate>Donate now</button>
      </div>`;
    return;
  }

  /* group by project; nonspecific (or unknown project) goes to the General Fund */
  const by = {};
  donations.forEach((d) => {
    const id = d.type === "Specific" && AB.PROJECTS.some((p) => p.id === d.projectId) ? d.projectId : AB.GENERAL_FUND.id;
    (by[id] = by[id] || { total: 0, count: 0 });
    by[id].total += d.amount;
    by[id].count += 1;
  });
  const shown = [...AB.PROJECTS, AB.GENERAL_FUND].filter((p) => by[p.id]);

  root.innerHTML = `
    <div class="summary">
      <div><b>${AB.peso(store.totalDonated())}</b><span>Total donated</span></div>
      <div><b>${donations.length}</b><span>Donation${donations.length > 1 ? "s" : ""}</span></div>
      <div><b>${shown.length}</b><span>Project${shown.length > 1 ? "s" : ""} supported</span></div>
    </div>
    <div class="proj-list" id="rep-list">
      ${shown.map((p) => AB.projectCard(p, { note: `Your contribution: ${AB.peso(by[p.id].total)} · ${by[p.id].count} donation${by[p.id].count > 1 ? "s" : ""}` })).join("")}
    </div>`;

  const list = $("#rep-list");
  AB.bindProjects(list);
  /* open the first card so the update is visible right away */
  AB.toggleProject(list.firstElementChild, true);
});
