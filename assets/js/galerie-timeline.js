/**
 * Galerie GB-ASKGL : Timeline des Appels
 * Structure chronologique avec contexte pour chaque Appel
 */

/* [type, chemin, légende, catégorie, source, année] */
const MEDIAS_DATA = [
  // 147ᵉ Appel 2026 - Cambérène
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-01-masse-tube-agenouille.jpg", legende: "Enfoncer un tube à la masse, à genoux", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-02-transport-tubes-equipe.jpg", legende: "L'équipe transporte les tubes", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-03-cordeau-alignement.jpg", legende: "Vérifier l'alignement au cordeau", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-04-bache-verte-etendue.jpg", legende: "La bâche verte étendue sur le site", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-05-preparation-charpente.jpg", legende: "Préparer la charpente métallique", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-06-tubes-assembles.jpg", legende: "Les tubes assemblés", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-07-equipe-coordination.jpg", legende: "Coordonner l'équipe", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-08-montage-structure.jpg", legende: "Monter la structure métallique", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-09-fixation-cordages.jpg", legende: "Fixer les cordages", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-10-benevoles-tubes.jpg", legende: "Les bénévoles manipulent les tubes", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-11-charpente-progression.jpg", legende: "La charpente prend forme", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-12-travail-equipe.jpg", legende: "Le travail d'équipe à Cambérène", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-13-installation-piliers.jpg", legende: "Installer les piliers", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-14-cordage-fixation.jpg", legende: "Fixer les cordages aux piliers", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-15-structure-metal.jpg", legende: "La structure métallique s'élève", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-16-organisation-chantier.jpg", legende: "Organiser le chantier", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-17-benevoles-action.jpg", legende: "Les bénévoles en action", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-18-montage-tente.jpg", legende: "Montage de la tente", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-19-assemblage-structure.jpg", legende: "Assembler la structure", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-20-preparation-site.jpg", legende: "Préparer le site", cat: "montage", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-21-equipe-benevoles.jpg", legende: "L'équipe de bénévoles", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-22-construction-avancee.jpg", legende: "Seydina Issa Thiaw Laye, coordonnateur général de l'Appel, sur le chantier", cat: "visites", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-23-chantier-activite.jpg", legende: "Le coordonnateur général échange avec les bénévoles", cat: "visites", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-24-installation-baches.jpg", legende: "Seydina Issa Thiaw Laye entouré des bénévoles", cat: "visites", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-25-travaux-progression.jpg", legende: "Le coordonnateur général s'adresse aux équipes", cat: "visites", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-26-coordination-equipe.jpg", legende: "Coordination de l'équipe", cat: "equipes", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  { type: "photo", src: "../assets/photos/appel-2026/appel-2026-27-chantier-vue-ensemble.jpg", legende: "Visite du coordonnateur général sur le chantier", cat: "visites", source: "Appel 2026, Layene Digital", appel: 147, annee: 2026 },
  
  // 146ᵉ Appel 2023
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-03-bache-tiree.jpg", legende: "Tirer la bâche à plusieurs", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "video", src: "../assets/videos/chantier-bache-charpente", legende: "La bâche se déploie sur la charpente", cat: "videos", source: "Groupe Bâche", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-12-cordeau.jpg", legende: "Guider l'alignement au cordeau", cat: "equipes", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-07-eau-pied-tube.jpg", legende: "De l'eau pour tasser le sable au pied d'un tube", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-15-sourire-tubes.jpg", legende: "Le sourire, des tubes à la main", cat: "equipes", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-16-equilibre-charpente.jpg", legende: "En équilibre sur la charpente", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "video", src: "../assets/videos/chantier-piquets-arbres", legende: "Enfoncer les piquets", cat: "videos", source: "Groupe Bâche", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-04-ancien-masse.jpg", legende: "Un ancien, masse à la main", cat: "equipes", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-02-masse-bache-bleue.jpg", legende: "Enfoncer les piquets sur la bâche", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-18-visite-1.jpg", legende: "Le Général Baye Ndjine Thiaw Laye, Responsable moral, arrive sur le chantier", cat: "visites", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-05-charpente-adulte-enfant.jpg", legende: "Un adulte et un enfant attachent la charpente", cat: "equipes", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-08-masse-tube.jpg", legende: "Enfoncer un tube à la masse", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-09-consignes.jpg", legende: "Donner les consignes", cat: "equipes", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-13-echelle-cordages.jpg", legende: "Sur l'échelle, les cordages en bandoulière", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-19-visite-2.jpg", legende: "Les bénévoles saluent le Général Baye Ndjine Thiaw Laye", cat: "visites", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-06-masse-genou.jpg", legende: "Un coup de masse, genou au sol", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-11-transport-tubes.jpg", legende: "Transporter les tubes", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "video", src: "../assets/videos/chantier-piquets-soleil", legende: "Coup après coup", cat: "videos", source: "Groupe Bâche", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-01-consignes-charpente.jpg", legende: "Diriger le montage de la charpente", cat: "equipes", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-17-meuleuse.jpg", legende: "Découper les tubes", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-14-entre-les-tubes.jpg", legende: "Entre les tubes plantés", cat: "equipes", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-10-masse-agenouille.jpg", legende: "Coup de masse, à genoux", cat: "montage", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  { type: "photo", src: "../assets/photos/appel-2023/appel-2023-20-visite-3.jpg", legende: "Le Général Baye Ndjine Thiaw Laye entouré des bénévoles", cat: "visites", source: "Appel 2023, Diamalahi Events", appel: 146, annee: 2023 },
  
  // 145ᵉ Appel 2022
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-04-masse-ocean.jpg", legende: "La masse face à l'océan", cat: "montage", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-05-tubes-ocean.jpg", legende: "Les tubes arrivent sur le site", cat: "montage", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-07-equipe-cordeau.jpg", legende: "Aligner les tubes au cordeau", cat: "equipes", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-09-cordages.jpg", legende: "Préparer les cordages", cat: "equipes", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/chantier/chantier-silhouette-crepuscule.jpg", legende: "Sur la charpente, au coucher du soleil", cat: "montage", source: "Groupe Bâche", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-02-bache-bleue.jpg", legende: "La bâche se déploie", cat: "montage", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-01-corde-pilier.jpg", legende: "Nouer la corde au pilier", cat: "montage", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-03-equipe-masse.jpg", legende: "Le travail d'équipe", cat: "equipes", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-06-alignement.jpg", legende: "Tenir le tube bien droit", cat: "montage", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
  { type: "photo", src: "../assets/photos/appel-2022/appel-2022-10-dechargement.jpg", legende: "Décharger les tubes", cat: "montage", source: "Appel 2022, Layene Digital", appel: 145, annee: 2022 },
];

