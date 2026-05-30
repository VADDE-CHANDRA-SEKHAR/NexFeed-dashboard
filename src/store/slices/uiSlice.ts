import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MOCK_CONTENT } from "@/lib/mockData";
import type { UIState, Section } from "@/types";

const initialState: UIState = {
  sidebarCollapsed: false,
  activeSection: "feed",
  toast: null,
  feedOrder: MOCK_CONTENT.map((item) => item.id),
  currentPage: 1,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setActiveSection(state, action: PayloadAction<Section>) {
      state.activeSection = action.payload;
      state.currentPage = 1;
    },
    showToast(state, action: PayloadAction<string>) {
      state.toast = action.payload;
    },
    clearToast(state) {
      state.toast = null;
    },
    reorderFeed(state, action: PayloadAction<{ fromId: string; toId: string }>) {
      const { fromId, toId } = action.payload;
      const order = [...state.feedOrder];
      const fromIdx = order.indexOf(fromId);
      const toIdx = order.indexOf(toId);
      if (fromIdx === -1 || toIdx === -1) return;
      order.splice(fromIdx, 1);
      order.splice(toIdx, 0, fromId);
      state.feedOrder = order;
    },
    incrementPage(state) {
      state.currentPage += 1;
    },
    resetPage(state) {
      state.currentPage = 1;
    },
  },
});

export const {
  toggleSidebar,
  setActiveSection,
  showToast,
  clearToast,
  reorderFeed,
  incrementPage,
  resetPage,
} = uiSlice.actions;

export default uiSlice.reducer;
