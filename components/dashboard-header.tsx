"use client";

import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

export default function DashboardHeader() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = theme === "dark";

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm uppercase tracking-wide text-muted">
          {greeting()}
        </p>
        <h1 className="mt-1 text-2xl font-semibold">Personal Expense Dashboard</h1>
      </div>
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-card shadow-soft transition hover:-translate-y-0.5 hover:border-accent/40"
      >
        {mounted ? (
          isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />
        ) : null}
      </button>
    </header>
  );
}
