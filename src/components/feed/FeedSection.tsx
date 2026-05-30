"use client";

import { useCallback } from "react";
import {
  DndContext, closestCenter, PointerSensor,
  useSensor, useSensors, DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { reorderFeed, incrementPage } from "@/store/slices/uiSlice";
import { ContentCard } from "./ContentCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { MOCK_CONTENT } from "@/lib/mockData";
import { ITEMS_PER_PAGE } from "@/lib/constants";
import { useDebounce } from "@/hooks/useDebounce";

interface FeedSectionProps {
  searchQuery: string;
}

export function FeedSection({ searchQuery }: FeedSectionProps) {
  const dispatch     = useAppDispatch();
  const categories   = useAppSelector((s) => s.preferences.categories);
  const contentTypes = useAppSelector((s) => s.preferences.contentTypes);
  const feedOrder    = useAppSelector((s) => s.ui.feedOrder);
  const currentPage  = useAppSelector((s) => s.ui.currentPage);
  const viewMode     = useAppSelector((s) => s.preferences.viewMode);

  const debouncedQ = useDebounce(searchQuery, 300);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const filteredItems = MOCK_CONTENT
    .filter((item) => categories.includes(item.category))
    .filter((item) => contentTypes.includes(item.type))
    .filter((item) => {
      if (!debouncedQ) return true;
      const q = debouncedQ.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => feedOrder.indexOf(a.id) - feedOrder.indexOf(b.id));

  const shown    = filteredItems.slice(0, currentPage * ITEMS_PER_PAGE);
  const hasMore  = shown.length < filteredItems.length;
  const sortedIds = shown.map((i) => i.id);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (over && active.id !== over.id) {
        dispatch(reorderFeed({ fromId: String(active.id), toId: String(over.id) }));
      }
    },
    [dispatch]
  );

  if (filteredItems.length === 0) {
    return (
      <EmptyState
        icon={Search}
        title="No results found"
        subtitle={debouncedQ ? `No content matching "${debouncedQ}"` : "Try adjusting your category or content filters"}
      />
    );
  }

  return (
    <>
      {debouncedQ && (
        <div style={{ marginBottom: 14, padding: "9px 14px", background: "rgba(91,127,255,0.09)", border: "1px solid rgba(91,127,255,0.28)", borderRadius: 9, fontSize: 12.5, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 7 }}>
          <Search size={12} />
          Results for &ldquo;<strong style={{ color: "var(--text-primary)" }}>{debouncedQ}</strong>&rdquo; — {filteredItems.length} found
        </div>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sortedIds} strategy={viewMode === "grid" ? rectSortingStrategy : verticalListSortingStrategy}>
          <div style={{
            display: "grid",
            gridTemplateColumns: viewMode === "grid" ? "repeat(auto-fill, minmax(260px, 1fr))" : "1fr",
            gap: 14,
          }}>
            {shown.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {hasMore && (
        <div style={{ textAlign: "center", marginTop: 22 }}>
          <button
            data-testid="load-more"
            onClick={() => dispatch(incrementPage())}
            style={{ background: "var(--accent)", color: "#fff", border: "none", borderRadius: 9, padding: "10px 28px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            Load More ({filteredItems.length - shown.length} remaining)
          </button>
        </div>
      )}
    </>
  );
}
