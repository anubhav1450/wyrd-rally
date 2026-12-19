/** Inline message. Tones follow the ball: us, them, late, warn, done. Late interrupts screen readers. */
export function Alert({ tone = "them", title, meta, action, children }) {
  return (
    <div className={`r-alert r-alert--${tone}`} role={tone === "late" ? "alert" : "status"}>
      <div className="r-alert__content">
        {title && <p className="r-alert__title">{title}</p>}
        <div className="r-alert__body">{children}</div>
        {meta && <div className="r-alert__meta">{meta}</div>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
