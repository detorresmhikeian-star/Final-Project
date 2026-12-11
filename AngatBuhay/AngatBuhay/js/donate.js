/* donate.js – payment-method tabs and card interactions */
document.addEventListener("DOMContentLoaded", () => {
  const { $, escape, PAYMENT_METHODS } = AB;
  const tabsEl = $("#tabs");
  const panelEl = $("#panel");
  let current = Object.keys(PAYMENT_METHODS)[0];

  function renderTabs() {
    tabsEl.innerHTML = Object.keys(PAYMENT_METHODS)
      .map(
        (name) =>
          `<button type="button" class="tab${name === current ? " active" : ""}" data-key="${escape(name)}" aria-pressed="${name === current}">${escape(name)}</button>`
      )
      .join("");

    /* PAYMENT_METHODS values are trusted, hard-coded HTML from data.js */
    panelEl.innerHTML = `
      <p>${PAYMENT_METHODS[current]}</p>
      <a class="btn round small" href="form.html" data-donate>Donate Now</a>`;
  }

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    current = btn.dataset.key;
    renderTabs();
    $(`.tab[data-key="${CSS.escape(current)}"]`).focus(); /* keep keyboard focus after re-render */
  });

  $("#contrib").addEventListener("click", () => tabsEl.scrollIntoView({ behavior: "smooth" }));

  /* real photos for the Partner / Contribute / Volunteer cards (img/<name>.jpg, falls back to the gradient) */
  document.querySelectorAll(".ph[data-photo]").forEach((el) => {
    el.innerHTML = AB.photo(el.dataset.photo, el.dataset.label, el.dataset.label.replace("Photo · ", ""));
  });

  renderTabs();

  /* arrived from a page that needs a donation method first (e.g. form opened directly) */
  if (new URLSearchParams(location.search).get("choose")) AB.openDonateChooser();
});
