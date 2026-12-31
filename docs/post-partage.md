# Post de partage – Groupe Bâche (ASKGL)

## Version LinkedIn

---

🏕️ **Depuis 1981, les bénévoles du Groupe Bâche montent les tentes de l'Appel**

Je suis fier·e de partager le site vitrine de l'ASKGL – Groupe Bâche, l'association qui monte les tentes des événements de la communauté layène à Dakar, notamment l'Appel de Seydina Limamou Lahi.

**🔗 Site en ligne** : https://seydinalimamoulayeyade.github.io/gb-askgl/

### Ce que vous y trouverez :
✅ L'histoire de l'association depuis 1981  
✅ L'avancement du chantier de l'Appel, site par site  
✅ Une galerie de 60+ photos du montage (2022, 2023, 2026)  
✅ Un agenda des Nianes, Chants et événements  
✅ Comment participer au chantier  

### Stack technique :
- HTML5 sémantique + CSS3 (Grid, Flexbox, custom properties)
- JavaScript vanilla (ES6+)
- Accessibilité WCAG AA
- 100% statique, hébergé sur GitHub Pages

**Ce projet illustre comment un site vitrine simple et efficace peut valoriser le travail associatif et inviter à l'engagement bénévole.**

📸 Crédits photo : Layene Digital, Diamalahi Events, Groupe Bâche

#WebDev #HTML #CSS #JavaScript #OpenSource #Senegal #Dakar #Associatif #Bénévolat #StaticSite

---

## Version dev.to

---

```markdown
---
title: Site vitrine pour une association sénégalaise – Groupe Bâche (ASKGL)
published: true
description: Retour d'expérience sur la création d'un site vitrine statique pour valoriser le travail d'une association de bénévoles à Dakar
tags: html, css, javascript, webdev
cover_image: https://seydinalimamoulayeyade.github.io/gb-askgl/assets/apercu-partage.jpg
---

# Site vitrine pour le Groupe Bâche (ASKGL)

Depuis 1981, le **Groupe Bâche (ASKGL)** monte les tentes de l'Appel de Seydina Limamou Lahi, un événement annuel qui rassemble des milliers de fidèles à Dakar (Sénégal). Le site vitrine raconte leur travail et invite à rejoindre l'association.

🔗 **[Voir le site en ligne](https://seydinalimamoulayeyade.github.io/gb-askgl/)**  
📦 **[Code source sur GitHub](https://github.com/seydinalimamoulayeyade/gb-askgl)**

---

## 🎯 Objectifs du projet

- Valoriser le travail des bénévoles (souvent invisible)
- Documenter le chantier de l'Appel avec photos et vidéos
- Faciliter le recrutement de nouveaux bénévoles
- Fournir un agenda des événements de l'année

---

## 🛠 Stack technique

**Frontend pur :**
- HTML5 sémantique
- CSS3 (Grid, Flexbox, custom properties, media queries)
- JavaScript vanilla (ES6+) pour l'interactivité

**Pas de framework, pas de build step, pas de dépendances.**

**Accessibilité :**
- Navigation clavier complète
- Contraste WCAG AA
- Attributs ARIA
- Support des préférences utilisateur (`prefers-reduced-motion`)

**Hébergement :**
- GitHub Pages (gratuit, SSL inclus)

---

## 📸 Fonctionnalités clés

### 1. Galerie interactive
- 60+ photos filtrables par thème et année
- Visionneuse modale avec navigation au clavier
- Lazy loading des images
- Support des vidéos (montage du chantier)

```javascript
// Exemple de filtre par année
const ANNEES = [...new Set(MEDIAS.map(an))].sort((a,b) => 
  a === "autres" ? 1 : b === "autres" ? -1 : b - a
);
```

### 2. Compte à rebours jusqu'au prochain Appel
Animation CSS + JavaScript pour afficher le temps restant :

```javascript
function mettreAJourCompte() {
  const maintenant = new Date();
  const diff = dateAppel - maintenant;
  // Calcul jours, heures, minutes...
}
```

### 3. Animation du montage de la tente
SVG animé qui simule le montage étape par étape quand la section arrive à l'écran (Intersection Observer).

---

## 📊 Performance

- **Poids total** : ~8 Mo (photos optimisées de 6-11 Mo → 164-422 Ko chacune)
- **Temps de chargement** : < 2s sur 3G
- **Score Lighthouse** : 95+ (Performance, Accessibilité, Best Practices, SEO)

### Optimisation des photos
Script Python avec Pillow pour recadrer et optimiser :

```python
img_recadree = img.crop((0, crop_top, width, crop_bottom))
img_recadree.save(dest_path, "JPEG", quality=75, optimize=True)
```

---

## 🎨 Design

- **Typographie** : Bricolage Grotesque (Google Fonts)
- **Palette** : Vert (#04623A), Or (#C19116), Encre (#0F2A1E)
- **Inspiration** : Sites associatifs modernes et épurés

**Mobile-first** : Le site s'adapte de 320px (petits téléphones) à 1920px (desktop).

---

## 🚀 CI/CD

GitHub Actions pour :
- Validation HTML5
- Linting CSS (stylelint)
- Linting JavaScript (ESLint)
- Vérification des liens internes

```yaml
jobs:
  validate-html:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: Cyb3r-Jak3/html5validator-action@v7.2.0
```

---

## 📝 Leçons apprises

### ✅ Ce qui a bien fonctionné
- **Pas de framework** = site ultra-léger et maintenable par n'importe quel développeur
- **CSS moderne** (Grid, Flexbox) = layouts complexes sans bibliothèque
- **JavaScript vanilla** = pas de dépendances à maintenir

### 🔄 Ce que je ferais différemment
- Ajouter un **système de build** (Vite, Parcel) pour minifier CSS/JS en prod
- Utiliser **WebP/AVIF** pour les photos (meilleure compression)
- Implémenter un **CMS headless** (Strapi, Directus) pour que le bureau mette à jour le contenu sans toucher au code

---

## 🤝 Contribution

Le projet est open source (licence MIT). Les contributions sont bienvenues :
- Traduction en wolof
- Amélioration de l'accessibilité
- Nouvelles fonctionnalités (carte interactive des sites, chronologie animée)

---

## 🙏 Crédits

- **Photos** : Layene Digital (2022, 2026), Diamalahi Events (2023)
- **Développement** : [Votre nom]
- **Association** : ASKGL – Groupe Bâche

---

**Vous avez des questions ou suggestions ? Laissez un commentaire !** 👇
```

---

## Version Twitter/X

---

🏕️ Nouveau projet : site vitrine pour le Groupe Bâche (ASKGL), l'association qui monte les tentes de l'Appel à Dakar depuis 1981

✅ HTML/CSS/JS vanilla
✅ 60+ photos optimisées
✅ Accessibilité WCAG AA
✅ GitHub Pages

🔗 https://seydinalimamoulayeyade.github.io/gb-askgl/
📦 https://github.com/seydinalimamoulayeyade/gb-askgl

#WebDev #OpenSource #Senegal

---
