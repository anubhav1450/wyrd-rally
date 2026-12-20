import { useState } from "react";
import { Alert, Button, Card, CardBody, CardHeader, EmptyState, Select, TableRow } from "../components/ui";
import { CLIENTS, TOOLS, TOOL_MAP } from "../data/rallyData.js";
import { useRally } from "../store.js";
import { formatWhen } from "../clock.js";
import PassBall from "../components/PassBall.jsx";

const CLIENT_NAME = Object.fromEntries(CLIENTS.map((c) => [c.id, c.name]));
const PRIORITY_POINTS = { urgent: 30, high: 15, normal: 0 };
const SHOW_FIRST = 6;

/** Higher score = needs attention sooner. Late work first, then what is due today, then by priority. */
function attention(item) {
  return (item.isLate ? 100 : 0) + (item.dueToday ? 50 : 0) + (PRIORITY_POINTS[item.priority] || 0) + (item.nudge ? item.nudge.level * 10 : 0);
}

function Stat({ label, value, sub, tone, onClick, pressed }) {
  const body = (
    <>
      <span className="r-stat-label">{label}</span>
      <span className="r-stat-value">{value}</span>
      <span className="r-stat-sub">{sub}</span>
    </>
  );
  const cls = `r-stat-btn r-stat-btn--${tone}`;
  if (!onClick) return <div className={`${cls} is-static`}>{body}</div>;
  return (
    <button type="button" className={`${cls} ${pressed ? "is-active" : ""}`} aria-pressed={pressed} onClick={onClick}>
      {body}
    </button>
  );
}

function Column({ move, title, subtitle, items, empty }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, SHOW_FIRST);
  return (
    <Card tone={move}>
      <CardHeader title={title} subtitle={`${items.length} · ${subtitle}`} />
      <CardBody flush>
        {items.length === 0 ? (
          <EmptyState title={empty.title} description={empty.text} />
        ) : (
          <>
            {shown.map((i) => (
              <TableRow
                key={i.id}
                id={i.id}
                toolLabel={TOOL_MAP[i.tool].label}
                title={i.title}
                subtitle={[CLIENT_NAME[i.clientId], i.detail].filter(Boolean).join(" · ")}
                nextStep={i.nextStep}
                move={i.move}
                isLate={i.isLate}
                ageLabel={i.ageLabel}
                nudge={i.nudge}
                stuck={i.stuck}
                actions={<PassBall item={i} />}
                owner={i.owner}
              />
            ))}
            {items.length > SHOW_FIRST && (
              <div className="r-more-row">
                <Button variant="ghost" size="sm" onClick={() => setAll((v) => !v)}>
                  {all ? "Show fewer" : `Show ${items.length - SHOW_FIRST} more`}
                </Button>
              </div>
            )}
          </>
        )}
      </CardBody>
    </Card>
  );
}

/** Home: what needs attention today across the tools in this role, split by whose move it is. */
export default function HomePage({ role }) {
  const [tool, setTool] = useState("all");
  const [focus, setFocus] = useState(null); // null | "late" | "today" | "nudge"

  const { items: allItems } = useRally();
  const roleItems = allItems.filter((i) => role.tools.includes(i.tool) && i.move !== "done");
  const hiddenItems = allItems.filter((i) => !role.tools.includes(i.tool) && i.move !== "done");
  const hiddenTools = TOOLS.filter((t) => !role.tools.includes(t.id) && hiddenItems.some((i) => i.tool === t.id));

  // If the role changes and the chosen tool is no longer in it, fall back to all tools.
  const activeTool = tool === "all" || role.tools.includes(tool) ? tool : "all";
  const scoped = roleItems.filter((i) => activeTool === "all" || i.tool === activeTool);

  const late = scoped.filter((i) => i.isLate).length;
  const today = scoped.filter((i) => i.dueToday).length;
  const nudges = scoped.filter((i) => i.nudge).length;
  const visible = scoped
    .filter((i) => (focus === "late" ? i.isLate : focus === "today" ? i.dueToday : focus === "nudge" ? i.nudge : true))
    .sort((a, b) => attention(b) - attention(a));
  const us = visible.filter((i) => i.move === "us");
  const them = visible.filter((i) => i.move === "them");

  return (
    <div className="r-stack">
      <header className="r-page-head">
        <div>
          <p className="r-eyebrow">Home · {role.label}</p>
          <h1 className="r-h1">What needs your attention today</h1>
          <p className="r-lead">Everything that is waiting, split by whose move it is.</p>
        </div>
        <div className="r-head-actions">
          <Button
            variant={focus === "nudge" ? "primary" : "secondary"}
            aria-pressed={focus === "nudge"}
            onClick={() => setFocus(focus === "nudge" ? null : "nudge")}
          >
            Follow-ups due ({nudges})
          </Button>
          <Select label="Tool" id="home-tool" value={activeTool} onChange={(e) => setTool(e.target.value)}>
            <option value="all">All my tools</option>
            {TOOLS.filter((t) => role.tools.includes(t.id)).map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </Select>
        </div>
      </header>

      <nav className="r-calls" aria-label="Today's client calls">
        <span className="r-calls__label">Calls</span>
        {[...CLIENTS].sort((a, b) => new Date(a.callAt) - new Date(b.callAt)).map((c) => (
          <a key={c.id} className="r-calls__link" href={`#/clients/${c.id}/call`}>
            <strong>{c.name}</strong> <span>{formatWhen(c.callAt)}</span>
          </a>
        ))}
      </nav>

      <div className="r-grid-4">
        <Stat tone="us" label="Our move" value={scoped.filter((i) => i.move === "us").length} sub="next step is ours" />
        <Stat tone="them" label="Waiting on them" value={scoped.filter((i) => i.move === "them").length} sub="we cannot move these" />
        <Stat
          tone="late"
          label="Late"
          value={late}
          sub={focus === "late" ? "showing late only" : "tap to show only these"}
          pressed={focus === "late"}
          onClick={() => setFocus(focus === "late" ? null : "late")}
        />
        <Stat
          tone="warn"
          label="Due today"
          value={today}
          sub={focus === "today" ? "showing today only" : "tap to show only these"}
          pressed={focus === "today"}
          onClick={() => setFocus(focus === "today" ? null : "today")}
        />
      </div>

      {hiddenItems.length > 0 && (
        <Alert tone="warn" title={`${hiddenItems.length} more waiting in tools outside the ${role.label} view`}>
          {hiddenTools.map((t) => t.label).join(", ")}. Open them from "More tools" in the sidebar.
        </Alert>
      )}

      <div className="r-grid-2">
        <Column
          move="us"
          title="Our move"
          subtitle="the next step is ours"
          items={us}
          empty={{ title: "Nothing waiting on us", text: "Everything here has gone back to someone else." }}
        />
        <Column
          move="them"
          title="Waiting on them"
          subtitle="we cannot move these"
          items={them}
          empty={{ title: "Nobody owes us anything", text: "No client, candidate or vendor is holding these up." }}
        />
      </div>
    </div>
  );
}
