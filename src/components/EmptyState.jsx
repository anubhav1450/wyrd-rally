/** What a list shows when there is nothing to show. Always says what happened and what to do. */
export default function EmptyState({ title, children, action }) {
  return (
    <div className="empty">
      <span className="empty__ball" aria-hidden="true" />
      <h3 className="empty__title">{title}</h3>
      {children && <p className="empty__text">{children}</p>}
      {action && <div className="empty__action">{action}</div>}
    </div>
  );
}
