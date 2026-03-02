# Vue Blog — Design Document

## Vue d'ensemble

Application de blog multi-pages avec Vue 3 + Vue Router + Tailwind CSS.
Exercice centré sur le routing : routes dynamiques, guards de navigation, navigation programmatique.

## Stack

- **Framework** : Vue 3 (Composition API, `<script setup>`)
- **Build** : Vite (via `npm create vue@latest`)
- **Routing** : Vue Router 4
- **Styling** : Tailwind CSS v4
- **State** : Composable centralisé (`useArticles`, `useAuth`)
- **Persistance** : localStorage

## Architecture

```
src/
├── views/
│   ├── HomeView.vue          # Liste articles + recherche + pagination
│   ├── ArticleDetail.vue     # Détail article (route dynamique :id)
│   ├── AboutView.vue         # Page à propos
│   ├── AdminView.vue         # Dashboard admin protégé (guard)
│   ├── LoginView.vue         # Formulaire login
│   └── NotFound.vue          # Page 404
├── components/
│   ├── AppNavigation.vue     # Menu nav + breadcrumb
│   ├── ArticleCard.vue       # Carte article (liste)
│   ├── ArticleForm.vue       # Formulaire création/édition
│   ├── SearchBar.vue         # Barre de recherche
│   ├── AppPagination.vue     # Pagination
│   └── ConfirmDialog.vue     # Modal confirmation suppression
├── composables/
│   ├── useArticles.js        # State centralisé + CRUD + localStorage
│   └── useAuth.js            # Auth (login/logout/isAdmin)
├── router/
│   └── index.js              # Routes + guard beforeEach
├── App.vue                   # Layout + router-view avec transitions
└── main.js                   # Point d'entrée
```

## Routes

| Path | Nom | Composant | Guard | Props |
|------|-----|-----------|-------|-------|
| `/` | `home` | HomeView | - | - |
| `/article/:id` | `article-detail` | ArticleDetail | - | `true` |
| `/about` | `about` | AboutView | - | - |
| `/admin` | `admin` | AdminView | `requiresAuth` | - |
| `/login` | `login` | LoginView | - | - |
| `/:pathMatch(.*)*` | `not-found` | NotFound | - | - |

## Composables

### useArticles

- `articles` : ref réactif, init depuis localStorage ou données mock (5-6 articles)
- `getArticleById(id)` : retourne un article
- `addArticle(article)` : ajoute + persist
- `updateArticle(id, data)` : modifie + persist
- `deleteArticle(id)` : supprime + persist
- `searchArticles(query)` : filtre par titre/contenu
- Catégories : `['Vue.js', 'JavaScript', 'CSS', 'DevOps']`
- Watcher auto-persist dans localStorage

### useAuth

- `isAdmin` : ref booléen depuis localStorage
- `login(email, password)` : vérifie `admin@blog.com` / `admin`
- `logout()` : clear localStorage

## Design graphique — Glassmorphism moderne

### Palette

- Background : `bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950`
- Cards : `bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl`
- Texte : `text-white` / `text-slate-200` / `text-slate-400`
- Accent primaire : `violet-400` / `violet-500`
- Accent secondaire : `cyan-400`
- Danger : `rose-500`
- Success : `emerald-400`
- Inputs : `bg-white/5 border-white/10`

### Composants UI

- Nav fixe : `bg-slate-900/80 backdrop-blur-xl border-b border-white/10`
- Cards : hover `bg-white/15` avec `shadow-violet-500/10`
- Boutons primary : `bg-violet-600 hover:bg-violet-500 rounded-xl`
- Boutons secondary : `bg-white/10 hover:bg-white/20 border border-white/20`
- Modal : overlay `bg-black/60 backdrop-blur-sm`
- Badges : fond coloré semi-transparent par catégorie

### Responsive

Mobile-first avec breakpoints Tailwind (`sm:`, `md:`, `lg:`).

## Fonctionnalités bonus

- Transitions entre pages (`<Transition>` sur `<router-view>`)
- Breadcrumb dynamique basé sur `route.matched`
- Pagination (3 articles/page)
- Recherche en temps réel (titre + contenu)
- Catégories avec filtre query params (`/?category=Vue.js`)
- Confirmation avant suppression (modal)
- localStorage pour persister les articles
- Scroll to top sur changement de route (`router.afterEach`)

## Stratégie de commits

Commits espacés entre 10h15 et 16h45 le 2 mars 2026.
