import { configureStore } from "@reduxjs/toolkit";
import preferencesReducer, {
  toggleCategory, toggleContentType, toggleDarkMode,
  setDarkMode, setViewMode, setCategories,
} from "@/store/slices/preferencesSlice";

function makeStore() {
  return configureStore({ reducer: { preferences: preferencesReducer } });
}

describe("preferencesSlice", () => {
  it("toggleCategory removes active category", () => {
    const store = makeStore();
    store.dispatch(toggleCategory("technology"));
    expect(store.getState().preferences.categories).not.toContain("technology");
  });

  it("toggleCategory adds back removed category", () => {
    const store = makeStore();
    store.dispatch(toggleCategory("technology"));
    store.dispatch(toggleCategory("technology"));
    expect(store.getState().preferences.categories).toContain("technology");
  });

  it("toggleContentType removes active type", () => {
    const store = makeStore();
    store.dispatch(toggleContentType("news"));
    expect(store.getState().preferences.contentTypes).not.toContain("news");
  });

  it("toggleDarkMode flips from true to false", () => {
    const store = makeStore();
    expect(store.getState().preferences.darkMode).toBe(true);
    store.dispatch(toggleDarkMode());
    expect(store.getState().preferences.darkMode).toBe(false);
  });

  it("toggleDarkMode can be toggled back", () => {
    const store = makeStore();
    store.dispatch(toggleDarkMode());
    store.dispatch(toggleDarkMode());
    expect(store.getState().preferences.darkMode).toBe(true);
  });

  it("setDarkMode sets explicit value", () => {
    const store = makeStore();
    store.dispatch(setDarkMode(false));
    expect(store.getState().preferences.darkMode).toBe(false);
  });

  it("setViewMode sets to list", () => {
    const store = makeStore();
    store.dispatch(setViewMode("list"));
    expect(store.getState().preferences.viewMode).toBe("list");
  });

  it("setCategories replaces all categories", () => {
    const store = makeStore();
    store.dispatch(setCategories(["sports", "health"]));
    expect(store.getState().preferences.categories).toEqual(["sports", "health"]);
  });
});
