"use client";

import { ChevronRight, Zap } from "lucide-react";
import { useAppSelector } from "@/store";
import { ContentCard } from "./ContentCard";
import { MOCK_CONTENT } from "@/lib/mockData";
import { TRENDING_TOPICS } from "@/lib/constants";

export function TrendingSection() {
  const contentTypes = useAppSelector((s) => s.preferences.contentTypes);
  const hotItems     = MOCK_CONTENT.filter((i) => i.isTrending && contentTypes.includes(i.type));

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 270px", gap: 22, alignItems: "start" }}>
      {/* Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {hotItems.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>

      {/* Trending Topics sidebar */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 18, position: "sticky", top: 22 }}>
        <h2 style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 14px", display: "flex", alignItems: "center", gap: 7 }}>
          <Zap size={14} color="#FFB800" />
          Trending Topics
        </h2>
        {TRENDING_TOPICS.map(({ rank, label, count }) => (
          <div
            key={rank}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: rank < 5 ? "1px solid var(--border)" : "none", cursor: "pointer" }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", width: 18, textAlign: "center" }}>{rank}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{label}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{count}</div>
            </div>
            <ChevronRight size={13} style={{ color: "var(--text-muted)" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
