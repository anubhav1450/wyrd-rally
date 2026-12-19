export function Tabs({ items, value, onChange, ariaLabel = "Tabs" }) {
  return (
    <div className="r-tabs" role="tablist" aria-label={ariaLabel}>
      {items.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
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
