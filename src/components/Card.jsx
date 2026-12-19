/** Surface that groups related content. `court` adds a coloured edge so a card can say whose move it is. */
export default function Card({ title, meta, court, as: Tag = "section", className = "", children, ...props }) {
  return (
    <Tag className={`card ${court ? `card--${court}` : ""} ${className}`.trim()} {...props}>
      {(title || meta) && (
        <header className="card__head">
          {title && <h3 className="card__title">{title}</h3>}
          {meta && <div className="card__meta">{meta}</div>}
        </header>
      )}
      <div className="card__body">{children}</div>
    </Tag>
  );
}
