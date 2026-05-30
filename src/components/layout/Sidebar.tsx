"use client";

import { Home, TrendingUp, Heart, Settings, Sparkles, Menu } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { toggleSidebar, setActiveSection } from "@/store/slices/uiSlice";
import type { Section } from "@/types";
import clsx from "clsx";

const NAV_ITEMS: { id: Section; icon: React.ElementType; label: string }[] = [
  { id: "feed",      icon: Home,        label: "My Feed"  },
  { id: "trending",  icon: TrendingUp,  label: "Trending" },
  { id: "favorites", icon: Heart,       label: "Favorites"},
  { id: "settings",  icon: Settings,    label: "Settings" },
];

export function Sidebar() {
  const dispatch  = useAppDispatch();
  const collapsed = useAppSelector((s) => s.ui.sidebarCollapsed);
  const active    = useAppSelector((s) => s.ui.activeSection);
  const favCount  = useAppSelector((s) => s.favorites.ids.length);
  const dark      = useAppSelector((s) => s.preferences.darkMode);

  return (
    <aside
      data-testid="sidebar"
      style={{
        width: collapsed ? 60 : 210,
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border)",
        transition: "width 0.25s ease",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflow: "hidden",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo */}
      <div style={{ padding: "16px 12px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 9 }}>
        <div style={{ width: 30, height: 30, borderRadius: 9, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Sparkles size={14} color="#fff" />
        </div>
        {!collapsed && (
          <span style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", whiteSpace: "nowrap", letterSpacing: "-0.3px" }}>
            NexFeed
          </span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "10px 7px" }}>
        {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            data-testid={`nav-${id}`}
            onClick={() => dispatch(setActiveSection(id))}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "9px 10px",
              borderRadius: 9,
              border: "none",
              background: active === id ? "rgba(91,127,255,0.15)" : "transparent",
              color: active === id ? "var(--accent)" : "var(--text-secondary)",
              cursor: "pointer",
              marginBottom: 3,
              transition: "all 0.15s",
              justifyContent: collapsed ? "center" : "flex-start",
            }}
          >
            <Icon size={17} />
            {!collapsed && (
              <>
                <span style={{ fontSize: 13, fontWeight: active === id ? 600 : 400 }}>{label}</span>
                {id === "favorites" && favCount > 0 && (
                  <span style={{ marginLeft: "auto", background: "var(--pink)", color: "#fff", borderRadius: 20, fontSize: 11, fontWeight: 700, padding: "1px 7px" }}>
                    {favCount}
                  </span>
                )}
              </>
            )}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div style={{ padding: "12px 7px", borderTop: "1px solid var(--border)" }}>
        <button
          onClick={() => dispatch(toggleSidebar())}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "flex-start", gap: 9, padding: "9px 10px", borderRadius: 9, border: "none", background: "transparent", color: "var(--text-secondary)", cursor: "pointer" }}
        >
          <Menu size={17} />
          {!collapsed && <span style={{ fontSize: 12 }}>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
