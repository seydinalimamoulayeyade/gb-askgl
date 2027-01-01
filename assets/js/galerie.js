/* Galerie : des albums, une grille de photos entières et une visionneuse plein écran.
   Ajouter une photo : une ligne [album, fichier dans assets/photos sans .jpg, description lue par les lecteurs d'écran, nom à afficher (facultatif)]
   et sa miniature entière (600 px de large) dans assets/photos/mini.
   Adresses : galerie.html#yoff ouvre l'album, galerie.html#yoff-147-23 ouvre la photo. */
/* format = largeur / hauteur des photos de l'album ; couverture = nom d'une miniature */
const ALBUMS = [
  {id: "yoff", nom: "Yoff", sous: "147ᵉ Appel", credit: "Layene Digital", format: .8, couverture: "yoff-147-23"},
  {id: "camberene", nom: "Cambérène", sous: "147ᵉ Appel", credit: "Layene Digital", format: .976, couverture: "appel-2026-10-benevoles-tubes"},
  {id: "yoff-2023", nom: "Yoff 2023", sous: "", credit: "Diamalahi Events", format: 1, couverture: "appel-2023-21-vue-aerienne"},
  {id: "ngor-2023", nom: "Ngor 2023", sous: "", credit: "Diamalahi Events", format: 1, couverture: "appel-2023-03-bache-tiree"},
  {id: "yoff-2022", nom: "Yoff 2022", sous: "142ᵉ Appel", credit: "Layene Digital", format: .8, couverture: "appel-2022-13-tubes-coupole"},
  {id: "ngor-2022", nom: "Ngor 2022", sous: "142ᵉ Appel", credit: "Layene Digital", format: .8, couverture: "appel-2022-39-ngor-chapeau"},
  {id: "video", nom: "Filmé par l'équipe", sous: "", credit: "Groupe Bâche", format: .5625, couverture: "chantier-piquets-arbres"}
];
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
  ["yoff-2023", "appel-2023/appel-2023-21-vue-aerienne", "Vue du ciel : les tubes plantés devant le mausolée, à Yoff, et les bâches bleues au sol"],
  ["yoff-2023", "appel-2023/appel-2023-22-poutre-echelles", "Sur deux échelles, des bénévoles mettent un long tube en place"],
  ["yoff-2023", "appel-2023/appel-2023-23-maillot-26", "De dos, mains croisées sur un chapelet, un homme regarde le montage"],
  ["yoff-2023", "appel-2023/appel-2023-24-cordage-coupole", "Trois bénévoles attachent un tube en hauteur, devant la coupole verte"],
  ["yoff-2023", "appel-2023/appel-2023-25-marche-tubes", "Un bénévole avance entre les tubes, un tasseau à la main"],
  ["yoff-2023", "appel-2023/appel-2023-26-noeud-a-deux", "À deux sur l'échelle, ils nouent une corde"],
  ["yoff-2023", "appel-2023/appel-2023-27-trois-echelles", "Trois bénévoles sur leurs échelles, le long de la charpente"],
  ["yoff-2023", "appel-2023/appel-2023-28-main-levee", "En haut de la charpente, un bénévole lève la main"],
  ["yoff-2023", "appel-2023/appel-2023-29-deux-echelles", "Chacun sur son échelle, ils attachent les deux bouts d'un tube"],
  ["yoff-2023", "appel-2023/appel-2023-30-coup-de-main", "Du haut de l'échelle, un bénévole attache le tube qu'un autre lui tend"],
  ["yoff-2023", "appel-2023/appel-2023-31-chapeau-treillis", "Assis en haut de l'échelle, un bénévole noue une corde"],
  ["yoff-2023", "appel-2023/appel-2023-32-chapelets", "Deux chapelets, tenus à la main"],
  ["yoff-2023", "appel-2023/appel-2023-33-regard", "Bras croisés, chapelet au cou, un homme observe le chantier"],
  ["yoff-2023", "appel-2023/appel-2023-34-priere-sable", "Un bénévole en prière sur le sable"],
  ["yoff-2023", "appel-2023/appel-2023-35-priere-profil", "Un bénévole assis en prière, au pied des tubes"],
  ["ngor-2023", "appel-2023/appel-2023-03-bache-tiree", "Tirer la bâche à plusieurs"],
  ["ngor-2023", "appel-2023/appel-2023-12-cordeau", "Guider l'alignement au cordeau"],
  ["ngor-2023", "appel-2023/appel-2023-07-eau-pied-tube", "De l'eau pour tasser le sable au pied d'un tube"],
  ["ngor-2023", "appel-2023/appel-2023-15-sourire-tubes", "Le sourire, des tubes à la main"],
  ["ngor-2023", "appel-2023/appel-2023-16-equilibre-charpente", "En équilibre sur la charpente"],
  ["ngor-2023", "appel-2023/appel-2023-04-ancien-masse", "Un ancien, masse à la main"],
  ["ngor-2023", "appel-2023/appel-2023-02-masse-bache-bleue", "Enfoncer les piquets sur la bâche"],
  ["ngor-2023", "appel-2023/appel-2023-18-visite-1", "Le Général Baye Ndjine Thiaw Laye, Responsable moral, arrive sur le chantier", "Général Baye Ndjine Thiaw Laye, Responsable moral"],
  ["ngor-2023", "appel-2023/appel-2023-05-charpente-adulte-enfant", "Un adulte et un enfant attachent la charpente"],
  ["ngor-2023", "appel-2023/appel-2023-08-masse-tube", "Enfoncer un tube à la masse"],
  ["ngor-2023", "appel-2023/appel-2023-09-consignes", "Donner les consignes"],
  ["ngor-2023", "appel-2023/appel-2023-13-echelle-cordages", "Sur l'échelle, les cordages en bandoulière"],
  ["ngor-2023", "appel-2023/appel-2023-19-visite-2", "Les bénévoles saluent le Général Baye Ndjine Thiaw Laye", "Général Baye Ndjine Thiaw Laye, Responsable moral"],
  ["ngor-2023", "appel-2023/appel-2023-06-masse-genou", "Un coup de masse, genou au sol"],
  ["ngor-2023", "appel-2023/appel-2023-11-transport-tubes", "Transporter les tubes"],
  ["ngor-2023", "appel-2023/appel-2023-01-consignes-charpente", "Diriger le montage de la charpente"],
  ["ngor-2023", "appel-2023/appel-2023-17-meuleuse", "Découper les tubes"],
  ["ngor-2023", "appel-2023/appel-2023-14-entre-les-tubes", "Entre les tubes plantés"],
  ["ngor-2023", "appel-2023/appel-2023-10-masse-agenouille", "Coup de masse, à genoux"],
  ["ngor-2023", "appel-2023/appel-2023-20-visite-3", "Le Général Baye Ndjine Thiaw Laye entouré des bénévoles", "Général Baye Ndjine Thiaw Laye, Responsable moral"],
  ["yoff-2022", "appel-2022/appel-2022-13-tubes-coupole", "L'équipe trie les tubes devant la coupole"],
  ["yoff-2022", "appel-2022/appel-2022-21-yoff-masse-enfant", "La masse levée, sous le regard d'un enfant"],
  ["yoff-2022", "appel-2022/appel-2022-04-masse-ocean", "La masse face à l'océan"],
  ["yoff-2022", "appel-2022/appel-2022-22-yoff-sourire-tube", "Un sourire derrière le tube"],
  ["yoff-2022", "appel-2022/appel-2022-05-tubes-ocean", "Les tubes arrivent sur le site"],
  ["yoff-2022", "appel-2022/appel-2022-23-yoff-chapeaux", "Deux chapeaux penchés sur le tube que la masse enfonce"],
  ["yoff-2022", "appel-2022/appel-2022-07-equipe-cordeau", "Aligner les tubes au cordeau"],
  ["yoff-2022", "appel-2022/appel-2022-24-yoff-masse-ciel", "La masse haut dans le ciel, un enfant à ses côtés"],
  ["yoff-2022", "appel-2022/appel-2022-09-cordages", "Préparer les cordages"],
  ["yoff-2022", "appel-2022/appel-2022-25-yoff-enfants-sable", "Assis dans le sable, trois enfants regardent le chantier"],
  ["yoff-2022", "appel-2022/appel-2022-02-bache-bleue", "La bâche se déploie"],
  ["yoff-2022", "appel-2022/appel-2022-26-yoff-bache-ocean", "Devant l'océan, un bénévole tend la bâche"],
  ["yoff-2022", "appel-2022/appel-2022-01-corde-pilier", "Nouer la corde au pilier"],
  ["yoff-2022", "appel-2022/appel-2022-27-yoff-masse-equipe", "La masse s'abat, l'équipe autour"],
  ["yoff-2022", "appel-2022/appel-2022-03-equipe-masse", "Le travail d'équipe"],
  ["yoff-2022", "appel-2022/appel-2022-28-yoff-cordeau-tendu", "L'équipe tend le cordeau"],
  ["yoff-2022", "appel-2022/appel-2022-06-alignement", "Tenir le tube bien droit"],
  ["yoff-2022", "appel-2022/appel-2022-29-yoff-doigt-pointe", "Assis dans le sable, un bénévole montre la ligne"],
  ["yoff-2022", "appel-2022/appel-2022-19-course-masse", "Masse à la main, un bénévole s'élance"],
  ["yoff-2022", "appel-2022/appel-2022-30-yoff-gants-jaunes", "Gants jaunes, un bénévole tire la bâche"],
  ["yoff-2022", "appel-2022/appel-2022-14-tubes-epaule", "Des tubes sur l'épaule, un bénévole avance sur le sable"],
  ["yoff-2022", "appel-2022/appel-2022-31-yoff-consigne", "On tire la bâche, un bénévole montre la direction"],
  ["yoff-2022", "appel-2022/appel-2022-20-equipe-tube", "L'équipe réunie autour d'un tube"],
  ["yoff-2022", "appel-2022/appel-2022-32-yoff-bob-masse", "Un bénévole au bob ajuste son coup de masse"],
  ["yoff-2022", "appel-2022/appel-2022-16-marche-bache", "Un bénévole marche pieds nus sur la bâche"],
  ["yoff-2022", "appel-2022/appel-2022-33-yoff-bidon", "De l'eau pour tasser le sable autour du piquet"],
  ["yoff-2022", "appel-2022/appel-2022-17-vers-le-chantier", "Deux bénévoles marchent vers le chantier"],
  ["yoff-2022", "appel-2022/appel-2022-34-yoff-piquet", "Un coup de masse, des regards attentifs"],
  ["yoff-2022", "appel-2022/appel-2022-12-discussion", "Deux bénévoles discutent, casquette sur la tête"],
  ["yoff-2022", "appel-2022/appel-2022-35-yoff-genoux", "À genoux, un bénévole tient le piquet"],
  ["yoff-2022", "appel-2022/appel-2022-36-yoff-bord-bache", "À genoux dans le sable, un bénévole ajuste la bâche"],
  ["yoff-2022", "appel-2022/appel-2022-37-yoff-bras-tendu", "Bras tendu, un bénévole guide l'alignement"],
  ["yoff-2022", "appel-2022/appel-2022-38-yoff-bob-tube", "Un bénévole au bob, un tube sur l'épaule"],
  ["ngor-2022", "appel-2022/appel-2022-39-ngor-chapeau", "Les bras levés, un bénévole reçoit un tube du haut du camion"],
  ["ngor-2022", "appel-2022/appel-2022-40-ngor-course", "Ils courent en sortant les tubes du hangar"],
  ["ngor-2022", "appel-2022/appel-2022-41-ngor-rire", "Un grand sourire, un tube sur l'épaule"],
  ["ngor-2022", "appel-2022/appel-2022-11-sourire-camion", "Près du camion, un bénévole souriant soutient un tube"],
  ["ngor-2022", "appel-2022/appel-2022-42-ngor-lunettes", "Un bénévole à lunettes, souriant, tient un tube"],
  ["ngor-2022", "appel-2022/appel-2022-43-ngor-bord-camion", "Assis au bord du camion, un bénévole lève un tube"],
  ["ngor-2022", "appel-2022/appel-2022-44-ngor-a-deux", "À deux, ils portent un tube le long du camion"],
  ["ngor-2022", "appel-2022/appel-2022-15-camion-gants", "Du haut du camion, un bénévole fait descendre un tube"],
  ["ngor-2022", "appel-2022/appel-2022-18-tube-leve", "Un bénévole lève un tube d'une main"],
  ["ngor-2022", "appel-2022/appel-2022-45-ngor-pied-camion", "Deux bénévoles reçoivent les tubes au pied du camion"],
  ["ngor-2022", "appel-2022/appel-2022-46-ngor-veste", "Un tube sur l'épaule, un bénévole sourit"],
  ["ngor-2022", "appel-2022/appel-2022-47-ngor-bras-leves", "À deux pour attraper un tube"],
  ["ngor-2022", "appel-2022/appel-2022-48-ngor-passage", "Un tube sur l'épaule, un bénévole passe devant le camion"],
  ["ngor-2022", "appel-2022/appel-2022-49-ngor-appel", "Deux tubes sur l'épaule, un bénévole appelle les autres"],
  ["ngor-2022", "appel-2022/appel-2022-50-ngor-rouge", "Un bénévole en rouge porte un tube, un autre filme"],
  ["ngor-2022", "appel-2022/appel-2022-51-ngor-gants-orange", "Gants orange, un bénévole soutient un tube"],
  ["ngor-2022", "appel-2022/appel-2022-52-ngor-cour", "Un bénévole traverse la cour, un tube sur l'épaule"],
  ["ngor-2022", "appel-2022/appel-2022-10-dechargement", "Décharger les tubes"],
  ["video", "chantier-bache-charpente", "La bâche se déploie sur la charpente"],
  ["video", "chantier-piquets-arbres", "Enfoncer les piquets"],
  ["video", "chantier-piquets-soleil", "Coup après coup"],
  ["video", "chantier/chantier-silhouette-crepuscule", "Sur la charpente, au coucher du soleil"]
];

