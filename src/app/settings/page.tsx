"use client";
// Standalone settings page route (navigable via /settings)
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { SettingsPage } from "@/components/settings/SettingsPage";
import { useState } from "react";

export default function SettingsRoute() {
  const [search, setSearch] = useState("");
  return (
    <DashboardLayout>
      <Header search={search} onSearchChange={setSearch} />
      <main style={{ flex: 1, padding: 22 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 18px" }}>⚙️ Settings</h1>
        <SettingsPage />
      </main>
    </DashboardLayout>
  );
}
