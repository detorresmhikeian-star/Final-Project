/* thanks.js – shows the donor's details passed in the URL by form.js, plus the coins earned */
document.addEventListener("DOMContentLoaded", () => {
  const { $ } = AB;
  const params = new URLSearchParams(location.search);
  const name = (params.get("name") || "").trim();
  const amount = Number(params.get("amount"));
  const type = params.get("type");
  const project = params.get("project");

  if (!name || !(amount > 0) || !type) {
    /* Opened directly without submitting the form */
    location.replace("form.html");
    return;
  }

  /* textContent is used, so URL values can't inject HTML */
  $("#t-name").textContent = name.split(" ")[0];
  $("#t-sum").textContent = `₱${amount.toLocaleString("en-PH")} · ${type}`;
  if (type === "Specific" && project) $("#t-project").textContent = `Project: ${project}`;

  /* Only show coins if this donation really exists in the saved list */
  const match = AB.store.donations().reverse().find((d) => d.amount === amount && d.name === name && d.type === type);
  if (match) {
    $("#t-coins").innerHTML = `You earned ${AB.store.fmt(match.coins)} Angat Buhay coin${match.coins === 100 ? "" : "s"}! <img class="coin-inline" src="img/coin.png" alt="">`;
    $("#t-coins").classList.remove("hidden");
  }
});
