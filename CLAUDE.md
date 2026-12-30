# Trivial Sportsuit — Instructions Claude

PWA quiz sport. Mode « Trouve-les tous » : retrouver chaque nom d'un classement (clubs de foot, de Champions League et de Top 14, équipes NBA/NFL/NHL/MLB, pilotes F1 et MotoGP) en le tapant. Navigation : modes → sports → championnats → partie.

Mode « Parcours mystère » : réglages sur `/parcours` (époque : tous, en activité, retraités ; 5, 10 ou 20 joueurs ; indices illimités, 1 par joueur ou aucun), puis partie sur `/parcours/partie` : série de footballeurs à deviner d'après leurs clubs. Indices à la demande, « Passer » possible, fautes tolérées à la validation. Une fois le joueur révélé : stats, parcours, trophées et distinctions en onglets.

## Commandes

- `npm run dev` / `npm run build` / `npm run preview`
- `npm run fetch-riders` — régénère `src/data/riders.js` et les numéros (API MotoGP, saison 2026)
- `npm run fetch-careers` — régénère `src/data/players.js` (infobox et palmarès Wikipédia) et les logos manquants. Liste des joueurs : `scripts/careerPlayers.mjs` ; noms et logos de clubs : `scripts/careerClubs.mjs` ; compétitions et distinctions retenues : `scripts/careerHonours.mjs`
- `npm test` — règles de saisie et intégrité des données
- `npm run fetch-clubs` — régénère `src/data/clubs.js` et les logos (API ESPN, macOS `sips`)
- `npm run fetch-franchises` — idem pour NBA/NFL/NHL/MLB (`src/data/franchises.js`)
- `npm run fetch-rugby` / `npm run fetch-f1` — logos Top 14 (lnr.fr) et numéros F1 (formula1.com) ; données saisies à la main

## Stack

- **Vue 3** avec `<script setup>` + Composition API (pas d'Options API)
- **Vue Router** — historique `createWebHistory`, base `/trivial-sportsuit/` (GitHub Pages, déployé à chaque push sur `main`). Chemins de `public/` : passer par `assetUrl` au rendu
- **Pinia** — setup syntax (`defineStore` avec une fonction)
- **SCSS** — variables dans `src/styles/_variables.scss`, mixins disponibles partout
- **Vite** + `vite-plugin-pwa` — pas de TypeScript, tout en `.js` / `.vue`

## Structure

```
src/
  components/    # UI réutilisable
  views/         # une page par route
  store/         # état global (parties, persistées en localStorage)
  composables/   # logique réutilisable
  data/          # sports, championnats, clubs, équipes et pilotes, alias, écuries
  utils/         # fonctions pures et tests
  styles/        # _variables, _fonts, _base, _reset, main.scss
  router/index.js
```

## Conventions de code

- Commentaires et noms de variables/fonctions en **anglais**, interface en français
- SCSS : BEM (`.block__element--modifier`), styles `scoped`
- Icônes : toujours `<AppIcon name="..." />`, définies dans `AppIconDefs.vue` avec `fill="currentColor"`, Font Awesome Free uniquement
- Découper en sous-composants dès qu'une section est significative ou réutilisable
- Imports relatifs explicites (pas d'alias `@`)

## SCSS

Pas de valeurs brutes pour les couleurs : utiliser `_variables.scss`. Typographie via les mixins `text($size, $weight)` et `title($size)`.

Couleurs par championnat : map `$leagues`, exposée en `--league-*` par la classe `league--{id}`. Cartes de mode et de sport : map `$cards` (`card--{id}`). Couleurs de l'app : `$red` (Trouve-les tous), `$navy` (Parcours mystère), pas de rose ni de jaune. Couleurs d'écurie : map `$teams`, `--team-*` par `team--{id}`.

Responsive mobile-first, `@media (min-width: $bp-laptop)` regroupé à la fin du bloc `<style>`.

## Entrées à trouver

Un championnat liste des « entrées » (clubs, équipes ou pilotes) via `getLeagueEntries`. Numéro de pilote sans dessin officiel : déposer `public/logos/riders/{numéro}.png` puis `npm run fetch-riders`.

## Règles de saisie

- Une entrée (club ou pilote) est révélée dès que la saisie contient un de ses alias en mots entiers
- Mots ambigus jamais alias (paris, manchester, real, united, city, milan, borussia…)
- Aucun alias ne doit être le début de l'alias d'un autre club du même championnat (les tests le vérifient)

MotoGP et F1 : nom de famille seulement (les deux Márquez se révèlent ensemble). Sports US : surnom ou nom complet, jamais la ville seule. Fautes de frappe tolérées à la validation (Entrée / bouton) uniquement, jamais pendant la frappe.

## Vue /dev

`src/views/DevView.vue`, en dev seulement. **Chaque nouvelle vue doit y être référencée** ; si elle dépend du store, ajouter un aperçu avec des données fictives via la prop `mock`.

## Design

Maquettes validées dans Claude Design, piste « Énergie » : https://claude.ai/artifact/WSuAMPbFE34T1RG3aXEoU7

## Ce qu'il ne faut pas faire

- Pas d'Options API, pas de TypeScript, pas d'alias `@`
- Pas de `storeToRefs` ni de déstructuration d'un store — accéder via `store.prop`
- Ne pas installer de librairie sans en discuter d'abord
- Pas de code mort, pas de commentaires évidents
