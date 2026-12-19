export function Card({ tone = "default", className = "", children }) {
  const toneClass = tone !== "default" ? `r-card--${tone}` : "";
  return <section className={`r-card ${toneClass} ${className}`.trim()}>{children}</section>;
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <header className="r-card__head">
      <div>
        <h2 className="r-card__title">{title}</h2>
        {subtitle && <p className="r-card__subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </header>
  );
}

export function CardBody({ flush = false, className = "", children }) {
  return (
    <div className={`r-card__body ${flush ? "r-card__body--flush" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}
