"use client";
// Toast is rendered inside DashboardLayout via Redux state (ui.toast).
// This file exports a hook for dispatching toasts from anywhere.

import { useAppDispatch } from "@/store";
import { showToast } from "@/store/slices/uiSlice";

export function useToast() {
  const dispatch = useAppDispatch();
  return (message: string) => dispatch(showToast(message));
}
