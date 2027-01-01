/* Galerie : mosaïque et visionneuse plein écran.
   Ajouter une photo : une ligne [groupe, fichier dans assets/photos sans .jpg, description lue par les lecteurs d'écran, nom à afficher (facultatif)]
   et sa miniature (600 px) dans assets/photos/mini. */
const GROUPES = {
  yoff: "Yoff, 147ᵉ Appel · Layene Digital",
  camberene: "Cambérène, 147ᵉ Appel · Layene Digital",
  video: "Vidéo · Groupe Bâche",
  2023: "Chantier 2023 · Diamalahi Events",
  2022: "Chantier 2022 · Layene Digital",
  chantier: "Groupe Bâche"
};
const FILTRES = [["Tout", () => true], ["Yoff", g => g === "yoff"], ["Cambérène", g => g === "camberene"], ["Éditions passées", g => ["2023", "2022", "chantier"].includes(g)], ["Vidéos", g => g === "video"]];
const MEDIAS = [
  ["yoff", "yoff-147/yoff-147-23", "Un bénévole noue une corde autour d'un tube, devant la coupole"],
  ["yoff", "yoff-147/yoff-147-01", "Un genou à terre, un bénévole frappe un piquet à la masse"],
  ["yoff", "yoff-147/yoff-147-02", "Une masse dans chaque main, un bénévole devant l'océan"],
  ["yoff", "yoff-147/yoff-147-03", "L'un tient le piquet, l'autre frappe à la masse, sous le regard d'un enfant"],
  ["yoff", "yoff-147/yoff-147-04", "De l'eau versée d'un seau au pied d'un piquet"],
  ["yoff", "yoff-147/yoff-147-05", "Un bénévole tend un cordeau près d'un tube"],
  ["yoff", "yoff-147/yoff-147-06", "Deux bénévoles autour d'un seau et d'un piquet"],
  ["yoff", "yoff-147/yoff-147-07", "L'équipe dresse un tube et verse de l'eau à son pied"],
  ["yoff", "yoff-147/yoff-147-08", "Un bénévole, foulard sur la tête, porte des tubes sur l'épaule"],
  ["yoff", "yoff-147/yoff-147-09", "Gros plan sur la masse posée sur un piquet"],
  ["yoff", "yoff-147/yoff-147-10", "Un bras levé noue une corde autour d'un tube"],
  ["yoff", "yoff-147/yoff-147-11", "Un bénévole attache deux tubes devant la coupole"],
  ["yoff", "yoff-147/yoff-147-12", "Sur l'échelle, un bénévole tient un tube"],
  ["yoff", "yoff-147/yoff-147-13", "Un bénévole étale la bâche sur le sable"],
  ["yoff", "yoff-147/yoff-147-14", "Un bénévole accroupi sur la bâche"],
  ["yoff", "yoff-147/yoff-147-15", "Debout sur la charpente, un bénévole croise les tubes"],
  ["yoff", "yoff-147/yoff-147-16", "Un bénévole donne des consignes entre les tubes"],
  ["yoff", "yoff-147/yoff-147-17", "Sur l'échelle, un bénévole met un tube en place"],
  ["yoff", "yoff-147/yoff-147-18", "Des bénévoles et un enfant autour d'un tube, face à l'océan"],
  ["yoff", "yoff-147/yoff-147-19", "Un bénévole frappe un piquet à la masse, l'équipe autour"],
  ["yoff", "yoff-147/yoff-147-20", "Un bénévole porte une échelle sur l'épaule"],
  ["yoff", "yoff-147/yoff-147-21", "Des bénévoles transportent des échelles"],
  ["yoff", "yoff-147/yoff-147-22", "Un bénévole avance, une échelle sur l'épaule"],
  ["camberene", "appel-2026/appel-2026-01-masse-tube-agenouille", "Un bénévole à genoux tient un tube planté dans le sable"],
  ["camberene", "appel-2026/appel-2026-02-transport-tubes-equipe", "Un bénévole lève la masse au milieu de l'équipe"],
  ["camberene", "appel-2026/appel-2026-03-cordeau-alignement", "Un bénévole assis sur ses talons tend la main au ras du sol"],
  ["camberene", "appel-2026/appel-2026-04-bache-verte-etendue", "Un bénévole en veste verte tient une cordelette"],
  ["camberene", "appel-2026/appel-2026-05-preparation-charpente", "Un bénévole, masse à la main, prêt à frapper"],
  ["camberene", "appel-2026/appel-2026-06-tubes-assembles", "Un bénévole porte un long tube sur l'épaule"],
  ["camberene", "appel-2026/appel-2026-07-equipe-coordination", "Un bénévole à genoux dans le sable, face à l'océan"],
  ["camberene", "appel-2026/appel-2026-08-montage-structure", "Deux bénévoles souriants devant l'océan"],
  ["camberene", "appel-2026/appel-2026-09-fixation-cordages", "Quatre bénévoles autour d'un tube planté dans le sable"],
  ["camberene", "appel-2026/appel-2026-10-benevoles-tubes", "L'un tient le tube droit, l'autre frappe à la masse"],
  ["camberene", "appel-2026/appel-2026-11-charpente-progression", "Un bénévole assis au milieu des tubes"],
  ["camberene", "appel-2026/appel-2026-12-travail-equipe", "Un bénévole porte une échelle rouge"],
  ["camberene", "appel-2026/appel-2026-13-installation-piliers", "Portrait d'un bénévole, une échelle rouge sur l'épaule"],
  ["camberene", "appel-2026/appel-2026-14-cordage-fixation", "Un bénévole avance avec une échelle sur l'épaule"],
  ["camberene", "appel-2026/appel-2026-15-structure-metal", "Sur l'échelle, un bénévole fixe un tube en hauteur"],
  ["camberene", "appel-2026/appel-2026-16-organisation-chantier", "Un bénévole assis en haut d'une échelle"],
  ["camberene", "appel-2026/appel-2026-17-benevoles-action", "Un bénévole attache deux tubes en hauteur"],
  ["camberene", "appel-2026/appel-2026-18-montage-tente", "Un bénévole noue une corde autour d'un tube"],
  ["camberene", "appel-2026/appel-2026-19-assemblage-structure", "Des bénévoles courent en portant des tubes"],
  ["camberene", "appel-2026/appel-2026-20-preparation-site", "Un bénévole court sur la bâche verte"],
  ["camberene", "appel-2026/appel-2026-21-equipe-benevoles", "Deux bénévoles discutent, une masse à la main"],
  ["camberene", "appel-2026/appel-2026-22-construction-avancee", "Seydina Issa Thiaw Laye tient un tube, entouré des bénévoles", "Seydina Issa Thiaw Laye, coordonnateur général de l'Appel"],
  ["camberene", "appel-2026/appel-2026-23-chantier-activite", "Seydina Issa Thiaw Laye au milieu des bénévoles", "Seydina Issa Thiaw Laye, coordonnateur général de l'Appel"],
  ["camberene", "appel-2026/appel-2026-25-travaux-progression", "Seydina Issa Thiaw Laye, souriant, lunettes de soleil", "Seydina Issa Thiaw Laye, coordonnateur général de l'Appel"],
  ["camberene", "appel-2026/appel-2026-26-coordination-equipe", "Un bénévole marche entre les tubes et les bâches"],
  ["camberene", "appel-2026/appel-2026-27-chantier-vue-ensemble", "Seydina Issa Thiaw Laye assis parmi les bénévoles", "Seydina Issa Thiaw Laye, coordonnateur général de l'Appel"],
  ["video", "chantier-bache-charpente", "La bâche se déploie sur la charpente"],
  ["video", "chantier-piquets-arbres", "Enfoncer les piquets"],
  ["video", "chantier-piquets-soleil", "Coup après coup"],
  ["2023", "appel-2023/appel-2023-03-bache-tiree", "Tirer la bâche à plusieurs"],
  ["2023", "appel-2023/appel-2023-12-cordeau", "Guider l'alignement au cordeau"],
  ["2023", "appel-2023/appel-2023-07-eau-pied-tube", "De l'eau pour tasser le sable au pied d'un tube"],
  ["2023", "appel-2023/appel-2023-15-sourire-tubes", "Le sourire, des tubes à la main"],
  ["2023", "appel-2023/appel-2023-16-equilibre-charpente", "En équilibre sur la charpente"],
  ["2023", "appel-2023/appel-2023-04-ancien-masse", "Un ancien, masse à la main"],
  ["2023", "appel-2023/appel-2023-02-masse-bache-bleue", "Enfoncer les piquets sur la bâche"],
  ["2023", "appel-2023/appel-2023-18-visite-1", "Le Général Baye Ndjine Thiaw Laye, Responsable moral, arrive sur le chantier", "Général Baye Ndjine Thiaw Laye, Responsable moral"],
  ["2023", "appel-2023/appel-2023-05-charpente-adulte-enfant", "Un adulte et un enfant attachent la charpente"],
  ["2023", "appel-2023/appel-2023-08-masse-tube", "Enfoncer un tube à la masse"],
  ["2023", "appel-2023/appel-2023-09-consignes", "Donner les consignes"],
  ["2023", "appel-2023/appel-2023-13-echelle-cordages", "Sur l'échelle, les cordages en bandoulière"],
  ["2023", "appel-2023/appel-2023-19-visite-2", "Les bénévoles saluent le Général Baye Ndjine Thiaw Laye", "Général Baye Ndjine Thiaw Laye, Responsable moral"],
  ["2023", "appel-2023/appel-2023-06-masse-genou", "Un coup de masse, genou au sol"],
  ["2023", "appel-2023/appel-2023-11-transport-tubes", "Transporter les tubes"],
  ["2023", "appel-2023/appel-2023-01-consignes-charpente", "Diriger le montage de la charpente"],
  ["2023", "appel-2023/appel-2023-17-meuleuse", "Découper les tubes"],
  ["2023", "appel-2023/appel-2023-14-entre-les-tubes", "Entre les tubes plantés"],
  ["2023", "appel-2023/appel-2023-10-masse-agenouille", "Coup de masse, à genoux"],
  ["2023", "appel-2023/appel-2023-20-visite-3", "Le Général Baye Ndjine Thiaw Laye entouré des bénévoles", "Général Baye Ndjine Thiaw Laye, Responsable moral"],
  ["2022", "appel-2022/appel-2022-04-masse-ocean", "La masse face à l'océan"],
  ["2022", "appel-2022/appel-2022-05-tubes-ocean", "Les tubes arrivent sur le site"],
  ["2022", "appel-2022/appel-2022-07-equipe-cordeau", "Aligner les tubes au cordeau"],
  ["2022", "appel-2022/appel-2022-09-cordages", "Préparer les cordages"],
  ["chantier", "chantier/chantier-silhouette-crepuscule", "Sur la charpente, au coucher du soleil"],
  ["2022", "appel-2022/appel-2022-02-bache-bleue", "La bâche se déploie"],
  ["2022", "appel-2022/appel-2022-01-corde-pilier", "Nouer la corde au pilier"],
  ["2022", "appel-2022/appel-2022-03-equipe-masse", "Le travail d'équipe"],
  ["2022", "appel-2022/appel-2022-06-alignement", "Tenir le tube bien droit"],
  ["2022", "appel-2022/appel-2022-10-dechargement", "Décharger les tubes"],
  ["2022", "appel-2022/appel-2022-13-tubes-coupole", "L'équipe trie les tubes devant la coupole"],
  ["2022", "appel-2022/appel-2022-11-sourire-camion", "Près du camion, un bénévole souriant soutient un tube"],
  ["2022", "appel-2022/appel-2022-19-course-masse", "Masse à la main, un bénévole s'élance"],
  ["2022", "appel-2022/appel-2022-14-tubes-epaule", "Des tubes sur l'épaule, un bénévole avance sur le sable"],
  ["2022", "appel-2022/appel-2022-20-equipe-tube", "L'équipe réunie autour d'un tube"],
  ["2022", "appel-2022/appel-2022-15-camion-gants", "Du haut du camion, un bénévole fait descendre un tube"],
  ["2022", "appel-2022/appel-2022-16-marche-bache", "Un bénévole marche pieds nus sur la bâche"],
  ["2022", "appel-2022/appel-2022-18-tube-leve", "Un bénévole lève un tube d'une main"],
  ["2022", "appel-2022/appel-2022-17-vers-le-chantier", "Deux bénévoles marchent vers le chantier"],
  ["2022", "appel-2022/appel-2022-12-discussion", "Deux bénévoles discutent, casquette sur la tête"]
];

