function initAccueil() {
document.getElementById("btn-akinator").addEventListener("click", () => {
    window.location.href = "/jeu"
})
document.getElementById("btn-inverse").addEventListener("click", () => {
    window.location.href = "/defi"
})}


document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "accueil") initAccueil();
  if (page === "jeu") initJeu();
  if (page === "defi") initDefi();
});