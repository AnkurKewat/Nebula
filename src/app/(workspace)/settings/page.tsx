import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto pb-20 pt-4 px-4 sm:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted text-lg">Manage your workspace preferences and API configuration.</p>
      </div>
      <div className="h-40 border border-dashed border-white/10 rounded-2xl flex items-center justify-center text-muted">
        Settings configuration coming soon.
      </div>
    </div>
  );
}