const $ = s => document.querySelector(s);
const mosaique = $("#mosaique"), dlg = $("#visionneuse"), piste = $(".piste");
const calme = matchMedia("(prefers-reduced-motion: reduce)");
const PAS = 20;
let liste = MEDIAS, montres = 0, courant = -1;

const mini = f => `../assets/photos/mini/${f.split("/").pop()}.jpg`;
const grande = ([g, f]) => g === "video" ? `../assets/videos/${f}.jpg` : `../assets/photos/${f}.jpg`;

/* Mosaïque : la suite se charge en approchant du bas */
function lot() {
  const debut = montres;
  montres = Math.min(liste.length, debut + PAS);
  mosaique.insertAdjacentHTML("beforeend", liste.slice(debut, montres).map((m, k) => {
    const n = debut + k, vedette = n % 11 === 0 && liste.length > 6;
    return `<button type="button" data-n="${n}" class="${vedette ? "grande" : ""}${m[0] === "video" ? " film" : ""}" aria-label="${m[0] === "video" ? "Vidéo" : "Photo"} : ${m[2]}"><img src="${vedette ? grande(m) : mini(m[1])}" alt="" loading="lazy" decoding="async"></button>`;
  }).join(""));
}
const guetteur = new IntersectionObserver(e => {
  if (!e[0].isIntersecting || montres >= liste.length) return;
  lot();
  guetteur.unobserve($("#suite")); guetteur.observe($("#suite"));
}, {rootMargin: "900px"});