const $ = s => document.querySelector(s);
const mosaique = $("#mosaique"), dlg = $("#visionneuse"), piste = $(".piste");
const calme = matchMedia("(prefers-reduced-motion: reduce)");
const PAS = 20;
let album = null, liste = [], montres = 0, courant = -1, defilement = 0, depuisAlbums = false;

const nomDe = m => m[1].split("/").pop();
const film = m => m[0] === "video" && !m[1].includes("/");
const mini = n => `../assets/photos/mini/${n}.jpg`;
const grande = m => film(m) ? `../assets/videos/${m[1]}.jpg` : `../assets/photos/${m[1]}.jpg`;
const combien = l => {
  const v = l.filter(film).length, p = l.length - v;
  return [v && `${v} vidéo${v > 1 ? "s" : ""}`, p && `${p} photo${p > 1 ? "s" : ""}`].filter(Boolean).join(", ");
};

/* Albums */
$("#albums").innerHTML = ALBUMS.map(a => `<a href="#${a.id}" style="--f:${a.format}"><img src="${mini(a.couverture)}" alt="" decoding="async"><b>${a.nom}</b><span>${[a.sous, combien(MEDIAS.filter(m => m[0] === a.id))].filter(Boolean).join("<br>")}</span></a>`).join("");

function montrerAlbums() {
  album = null;
  mosaique.innerHTML = ""; liste = []; montres = 0;
  $("#albums").hidden = false; $("#retour").hidden = true;
  $("#titre").textContent = "Le chantier en images";
  $("#sous-titre").textContent = "Le 147ᵉ Appel se prépare à Yoff et Cambérène. Choisissez un album.";
  scrollTo({top: defilement, behavior: "instant"});
}
function montrerAlbum(a, focus) {
  if (!album) defilement = scrollY;
  album = a;
  liste = MEDIAS.filter(m => m[0] === a.id);
  montres = 0; mosaique.innerHTML = ""; mosaique.style.setProperty("--f", a.format); lot();
  $("#albums").hidden = true; $("#retour").hidden = false;
  $("#titre").textContent = a.nom;
  $("#sous-titre").textContent = [a.sous, combien(liste), a.credit].filter(Boolean).join(" · ");
  scrollTo({top: 0, behavior: "instant"});
  if (focus) $("#titre").focus({preventScroll: true});
}
/* L'adresse décide de ce qui est affiché : le bouton Retour du téléphone marche partout */
function suivreAdresse(premiere) {
  const h = decodeURIComponent(location.hash.slice(1)), photo = MEDIAS.find(m => nomDe(m) === h);
  const a = ALBUMS.find(x => x.id === (photo ? photo[0] : h));
  if (h && !a && !premiere) return;
  if (!photo && dlg.open) dlg.close();
  if (!a) { if (album || premiere) montrerAlbums(); return; }
  if (album !== a) { depuisAlbums = !premiere && !album; montrerAlbum(a, !premiere && !photo); }
  if (photo && !dlg.open) ouvrir(liste.indexOf(photo));
}

