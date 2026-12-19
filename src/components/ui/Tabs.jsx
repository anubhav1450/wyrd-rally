import { useRef } from "react";

/** Pill tabs with arrow-key navigation. The caller renders the panel with id `panel-{value}`. */
export function Tabs({ items, value, onChange, ariaLabel = "Tabs" }) {
  const refs = useRef({});

  function onKeyDown(e) {
    const i = items.findIndex((t) => t.value === value);
    let next = null;
    if (e.key === "ArrowRight") next = (i + 1) % items.length;
    if (e.key === "ArrowLeft") next = (i - 1 + items.length) % items.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = items.length - 1;
    if (next === null) return;
    e.preventDefault();
    onChange(items[next].value);
    refs.current[items[next].value]?.focus();
  }

  return (
    <div className="r-tabs" role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown}>
      {items.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            ref={(el) => (refs.current[tab.value] = el)}
            type="button"
            role="tab"
            id={`tab-${tab.value}`}
            aria-selected={active}
            aria-controls={`panel-${tab.value}`}
            tabIndex={active ? 0 : -1}
            className={`r-tab ${active ? "is-active" : ""}`.trim()}
            onClick={() => onChange(tab.value)}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && <span className="r-tab__count">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
