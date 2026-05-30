"use client";

import { LayoutGrid, List, User, RefreshCw } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { toggleCategory, toggleDarkMode, setViewMode } from "@/store/slices/preferencesSlice";
import { ALL_CATEGORIES } from "@/lib/constants";

export function SettingsPage() {
  const dispatch   = useAppDispatch();
  const dark       = useAppSelector((s) => s.preferences.darkMode);
  const viewMode   = useAppSelector((s) => s.preferences.viewMode);
  const categories = useAppSelector((s) => s.preferences.categories);

  return (
    <div style={{ maxWidth: 560 }}>
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 22, marginBottom: 14 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 3px" }}>Content Categories</h2>
        <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: "0 0 14px" }}>Select which topics appear in your personalized feed</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} data-testid="category-filters">
          {ALL_CATEGORIES.map((cat) => {
            const active = categories.includes(cat);
            return (
              <button key={cat} data-testid={`cat-${cat}`} onClick={() => dispatch(toggleCategory(cat))}
                style={{ background: active ? "var(--accent)" : "transparent", color: active ? "#fff" : "var(--text-secondary)", border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`, borderRadius: 20, padding: "6px 15px", fontSize: 12.5, fontWeight: 500, cursor: "pointer", transition: "all 0.15s", textTransform: "capitalize" }}>
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 22, marginBottom: 14 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 3px" }}>Appearance</h2>
        <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: "0 0 14px" }}>Customize the look and feel of your dashboard</p>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--text-primary)" }}>Dark Mode</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Toggle between light and dark themes</div>
          </div>
          <button onClick={() => dispatch(toggleDarkMode())} data-testid="settings-dark-toggle"
            style={{ width: 42, height: 23, borderRadius: 12, background: dark ? "var(--accent)" : "var(--border)", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
            <div style={{ width: 17, height: 17, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: dark ? 22 : 3, transition: "left 0.2s" }} />
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--text-primary)" }}>View Mode</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Switch between grid and list layout</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {(["grid", "list"] as const).map((v) => (
              <button key={v} onClick={() => dispatch(setViewMode(v))}
                style={{ background: viewMode === v ? "var(--accent)" : "transparent", color: viewMode === v ? "#fff" : "var(--text-secondary)", border: `1px solid ${viewMode === v ? "var(--accent)" : "var(--border)"}`, borderRadius: 7, padding: "5px 12px", fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                {v === "grid" ? <LayoutGrid size={12} /> : <List size={12} />}
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 22 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 3px" }}>Profile</h2>
        <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: "0 0 14px" }}>Your account information</p>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), var(--teal))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <User size={20} color="#fff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Sekhar</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>vaddchandrasekhar@gmail.com</div>
            <div style={{ fontSize: 11, color: "var(--teal)", marginTop: 3, fontWeight: 500 }}>Active · Hyderabad, IN</div>
          </div>
          <button style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 7, padding: "6px 12px", fontSize: 12, color: "var(--text-secondary)", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
            <RefreshCw size={12} /> Edit
          </button>
        </div>
      </div>
    </div>
  );
}
