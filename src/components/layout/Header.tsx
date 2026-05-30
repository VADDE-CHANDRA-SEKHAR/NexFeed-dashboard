"use client";

import { useState } from "react";
import { Search, Bell, Sun, Moon, LayoutGrid, List, User, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { toggleDarkMode, setViewMode } from "@/store/slices/preferencesSlice";

interface HeaderProps {
  search: string;
  onSearchChange: (v: string) => void;
}

export function Header({ search, onSearchChange }: HeaderProps) {
  const dispatch  = useAppDispatch();
  const dark      = useAppSelector((s) => s.preferences.darkMode);
  const viewMode  = useAppSelector((s) => s.preferences.viewMode);
  const [focused, setFocused] = useState(false);

  return (
    <header
      data-testid="header"
      style={{
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border)",
        padding: "10px 22px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Search */}
      <div style={{ flex: 1, maxWidth: 440, position: "relative" }}>
        <Search size={13} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
        <input
          data-testid="search-input"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search articles, movies, posts..."
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
            border: `1px solid ${focused ? "var(--accent)" : "var(--border)"}`,
            borderRadius: 9,
            padding: "8px 32px",
            color: "var(--text-primary)",
            fontSize: 12.5,
            outline: "none",
            boxSizing: "border-box",
            transition: "border-color 0.2s",
          }}
        />
        {search && (
          <X
            size={12}
            onClick={() => onSearchChange("")}
            style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "var(--text-muted)" }}
          />
        )}
      </div>

      {/* Icon buttons */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* View toggle */}
        <button
          data-testid="view-toggle"
          onClick={() => dispatch(setViewMode(viewMode === "grid" ? "list" : "grid"))}
          aria-label="Toggle view mode"
          style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 7, padding: "6px 9px", cursor: "pointer", color: "var(--text-secondary)", display: "flex" }}
        >
          {viewMode === "grid" ? <List size={15} /> : <LayoutGrid size={15} />}
        </button>

        {/* Dark mode toggle */}
        <button
          data-testid="dark-mode-toggle"
          onClick={() => dispatch(toggleDarkMode())}
          aria-label="Toggle dark mode"
          style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 7, padding: "6px 9px", cursor: "pointer", color: "var(--text-secondary)", display: "flex" }}
        >
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Notifications */}
        <button style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 7, padding: "6px 9px", cursor: "pointer", color: "var(--text-secondary)", display: "flex", position: "relative" }}>
          <Bell size={15} />
          <span style={{ position: "absolute", top: 5, right: 5, width: 6, height: 6, background: "var(--pink)", borderRadius: "50%" }} />
        </button>

        {/* Avatar */}
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), var(--teal))", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
          <User size={14} color="#fff" />
        </div>
      </div>
    </header>
  );
}