let anneeFiltre = "tous";
let categorieFiltre = "tous";
let formatFiltre = "tous";
let listeComplete = [];

/* Affichage par lots : chaque lot est un bloc à part, les photos déjà vues ne bougent pas */
const PAS = 12;
let montres = 0;

function filtrerMedias() {
  let medias = MEDIAS_DATA;
  
  if (anneeFiltre !== "tous") {
    medias = medias.filter(m => m.annee === parseInt(anneeFiltre));
  }
  
  if (categorieFiltre !== "tous") {
    medias = medias.filter(m => m.cat === categorieFiltre);
  }
  
  if (formatFiltre !== "tous") {
    medias = medias.filter(m => m.type === formatFiltre);
  }
  
  return medias;
}

function fig(m, index) {
  const src = m.type === "video" ? m.src + ".jpg" : m.src;
  return `<figure><button type="button" data-n="${index}" aria-label="Agrandir : ${m.legende}">
    <img src="${src}" alt="${m.legende}" loading="lazy">${m.type === "video" ? '<span class="lecture">Vidéo</span>' : ""}</button>
    <figcaption>${m.legende}</figcaption></figure>`;
}

function afficherLot() {
  const debut = montres;
  montres = Math.min(listeComplete.length, debut + PAS);
  document.getElementById("timeline").insertAdjacentHTML("beforeend",
    `<div class="mur">${listeComplete.slice(debut, montres).map((m, k) => fig(m, debut + k)).join("")}</div>`);
  const reste = listeComplete.length - montres;
  const plus = document.getElementById("plus");
  plus.hidden = !reste;
  plus.textContent = `Voir ${Math.min(PAS, reste)} de plus`;
  return debut;
}