/* Mosaïque : la suite se charge en approchant du bas */
function lot() {
  const debut = montres;
  montres = Math.min(liste.length, debut + PAS);
  mosaique.insertAdjacentHTML("beforeend", liste.slice(debut, montres).map((m, k) =>
    `<button type="button" data-n="${debut + k}"${film(m) ? ' class="film"' : ""} aria-label="${film(m) ? "Vidéo" : "Photo"} : ${m[2]}"><img src="${mini(nomDe(m))}" alt="" loading="lazy" decoding="async"></button>`).join(""));
}
const guetteur = new IntersectionObserver(e => {
  if (!e[0].isIntersecting || montres >= liste.length) return;
  lot();
  guetteur.unobserve($("#suite")); guetteur.observe($("#suite"));
}, {rootMargin: "900px"});

$("#retour").addEventListener("click", () => {
  if (depuisAlbums) history.back();
  else { history.pushState(null, "", location.pathname); montrerAlbums(); }
});

/* Visionneuse : une vue par média, seules la vue courante et ses voisines sont chargées */
function charger(n) {
  const vue = piste.children[n];
  if (!vue || vue.firstChild) return;
  const m = liste[n];
  vue.innerHTML = film(m)
    ? `<video src="../assets/videos/${m[1]}.mp4" poster="${grande(m)}" controls muted playsinline loop preload="none" aria-label="${m[2]}"></video>`
    : `<img src="${grande(m)}" alt="${m[2]}" decoding="async" draggable="false">`;
}
function afficher(n) {
  if (n === courant || !liste[n]) return;
  courant = n;
  [n, n + 1, n - 1].forEach(charger);
  piste.querySelectorAll("video").forEach(v => v.closest(".vue") === piste.children[n] ? !calme.matches && v.play().catch(() => {}) : v.pause());
  $("#rang").textContent = `${n + 1} / ${liste.length}`;
  $("#credit").innerHTML = (liste[n][3] ? `<b>${liste[n][3]}</b><br>` : "") + [album.nom, album.sous, album.credit].filter(Boolean).join(" · ");
  history.replaceState(history.state, "", `#${nomDe(liste[n])}`);
  preparerPartage(liste[n]);
  $("#prec").disabled = n === 0; $("#suiv").disabled = n === liste.length - 1;
}
const aller = (n, doux = true) => piste.scrollTo({left: n * piste.clientWidth, behavior: doux && !calme.matches ? "smooth" : "instant"});
piste.addEventListener("scroll", () => { if (dlg.open) afficher(Math.round(piste.scrollLeft / piste.clientWidth)); }, {passive: true});
addEventListener("resize", () => { if (dlg.open) aller(courant, false); });

