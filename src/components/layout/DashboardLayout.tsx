"use client";

import { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { useAppDispatch, useAppSelector } from "@/store";
import { clearToast } from "@/store/slices/uiSlice";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const dispatch = useAppDispatch();
  const toast    = useAppSelector((s) => s.ui.toast);
  const dark     = useAppSelector((s) => s.preferences.darkMode);

  // Apply dark class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Auto-clear toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => dispatch(clearToast()), 2200);
    return () => clearTimeout(t);
  }, [toast, dispatch]);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {children}
      </div>

      {/* Global Toast */}
      {toast && (
        <div
          data-testid="toast"
          style={{
            position: "fixed",
            bottom: 22,
            right: 22,
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            padding: "11px 18px",
            fontSize: 13,
            fontWeight: 500,
            color: "var(--text-primary)",
            zIndex: 200,
            boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
            animation: "fadeIn 0.2s ease forwards",
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
