/* Bouton « Remonter en haut de page », commun aux maquettes */
(() => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "haut";
  b.setAttribute("aria-label", "Remonter en haut de page");
  b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  b.addEventListener("click", () => {
    const doux = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({top: 0, behavior: doux ? "smooth" : "auto"});
    document.querySelector(".marque")?.focus({preventScroll: true});
  });
  document.body.append(b);
  const maj = () => b.classList.toggle("visible", scrollY > innerHeight * .9);
  addEventListener("scroll", maj, {passive: true});
  maj();
})();
