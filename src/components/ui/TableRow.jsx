import { StatusTag } from "./StatusTag";

export function TableRow({
  id,
  title,
  subtitle,
  nextStep,
  toolLabel,
  move = "us",
  isLate = false,
  ageLabel,
  nudge,
  stuck,
  owner,
  actions,
}) {
  const rowTone = move === "done" ? "done" : isLate ? "late" : move;

  return (
    <div className={`r-row r-row--${rowTone}`}>
      <div className="r-row__main">
        <div className="r-row__top">
          {toolLabel && <StatusTag tone="tool" label={toolLabel} />}
          {id && <span className="r-row__id">{id}</span>}
          <span className="r-row__title">{title}</span>
        </div>
        {subtitle && <div className="r-row__sub">{subtitle}</div>}
        {nextStep && <div className="r-row__next">Next: {nextStep}</div>}
      </div>

      <div className="r-row__tags">
        {isLate && move !== "done" && <StatusTag tone="late" label="Late" />}
        {nudge && move === "them" && (
          <StatusTag tone={nudge.level >= 3 ? "late" : "warn"} label={nudge.label} />
        )}
        {stuck > 0 && move !== "done" && <StatusTag tone="warn" label={`Stuck in a rally ×${stuck}`} />}
        <StatusTag tone={move} />
      </div>

      <div className="r-row__meta">
        {ageLabel && (
          <span className={`r-row__age ${isLate && move !== "done" ? "r-row__age--late" : ""}`.trim()}>
            {ageLabel}
          </span>
        )}
        {owner && <span className="r-row__owner">{owner}</span>}
      </div>

      {actions && <div className="r-row__actions">{actions}</div>}
    </div>
  );
}
