# Ancien site — Tournoi de l'Adour

Crawl du site historique `http://tournoideladour.free.fr` (paramètre `&Reponse=adour` ajouté à chaque URL pour obtenir le contenu complet).

Chaque page est extraite dans son propre fichier markdown, avec l'URL source dans son en-tête. Le contenu principal a été extrait du `<div id="corp">` — la navigation, le logo et le pied de page ne sont pas inclus.

## Structure du site

Le menu global est identique sur toutes les pages :

```
Accueil
├── La Légende
│   ├── L'esprit
│   ├── Les créations
│   └── Les chansons
├── Résultats
│   ├── Tableaux des Tournois
│   ├── Statistiques
│   ├── Palmarès
│   ├── Derniers Résultats
│   └── La toile des Doubles
├── Carte des terrains
├── L'Histoire
│   ├── De 1967 à 1969
│   ├── L'an 2000
│   ├── 2001 … 2019
│   └── 2022, 2023, 2024
├── Règlement
└── Contact
```

Pied de page : `Admin`, `Contact`, `Mentions Légales`.

## Index des fichiers

### Accueil et navigation

- [01_home.md](01_home.md) — page d'accueil (actualité 2026 + journée des jeunes 2025)
- [37_news.md](37_news.md) — historique complet des actualités
- [10_carte_terrains.md](10_carte_terrains.md) — carte des terrains (contenu interactif, texte minimal)
- [36_contact.md](36_contact.md) — formulaire de contact (`tournoideladour.tda@gmail.com`)
- [38_mentions.md](38_mentions.md) — mentions légales

### La Légende

- [02_esprit.md](02_esprit.md) — l'esprit du tournoi (naissance en 1967, mot d'Étienne de Charentenay)
- [03_creations.md](03_creations.md) — les créations liées au tournoi
- [04_chansons.md](04_chansons.md) — répertoire des chansons

### Résultats

- [05_tableaux_tournois.md](05_tableaux_tournois.md) — tableaux détaillés des matchs
- [06_statistiques.md](06_statistiques.md) — statistiques joueurs / familles (fichier le plus volumineux)
- [07_palmares.md](07_palmares.md) — palmarès historique (SH, SD, DM, Doubles Messieurs)
- [08_derniers_resultats.md](08_derniers_resultats.md) — matchs récents (édition 2025)
- [09_toile_doubles.md](09_toile_doubles.md) — graphe des affinités des doubles (visualisation)

### Terrains

- [10_carte_terrains.md](10_carte_terrains.md) — voir plus haut

### L'Histoire, année par année

- [11_hist_1967_1969.md](11_hist_1967_1969.md) — De 1967 à 1969
- [12_hist_2000.md](12_hist_2000.md) — L'an 2000
- [13_hist_2001.md](13_hist_2001.md) — 2001
- [14_hist_2002.md](14_hist_2002.md) — 2002
- [15_hist_2003.md](15_hist_2003.md) — 2003
- [16_hist_2004.md](16_hist_2004.md) — 2004
- [17_hist_2005.md](17_hist_2005.md) — 2005
- [18_hist_2006.md](18_hist_2006.md) — 2006
- [19_hist_2007.md](19_hist_2007.md) — 2007
- [20_hist_2008.md](20_hist_2008.md) — 2008
- [21_hist_2009.md](21_hist_2009.md) — 2009 (page très détaillée)
- [22_hist_2010.md](22_hist_2010.md) — 2010
- [23_hist_2011.md](23_hist_2011.md) — 2011
- [24_hist_2012.md](24_hist_2012.md) — 2012
- [25_hist_2013.md](25_hist_2013.md) — 2013 (page très détaillée)
- [26_hist_2014.md](26_hist_2014.md) — 2014
- [27_hist_2015.md](27_hist_2015.md) — 2015
- [28_hist_2016.md](28_hist_2016.md) — 2016 (contenu minimal : « Taper le contenu de la page ici »)
- [29_hist_2017.md](29_hist_2017.md) — 2017 (50ème TDA, familles de Charentenay & Fagniez)
- [30_hist_2018.md](30_hist_2018.md) — 2018 (51ème TDA, familles Rey, Descudet, Delamalle, Wallut)
- [31_hist_2019.md](31_hist_2019.md) — 2019 (52ème TDA, familles Savary & Bachette-Peyrade)
- [32_hist_2022.md](32_hist_2022.md) — 2022 (galerie photos)
- [33_hist_2023.md](33_hist_2023.md) — 2023 (contenu minimal : « A venir »)
- [34_hist_2024.md](34_hist_2024.md) — 2024 (contenu minimal : « Taper le contenu »)

### Règlement

- [35_reglement.md](35_reglement.md) — règlement complet du tournoi

## Notes de crawl

- Toutes les URLs contiennent `&Reponse=adour` comme demandé (paramètre qui déverrouille le contenu du site).
- Les pages « Statistiques » et « Tableaux des Tournois » sont générées côté serveur avec beaucoup de données — leurs fichiers sont volumineux.
- Certaines sous-pages accessibles via des paramètres additionnels (ex. `index.php?page=player&id=…` pour chaque joueur, `index.php?page=admin`) n'ont pas été explorées : ce sont des pages générées dynamiquement par identifiant, potentiellement des centaines. Elles peuvent être crawlées séparément si besoin.
- Les URLs `index.php?page=` (sans valeur) redirigent vers la page d'accueil.
- Contacts référencés dans le site :
  - `tournoideladour.tda@gmail.com` — envoi de photos, remarques
  - `tournoideladour@gmail.com` — contact général (page « toile des doubles »)
  - `tdebroc@gmail.com` (Thibaut de Broca) — collecte de vieux tableaux
