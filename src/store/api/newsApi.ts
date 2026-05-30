import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { MOCK_CONTENT } from "@/lib/mockData";
import type { ContentItem, NewsAPIResponse } from "@/types";

const NEWS_API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;

// Transforms a NewsAPI article into our ContentItem shape
function transformArticle(article: NewsAPIResponse["articles"][number], idx: number): ContentItem {
  return {
    id: `news-live-${idx}`,
    type: "news",
    category: "technology",
    title: article.title,
    description: article.description ?? "No description available.",
    imageUrl: article.urlToImage ?? `https://picsum.photos/seed/live${idx}/400/220`,
    source: article.source.name,
    publishedAt: new Date(article.publishedAt).toLocaleString(),
    tag: "News",
    isTrending: false,
  };
}

export const newsApi = createApi({
  reducerPath: "newsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://newsapi.org/v2" }),
  endpoints: (builder) => ({
    getTopHeadlines: builder.query<ContentItem[], string>({
      queryFn: async (category) => {
        // Return mock data if API key is missing
        if (!NEWS_API_KEY || NEWS_API_KEY === "your_newsapi_key_here") {
          const mockNews = MOCK_CONTENT.filter((i) => i.type === "news");
          return { data: mockNews };
        }
        try {
          const res = await fetch(
            `https://newsapi.org/v2/top-headlines?category=${category}&country=us&pageSize=10&apiKey=${NEWS_API_KEY}`
          );
          const data: NewsAPIResponse = await res.json();
          if (data.status !== "ok") throw new Error("NewsAPI error");
          return { data: data.articles.map(transformArticle) };
        } catch (err) {
          // Graceful fallback to mock data on API error
          const mockNews = MOCK_CONTENT.filter((i) => i.type === "news");
          return { data: mockNews };
        }
      },
    }),
  }),
});

export const { useGetTopHeadlinesQuery } = newsApi;
