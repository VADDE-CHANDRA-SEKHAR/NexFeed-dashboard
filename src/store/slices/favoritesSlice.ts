import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FavoritesState } from "@/types";

const initialState: FavoritesState = {
  ids: ["n1", "m4"],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const idx = state.ids.indexOf(action.payload);
      if (idx >= 0) {
        state.ids.splice(idx, 1);
      } else {
        state.ids.push(action.payload);
      }
    },
    clearFavorites(state) {
      state.ids = [];
    },
    setFavorites(state, action: PayloadAction<string[]>) {
      state.ids = action.payload;
    },
  },
});

export const { toggleFavorite, clearFavorites, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
