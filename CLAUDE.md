# Trivial Sportsuit — Instructions Claude

PWA quiz foot : retrouver les clubs des 5 grands championnats en tapant leur nom.

## Commandes

- `npm run dev` / `npm run build` / `npm run preview`
- `npm test` — règles de saisie et intégrité des données
- `npm run fetch-clubs` — régénère `src/data/clubs.js` et les logos (API ESPN, macOS `sips`)

## Stack

- **Vue 3** avec `<script setup>` + Composition API (pas d'Options API)
- **Vue Router** — historique `createWebHistory`, base `/`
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
  data/          # championnats, clubs (généré), alias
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

Couleurs par championnat : map `$leagues`, exposée en `--league-*` par la classe `league--{id}`.

Responsive mobile-first, `@media (min-width: $bp-laptop)` regroupé à la fin du bloc `<style>`.

## Règles de saisie

- Un club est révélé dès que la saisie contient un de ses alias en mots entiers
- Mots ambigus jamais alias (paris, manchester, real, united, city, milan, borussia…)
- Aucun alias ne doit être le début de l'alias d'un autre club du même championnat (les tests le vérifient)

## Vue /dev

`src/views/DevView.vue`, en dev seulement. **Chaque nouvelle vue doit y être référencée** ; si elle dépend du store, ajouter un aperçu avec des données fictives via la prop `mock`.

## Design

Maquettes validées dans Claude Design, piste « Énergie » : https://claude.ai/artifact/WSuAMPbFE34T1RG3aXEoU7

## Ce qu'il ne faut pas faire

- Pas d'Options API, pas de TypeScript, pas d'alias `@`
- Pas de `storeToRefs` ni de déstructuration d'un store — accéder via `store.prop`
- Ne pas installer de librairie sans en discuter d'abord
- Pas de code mort, pas de commentaires évidents
