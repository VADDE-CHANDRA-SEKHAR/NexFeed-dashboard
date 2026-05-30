// ── Content Types ────────────────────────────────────────────────
export type ContentType = "news" | "movie" | "social";
export type Category = "technology" | "sports" | "finance" | "health" | "science" | "entertainment";

export interface ContentItem {
  id: string;
  type: ContentType;
  category: Category;
  title: string;
  description: string;
  imageUrl: string;
  source: string;
  publishedAt: string;
  tag: string;
  isTrending: boolean;
  // Movie-specific
  rating?: number;
  // Social-specific
  likes?: number;
  replies?: number;
}

export interface TrendingTopic {
  rank: number;
  label: string;
  count: string;
}

// ── Redux State Types ─────────────────────────────────────────────
export interface PreferencesState {
  categories: Category[];
  contentTypes: ContentType[];
  darkMode: boolean;
  viewMode: "grid" | "list";
}

export interface FavoritesState {
  ids: string[];
}

export interface UIState {
  sidebarCollapsed: boolean;
  activeSection: Section;
  toast: string | null;
  feedOrder: string[];
  currentPage: number;
}

export type Section = "feed" | "trending" | "favorites" | "settings";

// ── API Types ─────────────────────────────────────────────────────
export interface NewsAPIArticle {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsAPIResponse {
  status: string;
  totalResults: number;
  articles: NewsAPIArticle[];
}

export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

export interface TMDBResponse {
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}
