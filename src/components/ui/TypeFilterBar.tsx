"use client";

import { Newspaper, Film, MessageSquare } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { toggleContentType } from "@/store/slices/preferencesSlice";
import type { ContentType } from "@/types";

const TYPE_META: { type: ContentType; icon: React.ElementType; label: string }[] = [
  { type: "news",   icon: Newspaper,     label: "News"   },
  { type: "movie",  icon: Film,          label: "Movies" },
  { type: "social", icon: MessageSquare, label: "Social" },
];

export function TypeFilterBar() {
  const dispatch    = useAppDispatch();
  const activeTypes = useAppSelector((s) => s.preferences.contentTypes);

  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {TYPE_META.map(({ type, icon: Icon, label }) => {
        const active = activeTypes.includes(type);
        return (
          <button
            key={type}
            data-testid={`filter-${type}`}
            onClick={() => dispatch(toggleContentType(type))}
            style={{
              background: active ? "rgba(91,127,255,0.18)" : "transparent",
              border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
              color: active ? "var(--accent)" : "var(--text-secondary)",
              borderRadius: 20,
              padding: "4px 13px",
              fontSize: 11.5,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "all 0.15s",
            }}
          >
            <Icon size={11} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
