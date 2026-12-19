const MOVE_LABELS = {
  us: "Our move",
  them: "Waiting on them",
  done: "Done",
  late: "Late",
  warn: "Watch",
  tool: "",
};

export function StatusTag({ tone = "us", label, className = "" }) {
  const text = label || MOVE_LABELS[tone] || tone;
  const glyph =
    tone === "us"
      ? "→"
      : tone === "them"
        ? "◔"
        : tone === "late"
          ? "!"
          : tone === "done"
            ? "✓"
            : null;

  return (
    <span className={`r-tag r-tag--${tone} ${className}`.trim()}>
      {glyph && <span aria-hidden="true">{glyph}</span>}
      <span>{text}</span>
    </span>
  );
}
