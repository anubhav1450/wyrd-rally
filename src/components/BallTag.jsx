/**
 * The product's signature tag: whose court is the ball in, and for how long?
 * court: "us" | "them" | "done". Past `stallAfter` days it escalates to the "late" colour.
 */
const LABEL = { us: "Our move", them: "Their move", done: "Done" };

export default function BallTag({ court, days, stallAfter = 5, compact = false }) {
  const stalled = court !== "done" && typeof days === "number" && days >= stallAfter;
  const age = typeof days === "number" && court !== "done" ? (days === 0 ? "today" : `${days}d`) : null;
  const label = LABEL[court];
  const spoken = age ? `${label}, waiting ${days === 0 ? "since today" : `${days} days`}${stalled ? ", stalled" : ""}` : label;

  return (
    <span className={`ball-tag ball-tag--${court} ${stalled ? "is-stalled" : ""}`.trim()} aria-label={spoken} role="img">
      <span className="ball-tag__ball" aria-hidden="true" />
      {!compact && <span className="ball-tag__label" aria-hidden="true">{label}</span>}
      {age && <span className="ball-tag__age" aria-hidden="true">{age}</span>}
    </span>
  );
}
