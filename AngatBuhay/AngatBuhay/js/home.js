/* home.js – renders the news grid and wires up the search box */
document.addEventListener("DOMContentLoaded", () => {
  const { $, escape, FEATURED_EVENT: ev, NEWS } = AB;
  const grid = $("#news");

  const items = [
    {
      text: `${ev.title} ${ev.lines.join(" ")}`,
      html: `
        <article class="article">
          <div class="ph">${AB.photo(ev.img, escape(ev.image), ev.title)}</div>
          <h4>${escape(ev.title)}</h4>
          <small>${escape(ev.meta)}</small>
          ${ev.lines.map((l) => AB.ico.pin + " " + escape(l)).join("<br>")}
        </article>`
    },
    ...NEWS.map((n) => ({
      text: `${n.title} ${n.meta}`,
      html: `
        <article class="article">
          <div class="ph">${AB.photo(n.img, "Photo", n.title)}</div>
          <h4>${escape(n.title)}</h4>
          <small>${escape(n.meta)}</small>
          <a href="#" class="read-more" data-soon>Read More »</a>
        </article>`
    }))
  ];

  function render(query = "") {
    const q = query.trim().toLowerCase();
    const shown = items.filter((i) => i.text.toLowerCase().includes(q));
    grid.innerHTML = shown.length
      ? shown.map((i) => i.html).join("")
      : `<p class="no-results">No stories match “${escape(query)}”.</p>`;
  }

  render();

  /* search term passed from another page's header search */
  const q0 = new URLSearchParams(location.search).get("q");
  if (q0 && $("#search")) { $("#search").value = q0; render(q0); }

  /* The search box lives in the shared header, which is injected on DOMContentLoaded too,
     so look it up lazily. */
  document.addEventListener("input", (e) => {
    if (e.target.id === "search") render(e.target.value);
  });
});
