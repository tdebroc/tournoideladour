# Tournoi de l'Adour

Nouveau site pour le **Tournoi de l'Adour**, tournoi de tennis familial créé en 1967.

Cette page présente **cinq pistes de design** cliquables. La page d'accueil (`index.html`) est un choisisseur qui embarque un aperçu de chaque piste.

Publié sur GitHub Pages : https://tdebroc.github.io/tournoideladour/

## Les pistes

| # | Dossier | Ton |
|---|---------|-----|
| 01 | `modern_website/` | Moderne, institutionnel |
| 02 | `fun_website/` | Joyeux, carnet d'été |
| 03 | `chic_website/` | Chic, minéral |
| 04 | `landes_website/` | Chic + fun + Landes |
| 05 | `dune_website/` | Éditoriale, élégante et fun — palmarès complet 1967→2025 (nouvelle) |

## Contexte

Le dossier `old_web_site_context/` contient une archive markdown de l'ancien site `tournoideladour.free.fr` (récit, palmarès, familles), utilisée pour informer les redesigns.

## Aperçu local

Aucune dépendance. Un simple serveur statique suffit :

```bash
python3 -m http.server 8000
# puis http://localhost:8000/
```