function rendreTimeline() {
  const medias = filtrerMedias();
  listeComplete = medias;
  
  document.getElementById("timeline").innerHTML = "";
  montres = 0;
  afficherLot();
  
  const total = medias.length;
  const photoCount = medias.filter(m => m.type === "photo").length;
  const videoCount = medias.filter(m => m.type === "video").length;
  
  // Mise à jour du compteur
  document.getElementById("compte-nombre").textContent = total;
  document.getElementById("compte-detail").textContent = total ? 
    `${photoCount} photo${photoCount > 1 ? 's' : ''} · ${videoCount} vidéo${videoCount > 1 ? 's' : ''}` : 
    "Aucun média pour cette sélection";
}

function initialiserFiltres() {
  // Chips années
  document.getElementById("filtres-annees").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    
    // Désactiver les autres chips du groupe
    chip.parentElement.querySelectorAll(".chip").forEach(c => { c.classList.remove("actif"); c.setAttribute("aria-pressed", "false"); });
    chip.classList.add("actif");
    chip.setAttribute("aria-pressed", "true");
    
    anneeFiltre = chip.dataset.annee;
    rendreTimeline();
  });
  
  // Chips catégories
  document.getElementById("filtres-categories").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    
    chip.parentElement.querySelectorAll(".chip").forEach(c => { c.classList.remove("actif"); c.setAttribute("aria-pressed", "false"); });
    chip.classList.add("actif");
    chip.setAttribute("aria-pressed", "true");
    
    categorieFiltre = chip.dataset.categorie;
    rendreTimeline();
  });
  
  // Boutons format
  document.querySelectorAll(".btn-format").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-format").forEach(b => { b.classList.remove("actif"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("actif");
      btn.setAttribute("aria-pressed", "true");
      
      formatFiltre = btn.dataset.format;
      rendreTimeline();
    });
  });
}

// Visionneuse
let indexCourant = 0;
const dlg = document.getElementById("visionneuse");

function montrer(n) {
  indexCourant = (n + listeComplete.length) % listeComplete.length;
  const m = listeComplete[indexCourant];
  const html = m.type === "video" ? 
    `<video src="${m.src}.mp4" poster="${m.src}.jpg" controls autoplay muted playsinline loop></video>` :
    `<img src="${m.src}" alt="${m.legende}">`;
  document.getElementById("media").innerHTML = html;
  document.getElementById("leg").textContent = m.legende;
  document.getElementById("src").textContent = `${m.source} (${indexCourant + 1}/${listeComplete.length})`;
}

document.getElementById("timeline").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  montrer(+b.dataset.n);
  dlg.showModal();
});

document.getElementById("prec").onclick = () => montrer(indexCourant - 1);
document.getElementById("suiv").onclick = () => montrer(indexCourant + 1);
document.getElementById("fermer").onclick = () => dlg.close();
dlg.addEventListener("close", () => document.getElementById("media").innerHTML = "");
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") montrer(indexCourant - 1);
  if (e.key === "ArrowRight") montrer(indexCourant + 1);
});

document.getElementById("plus").addEventListener("click", () => {
  const n = afficherLot();
  document.querySelector(`#timeline button[data-n="${n}"]`).focus({ preventScroll: true });
});

// Init
initialiserFiltres();
rendreTimeline();
