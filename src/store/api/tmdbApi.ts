import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { MOCK_CONTENT } from "@/lib/mockData";
import type { ContentItem, TMDBResponse } from "@/types";

const TMDB_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_IMG = "https://image.tmdb.org/t/p/w780";

function transformMovie(movie: TMDBResponse["results"][number], idx: number): ContentItem {
  return {
    id: `movie-live-${movie.id}`,
    type: "movie",
    category: "entertainment",
    title: movie.title,
    description: movie.overview,
    imageUrl: movie.backdrop_path
      ? `${TMDB_IMG}${movie.backdrop_path}`
      : `https://picsum.photos/seed/mv${idx}/400/220`,
    source: "TMDB",
    publishedAt: movie.release_date,
    tag: "Movie",
    isTrending: movie.vote_average > 7.5,
    rating: Math.round(movie.vote_average * 10) / 10,
  };
}

export const tmdbApi = createApi({
  reducerPath: "tmdbApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.themoviedb.org/3" }),
  endpoints: (builder) => ({
    getTrendingMovies: builder.query<ContentItem[], void>({
      queryFn: async () => {
        if (!TMDB_KEY || TMDB_KEY === "your_tmdb_api_key_here") {
          const mockMovies = MOCK_CONTENT.filter((i) => i.type === "movie");
          return { data: mockMovies };
        }
        try {
          const res = await fetch(
            `https://api.themoviedb.org/3/trending/movie/week?api_key=${TMDB_KEY}`
          );
          const data: TMDBResponse = await res.json();
          return { data: data.results.map(transformMovie) };
        } catch {
          const mockMovies = MOCK_CONTENT.filter((i) => i.type === "movie");
          return { data: mockMovies };
        }
      },
    }),
  }),
});

export const { useGetTrendingMoviesQuery } = tmdbApi;