function ouvrir(n) {
  piste.innerHTML = '<div class="vue"></div>'.repeat(liste.length);
  courant = -1;
  dlg.showModal();
  document.documentElement.style.overflow = "hidden";
  aller(n, false); afficher(n);
}
mosaique.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  history.pushState({photo: true}, "", `#${nomDe(liste[+b.dataset.n])}`);
  ouvrir(+b.dataset.n);
});

/* Partager : la photo elle-même si le téléphone le permet, sinon un lien WhatsApp qui l'ouvre */
let fichier = null;
async function preparerPartage(m) {
  fichier = null;
  if (film(m) || !navigator.canShare) return;
  try {
    const b = await (await fetch(grande(m))).blob(), f = new File([b], `${nomDe(m)}.jpg`, {type: "image/jpeg"});
    if (liste[courant] === m && navigator.canShare({files: [f]})) fichier = f;
  } catch { /* le lien suffira */ }
}
$("#partager").addEventListener("click", async () => {
  const text = `Le Groupe Bâche au travail : ${[album.nom, album.sous].filter(Boolean).join(", ")}. ${film(liste[courant]) ? "Vidéo" : "Photo"} : ${album.credit}.`, url = location.href;
  if (!navigator.share) { open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener"); return; }
  try {
    await navigator.share(fichier ? {files: [fichier], text: `${text} ${url}`} : {text, url});
  } catch { /* partage annulé */ }
});

/* Le bouton Retour du téléphone ferme la photo, sans quitter l'album */
const fermer = () => {
  if (history.state?.photo) { history.back(); return; }
  history.replaceState(null, "", `#${album.id}`);
  dlg.close();
};
addEventListener("popstate", () => suivreAdresse(false));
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

suivreAdresse(true);
guetteur.observe($("#suite"));
