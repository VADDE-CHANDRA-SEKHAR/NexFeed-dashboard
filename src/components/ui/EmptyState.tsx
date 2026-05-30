"use client";

import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon: Icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <div style={{ textAlign: "center", padding: "70px 20px" }}>
      <Icon size={44} style={{ marginBottom: 14, opacity: 0.25, color: "var(--text-muted)" }} />
      <p style={{ fontSize: 16, fontWeight: 600, color: "var(--text-secondary)", margin: "0 0 6px" }}>{title}</p>
      <p style={{ fontSize: 12.5, color: "var(--text-muted)", margin: 0 }}>{subtitle}</p>
      {action && (
        <button
          onClick={action.onClick}
          style={{ marginTop: 18, background: "var(--accent)", color: "#fff", border: "none", borderRadius: 8, padding: "9px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
