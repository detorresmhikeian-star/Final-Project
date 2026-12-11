/* form.js – donation form validation. Saves the donation (and its coins) then hands off to thanks.html. */
document.addEventListener("DOMContentLoaded", () => {
  const { $, toast } = AB;
  const params = new URLSearchParams(location.search);
  const mode = params.get("mode");
  const project = AB.PROJECTS.find((p) => p.id === params.get("project"));

  /* The donation method must be chosen first (Specific / Nonspecific) */
  if (mode === "specific" && !project) { location.replace("projects.html"); return; }
  if (mode !== "specific" && mode !== "nonspecific") { location.replace("donate.html?choose=1"); return; }

  const isSpecific = mode === "specific";
  $("#type").value = isSpecific ? `Specific – ${project.title}` : "Nonspecific";
  $("#name").value = AB.USER.name; /* logged-in user */

  const rules = {
    name: (v) => v.trim().length < 2 && "Please enter your name",
    age: (v) => !(Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= 120) && "Enter a valid age (whole number)",
    email: (v) => !/^\S+@\S+\.\S+$/.test(v.trim()) && "Enter a valid email",
    amount: (v) => (!(Number(v) > 0) && "Enter an amount") || (Number(v) > 10000000 && "Maximum is ₱10,000,000 per donation"),
    type: (v) => !v && "Pick a donation type"
  };

  $("#date").value = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });

  function check(id) {
    const el = $("#" + id);
    const message = rules[id](el.value);
    $("#e-" + id).textContent = message || "";
    el.classList.toggle("invalid", !!message);
    el.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  Object.keys(rules).forEach((id) => {
    const el = $("#" + id);
    el.addEventListener("input", () => check(id));
    el.addEventListener("change", () => check(id));
  });

  /* live preview of the coins this donation will earn */
  $("#amount").addEventListener("input", (e) => {
    const coins = AB.store.coinsFor(e.target.value);
    $("#coin-preview").textContent = coins > 0
      ? `You'll earn ${AB.store.fmt(coins)} Angat Buhay coin${coins === 100 ? "" : "s"} (₱10 = 1 coin)`
      : "₱10 = 1 Angat Buhay coin";
  });

  $("#donation-form").addEventListener("submit", (e) => {
    e.preventDefault();

    /* run every check (no short-circuit) so all errors show at once */
    const results = Object.keys(rules).map(check);
    if (!results.every(Boolean)) {
      toast("Please fix the highlighted fields");
      const firstBad = Object.keys(rules).find((id) => $("#" + id).classList.contains("invalid"));
      $("#" + firstBad).focus();
      return;
    }

    const btn = e.submitter || $("#donation-form button[type=submit]");
    btn.disabled = true; /* prevent double submit = double donation */

    const rec = AB.store.donate({
      name: $("#name").value.trim(),
      age: $("#age").value,
      email: $("#email").value.trim(),
      amount: $("#amount").value,
      type: isSpecific ? "Specific" : "Nonspecific",
      projectId: isSpecific ? project.id : "",
      projectTitle: isSpecific ? project.title : ""
    });

    const out = new URLSearchParams({ name: rec.name, amount: rec.amount, type: rec.type });
    if (isSpecific) out.set("project", rec.projectTitle);
    location.href = "thanks.html?" + out;
  });
});
