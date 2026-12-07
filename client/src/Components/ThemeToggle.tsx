"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { IconSun, IconMoon } from "@tabler/icons-react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-xl border border-white/10 bg-muted/40 animate-pulse" />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative p-2 rounded-xl border border-border bg-card/80 hover:bg-muted/80 backdrop-blur-md transition-all duration-200 text-foreground group"
      aria-label="Toggle theme"
      title={`Switch to ${isDark ? "Light" : "Dark"} mode`}
    >
      <div className="relative size-5 flex items-center justify-center">
        {isDark ? (
          <IconSun className="size-4.5 text-amber-400 group-hover:rotate-45 transition-transform duration-300" stroke={1.8} />
        ) : (
          <IconMoon className="size-4.5 text-indigo-500 group-hover:-rotate-12 transition-transform duration-300" stroke={1.8} />
        )}
      </div>
    </button>
  );
}

