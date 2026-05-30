# NexFeed — Personalized Content Dashboard

> A production-ready, full-featured content aggregation dashboard built as an SDE Intern Frontend Assignment. NexFeed pulls together news articles, movie recommendations, and social media posts into a single, beautifully designed, fully personalized interface.

<br/>

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [API Integration](#api-integration)
- [State Management](#state-management)
- [Testing](#testing)
- [Deployment](#deployment)
- [Author](#author)

<br/>

---

## Overview

NexFeed is a personalized content dashboard that solves a real-world problem: information overload. Instead of jumping between news sites, movie databases, and social feeds, NexFeed brings everything into one place and lets you customize exactly what you see — filtered by your interests, organized your way, available in your preferred theme.

Built from scratch as a frontend engineering assignment, the project demonstrates production-level practices including typed state management with Redux Toolkit, real external API integration with graceful fallbacks, drag-and-drop UX, debounced search, localStorage persistence, and a comprehensive test suite.

**What makes it stand out:**
- Works out of the box without any API keys — smart mock data fallback
- All preferences (dark mode, categories, favorites, feed order) persist across browser sessions
- Type-safe end-to-end: every component, store slice, and API response is fully typed with TypeScript
- 22 unit tests + 12 Cypress E2E tests covering critical user flows

<br/>

---

## Live Demo

> Deploy your own in 2 minutes — see [Deployment](#deployment) section below.

```
http://localhost:3000       ← local dev server
https://nex-feed-dashboard.vercel.app ← after Vercel deploy
```

<br/>

---

## Screenshots

| Section | What You See |
|---|---|
| **My Feed** | Personalized grid/list of news, movies, and social posts with drag-to-reorder |
| **Trending** | Hot content cards + live trending topics sidebar with post counts |
| **Favorites** | All bookmarked content in one place; empty state with CTA when empty |
| **Settings** | Category toggles, dark/light mode switch, view mode selector, profile card |

<br/>

---

## Features

### Personalized Content Feed
The heart of NexFeed. Content is fetched from three sources (News, Movies, Social) and displayed as interactive cards. Users filter by 6 topic categories and 3 content types. Changes take effect instantly and persist across sessions.

### Debounced Search
A search bar in the header filters content in real time across titles, descriptions, and tags. Search is debounced at 300ms using a custom `useDebounce` hook, so the UI stays snappy while typing. A result banner shows the query and match count. Clearing the input restores the full feed.

### Drag-and-Drop Feed Reordering
Cards can be grabbed and dragged to any position in the feed using `@dnd-kit`. The new order is stored in Redux and persists on reload. Works in both grid and list view.

### Interactive Content Cards
Each card shows a thumbnail image, category tag, trending badge (🔥 Hot), source name, relative timestamp, and a brief description. Movie cards additionally show a star rating. Social cards show like and reply counts. Every card has a Read / Watch / View action button and a heart button to save to Favorites.

### Trending Section
A dedicated section showing only trending content, paired with a sticky sidebar listing the top 5 trending topics with post counts. Filters for content type (News / Movie / Social) still apply here.

### Favorites
Any card can be saved by clicking the heart icon. Saved items appear in the Favorites section. A badge on the sidebar nav shows the running count. Removing items updates the count immediately. An empty state with a "Browse Feed" call-to-action is shown when the list is empty.

### Dark / Light Mode
Full theme switching using CSS custom properties. The toggle is available in the header and in Settings. The preference is persisted in localStorage and applied on every load, including the correct class on `<html>` for Tailwind's dark mode utilities.

### Grid / List View
Switch between a responsive card grid and a compact list layout. The preference persists. In list view, cards render horizontally with a smaller thumbnail and a single-line description clamp for density.

### Load More Pagination
The feed loads 8 items at a time. A "Load More (N remaining)" button reveals the next page. The page counter resets automatically when filters or search change.

### Persistent Settings (redux-persist)
`preferences` and `favorites` slices are persisted to `localStorage` via `redux-persist`. This means your chosen categories, dark mode, view mode, and all saved favorites survive page refreshes and browser restarts.

### Toast Notifications
A lightweight, animated toast notification pops in the bottom-right corner on actions like favoriting or unfavoriting content. It auto-dismisses after 2.2 seconds.

### Collapsible Sidebar
The navigation sidebar can be collapsed to a narrow icon-only rail for more content space. The collapse state is managed in Redux UI slice.

<br/>

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | File-based routing, SSR-ready, optimized builds |
| **Language** | TypeScript | End-to-end type safety across components, store, and APIs |
| **UI Library** | React 18 | Latest concurrent features, hooks-first |
| **State Management** | Redux Toolkit | Predictable global state, excellent DevTools support |
| **Async Data** | RTK Query | Built-in loading/error states, caching, and auto-refetch |
| **Persistence** | redux-persist | localStorage sync for preferences and favorites |
| **Styling** | Tailwind CSS + CSS Variables | Utility-first with custom design tokens for theming |
| **Drag & Drop** | @dnd-kit/core + @dnd-kit/sortable | Accessible, pointer-sensor DnD with smooth animations |
| **Icons** | lucide-react | Consistent, tree-shakeable icon set |
| **HTTP Client** | Axios + fetch | API calls with graceful error handling |
| **Unit Testing** | Jest + React Testing Library | Component behavior and Redux slice logic |
| **E2E Testing** | Cypress | Critical user flow automation |

<br/>

---

## Project Architecture

```
nexfeed/
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root HTML shell, fonts, Redux provider
│   │   ├── page.tsx                  # Main dashboard — renders active section
│   │   ├── providers.tsx             # Redux <Provider> + redux-persist <PersistGate>
│   │   ├── globals.css               # CSS custom properties (light/dark tokens) + Tailwind
│   │   └── settings/
│   │       └── page.tsx              # Standalone /settings route
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx           # Collapsible nav with active state and badge
│   │   │   ├── Header.tsx            # Search bar, view toggle, dark mode, avatar
│   │   │   └── DashboardLayout.tsx   # Wraps Sidebar + children + global Toast
│   │   │
│   │   ├── feed/
│   │   │   ├── ContentCard.tsx       # Sortable card (grid + list variants)
│   │   │   ├── FeedSection.tsx       # DnD context, filter logic, pagination
│   │   │   ├── TrendingSection.tsx   # Hot cards + trending topics sidebar
│   │   │   └── FavoritesSection.tsx  # Filtered view of saved items
│   │   │
│   │   ├── settings/
│   │   │   └── SettingsPage.tsx      # Category pills, theme toggles, profile
│   │   │
│   │   └── ui/
│   │       ├── TypeFilterBar.tsx     # News / Movie / Social filter pills
│   │       ├── EmptyState.tsx        # Reusable empty state with optional CTA
│   │       └── Toast.tsx             # useToast() dispatch hook
│   │
│   ├── store/
│   │   ├── index.ts                  # configureStore, persistReducer, typed hooks
│   │   ├── slices/
│   │   │   ├── preferencesSlice.ts   # categories, contentTypes, darkMode, viewMode
│   │   │   ├── favoritesSlice.ts     # ids[], toggle/clear/set actions
│   │   │   └── uiSlice.ts            # activeSection, feedOrder, page, toast
│   │   └── api/
│   │       ├── newsApi.ts            # RTK Query — NewsAPI with mock fallback
│   │       └── tmdbApi.ts            # RTK Query — TMDB with mock fallback
│   │
│   ├── hooks/
│   │   └── useDebounce.ts            # Generic debounce hook (default 300ms)
│   │
│   ├── types/
│   │   └── index.ts                  # ContentItem, PreferencesState, UIState, API types
│   │
│   └── lib/
│       ├── mockData.ts               # 16 realistic content items (news/movie/social)
│       └── constants.ts              # Categories, trending topics, API base URLs
│
├── __tests__/
│   ├── components/
│   │   └── ContentCard.test.tsx      # 10 unit tests (render, favorite, types)
│   └── store/
│       ├── preferencesSlice.test.ts  # 8 unit tests (toggle, set, dark mode)
│       └── favoritesSlice.test.ts    # 5 unit tests (add, remove, clear, set)
│
├── cypress/
│   ├── e2e/
│   │   ├── search.cy.ts              # 6 E2E tests (input, filter, clear, empty state)
│   │   └── favorites.cy.ts           # 6 E2E tests (toggle, badge, toast, empty state)
│   └── support/
│       ├── commands.ts               # Custom navigateTo() command
│       └── e2e.ts                    # Support file entry point
│
├── .vscode/
│   ├── settings.json                 # Format on save, ESLint auto-fix
│   ├── extensions.json               # Recommended extensions (Prettier, ESLint, Tailwind)
│   └── launch.json                   # Debug configs for dev server and Jest
│
├── .env.local.example                # Template for API keys
├── vercel.json                       # Vercel deployment config
├── setup.sh                          # One-command setup + launch (Mac/Linux)
├── setup.bat                         # One-command setup + launch (Windows)
├── jest.config.cjs                   # Jest config with ts-jest and path aliases
├── tailwind.config.ts                # Tailwind with custom colors and animations
├── tsconfig.json                     # Strict TypeScript with @/* path alias
└── next.config.ts                    # Image domains, build config
```

<br/>

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher — [download here](https://nodejs.org)
- **npm** v9+ (comes with Node)
- **Git** (optional, for cloning)

Check your version:
```bash
node -v   # should print v18.x.x or higher
npm -v    # should print 9.x.x or higher
```

### Installation

**Option A — One-command setup (recommended)**
```bash
# Mac / Linux
bash setup.sh

# Windows
setup.bat
```

This script checks your Node version, installs all dependencies, copies `.env.local`, and starts the dev server automatically.

**Option B — Manual setup**
```bash
# Step 1: Install dependencies
npm install --legacy-peer-deps

# Step 2: Copy environment file
cp .env.local.example .env.local

# Step 3: Start the development server
npm run dev
```

**Step 4: Open in browser**
```
http://localhost:3000
```

That's it. The app runs fully on mock data — no API keys needed to explore all features.

<br/>

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server at http://localhost:3000 with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across all source files |
| `npm test` | Run all Jest unit tests once |
| `npm run test:watch` | Run Jest in watch mode (re-runs on file save) |
| `npm run test:coverage` | Generate an HTML coverage report in `/coverage` |
| `npm run cypress:open` | Open Cypress Test Runner GUI (requires dev server) |
| `npm run cypress:run` | Run all Cypress E2E tests headlessly in CI mode |

<br/>

---

## Environment Variables

The app ships with sensible defaults and full mock data, so **no keys are required to run it**. Add real keys to unlock live content.

Create a `.env.local` file in the project root (copy from `.env.local.example`):

```env
# NewsAPI — https://newsapi.org
# Free tier: 100 requests/day, no credit card needed
NEXT_PUBLIC_NEWS_API_KEY=your_newsapi_key_here

# TMDB (The Movie Database) — https://www.themoviedb.org/settings/api
# Free: unlimited requests, instant approval
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
```

**How to get free keys:**

| API | Steps |
|---|---|
| **NewsAPI** | Go to [newsapi.org](https://newsapi.org) → Sign up → Copy API key from dashboard |
| **TMDB** | Go to [themoviedb.org](https://www.themoviedb.org) → Settings → API → Request API key (Developer) → Approve instantly |

When keys are present, the app fetches real data. When missing or invalid, it seamlessly falls back to the built-in mock dataset — the UI behaves identically either way.

> **Security note:** Never commit `.env.local` to version control. It is already listed in `.gitignore`.

<br/>

---

## API Integration

### Architecture

Both APIs are wired through **RTK Query** (`createApi`), which provides automatic caching, loading states, and error handling. Each API module has a `queryFn` that checks for the environment variable before making a real request — if the key is absent or the request fails, it returns mock data transparently.

```
User Action
    ↓
RTK Query hook (useGetTopHeadlinesQuery / useGetTrendingMoviesQuery)
    ↓
queryFn checks for API key
    ↓
  [key present] → real HTTP request → transform response → ContentItem[]
  [key missing] → return MOCK_CONTENT filtered by type → ContentItem[]
```

### NewsAPI (`src/store/api/newsApi.ts`)

- **Endpoint:** `GET /v2/top-headlines`
- **Parameters:** `category`, `country=us`, `pageSize=10`
- **Response transform:** Maps `NewsAPIArticle` → `ContentItem` shape
- **Fallback:** Returns `MOCK_CONTENT.filter(i => i.type === "news")`

### TMDB API (`src/store/api/tmdbApi.ts`)

- **Endpoint:** `GET /trending/movie/week`
- **Response transform:** Maps `TMDBMovie` → `ContentItem` shape (uses backdrop image, vote_average as rating)
- **Fallback:** Returns `MOCK_CONTENT.filter(i => i.type === "movie")`

### Social Media (Mock)

Twitter/X API requires paid access, so social content is served from `src/lib/mockData.ts` with realistic posts from well-known accounts. The data shape matches `ContentItem` with `likes` and `replies` fields.

### Mock Data

`src/lib/mockData.ts` contains 16 realistic content items covering all 3 types and 6 categories:

| # | Type | Category | Example |
|---|---|---|---|
| 8 | News | Technology, Finance, Sports, Health, Science | GPT-5 launch, Sensex record, NASA Artemis |
| 4 | Movie | Entertainment | Dune Part 3, Interstellar 2, Kanguva 2 |
| 4 | Social | Technology, Sports, Finance | @YannLeCun, @BCCIofficial, @sama |

<br/>

---

## State Management

NexFeed uses **Redux Toolkit** for all global state. Three slices cover every piece of shared application state.

### `preferencesSlice`

Persisted to `localStorage`. Survives browser reload.

| State | Type | Default | Purpose |
|---|---|---|---|
| `categories` | `Category[]` | all 6 | Which topic categories show in the feed |
| `contentTypes` | `ContentType[]` | all 3 | Which content types (news/movie/social) show |
| `darkMode` | `boolean` | `true` | Light/dark theme |
| `viewMode` | `"grid" \| "list"` | `"grid"` | Feed layout |

Actions: `toggleCategory`, `toggleContentType`, `toggleDarkMode`, `setDarkMode`, `setViewMode`, `setCategories`

### `favoritesSlice`

Persisted to `localStorage`. Survives browser reload.

| State | Type | Default | Purpose |
|---|---|---|---|
| `ids` | `string[]` | `["n1","m4"]` | IDs of saved content items |

Actions: `toggleFavorite`, `clearFavorites`, `setFavorites`

### `uiSlice`

Session-only (not persisted).

| State | Type | Default | Purpose |
|---|---|---|---|
| `activeSection` | `Section` | `"feed"` | Which dashboard tab is shown |
| `sidebarCollapsed` | `boolean` | `false` | Sidebar narrow/wide |
| `feedOrder` | `string[]` | all IDs | Drag-and-drop reorder state |
| `currentPage` | `number` | `1` | Pagination multiplier |
| `toast` | `string \| null` | `null` | Toast message to display |

Actions: `setActiveSection`, `toggleSidebar`, `reorderFeed`, `incrementPage`, `resetPage`, `showToast`, `clearToast`

### Data Flow Diagram

```
User interaction (click, drag, search)
         ↓
   React component
         ↓
  dispatch(action)
         ↓
   Redux slice reducer  ←── RTK Query API response
         ↓
     New state
         ↓
  redux-persist (categories, favorites)
         ↓
   useAppSelector → re-render component
```

<br/>

---

## Testing

### Unit Tests (Jest + React Testing Library)

22 tests across 3 files. Run with `npm test`.

**`__tests__/components/ContentCard.test.tsx`** — 10 tests
- Renders title, description, tag badge, source, timestamp
- Shows 🔥 Hot badge when `isTrending` is true
- Renders correct action button per type (Read / Watch / View)
- Displays star rating for movies, like/reply count for social
- Toggling heart adds ID to `favorites.ids` in Redux
- Toggling again removes it

**`__tests__/store/preferencesSlice.test.ts`** — 8 tests
- `toggleCategory` removes active category; adds it back on second call
- Toggling one category does not disturb others
- `toggleContentType` removes/adds content types correctly
- `toggleDarkMode` flips boolean both ways
- `setDarkMode` sets explicit value
- `setViewMode` and `setCategories` replace state correctly

**`__tests__/store/favoritesSlice.test.ts`** — 5 tests
- `toggleFavorite` adds new IDs; removes existing ones
- `clearFavorites` empties the array
- `setFavorites` replaces the entire array
- Multiple independent favorites managed correctly

### E2E Tests (Cypress)

12 tests across 2 files. Requires the dev server running on port 3000.

**`cypress/e2e/search.cy.ts`** — 6 tests
- Search input is visible in header
- Typing a keyword filters visible cards
- Result banner shows query and count
- X button clears the input and restores full feed
- Unknown term shows "No results found" empty state
- Debounce is respected — feed does not filter on every keystroke

**`cypress/e2e/favorites.cy.ts`** — 6 tests
- Sidebar badge shows correct initial count
- Clicking heart button increments badge
- Toast notification appears on favorite
- Navigating to Favorites section shows saved cards
- Unfavoriting removes card from Favorites section
- Removing all favorites shows empty state

### Run Tests

```bash
# All unit tests
npm test

# With coverage report
npm run test:coverage

# E2E — start dev server first
npm run dev
# in a second terminal:
npx cypress install     # first time only
npm run cypress:open    # interactive GUI
npm run cypress:run     # headless / CI
```

<br/>

---

## Deployment

### Vercel (Recommended — Free)

Vercel is the official hosting platform for Next.js and gives you a public HTTPS URL in under 2 minutes.

**Via CLI:**
```bash
# Install Vercel CLI once
npm install -g vercel

# From inside the nexfeed/ directory
vercel

# Follow prompts: confirm project name, select defaults
# Your app is live at: https://nexfeed-yourname.vercel.app
```

**Via GitHub (auto-deploy on push):**
1. Push the project to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repo → click Deploy
4. Add env vars in Vercel dashboard under Settings → Environment Variables

**Environment variables to add in Vercel:**
```
NEXT_PUBLIC_NEWS_API_KEY    = your_newsapi_key
NEXT_PUBLIC_TMDB_API_KEY    = your_tmdb_key
```

### Other Platforms

**Netlify:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=.next
```

**Railway / Render:** Connect your GitHub repo and set build command to `npm run build`, start command to `npm start`.

<br/>

---

## Design Decisions

**Why `@dnd-kit` over React DnD?**
`@dnd-kit` is lighter, has first-class TypeScript support, is accessibility-compliant (keyboard drag support), and doesn't require HTML5 drag-and-drop which has poor mobile support.

**Why mock fallback instead of failing?**
The app is designed to work as a portfolio piece and demo without any API keys. Real APIs have rate limits and require sign-up. The mock data covers all content types and categories, so reviewers see a fully functional dashboard immediately.

**Why CSS variables for theming instead of pure Tailwind dark:?**
CSS custom properties allow runtime theme switching without a page reload. `document.documentElement.classList.toggle("dark")` is all that's needed, and Tailwind dark: utilities still work alongside it.

**Why `redux-persist` instead of `useEffect` + `localStorage`?**
`redux-persist` handles serialization, hydration timing (avoiding flash of wrong theme), and merge strategies out of the box. It also integrates cleanly with Redux DevTools.

<br/>

---

## Author

**Vadde Chandra Sekhar**
BTech CSE Graduate · Bangalore Technological Institute · 2025

- GitHub: [github.com/VADDE-CHANDRA-SEKHAR](https://github.com/VADDE-CHANDRA-SEKHAR)
- Email: vaddchandrasekhar@gmail.com
- Location: Hyderabad, India

---

*Built as an SDE Intern Frontend Assignment — demonstrating React, Next.js, TypeScript, Redux Toolkit, API integration, drag-and-drop, dark mode, debounced search, pagination, unit tests, and E2E tests.*
