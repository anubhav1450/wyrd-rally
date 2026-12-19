import { useId } from "react";

/** Wraps a control with a label and an optional hint or error. An error replaces the hint. */
function Field({ label, id, hint, error, className, children }) {
  const noteId = `${id}-note`;
  const note = error || hint;
  return (
    <div className={`r-field ${error ? "r-field--error" : ""} ${className}`.trim()}>
      {label && (
        <label className="r-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      {children(note ? noteId : undefined)}
      {note && (
        <p id={noteId} className="r-field__note">
          {note}
        </p>
      )}
    </div>
  );
}

export function Input({ label, id: idProp, hint, error, value, onChange, onClear, className = "", ...props }) {
  const auto = useId();
  const id = idProp || auto;
  const showClear = Boolean(onClear && value);
  return (
    <Field label={label} id={id} hint={hint} error={error} className={className}>
      {(describedBy) => (
        <div className="r-input-wrap">
          <input
            id={id}
            value={value}
            onChange={onChange}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={describedBy}
            className={`r-input ${showClear ? "r-input--with-clear" : ""}`.trim()}
            {...props}
          />
          {showClear && (
            <button type="button" className="r-input-clear" onClick={onClear} aria-label="Clear input">
              ✕
            </button>
          )}
        </div>
      )}
    </Field>
  );
}

export function Select({ label, id: idProp, hint, error, children, className = "", ...props }) {
  const auto = useId();
  const id = idProp || auto;
  return (
    <Field label={label} id={id} hint={hint} error={error} className={className}>
      {(describedBy) => (
        <select id={id} className="r-select" aria-invalid={error ? "true" : undefined} aria-describedby={describedBy} {...props}>
          {children}
        </select>
      )}
    </Field>
  );
}
