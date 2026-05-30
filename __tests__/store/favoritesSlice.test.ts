import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer, {
  toggleFavorite, clearFavorites, setFavorites,
} from "@/store/slices/favoritesSlice";

function makeStore(initial: string[] = []) {
  return configureStore({
    reducer: { favorites: favoritesReducer },
    preloadedState: { favorites: { ids: initial } },
  });
}

describe("favoritesSlice", () => {
  it("adds id when not favorited", () => {
    const store = makeStore();
    store.dispatch(toggleFavorite("n1"));
    expect(store.getState().favorites.ids).toContain("n1");
  });

  it("removes id when already favorited", () => {
    const store = makeStore(["n1"]);
    store.dispatch(toggleFavorite("n1"));
    expect(store.getState().favorites.ids).not.toContain("n1");
  });

  it("clearFavorites empties the list", () => {
    const store = makeStore(["n1", "n2", "m1"]);
    store.dispatch(clearFavorites());
    expect(store.getState().favorites.ids).toHaveLength(0);
  });

  it("setFavorites replaces the list", () => {
    const store = makeStore(["n1"]);
    store.dispatch(setFavorites(["m1", "m2"]));
    expect(store.getState().favorites.ids).toEqual(["m1", "m2"]);
  });
});