function filtrer(i) {
  liste = MEDIAS.filter(m => FILTRES[i][1](m[0]));
  montres = 0; mosaique.innerHTML = ""; lot();
  document.querySelectorAll("#filtres button").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  $("#compte").textContent = `${liste.length} ${i === 4 ? "vidéos" : "photos et vidéos".slice(0, i ? 6 : undefined)}`;
}
$("#filtres").innerHTML = FILTRES.map(([nom]) => `<button type="button">${nom}</button>`).join("");
$("#filtres").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  filtrer([...b.parentElement.children].indexOf(b));
  b.scrollIntoView({inline: "center", block: "nearest"});
});

/* Visionneuse : une vue par média, seules la vue courante et ses voisines sont chargées */
function charger(n) {
  const vue = piste.children[n];
  if (!vue || vue.firstChild) return;
  const m = liste[n];
  vue.innerHTML = m[0] === "video"
    ? `<video src="../assets/videos/${m[1]}.mp4" poster="${grande(m)}" controls muted playsinline loop preload="none" aria-label="${m[2]}"></video>`
    : `<img src="${grande(m)}" alt="${m[2]}" decoding="async" draggable="false">`;
}
function afficher(n) {
  if (n === courant || !liste[n]) return;
  courant = n;
  [n, n + 1, n - 1].forEach(charger);
  piste.querySelectorAll("video").forEach(v => v.closest(".vue") === piste.children[n] ? !calme.matches && v.play().catch(() => {}) : v.pause());
  $("#rang").textContent = `${n + 1} / ${liste.length}`;
  $("#credit").innerHTML = (liste[n][3] ? `<b>${liste[n][3]}</b><br>` : "") + GROUPES[liste[n][0]];
  $("#prec").disabled = n === 0; $("#suiv").disabled = n === liste.length - 1;
}
const aller = (n, doux = true) => piste.scrollTo({left: n * piste.clientWidth, behavior: doux && !calme.matches ? "smooth" : "instant"});
piste.addEventListener("scroll", () => { if (dlg.open) afficher(Math.round(piste.scrollLeft / piste.clientWidth)); }, {passive: true});
addEventListener("resize", () => { if (dlg.open) aller(courant, false); });

