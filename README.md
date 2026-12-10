# ASKGL – Groupe Bâche : site vitrine

Site vitrine de l'**Association pour le Soutien au Khalife Général des Layènes (ASKGL)**, connue sous le nom de **Groupe Bâche** : les bénévoles qui dressent les tentes et chapiteaux de l'Appel de Seydina Limamou Lahi (PSL) à Yoff Diamalaye, Cambérène et Ngor depuis 1981.

> **Statut : maquette.** Les textes, contacts, photos et valeurs marquées « exemple » doivent être validés ou remplacés par le bureau de l'ASKGL avant toute mise en ligne publique.

## Aperçu local

Le site est 100 % statique (HTML, CSS, JavaScript, sans dépendance ni compilation).

```bash
# depuis la racine du dépôt
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Un simple double-clic sur `index.html` fonctionne aussi.

## Structure

```
index.html              Redirige vers maquettes/accueil-mixte.html
assets/
  css/styles.css        Styles (charte : vert #04623A, or #C19116)
  js/config.js          ⚠️ CONTENU À METTRE À JOUR (voir ci-dessous)
  js/app.js             Logique des modules (pas besoin d'y toucher)
  logo/                 Logos vectoriels SVG (complet / symbole ; vert, noir, blanc, or)
  photos/               Photos de la galerie
  favicon*.png/.svg     Icônes du site
  og-image.png          Image affichée lors d'un partage (WhatsApp, Facebook)
brand/                  Kit logo : PNG haute définition, originaux, mode d'emploi
maquettes/              Maquettes des pages (point d'entrée : accueil-mixte.html)
```

## Parcourir les maquettes

En ligne : **https://seydinalimamoulayeyade.github.io/gb-askgl/** (redirige vers l'accueil des maquettes).

En local, ouvrir **`maquettes/accueil-mixte.html`** dans un navigateur : le menu relie les six pages (Accueil, L'association, L'Appel, Galerie, Taaral Diamalahi, Contact). La page « Nous rejoindre » est en pause : les boutons bénévoles mènent vers Contact.

Archives : `accueil-a.html`, `accueil-b.html`, `v1-ocean.html`, `v2-toile.html`, `v3-modules.html`, `v4-page-unique.html` (ancien site d'une seule page, configuré par `assets/js/config.js`).

## Mettre à jour le contenu

Tout se fait dans **`assets/js/config.js`** :

| Clé | Rôle |
|---|---|
| `prochainAppel` | Date et heure du prochain Appel (`"2027-01-20T08:00"`), ou `null` → « date annoncée prochainement » |
| `whatsapp` | Numéro du bureau au format international sans `+` (ex. `"221770000000"`). Active les boutons WhatsApp |
| `contact` | Téléphone, e-mail, adresse du siège, lien Facebook |
| `avancement` | Pourcentage et état de chaque site pendant le chantier |
| `journal` | Actualités du chantier (la plus récente en premier) |
| `lieux`, `cellules` | Points de la carte et liste des cellules |
| `photos` | Galerie : `src` = `"assets/photos/nom.jpg"`, `legende`, `categorie`, `taille` (`"grand"`, `"large"` ou `""`) |
| `objectif` | Collecte Taaral Diamalahi : montant réuni / montant visé |
| `parrainage` | Éléments à parrainer et leurs prix |

Les blocs marqués `exemple: true` affichent un badge jaune « Exemple » : passez-les à `false` une fois les vraies valeurs saisies.

### Ajouter des photos

1. Redimensionner les photos à **1600 px** de large maximum (format JPG, ~300 Ko).
2. Les déposer dans `assets/photos/`.
3. Renseigner le chemin dans `config.js`, par exemple `src: "assets/photos/montage-2026-01.jpg"`.

N'utiliser que des photos dont l'association détient les droits, et avec l'accord des personnes reconnaissables.

## Modules

Compte à rebours jusqu'au prochain Appel, avancement du chantier par site, journal du chantier, carte des sites et cellules, galerie filtrable avec visionneuse, comparateur avant/après, projet Taaral Diamalahi avec parrainage (envoi WhatsApp), formulaire bénévole (envoi WhatsApp, aucune donnée stockée par le site), FAQ, partenaires, contact.

## Mise en ligne

Hébergement statique gratuit possible sur **Vercel**, **Netlify** ou **GitHub Pages** : publier la racine du dépôt, sans commande de build.

## À valider par le bureau

- Historique : création en 1981 (Centenaire), autour de Baye Ndjine Thiaw
- Bureau : élu en Assemblée générale le 26/09/2026, présidé par Atoumane Ngom, dit Baye Atou (voir `maquettes/association.html`)
- Date du don des tubes par DMI (indiquée 2015)
- Liste complète des cellules, contacts officiels, numéro de dons
- Orthographe du logo : « GROUPE BACHE » ou « GROUPE BÂCHE »
