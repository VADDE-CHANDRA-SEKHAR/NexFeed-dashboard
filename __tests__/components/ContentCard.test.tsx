import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ContentCard } from "@/components/feed/ContentCard";
import favoritesReducer from "@/store/slices/favoritesSlice";
import preferencesReducer from "@/store/slices/preferencesSlice";
import uiReducer from "@/store/slices/uiSlice";
import type { ContentItem } from "@/types";

const mockItem: ContentItem = {
  id: "test-1",
  type: "news",
  category: "technology",
  title: "Test Article Title",
  description: "This is a test article description for unit testing purposes.",
  imageUrl: "https://picsum.photos/seed/test/400/220",
  source: "Test Source",
  publishedAt: "1h ago",
  tag: "Tech",
  isTrending: true,
};

function makeStore(favIds: string[] = []) {
  return configureStore({
    reducer: {
      favorites:   favoritesReducer,
      preferences: preferencesReducer,
      ui:          uiReducer,
    },
    preloadedState: {
      favorites: { ids: favIds },
    },
  });
}

function renderCard(favIds: string[] = []) {
  const store = makeStore(favIds);
  return { store, ...render(<Provider store={store}><ContentCard item={mockItem} /></Provider>) };
}

describe("ContentCard", () => {
  it("renders title", () => {
    renderCard();
    expect(screen.getByText("Test Article Title")).toBeInTheDocument();
  });

  it("renders description", () => {
    renderCard();
    expect(screen.getByText(/test article description/i)).toBeInTheDocument();
  });

  it("renders tag badge", () => {
    renderCard();
    expect(screen.getByText("Tech")).toBeInTheDocument();
  });

  it("renders Hot badge when isTrending", () => {
    renderCard();
    expect(screen.getByText(/hot/i)).toBeInTheDocument();
  });

  it("renders Read button for news type", () => {
    renderCard();
    expect(screen.getByText(/read/i)).toBeInTheDocument();
  });

  it("renders source and time", () => {
    renderCard();
    expect(screen.getByText("Test Source")).toBeInTheDocument();
    expect(screen.getByText("1h ago")).toBeInTheDocument();
  });

  it("toggles favorite on heart click", () => {
    const { store } = renderCard([]);
    const favBtn = screen.getByTestId("fav-btn-test-1");
    fireEvent.click(favBtn);
    expect(store.getState().favorites.ids).toContain("test-1");
  });

  it("removes from favorites when already favorited", () => {
    const { store } = renderCard(["test-1"]);
    const favBtn = screen.getByTestId("fav-btn-test-1");
    fireEvent.click(favBtn);
    expect(store.getState().favorites.ids).not.toContain("test-1");
  });

  it("renders Watch button for movie type", () => {
    const store = makeStore();
    const movieItem: ContentItem = { ...mockItem, id: "m-test", type: "movie", rating: 8.5 };
    render(<Provider store={store}><ContentCard item={movieItem} /></Provider>);
    expect(screen.getByText(/watch/i)).toBeInTheDocument();
    expect(screen.getByText(/8\.5/)).toBeInTheDocument();
  });

  it("renders likes count for social type", () => {
    const store = makeStore();
    const socialItem: ContentItem = { ...mockItem, id: "s-test", type: "social", likes: 25000, replies: 1200 };
    render(<Provider store={store}><ContentCard item={socialItem} /></Provider>);
    expect(screen.getByText(/25K/)).toBeInTheDocument();
  });
});
