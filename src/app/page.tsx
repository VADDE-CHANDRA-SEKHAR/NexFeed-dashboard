"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { FeedSection } from "@/components/feed/FeedSection";
import { TrendingSection } from "@/components/feed/TrendingSection";
import { FavoritesSection } from "@/components/feed/FavoritesSection";
import { SettingsPage } from "@/components/settings/SettingsPage";
import { TypeFilterBar } from "@/components/ui/TypeFilterBar";
import { useAppSelector } from "@/store";

export default function Home() {
  const [search, setSearch] = useState("");
  const activeSection = useAppSelector((s) => s.ui.activeSection);
  const favCount      = useAppSelector((s) => s.favorites.ids.length);

  const sectionTitles: Record<string, string> = {
    feed:      "My Feed",
    trending:  "🔥 Trending Now",
    favorites: "❤️ Favorites",
    settings:  "⚙️ Settings",
  };

  const sectionSubtitles: Record<string, string> = {
    feed:      "Drag cards to reorder",
    trending:  "Top content right now",
    favorites: `${favCount} saved item${favCount !== 1 ? "s" : ""}`,
    settings:  "Customize your experience",
  };

  return (
    <DashboardLayout>
      <Header search={search} onSearchChange={setSearch} />

      <main style={{ flex: 1, padding: "22px", overflow: "auto" }}>
        {/* Section header */}
        <div style={{ marginBottom: 18, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 3px", letterSpacing: "-0.3px" }}>
              {sectionTitles[activeSection]}
            </h1>
            <p style={{ fontSize: 11.5, color: "var(--text-muted)", margin: 0 }}>
              {sectionSubtitles[activeSection]}
            </p>
          </div>
          {(activeSection === "feed" || activeSection === "trending") && <TypeFilterBar />}
        </div>

        {/* Content */}
        {activeSection === "feed"      && <FeedSection searchQuery={search} />}
        {activeSection === "trending"  && <TrendingSection />}
        {activeSection === "favorites" && <FavoritesSection />}
        {activeSection === "settings"  && <SettingsPage />}
      </main>
    </DashboardLayout>
  );
}
