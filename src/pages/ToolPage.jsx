import { Alert, Button, Card, CardBody, CardHeader, EmptyState, TableRow } from "../components/ui";
import { TOOL_MAP } from "../data/rallyData.js";
import { useRally } from "../store.js";
import PassBall from "../components/PassBall.jsx";

const GROUPS = [
  { move: "us", title: "Our move", subtitle: "The next step is ours" },
  { move: "them", title: "Waiting on them", subtitle: "We cannot move these until they reply" },
  { move: "done", title: "Done", subtitle: "Finished" },
];

/** One tool's items, split by whose move it is. */
export default function ToolPage({ toolId, role, onShowAll }) {
  const { items: allItems } = useRally();
  const tool = TOOL_MAP[toolId];
  if (!tool) {
    return <EmptyState title="That tool does not exist" description="Pick one from the sidebar." />;
  }
  const items = allItems.filter((i) => i.tool === toolId);
  const hiddenForRole = !role.tools.includes(toolId);

  return (
    <div className="r-stack">
      <header className="r-page-head">
        <div>
          <p className="r-eyebrow">Tool</p>
          <h1 className="r-h1">{tool.label}</h1>
          <p className="r-lead">{tool.description}</p>
        </div>
      </header>

      {hiddenForRole && (
        <Alert
          tone="warn"
          title={`${tool.label} is not part of the ${role.label} view`}
          action={<Button size="sm" onClick={onShowAll}>Show all tools</Button>}
        >
          You can still read it here. It stays out of the way in the sidebar.
        </Alert>
      )}

      {GROUPS.map((g) => {
        const rows = items.filter((i) => i.move === g.move);
        if (rows.length === 0) return null;
        return (
          <Card key={g.move} tone={g.move}>
            <CardHeader title={g.title} subtitle={`${rows.length} · ${g.subtitle}`} />
            <CardBody flush>
              {rows.map((i) => (
                <TableRow
                  key={i.id}
                  id={i.id}
                  title={i.title}
                  subtitle={i.detail}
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
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}
