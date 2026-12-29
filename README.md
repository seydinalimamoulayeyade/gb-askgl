# ASKGL – Groupe Bâche

> Depuis 1981, les bénévoles qui dressent les tentes de l'Appel de Seydina Limamou Lahi

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![HTML](https://img.shields.io/badge/HTML-5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/fr/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/fr/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/fr/docs/Web/JavaScript)

🔗 **[Voir le site en ligne](https://seydinalimamoulayeyade.github.io/gb-askgl/)**

---

## 📖 Présentation

Le **Groupe Bâche (ASKGL)** monte les tentes des rendez-vous de la communauté layène, au service du Khalife Général des Layènes : l'Appel de Seydina Limamou Lahi (son événement phare à Yoff Diamalaye, Cambérène et Ngor), ainsi que les Nianes et les Chants.

Ce site vitrine raconte le travail des bénévoles, documente le chantier de l'Appel, et invite à rejoindre l'association.

---

## ✨ Fonctionnalités

- 🏠 **Accueil** : Présentation de l'association et compte à rebours jusqu'au prochain Appel
- 📋 **L'association** : Histoire depuis 1981, organisation, cellules et carte
- ⛺ **L'Appel** : Suivi du chantier en temps réel, journal et photos par site
- 📅 **Agenda** : Calendrier filtrable des Nianes, Chants et Appel de la Jeunesse
- 📸 **Galerie** : Photos et vidéos du montage, filtrables par thème et année
- 📞 **Contact** : Coordonnées du bureau, FAQ et liens WhatsApp

---

## 🛠 Stack technique

- **Frontend** : HTML5 sémantique, CSS3 (custom properties, Grid, Flexbox)
- **Typographie** : [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (Google Fonts)
- **JavaScript** : Vanilla JS (ES6+) pour l'interactivité (menu, galerie, compte à rebours, filtres)
- **Accessibilité** : Navigation clavier, contraste WCAG AA, attributs ARIA
- **Hébergement** : GitHub Pages
- **Photos** : Layene Digital (2022, 2026), Diamalahi Events (2023)

---

## 🚀 Démarrage

### Prérequis

Aucune installation requise. Le site est entièrement statique (HTML/CSS/JS).

### Développement local

```bash
# Cloner le dépôt
git clone https://github.com/seydinalimamoulayeyade/gb-askgl.git
cd gb-askgl

# Ouvrir dans votre navigateur
# Option 1 : Ouvrir maquettes/accueil-mixte.html directement
# Option 2 : Utiliser un serveur local (recommandé)
python -m http.server 8000
# Puis ouvrir http://localhost:8000/maquettes/accueil-mixte.html
```

### Structure des fichiers

```
gb-askgl/
├── maquettes/              # Pages HTML du site
│   ├── accueil-mixte.html  # Page d'accueil
│   ├── association.html    # Présentation de l'association
│   ├── appel.html          # Suivi du chantier
│   ├── agenda.html         # Calendrier des événements
│   ├── galerie.html        # Photos et vidéos
│   └── contact.html        # Coordonnées et FAQ
├── assets/
│   ├── css/                # Styles CSS
│   ├── js/                 # Scripts JavaScript
│   ├── photos/             # Photos par édition (2022, 2023, 2026)
│   └── videos/             # Vidéos du chantier
├── brand/                  # Logos et identité visuelle
└── docs/                   # Documentation de conception
```

---

## 📸 Aperçu

![Accueil du site Groupe Bâche](assets/og-image.png)

---

## 🤝 Contribuer

Les contributions sont les bienvenues ! Pour proposer une amélioration :

1. Fork le projet
2. Crée une branche (`git checkout -b amelioration/ma-feature`)
3. Commit tes changements (`git commit -m 'feat: ajoute ma feature'`)
4. Push vers la branche (`git push origin amelioration/ma-feature`)
5. Ouvre une Pull Request

### Commits conventionnels

Utilise le format [Conventional Commits](https://www.conventionalcommits.org/fr/) :
- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `style:` Mise en forme (CSS, formatage)
- `refactor:` Refactorisation sans changement de fonctionnalité
- `chore:` Tâches de maintenance

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

Les photos sont créditées à leurs auteurs respectifs et ne sont pas couvertes par la licence MIT du code source.

---

## 🙏 Crédits

- **Photos** : Layene Digital (2022, 2026), Diamalahi Events (2023), Groupe Bâche
- **Développement** : [Votre nom ou organisation]
- **Design** : ASKGL Groupe Bâche

---

## 📧 Contact

- **Site web** : [gb-askgl](https://seydinalimamoulayeyade.github.io/gb-askgl/)
- **WhatsApp du bureau** : [À préciser]
- **Siège** : Yoff, près du Parking de Diamalaye, Dakar, Sénégal

---

**Association pour le Soutien au Khalife Général des Layènes**  
*Au service du Khalife et de la communauté depuis 1981*
