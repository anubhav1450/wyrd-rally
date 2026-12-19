import { useState } from "react";
import Button from "./Button.jsx";

/** Switches light/dark and remembers the choice. index.html applies the saved theme before first paint. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "light");
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("rally-theme", next); } catch { /* private mode: theme just won't persist */ }
    setTheme(next);
  }
  return (
    <Button variant="ghost" size="sm" onClick={toggle}>
      {theme === "dark" ? "Switch to light" : "Switch to dark"}
    </Button>
  );
}
