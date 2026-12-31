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

/* « Partager sur WhatsApp » et « Ajouter à mon agenda » : remplit chaque [data-gestes]
   data-titre, data-date (AAAA-MM-JJ), data-lieu, data-jours (défaut 1), data-vers (date approximative), data-lien (page à partager), data-texte (message, facultatif) */
document.querySelectorAll("[data-gestes]").forEach(z => {
  const {titre, date, lieu, jours = 1, vers, lien, texte} = z.dataset;
  const url = new URL(lien || location.pathname, location.href).href;
  const d0 = new Date(date + "T00:00"), d1 = new Date(d0);
  d1.setDate(d1.getDate() + +jours);
  const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const esc = t => t.replace(/[\;,]/g, m => "\\" + m);
  const nom = titre.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const fin = new Date(d1); fin.setDate(fin.getDate() - 1);
  const quand = +jours > 1 ? `${+jours === 2 ? "les" : "du"} ${d0.toLocaleDateString("fr-FR", d0.getMonth() === fin.getMonth() ? {day: "numeric"} : {day: "numeric", month: "long"})} ${+jours === 2 ? "et" : "au"} ${fin.toLocaleDateString("fr-FR", {day: "numeric", month: "long"})}`
    : d0.toLocaleDateString("fr-FR", {weekday: "long", day: "numeric", month: "long"});
  const message = texte || `${titre}, ${quand}${vers ? " (date approximative)" : ""}, ${lieu}.`;
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ASKGL Groupe Bache//Agenda//FR", "BEGIN:VEVENT",
    `UID:${f(d0)}-${nom}@askgl-groupe-bache`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${f(d0)}`, `DTEND;VALUE=DATE:${f(d1)}`, `SUMMARY:${esc(titre)}`, `LOCATION:${esc(lieu)}`,
    `DESCRIPTION:${esc((vers ? "Date approximative (calendrier lunaire), à confirmer quelques jours avant. " : "") + url)}`,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  z.innerHTML = `<a class="geste" href="https://wa.me/?text=${encodeURIComponent(message + " " + url)}" target="_blank" rel="noopener">Partager sur WhatsApp</a>`
    + `<a class="geste" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}" download="${nom}.ics">Ajouter à mon agenda</a>`;
});

/* En-tête : caché quand on descend, il revient dès qu'on remonte un peu (jamais caché menu ouvert ou au clavier) */
(() => {
  const h = document.querySelector("body > header");
  if (!h) return;
  let avant = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY, d = y - avant;
    h.classList.toggle("ombre", y > 10);
    if (y < h.offsetHeight) { h.classList.remove("cache"); avant = y; return; }
    if (Math.abs(d) < 8) return;
    const ouvert = h.querySelector('[aria-expanded="true"]') || h.contains(document.activeElement);
    h.classList.toggle("cache", d > 0 && !ouvert);
    avant = y;
  }, {passive: true});
  h.addEventListener("focusin", () => h.classList.remove("cache"));
})();
