/* projects.js – lists every project; "Donate Here" continues to the form with that project */
document.addEventListener("DOMContentLoaded", () => {
  const list = AB.$("#project-list");
  list.innerHTML = AB.PROJECTS.map((p) => AB.projectCard(p, { donate: true })).join("");
  AB.bindProjects(list);
});
