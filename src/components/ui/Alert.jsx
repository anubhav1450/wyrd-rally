export function Alert({ tone = "info", title, meta, action, children }) {
  return (
    <div className={`r-alert r-alert--${tone}`} role="status">
      <div className="r-alert__content">
        {title && <p className="r-alert__title">{title}</p>}
        <div className="r-alert__body">{children}</div>
        {meta && <div className="r-alert__meta">{meta}</div>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
