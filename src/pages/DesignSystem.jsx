import { useState } from "react";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import Alert from "../components/Alert.jsx";
import EmptyState from "../components/EmptyState.jsx";
import BallTag from "../components/BallTag.jsx";
import Card from "../components/Card.jsx";
import { Table, TableRow } from "../components/Table.jsx";
import Tabs from "../components/Tabs.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

const COLOURS = [
  ["Surfaces", ["bg", "surface", "surface-raised", "surface-sunken", "line", "line-strong"]],
  ["Ink", ["ink", "ink-soft", "ink-muted"]],
  ["The ball", ["us", "them", "done", "late", "warn"]],
];
const TYPE = [
  ["text-3xl", "Hero number", "var(--font-display)"],
  ["text-2xl", "Page title", "var(--font-display)"],
  ["text-xl", "Card title", "var(--font-display)"],
  ["text-lg", "Emphasis", "var(--font-sans)"],
  ["text-md", "Body text, the default size", "var(--font-sans)"],
  ["text-sm", "Table rows and meta", "var(--font-sans)"],
  ["text-xs", "Captions and tags", "var(--font-sans)"],
];
const SPACE = ["1", "2", "3", "4", "5", "6", "8", "10", "12", "16"];

function Section({ id, title, note, children }) {
  return (
    <section className="ds-section" aria-labelledby={id}>
      <h2 id={id} className="ds-h2">{title}</h2>
      {note && <p className="ds-note">{note}</p>}
      {children}
    </section>
  );
}

export default function DesignSystem() {
  const [tab, setTab] = useState("us");
  const tabs = [
    { id: "us", label: "Our move", count: 4 },
    { id: "them", label: "Their move", count: 3 },
    { id: "done", label: "Done", count: 12 },
  ];

  return (
    <main className="ds">
      <header className="ds-head">
        <div>
          <p className="ds-kicker">Rally</p>
          <h1 className="ds-h1">Design system</h1>
          <p className="ds-note">Every screen in this app is built from the pieces on this page. One idea runs through it: whose move is it?</p>
        </div>
        <ThemeToggle />
      </header>

      <Section id="colour" title="Colour" note="Named for the job they do, not the hue. Swap the theme to see both sets.">
        {COLOURS.map(([group, names]) => (
          <div key={group} className="ds-group">
            <h3 className="ds-h3">{group}</h3>
            <ul className="ds-swatches">
              {names.map((n) => (
                <li key={n} className="ds-swatch">
                  <span className="ds-swatch__chip" style={{ background: `var(--${n})` }} />
                  <code>--{n}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section id="type" title="Type scale" note="Serif for titles and numbers, sans for everything you read or click, mono for ages and ids.">
        <ul className="ds-type">
          {TYPE.map(([token, sample, font]) => (
            <li key={token} className="ds-type__row">
              <code>--{token}</code>
              <span style={{ fontSize: `var(--${token})`, fontFamily: font, lineHeight: "var(--leading-tight)" }}>{sample}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="space" title="Spacing" note="A 4px base. Gaps and padding only ever use these steps.">
        <ul className="ds-space">
          {SPACE.map((n) => (
            <li key={n} className="ds-space__row">
              <code>--space-{n}</code>
              <span className="ds-space__bar" style={{ width: `var(--space-${n})` }} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="components" title="Components">
        <div className="ds-demo">
          <h3 className="ds-h3">Button</h3>
          <div className="ds-row">
            <Button variant="primary">Reply to client</Button>
            <Button>Snooze</Button>
            <Button variant="ghost">Cancel</Button>
            <Button size="sm">Small</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>

        <div className="ds-demo">
          <h3 className="ds-h3">Ball tag</h3>
          <p className="ds-note">Whose court the item is in, and how long it has been there. Past five days the age turns red and the ball gets a ring.</p>
          <div className="ds-row">
            <BallTag court="us" days={1} />
            <BallTag court="us" days={7} />
            <BallTag court="them" days={2} />
            <BallTag court="them" days={9} />
            <BallTag court="done" />
            <BallTag court="us" days={3} compact />
          </div>
        </div>

        <div className="ds-demo">
          <h3 className="ds-h3">Input</h3>
          <div className="ds-grid">
            <Input label="Client" placeholder="Search clients" hint="Name, domain or contact" />
            <Input label="Invoice amount" defaultValue="12,0x" error="Enter a number, for example 12000" />
          </div>
        </div>

        <div className="ds-demo">
          <h3 className="ds-h3">Alert</h3>
          <div className="ds-stack">
            <Alert tone="info" title="Waiting on Northwind">Last message from Priya, 2 days ago.</Alert>
            <Alert tone="warn" title="Invoice due in 3 days" action={<Button size="sm">Open</Button>}>Nothing has been sent yet.</Alert>
            <Alert tone="late" title="Contract unsigned for 9 days">This is blocking the project kickoff.</Alert>
            <Alert tone="done" title="Offer accepted" />
          </div>
        </div>

        <div className="ds-demo">
          <h3 className="ds-h3">Tabs</h3>
          <Tabs tabs={tabs} value={tab} onChange={setTab} label="Court" />
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="ds-panel">
            Showing items where it is: <strong>{tabs.find((t) => t.id === tab).label}</strong>
          </div>
        </div>

        <div className="ds-demo">
          <h3 className="ds-h3">Table row</h3>
          <Table caption="Example items" columns={["Item", "Area", { key: "ball", label: "Ball" }, { key: "val", label: "Value", align: "end" }]}>
            <TableRow court="us" onSelect={() => {}}>
              <td>Send revised quote</td><td>Sales</td><td><BallTag court="us" days={6} /></td><td className="is-end">$18,400</td>
            </TableRow>
            <TableRow court="them" onSelect={() => {}}>
              <td>Approve homepage design</td><td>Projects</td><td><BallTag court="them" days={2} /></td><td className="is-end">—</td>
            </TableRow>
            <TableRow court="done">
              <td>Pay April invoice</td><td>Finance</td><td><BallTag court="done" /></td><td className="is-end">$4,200</td>
            </TableRow>
          </Table>
        </div>

        <div className="ds-demo">
          <h3 className="ds-h3">Card</h3>
          <div className="ds-grid">
            <Card title="Needs us" meta="4 items" court="us">Things where the next move is ours.</Card>
            <Card title="Waiting on client" meta="3 items" court="them">Things we cannot move until they reply.</Card>
          </div>
        </div>

        <div className="ds-demo">
          <h3 className="ds-h3">Empty state</h3>
          <EmptyState title="Nothing waiting on you" action={<Button>See what is waiting on clients</Button>}>
            Every item has gone back to the client. Check the other tab.
          </EmptyState>
        </div>
      </Section>
    </main>
  );
}
