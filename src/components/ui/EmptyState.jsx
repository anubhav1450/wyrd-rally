export function EmptyState({ title, description, action }) {
  return (
    <div className="r-empty">
      <h3 className="r-empty__title">{title}</h3>
      {description && <p className="r-empty__desc">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
