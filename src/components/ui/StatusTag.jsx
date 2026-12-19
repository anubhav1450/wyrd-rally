const MOVE_LABELS = {
  us: "Our move",
  them: "Waiting on them",
  done: "Done",
  late: "Late",
  warn: "Watch",
  tool: "",
};

const GLYPHS = { us: "→", them: "◔", late: "!", done: "✓" };

/**
 * Tag for whose move it is. Pass `days` to show how long it has been in that court;
 * from `stallAfter` days on, the age turns red and the tag gets a ring so stalled items stand out.
 * A glyph accompanies every colour so the meaning never depends on colour alone.
 */
export function StatusTag({ tone = "us", label, days, stallAfter = 5, className = "" }) {
  const text = label || MOVE_LABELS[tone] || tone;
  const glyph = GLYPHS[tone] || null;
  const hasAge = typeof days === "number" && tone !== "done" && tone !== "tool";
  const stalled = hasAge && days >= stallAfter;
  const age = hasAge ? (days === 0 ? "today" : `${days}d`) : null;
  const spoken = hasAge ? `${text}, ${days === 0 ? "since today" : `${days} ${days === 1 ? "day" : "days"}`}${stalled ? ", stalled" : ""}` : undefined;

  return (
    <span
      className={`r-tag r-tag--${tone} ${stalled ? "is-stalled" : ""} ${className}`.trim()}
      aria-label={spoken}
    >
      {glyph && <span aria-hidden="true">{glyph}</span>}
      <span>{text}</span>
      {age && <span className="r-tag__age" aria-hidden="true">{age}</span>}
    </span>
  );
}