mosaique.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  piste.innerHTML = '<div class="vue"></div>'.repeat(liste.length);
  courant = -1;
  dlg.showModal();
  document.documentElement.style.overflow = "hidden";
  history.pushState({photo: true}, "");
  aller(+b.dataset.n, false); afficher(+b.dataset.n);
});
/* Le bouton Retour du téléphone ferme la photo, sans quitter la galerie */
const fermer = () => history.state?.photo ? history.back() : dlg.close();
addEventListener("popstate", () => { if (dlg.open) dlg.close(); });
dlg.addEventListener("cancel", e => { e.preventDefault(); fermer(); });
dlg.addEventListener("close", () => {
  document.documentElement.style.overflow = "";
  piste.innerHTML = "";
  while (montres <= courant) lot();
  mosaique.querySelector(`[data-n="${courant}"]`)?.focus();
});
$("#fermer").addEventListener("click", fermer);
$("#prec").addEventListener("click", () => aller(courant - 1));
$("#suiv").addEventListener("click", () => aller(courant + 1));
dlg.addEventListener("keydown", e => {
  if (e.target.tagName === "VIDEO") return;
  if (e.key === "ArrowLeft") { e.preventDefault(); aller(Math.max(0, courant - 1)); }
  if (e.key === "ArrowRight") { e.preventDefault(); aller(Math.min(liste.length - 1, courant + 1)); }
});
/* Glisser vers le bas pour fermer */
let x0 = 0, y0 = 0;
piste.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : NaN; y0 = e.touches[0].clientY; }, {passive: true});
piste.addEventListener("touchend", e => {
  const dx = Math.abs(e.changedTouches[0].clientX - x0), dy = e.changedTouches[0].clientY - y0;
  if (dy > 90 && dy > dx * 1.5 && (window.visualViewport?.scale ?? 1) < 1.05) fermer();
}, {passive: true});

filtrer(0);
guetteur.observe($("#suite"));
