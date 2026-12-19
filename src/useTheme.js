import { useState } from "react";

/** Reads and flips the theme. index.html applies the saved choice before first paint. */
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "light");
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("rally-theme", next);
    } catch {
      /* private mode: the choice just won't persist */
    }
    setTheme(next);
  }
  return [theme, toggle];
}
