/** Table with a sticky header that scrolls sideways on narrow screens instead of breaking the layout. */
export function Table({ columns, caption, children }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table className="table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key || c} scope="col" className={c.align === "end" ? "is-end" : undefined}>
                {c.label || c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** One row. `court` marks the left edge; `onSelect` makes the whole row keyboard- and click-activatable. */
export function TableRow({ court, onSelect, children }) {
  const interactive = typeof onSelect === "function";
  return (
    <tr
      className={`table-row ${court ? `table-row--${court}` : ""} ${interactive ? "is-interactive" : ""}`.trim()}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? onSelect : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(e);
              }
            }
          : undefined
      }
    >
      {children}
    </tr>
  );
}
