# NexFeed — Personalized Content Dashboard

A production-ready SDE Intern assignment submission built with **Next.js 14**, **TypeScript**, **Redux Toolkit**, and **Tailwind CSS**.

---

## Quick Start

```bash
# 1. Clone / extract project
cd nexfeed

# 2. Install dependencies
npm install

# 3. Copy env file (optional — app runs on mock data without API keys)
cp .env.local.example .env.local

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Tech Stack

| Layer           | Choice                                         |
|-----------------|------------------------------------------------|
| Framework       | Next.js 14 (App Router)                        |
| Language        | TypeScript                                     |
| State           | Redux Toolkit + RTK Query                      |
| Persistence     | redux-persist → localStorage                   |
| Styling         | Tailwind CSS + CSS custom properties           |
| Animations      | CSS keyframes + Framer Motion ready            |
| Drag & Drop     | @dnd-kit/core + @dnd-kit/sortable              |
| Unit Tests      | Jest + React Testing Library                   |
| E2E Tests       | Cypress                                        |
| Icons           | lucide-react                                   |

---

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fonts, providers)
│   ├── page.tsx            # Main dashboard page
│   ├── providers.tsx       # Redux + PersistGate wrapper
│   ├── globals.css         # CSS variables + Tailwind
│   └── settings/page.tsx   # Standalone /settings route
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Collapsible sidebar navigation
│   │   ├── Header.tsx          # Search bar + controls
│   │   └── DashboardLayout.tsx # Layout wrapper + Toast
│   ├── feed/
│   │   ├── ContentCard.tsx     # DnD-sortable content card
│   │   ├── FeedSection.tsx     # Main feed with filtering
│   │   ├── TrendingSection.tsx # Hot content + topics sidebar
│   │   └── FavoritesSection.tsx
│   ├── settings/
│   │   └── SettingsPage.tsx    # Category/appearance/profile
│   └── ui/
│       ├── TypeFilterBar.tsx   # News/Movie/Social pills
│       ├── EmptyState.tsx      # Reusable empty state
│       └── Toast.tsx           # useToast() hook
│
├── store/
│   ├── index.ts                # Store config + redux-persist
│   ├── slices/
│   │   ├── preferencesSlice.ts # Categories, dark mode, view
│   │   ├── favoritesSlice.ts   # Saved item IDs
│   │   └── uiSlice.ts          # Section, order, pagination
│   └── api/
│       ├── newsApi.ts          # RTK Query — NewsAPI (mock fallback)
│       └── tmdbApi.ts          # RTK Query — TMDB (mock fallback)
│
├── hooks/
│   └── useDebounce.ts          # 300ms debounce hook
├── types/index.ts              # All TypeScript interfaces
└── lib/
    ├── mockData.ts             # 16 sample content items
    └── constants.ts            # Categories, trends, API config

__tests__/
├── components/ContentCard.test.tsx   # 9 unit tests
└── store/
    ├── preferencesSlice.test.ts      # 8 unit tests
    └── favoritesSlice.test.ts        # 5 unit tests

cypress/
└── e2e/
    ├── search.cy.ts        # 6 E2E search tests
    └── favorites.cy.ts     # 6 E2E favorites tests
```

---

## Features

### Core
- **Personalized Feed** — filter by 6 categories and 3 content types
- **Debounced Search** (300ms) — searches title, description, and tag
- **Drag-and-Drop Reorder** — powered by `@dnd-kit` with smooth animations
- **Infinite Scroll (pagination)** — Load More with remaining count
- **Favorites** — persist across sessions via `redux-persist`
- **Dark / Light Mode** — toggle in header or Settings; persisted

### Dashboard Sections
| Section    | Description |
|------------|-------------|
| My Feed    | All content filtered by your preferences |
| Trending   | Hot content + Trending Topics sidebar |
| Favorites  | Your saved items with empty state |
| Settings   | Category toggles, appearance, profile |

### State Management
- `preferencesSlice` — categories, content types, dark mode, view mode
- `favoritesSlice` — saved content IDs
- `uiSlice` — active section, feed order, pagination, toast

### API Integration
- **NewsAPI** — auto-fallback to mock data if key is missing
- **TMDB** — auto-fallback to mock data if key is missing
- Add keys to `.env.local` to enable live data

---

## Running Tests

```bash
# Unit + integration tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage

# E2E (requires dev server running)
npm run dev          # in terminal 1
npm run cypress:open # in terminal 2 (interactive)
npm run cypress:run  # headless
```

---

## Adding Real API Keys

```env
# .env.local
NEXT_PUBLIC_NEWS_API_KEY=your_key_from_newsapi.org
NEXT_PUBLIC_TMDB_API_KEY=your_key_from_themoviedb.org
```

Both APIs are **free**:
- NewsAPI: [newsapi.org](https://newsapi.org) — 100 req/day free
- TMDB: [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api) — unlimited free

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo at [vercel.com](https://vercel.com) for auto-deploy.

---

## Author

**Vadde Chandra Sekhar** · [GitHub](https://github.com/VADDE-CHANDRA-SEKHAR) · vaddchandrasekhar@gmail.com
