# Tournoi de l'Adour — refonte moderne (prototype)

Prototype statique de 4 pages, inspiré du contenu extrait dans `../old_web_site_context/`.

## Fichiers

- `index.html` — Accueil (hero animé, countdown, programme, chiffres, actualités, CTA inscription)
- `histoire.html` — L'histoire (récit magazine, frise chronologique, nuage de familles, chansons)
- `palmares.html` — Palmarès (podium, filtres par catégorie, table année par année)
- `tableaux.html` — Tableaux (ticker live, bracket 4 catégories avec onglets, stats, toile des doubles teaser)
- `assets/styles.css` — feuille de style unique (variables CSS, animations, responsive)
- `assets/app.js` — JS vanille : nav blur, IntersectionObserver pour révélations, countdown temps réel, compteurs animés, filtres palmarès, onglets bracket

## Direction créative

- **Palette** — Terre battue (`--clay #c66a3b`), court amorti (`--court #3f6b48`), crème papier (`--cream #f6efe3`), encre (`--ink #1c1a17`), or coupe (`--gold #d9a441`).
- **Typographie** — Playfair Display (serif éditorial pour titres) + Inter (sans-serif corps). Chargée depuis Google Fonts.
- **Animations** — Toutes CSS + IntersectionObserver, aucune dépendance JS. Réactives, respectent `prefers-reduced-motion` (à ajouter si besoin).
- **Structure** — Sections numérotées (« 01, 02… ») en italique orange, comme dans les magazines de mode. Hero avec mots animés séparés.

## Idées ajoutées (au-delà de l'ancien site)

- **Countdown live** vers le coup d'envoi (3 août 2026, 9h)
- **Ticker de scores** en bandeau vert court (visible même en scroll)
- **Bracket SVG interactif** avec onglets Simple H / Simple D / Double mixte / Doubles M
- **Nuage de familles** — chips cliquables (peut évoluer en filtre pour palmarès)
- **Filtres par catégorie** dans le palmarès (« Toutes / SH / SD / DM / DH ») avec estompage plutôt que masquage — on garde le contexte historique
- **Podium des joueurs les plus titrés** — la stat émotionnelle qui manquait
- **Section « Toile des doubles »** teasée en SVG animé — remplace le graphe D3 lourd de l'ancien site par une prévisualisation attrayante
- **CTA « Contribuer aux archives »** partout — appel à contribution, cohérent avec l'ADN familial

## Ouvrir

```
cd modern_website
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## À prévoir pour une v2

- Images d'archives (dossier `assets/img/`) — actuellement le hero repose uniquement sur la typo et des gradients radiaux
- Vraie visualisation D3.js de la toile des doubles à partir du JSON de matchs
- Backend Sanity/Notion pour publier facilement actualités & résultats
- Version mobile menu (burger + drawer) — actuellement liens masqués sur < 720px
- `prefers-reduced-motion` pour désactiver les animations
