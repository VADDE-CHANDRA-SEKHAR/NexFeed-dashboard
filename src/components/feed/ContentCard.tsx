"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Heart, Play, ExternalLink, Newspaper, Film, MessageSquare } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { toggleFavorite } from "@/store/slices/favoritesSlice";
import { showToast } from "@/store/slices/uiSlice";
import type { ContentItem } from "@/types";

interface ContentCardProps {
  item: ContentItem;
}

const TYPE_ICON = { news: Newspaper, movie: Film, social: MessageSquare };

export function ContentCard({ item }: ContentCardProps) {
  const dispatch = useAppDispatch();
  const isFav    = useAppSelector((s) => s.favorites.ids.includes(item.id));
  const viewMode = useAppSelector((s) => s.preferences.viewMode);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
  const dndStyle = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.3 : 1 };

  const Icon = TYPE_ICON[item.type];

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleFavorite(item.id));
    dispatch(showToast(isFav ? "Removed from favorites" : "Saved to favorites ❤️"));
  };

  if (viewMode === "list") {
    return (
      <div
        ref={setNodeRef}
        {...attributes}
        {...listeners}
        data-testid={`card-${item.id}`}
        style={{
          ...dndStyle,
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "14px 16px",
          display: "flex",
          gap: 16,
          alignItems: "flex-start",
          cursor: "grab",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
      >
        <img src={item.imageUrl} alt={item.title} style={{ width: 100, height: 70, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
            <span style={{ background: "var(--accent)", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 5 }}>{item.tag}</span>
            {item.isTrending && <span style={{ background: "rgba(255,95,135,0.85)", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 5 }}>🔥 Hot</span>}
            <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: "auto" }}>{item.publishedAt}</span>
          </div>
          <h3 style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text-primary)", margin: "0 0 4px", lineHeight: 1.4 }}>{item.title}</h3>
          <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: 0, lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical" }}>{item.description}</p>
        </div>
        <button
          onClick={handleFav}
          data-testid={`fav-btn-${item.id}`}
          style={{ background: isFav ? "rgba(255,95,135,0.12)" : "transparent", border: `1px solid ${isFav ? "rgba(255,95,135,0.4)" : "var(--border)"}`, borderRadius: 7, padding: "6px 9px", cursor: "pointer", color: isFav ? "var(--pink)" : "var(--text-muted)", display: "flex", flexShrink: 0 }}
        >
          <Heart size={13} fill={isFav ? "var(--pink)" : "none"} />
        </button>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      data-testid={`card-${item.id}`}
      style={{
        ...dndStyle,
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        overflow: "hidden",
        cursor: "grab",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = `${CSS.Transform.toString(transform) || ""} translateY(-3px)`;
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 14px 36px rgba(0,0,0,0.25)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = CSS.Transform.toString(transform) || "";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: "relative" }}>
        <img src={item.imageUrl} alt={item.title} style={{ width: "100%", height: 150, objectFit: "cover", display: "block" }} />
        <span style={{ position: "absolute", top: 9, left: 9, background: "var(--accent)", color: "#fff", fontSize: 10.5, fontWeight: 700, padding: "2px 8px", borderRadius: 5 }}>{item.tag}</span>
        {item.isTrending && (
          <span style={{ position: "absolute", top: 9, right: 9, background: "rgba(255,95,135,0.88)", color: "#fff", fontSize: 10.5, fontWeight: 700, padding: "2px 8px", borderRadius: 5 }}>🔥 Hot</span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "12px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
          <Icon size={11} style={{ color: "var(--text-muted)" }} />
          <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>{item.source}</span>
          <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: "auto" }}>{item.publishedAt}</span>
        </div>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", margin: "0 0 5px", lineHeight: 1.4, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
          {item.title}
        </h3>
        <p style={{ fontSize: 11.5, color: "var(--text-secondary)", margin: "0 0 11px", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
          {item.description}
        </p>

        {item.rating !== undefined && (
          <div style={{ fontSize: 11.5, color: "#FFB800", marginBottom: 8 }}>★ {item.rating} / 10</div>
        )}
        {item.likes !== undefined && (
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8 }}>
            ❤️ {(item.likes / 1000).toFixed(0)}K &nbsp;·&nbsp; 💬 {((item.replies ?? 0) / 1000).toFixed(1)}K
          </div>
        )}

        <div style={{ display: "flex", gap: 7 }}>
          <button
            onClick={(e) => e.stopPropagation()}
            style={{ flex: 1, background: "var(--accent)", color: "#fff", border: "none", borderRadius: 7, padding: "7px 0", fontSize: 11.5, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}
          >
            {item.type === "movie" ? <><Play size={11} />Watch</> : item.type === "social" ? <><ExternalLink size={11} />View</> : <><ExternalLink size={11} />Read</>}
          </button>
          <button
            data-testid={`fav-btn-${item.id}`}
            onClick={handleFav}
            style={{ background: isFav ? "rgba(255,95,135,0.12)" : "transparent", border: `1px solid ${isFav ? "rgba(255,95,135,0.4)" : "var(--border)"}`, borderRadius: 7, padding: "7px 10px", cursor: "pointer", color: isFav ? "var(--pink)" : "var(--text-muted)", display: "flex", transition: "all 0.15s" }}
          >
            <Heart size={12} fill={isFav ? "var(--pink)" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
}
