"use client";

import { Heart } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { setActiveSection } from "@/store/slices/uiSlice";
import { ContentCard } from "./ContentCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { MOCK_CONTENT } from "@/lib/mockData";

export function FavoritesSection() {
  const dispatch  = useAppDispatch();
  const favIds    = useAppSelector((s) => s.favorites.ids);
  const favItems  = MOCK_CONTENT.filter((item) => favIds.includes(item.id));

  if (favItems.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="No favorites yet"
        subtitle="Heart any article, movie, or post to save it here"
        action={{ label: "Browse Feed", onClick: () => dispatch(setActiveSection("feed")) }}
      />
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
      {favItems.map((item) => (
        <ContentCard key={item.id} item={item} />
      ))}
    </div>
  );
}
