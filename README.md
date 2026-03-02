# Le Monde Parodique — Blog Vue.js

Application de blog multi-pages développée avec **Vue 3**, **Vue Router 4** et **Tailwind CSS v4**.

Le blog propose des articles d'actualité géopolitique parodiques avec un design éditorial inspiré de la presse écrite.

## Stack technique

- **Vue 3** — Composition API avec `<script setup>`
- **Vue Router 4** — Routes dynamiques, lazy loading, guards de navigation
- **Tailwind CSS v4** — Design tokens personnalisés via `@theme`
- **Vite** — Build tool
- **localStorage** — Persistance des données côté client

## Installation et lancement

```bash
# Cloner le projet
git clone https://github.com/Jeeiib/vue-blog.git
cd vue-blog

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build
```

L'application sera accessible sur `http://localhost:5173`.

## Identifiants administrateur

| Champ              | Valeur           |
|--------------------|------------------|
| **Email**          | `admin@blog.com` |
| **Mot de passe**   | `admin`          |

## Fonctionnalités

### Navigation et routes

| Route            | Description                           | Accès       |
|------------------|---------------------------------------|-------------|
| `/`              | Page d'accueil avec liste d'articles  | Public      |
| `/article/:id`  | Détail d'un article (route dynamique) | Public      |
| `/about`         | Page À propos                         | Public      |
| `/login`         | Page de connexion                     | Public      |
| `/admin`         | Dashboard administration (CRUD)       | Authentifié |
| `/*`             | Page 404                              | Public      |

### Articles (CRUD)

- **Création** d'articles depuis le dashboard admin
- **Lecture** avec page de détail, lettrine sur le premier caractère, image d'illustration
- **Modification** d'articles existants (formulaire pré-rempli)
- **Suppression** avec dialogue de confirmation
- Persistance dans le **localStorage** du navigateur

### Recherche et filtrage

- **Barre de recherche** : filtre les articles par titre et contenu
- **Filtres par catégorie** : Guerre commerciale, USA, Moyen-Orient, Europe, Asie, Économie mondiale
- **Pagination** : 3 articles par page, page courante persistée dans l'URL

### Authentification

- Guard de navigation `beforeEach` sur la route `/admin`
- Redirection vers `/login?redirect=/admin` si non connecté
- Affichage conditionnel des boutons admin (Modifier, Supprimer, + Article)
- Bouton Connexion/Déconnexion dynamique dans la navigation
- Session persistée dans le localStorage

### Design et UX

- Design éditorial **"Tabloid Noir"** inspiré de la presse écrite
- Typographies **Playfair Display** (serif) et **Source Sans 3** (sans-serif)
- Palette sombre avec accents rouges
- Transitions animées entre les pages (`fade`)
- Animations d'entrée échelonnées sur les éléments
- Fil d'Ariane dynamique (breadcrumb)
- Texture grain en overlay
- Images satiriques générées par IA pour chaque article
- Responsive mobile/desktop

## Architecture du projet

```
src/
├── assets/
│   └── main.css              # Design system, tokens @theme, animations
├── components/
│   ├── AppNavigation.vue      # Masthead, navigation, breadcrumb
│   ├── AppPagination.vue      # Composant de pagination
│   ├── ArticleCard.vue        # Carte article (hero + régulière)
│   ├── ArticleForm.vue        # Formulaire création/édition
│   ├── ConfirmDialog.vue      # Dialogue de confirmation
│   └── SearchBar.vue          # Barre de recherche
├── composables/
│   ├── useArticles.js         # State centralisé des articles (CRUD + persistance)
│   └── useAuth.js             # State d'authentification
├── router/
│   └── index.js               # Configuration des routes et guard
├── views/
│   ├── HomeView.vue           # Accueil avec hero, filtres, pagination
│   ├── ArticleDetail.vue      # Détail d'un article
│   ├── AboutView.vue          # Page À propos
│   ├── AdminView.vue          # Dashboard CRUD
│   ├── LoginView.vue          # Page de connexion
│   └── NotFound.vue           # Page 404
├── App.vue                    # Layout principal avec transitions
└── main.js                    # Point d'entrée
```

## Concepts Vue.js mis en oeuvre

- **Composition API** avec `<script setup>` sur tous les composants
- **Composables** (`useArticles`, `useAuth`) pour le state management sans Pinia
- **Props et Emits** pour la communication parent-enfant
- **v-model** personnalisé avec `defineModel()` (SearchBar)
- **Computed properties** pour le filtrage réactif
- **Watchers** pour la persistance localStorage
- **Routes dynamiques** avec `props: true` (`:id`)
- **Lazy loading** des composants via `() => import()`
- **Navigation guards** (`beforeEach`) pour la protection des routes
- **Transitions** Vue (`<Transition>`) entre les pages
- **Slots scoped** sur `<router-view>` pour les transitions
