/* projects-ui.js – project card with expandable Status / Report / Details tabs.
   Used by projects.html (pick a project) and reports.html (where your money goes). */
window.AB = window.AB || {};

(function () {
  const e = AB.escape;

  function panels(p) {
    const done = p.status.toLowerCase() === "completed";
    return {
      status: `
        <h4>Project Status</h4>
        <span class="badge${done ? " done" : ""}">${e(p.status)}</span>`,
      report: `
        <h4>Report</h4>
        ${p.milestones.map(([t, s]) => `
          <div class="ms"><span class="ms-check" aria-hidden="true">✓</span><div><b>${e(t)}</b><small>${e(s)}</small></div></div>`).join("")}
        <h4>Where the funds go</h4>
        ${p.allocation.map(([l, v]) => `
          <div class="alloc"><span>${e(l)}</span><div class="bar" role="img" aria-label="${e(l)} ${v}%"><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join("")}`,
      details: `
        <h4>Project details — example information</h4>
        ${p.details.map(([k, v]) => `<div class="kv"><span>${e(k)}</span><b>${e(v)}</b></div>`).join("")}
        <div class="tags" aria-label="Project focus">${p.tags.map((t) => `<span class="tag">${e(t)}</span>`).join("")}</div>`
    };
  }

  /* opts: { donate: bool, note: plain text shown above the actions } */
  AB.projectCard = (p, opts = {}) => {
    const pn = panels(p);
    const tabs = [["status", "Status"], ["report", "Report"], ["details", "Details"]];
    return `
      <article class="proj" data-id="${e(p.id)}">
        <div class="proj-head">
          <div class="ph proj-img" style="--g1:${p.c1};--g2:${p.c2}">${p.image
            ? `<img src="${e(p.image)}" alt="${e(p.title)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${p.icon}',role:'img',ariaLabel:'Project photo placeholder'}))">`
            : `<span role="img" aria-label="Project photo placeholder">${p.icon}</span>`}</div>
          <div class="proj-main">
            <h3>${e(p.title)}</h3>
            <div class="proj-meta">${e(p.author)} | ${e(p.date)}</div>
            <p class="proj-excerpt">${e(p.excerpt)}</p>
            ${opts.note ? `<div class="proj-note">${e(opts.note)}</div>` : ""}
            <div class="proj-actions">
              ${opts.donate ? `<a class="btn navy pill" href="form.html?mode=specific&amp;project=${encodeURIComponent(p.id)}">Donate Here</a>` : ""}
              <button type="button" class="chev" aria-expanded="false" aria-controls="pb-${e(p.id)}" aria-label="Show project details"></button>
            </div>
          </div>
        </div>
        <div class="proj-body" id="pb-${e(p.id)}" hidden>
          <div class="ptabs" role="tablist" aria-label="Project information">
            ${tabs.map(([k, l], i) => `<button type="button" class="ptab" role="tab" id="t-${e(p.id)}-${k}" data-tab="${k}" aria-selected="${i === 0}" aria-controls="p-${e(p.id)}-${k}">${l}</button>`).join("")}
          </div>
          ${tabs.map(([k], i) => `<div class="pp" role="tabpanel" id="p-${e(p.id)}-${k}" aria-labelledby="t-${e(p.id)}-${k}"${i ? " hidden" : ""}>${pn[k]}</div>`).join("")}
          <div class="example-note">Figures shown are example data for this demo.</div>
        </div>
      </article>`;
  };

  AB.toggleProject = (card, open) => {
    const btn = card.querySelector(".chev");
    const body = card.querySelector(".proj-body");
    const willOpen = typeof open === "boolean" ? open : body.hidden;
    body.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
    btn.setAttribute("aria-label", willOpen ? "Hide project details" : "Show project details");
  };

  AB.bindProjects = (root) => {
    root.addEventListener("click", (ev) => {
      const chev = ev.target.closest(".chev");
      if (chev) return AB.toggleProject(chev.closest(".proj"));

      const tab = ev.target.closest(".ptab");
      if (tab) {
        const card = tab.closest(".proj");
        card.querySelectorAll(".ptab").forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        card.querySelectorAll(".pp").forEach((pnl) => { pnl.hidden = pnl.id !== tab.getAttribute("aria-controls"); });
      }
    });
  };
})();
