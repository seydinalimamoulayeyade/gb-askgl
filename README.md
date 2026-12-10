# ASKGL – Groupe Bâche : site vitrine

Site vitrine de l'**Association pour le Soutien au Khalife Général des Layènes (ASKGL)**, connue sous le nom de **Groupe Bâche** : les bénévoles qui dressent les tentes et chapiteaux de l'Appel de Seydina Limamou Lahi (PSL) à Yoff Diamalaye, Cambérène et Ngor depuis 1981, ainsi que ceux des Nianes, des programmes de Chant et de l'Appel de la Jeunesse.

> **Statut : maquettes à valider par le bureau.** Les textes, contacts et valeurs marquées « exemple » ou « à préciser » doivent être validés ou complétés avant la mise en ligne définitive.

**En ligne : https://seydinalimamoulayeyade.github.io/gb-askgl/** (GitHub Pages, publié depuis `main`).

## Les pages

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `maquettes/accueil-mixte.html` | Accroche vidéo, missions, chantier en direct, prochain rendez-vous, histoire, photos |
| L'association | `maquettes/association.html` | Responsable moral, bureau élu le 26/09/2026, commissions, cellules |
| L'Appel | `maquettes/appel.html` | Les trois sites, avancement, journal du chantier |
| Agenda | `maquettes/agenda.html` | Nianes, Chants et Appel de la Jeunesse de l'année |
| Galerie | `maquettes/galerie.html` | Photos et vidéos filtrables, visionneuse |
| Taaral Diamalahi | `maquettes/taaral.html` | Le projet et comment contribuer |
| Contact | `maquettes/contact.html` | Coordonnées du bureau, message WhatsApp, questions fréquentes |

La page « Nous rejoindre » est en pause, le temps de connaître le format d'adhésion : les boutons bénévoles mènent vers Contact.

Archives (non reliées au menu) : `accueil-a.html`, `accueil-b.html`, `v1-ocean.html`, `v2-toile.html`, `v3-modules.html`, `v4-page-unique.html`.

## Aperçu local

Le site est 100 % statique (HTML, CSS, JavaScript), sans dépendance ni compilation. Ouvrir `maquettes/accueil-mixte.html` dans un navigateur suffit. Pour tester comme en ligne :

```bash
# depuis le dossier parent du dépôt
python3 -m http.server 8000
# puis ouvrir http://localhost:8000/gb-askgl/
```

## Structure

```
index.html              Redirige vers maquettes/accueil-mixte.html
404.html                Page « introuvable » de GitHub Pages
maquettes/              Les pages (chacune contient ses styles)
assets/
  js/agenda.js          Événements de l'Agenda (voir ci-dessous)
  logo/                 Logos vectoriels SVG (complet / symbole ; vert, noir, blanc, or)
  photos/               appel-2022 (Layene Digital), appel-2023 (Diamalahi Events), chantier ; crédits dans CREDITS.md
  videos/               Vidéos du chantier (MP4) et leurs images d'aperçu
  favicon*, og-image.png  Icônes et image de partage (WhatsApp, Facebook)
  css/, js/app.js, js/config.js  Utilisés seulement par l'archive v4
brand/                  Kit logo : PNG haute définition, originaux, mode d'emploi
docs/arborescence.md    Plan du site et parcours
```

## Mettre à jour le contenu

| Quoi | Où |
|---|---|
| Agenda d'une nouvelle année | `assets/js/agenda.js` : changer `annee` et remplacer la liste `evenements` (`[date, type, intitulé, lieu, approximative]`, type `niane`, `chant` ou `appel`). L'accueil et l'Agenda se mettent à jour seuls |
| Numéro WhatsApp du bureau | `maquettes/contact.html` : `BUREAU_WHATSAPP = "221XXXXXXXXX"` ; puis les champs « à préciser » de la fiche du bureau |
| Numéros et coordonnées de contribution | `maquettes/taaral.html`, section « Contribuer » |
| Bureau, commissions, cellules | `maquettes/association.html` |
| Photos et vidéos de la Galerie | `maquettes/galerie.html`, tableau `MEDIAS` : `[type, chemin, légende, catégorie, source]` |

Pour tester l'Agenda à une autre date : `agenda.html?date=2027-01-15`.

### Ajouter des photos

1. Redimensionner à **1000 px** de large environ (JPG, 100 à 150 Ko).
2. Les déposer dans `assets/photos/<dossier>/` et compléter son `CREDITS.md` si elles viennent d'un tiers.
3. Ajouter une ligne au tableau `MEDIAS` de la Galerie.

N'utiliser que des photos dont l'association détient les droits ou que la communauté autorise, en créditant la source.

## Contributions

Chaque changement passe par une issue, puis une PR qui la ferme (`Closes #N`), de moins de 200 lignes.

## À valider ou compléter par le bureau

- Contact : téléphone et WhatsApp du bureau, e-mail, adresse
- Taaral Diamalahi : banque et titulaire du compte
- L'association : noms complets de Moussa (Culture) et de Mame Babacar (adjoint Finances), durée du mandat, liste des cellules et responsables (issue #20)
- Agenda : calendrier fédéral 2027
- Nous rejoindre : format d'adhésion
- Historique : date du don des tubes par DMI (indiquée 2015)
- Orthographe du logo : « GROUPE BACHE » ou « GROUPE BÂCHE »
