/* =====================================================================
   CONFIGURATION DU SITE ASKGL – GROUPE BÂCHES
   C'est le seul fichier à modifier pour mettre à jour le contenu :
   date de l'Appel, contacts, avancement du chantier, journal, photos, parrainage.
   Les valeurs marquées « exemple: true » sont fictives : passez-les à false une fois remplacées.
   ===================================================================== */
const CONFIG = {
  // Date et heure du début du prochain Appel (format "2027-01-20T08:00"), ou null si non annoncée
  prochainAppel: null,
  editionAppel: "147ᵉ édition",

  // Numéro WhatsApp du bureau, format international sans + ni espaces (ex. "221770000000")
  whatsapp: "",

  contact: {
    telephone: "", email: "", adresse: "", facebook: "https://www.facebook.com/p/Groupe-B%C3%A2che-Askgl-Senegal-100066472451748/"
  },

  // Avancement du chantier (0 à 100). exemple:true affiche le badge « Valeurs d'exemple »
  avancement: {
    exemple: true, miseAJour: "à renseigner",
    sites: [
      { nom: "Yoff Diamalaye", pct: 80, etat: "Chapiteau principal dressé" },
      { nom: "Cambérène", pct: 45, etat: "Tubes plantés" },
      { nom: "Ngor", pct: 20, etat: "Livraison du matériel" }
    ]
  },

  // Journal du chantier (le plus récent en premier)
  journal: [
    { date: "Mai 2026", titre: "Tabaski", texte: "Le Groupe Bâches offre un mouton au Khalife Général des Layènes." },
    { date: "Janvier 2026", titre: "146ᵉ Appel", texte: "Chapiteau principal de 3 000 m² à Yoff et structures annexes à Ngor." },
    { date: "Février 2023", titre: "Taaral Jamalahi", texte: "Présentation du projet d'équipement moderne de Diamalaye." },
    { date: "Février 2022", titre: "Début du chantier", texte: "Les travaux du 142ᵉ Appel démarrent à Diamalaye." }
  ],

  // Lieux de la carte : type "site" (Appel) ou "cellule"
  lieux: [
    { id: "ngor", nom: "Ngor", type: "site", x: 82, y: 180, lx: 70, ly: 222, texte: "Site de l'Appel. Structures annexes installées par nos équipes." },
    { id: "yoff", nom: "Yoff Diamalaye", type: "site", x: 185, y: 150, lx: 165, ly: 124, texte: "Site principal : chapiteau de 3 000 m² en 2026 et cœur du projet Taaral Jamalahi." },
    { id: "camberene", nom: "Cambérène", type: "site", x: 300, y: 143, lx: 318, ly: 182, texte: "Site de l'Appel, où débutent les cérémonies." },
    { id: "malika", nom: "Malika", type: "cellule", x: 560, y: 152, texte: "Cellule locale du Groupe Bâches." },
    { id: "rufisque", nom: "Rufisque", type: "cellule", x: 560, y: 330, lx: 640, ly: 322, texte: "Cellule locale du Groupe Bâches." }
  ],

  cellules: ["Rufisque", "Malika"],

  // Photos : src = chemin de l'image (ex. "photos/montage-01.jpg"). Vide = vignette provisoire.
  // taille : "grand", "large" ou "" ; categorie : Montage, Cérémonie, Équipes, Archives
  photos: [
    { src: "", legende: "Pose du premier tube à Diamalaye", categorie: "Montage", taille: "grand" },
    { src: "", legende: "Les équipes tendent la toile du chapiteau", categorie: "Montage", taille: "" },
    { src: "", legende: "Fidèles sous le chapiteau, matin de l'Appel", categorie: "Cérémonie", taille: "" },
    { src: "", legende: "Le service de restauration au travail", categorie: "Équipes", taille: "large" },
    { src: "", legende: "Centenaire de l'Appel, 1981", categorie: "Archives", taille: "" },
    { src: "", legende: "Structures annexes à Ngor", categorie: "Montage", taille: "" },
    { src: "", legende: "Photo de groupe des bénévoles", categorie: "Équipes", taille: "large" },
    { src: "", legende: "Cérémonie à Cambérène", categorie: "Cérémonie", taille: "large" },
    { src: "", legende: "Archives : le chantier dans les années 1990", categorie: "Archives", taille: "large" }
  ],

  // Projet Taaral Jamalahi
  objectif: { exemple: true, collecte: 0, cible: 0, unite: "FCFA" },

  // Éléments à parrainer (prix en FCFA). exemple:true affiche le badge « Prix d'exemple »
  parrainage: {
    exemple: true,
    elements: [
      { id: "tube", nom: "Un tube métallique", prix: 15000 },
      { id: "bache", nom: "Un mètre carré de bâche", prix: 5000 },
      { id: "corde", nom: "Un lot de cordages", prix: 10000 },
      { id: "repas", nom: "Les repas d'une équipe pour une journée", prix: 25000 }
    ]
  }
};
