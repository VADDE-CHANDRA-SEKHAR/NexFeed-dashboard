import type { Category, ContentType, TrendingTopic } from "@/types";

export const ALL_CATEGORIES: Category[] = [
  "technology", "sports", "finance", "health", "science", "entertainment",
];

export const ALL_CONTENT_TYPES: ContentType[] = ["news", "movie", "social"];

export const ITEMS_PER_PAGE = 8;

export const TRENDING_TOPICS: TrendingTopic[] = [
  { rank: 1, label: "#T20WorldCup",  count: "2.1M posts" },
  { rank: 2, label: "GPT-5",         count: "890K posts" },
  { rank: 3, label: "#Sensex95K",    count: "456K posts" },
  { rank: 4, label: "Dune Messiah",  count: "381K posts" },
  { rank: 5, label: "#NASAArtemis",  count: "290K posts" },
];

export const NEWS_API_BASE = "https://newsapi.org/v2";
export const TMDB_BASE = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w780";

export const CATEGORY_NEWS_QUERY: Record<string, string> = {
  technology:    "technology",
  sports:        "sports",
  finance:       "business",
  health:        "health",
  science:       "science",
  entertainment: "entertainment",
};
