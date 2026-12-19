/** Inline message. Tones map to the ball colours: info (them), warn, late, done. */
export default function Alert({ tone = "info", title, children, action }) {
  const urgent = tone === "late";
  return (
    <div className={`alert alert--${tone}`} role={urgent ? "alert" : "status"}>
      <span className="alert__mark" aria-hidden="true" />
      <div className="alert__body">
        {title && <p className="alert__title">{title}</p>}
        {children && <p className="alert__text">{children}</p>}
      </div>
      {action && <div className="alert__action">{action}</div>}
    </div>
  );
}
