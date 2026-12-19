export function Input({
  label,
  id,
  value,
  onChange,
  onClear,
  className = "",
  ...props
}) {
  const showClear = Boolean(onClear && value);
  return (
    <div className={`r-field ${className}`.trim()}>
      {label && (
        <label className="r-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="r-input-wrap">
        <input
          id={id}
          value={value}
          onChange={onChange}
          className={`r-input ${showClear ? "r-input--with-clear" : ""}`.trim()}
          {...props}
        />
        {showClear && (
          <button
            type="button"
            className="r-input-clear"
            onClick={onClear}
            aria-label="Clear input"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export function Select({ label, id, children, className = "", ...props }) {
  return (
    <div className={`r-field ${className}`.trim()}>
      {label && (
        <label className="r-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <select id={id} className="r-select" {...props}>
        {children}
      </select>
    </div>
  );
}
