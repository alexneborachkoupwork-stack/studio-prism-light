import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function useTheme() {
  // Starts as "light" for SSR safety; useEffect corrects to stored/system preference before first paint.
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    let initial: Theme = "light";
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") {
        initial = stored;
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initial = "dark";
      }
    } catch {
      // localStorage blocked (private browsing) or matchMedia unavailable.
    }
    applyTheme(initial);
    setTheme(initial);
  }, []);

  const toggle = () => {
    // Read current theme from closure (always fresh — toggle is recreated each render).
    const next: Theme = theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing may block localStorage writes.
    }
    setTheme(next);
  };

  return { theme, toggle };
}
