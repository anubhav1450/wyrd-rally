import { useId } from "react";

/** Text input with a visible label, optional hint and error. The error replaces the hint. */
export default function Input({ label, hint, error, className = "", ...props }) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;
  return (
    <div className={`field ${error ? "field--error" : ""} ${className}`.trim()}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="field__input"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={note ? noteId : undefined}
        {...props}
      />
      {note && (
        <p id={noteId} className="field__note">
          {note}
        </p>
      )}
    </div>
  );
}
