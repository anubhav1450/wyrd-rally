import { useEffect, useRef, useState } from "react";
import { Button, Select } from "./ui";
import { CLIENTS, ROLE_PRESETS, TOOLS } from "../data/rallyData.js";
import { useRally } from "../store.js";

function ourMoveCount(items, toolId) {
  return items.filter((i) => i.tool === toolId && i.move === "us").length;
}

const nextCall = [...CLIENTS].sort((a, b) => new Date(a.callAt) - new Date(b.callAt))[0];

function NavLink({ href, active, muted, children, badge }) {
  return (
    <a
      href={href}
      className={`r-nav-item ${active ? "is-active" : ""} ${muted ? "is-muted" : ""}`.trim()}
      aria-current={active ? "page" : undefined}
    >
      <span>{children}</span>
      {badge ? <span className="r-nav-badge r-nav-badge--us" title={`${badge} waiting on us`}>{badge}</span> : null}
    </a>
  );
}

/**
 * App frame: sidebar on desktop, slide-over menu on phones.
 * A role only brings its own tools to the front. The rest stay one click away under "More tools",
 * so nobody is locked out of a tool and nobody has to wade through five to find two.
 */
export default function Shell({ route, role, onRoleChange, theme, onToggleTheme, children }) {
  const { items } = useRally();
  // The menu is "open at" a route, so navigating anywhere closes it without an effect.
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === route;
  const setOpen = (v) => setOpenAt(v ? route : null);
  const [showMore, setShowMore] = useState(false);
  const menuBtn = useRef(null);
  const sidebar = useRef(null);

  const mine = TOOLS.filter((t) => role.tools.includes(t.id));
  const others = TOOLS.filter((t) => !role.tools.includes(t.id));
  const onHiddenTool = others.some((t) => route === `/tools/${t.id}`);

  // Escape closes the menu and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    sidebar.current?.querySelector("a, button, select")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="r-shell">
      <div className="r-mobile-bar">
        <Button
          ref={menuBtn}
          variant="secondary"
          size="sm"
          aria-expanded={open}
          aria-controls="r-sidebar"
          onClick={() => setOpen(true)}
        >
          ☰ Menu
        </Button>
        <span className="r-brand-title">Rally</span>
        <Button variant="ghost" size="sm" onClick={onToggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          {theme === "dark" ? "☀" : "◐"}
        </Button>
      </div>

      {open && <div className="r-mobile-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside id="r-sidebar" ref={sidebar} className={`r-sidebar ${open ? "is-open" : ""}`.trim()} aria-label="Sidebar">
        <div className="r-sidebar__head">
          <div>
            <p className="r-brand-title">Rally</p>
            <p className="r-brand-sub">Whose move is it?</p>
          </div>
          <Button className="r-sidebar__close" variant="ghost" size="sm" onClick={() => { setOpen(false); menuBtn.current?.focus(); }} aria-label="Close menu">
            ✕
          </Button>
        </div>

        <nav className="r-nav-section" aria-label="Main">
          <NavLink href="#/" active={route === "/"}>Home</NavLink>
          <NavLink href={`#/clients/${nextCall.id}/call`} active={/^\/clients\/.+\/call$/.test(route)}>Before the call</NavLink>
        </nav>

        <nav className="r-nav-section" aria-label="Your tools">
          <p className="r-nav-label">Your tools</p>
          {mine.map((t) => (
            <NavLink key={t.id} href={`#/tools/${t.id}`} active={route === `/tools/${t.id}`} badge={ourMoveCount(items, t.id)}>
              {t.label}
            </NavLink>
          ))}
        </nav>

        {others.length > 0 && (
          <nav className="r-nav-section" aria-label="More tools">
            <button
              type="button"
              className="r-nav-item r-nav-more"
              aria-expanded={showMore || onHiddenTool}
              aria-controls="r-more-tools"
              onClick={() => setShowMore((v) => !v)}
            >
              <span>More tools</span>
              <span className="r-nav-badge">{others.length} {showMore || onHiddenTool ? "▾" : "▸"}</span>
            </button>
            {(showMore || onHiddenTool) && (
              <div id="r-more-tools" className="r-nav-section">
                {others.map((t) => (
                  <NavLink key={t.id} href={`#/tools/${t.id}`} active={route === `/tools/${t.id}`} muted>
                    {t.label}
                  </NavLink>
                ))}
              </div>
            )}
          </nav>
        )}

        <nav className="r-nav-section" aria-label="System">
          <NavLink href="#/design-system" active={route === "/design-system"}>Design system</NavLink>
        </nav>

        <div className="r-role-box">
          <Select label="View as" id="r-role" value={role.id} onChange={(e) => onRoleChange(e.target.value)}>
            {ROLE_PRESETS.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </Select>
          <p className="r-role-hint">
            {role.label}: {role.subtitle.toLowerCase()}.{others.length > 0 && ' Other tools stay one click away under "More tools".'}
          </p>
          <Button className="r-desktop-theme-btn" variant="ghost" size="sm" onClick={onToggleTheme}>
            {theme === "dark" ? "☀ Light theme" : "◐ Dark theme"}
          </Button>
        </div>
      </aside>

      <div className="r-main-wrap">{children}</div>
    </div>
  );
}
