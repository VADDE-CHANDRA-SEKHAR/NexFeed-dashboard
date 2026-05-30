import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { PreferencesState, Category, ContentType } from "@/types";

const initialState: PreferencesState = {
  categories: ["technology", "finance", "sports", "entertainment", "health", "science"],
  contentTypes: ["news", "movie", "social"],
  darkMode: true,
  viewMode: "grid",
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    toggleCategory(state, action: PayloadAction<Category>) {
      const idx = state.categories.indexOf(action.payload);
      if (idx >= 0) {
        state.categories.splice(idx, 1);
      } else {
        state.categories.push(action.payload);
      }
    },
    toggleContentType(state, action: PayloadAction<ContentType>) {
      const idx = state.contentTypes.indexOf(action.payload);
      if (idx >= 0) {
        state.contentTypes.splice(idx, 1);
      } else {
        state.contentTypes.push(action.payload);
      }
    },
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    setViewMode(state, action: PayloadAction<"grid" | "list">) {
      state.viewMode = action.payload;
    },
    setCategories(state, action: PayloadAction<Category[]>) {
      state.categories = action.payload;
    },
  },
});

export const {
  toggleCategory,
  toggleContentType,
  setDarkMode,
  toggleDarkMode,
  setViewMode,
  setCategories,
} = preferencesSlice.actions;

export default preferencesSlice.reducer;
