import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardBody,
  CardHeader,
  EmptyState,
  Input,
  Select,
  StatusTag,
  TableRow,
  Tabs,
} from "../components/ui";

const COLOR_TOKENS = [
  { name: "--bg", desc: "Page canvas", bg: "var(--bg)" },
  { name: "--surface", desc: "Card / panel surface", bg: "var(--surface)" },
  { name: "--surface-sunken", desc: "Sidebar / recessed", bg: "var(--surface-sunken)" },
  { name: "--ink", desc: "Primary text", bg: "var(--ink)" },
  { name: "--us", desc: "Our move (action on us)", bg: "var(--us)" },
  { name: "--them", desc: "Their move (waiting on client)", bg: "var(--them)" },
  { name: "--late", desc: "Overdue / stalled", bg: "var(--late)" },
  { name: "--done", desc: "Completed", bg: "var(--done)" },
  { name: "--warn", desc: "Attention / watch", bg: "var(--warn)" },
];

const TYPE_SCALE = [
  { token: "--text-3xl", label: "44px · Hero KPIs", sample: "13 Moves", style: { fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", lineHeight: "var(--leading-tight)" } },
  { token: "--text-2xl", label: "30px · Page title", sample: "Before the client call", style: { fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", lineHeight: "var(--leading-tight)" } },
  { token: "--text-xl", label: "22px · Card title", sample: "Waiting on Sunrise Foods", style: { fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", lineHeight: "var(--leading-tight)" } },
  { token: "--text-lg", label: "17px · Client quote", sample: "Can we lock the Chai 30s mix before 1 PM?", style: { fontFamily: "var(--font-display)", fontSize: "var(--text-lg)" } },
  { token: "--text-md", label: "15px · Body / row title", sample: "Location + props list for Sunrise Chai shoot", style: { fontSize: "var(--text-md)", fontWeight: 500 } },
  { token: "--text-sm", label: "13px · Table meta", sample: "Sunrise Oats · Waiting on Kavita since Tuesday", style: { fontSize: "var(--text-sm)", color: "var(--ink-soft)" } },
  { token: "--text-xs", label: "12px · Tags & mono IDs", sample: "PRJ-104 · OUR MOVE · 1D OVERDUE", style: { fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--ink-muted)" } },
];

const SPACING_SCALE = [
  { token: "--space-1", px: "4px" },
  { token: "--space-2", px: "8px" },
  { token: "--space-3", px: "12px" },
  { token: "--space-4", px: "16px" },
  { token: "--space-6", px: "24px" },
  { token: "--space-8", px: "32px" },
  { token: "--space-12", px: "48px" },
  { token: "--space-16", px: "64px" },
];

export function DesignSystemPage({ theme, onToggleTheme }) {
  const [demoTab, setDemoTab] = useState("us");
  const [demoInput, setDemoInput] = useState("");
  const [demoSelect, setDemoSelect] = useState("all");

  return (
    <div className="r-stack">
      <header className="r-page-head">
        <div>
          <p className="r-eyebrow">Design system · Foundation</p>
          <h1 className="r-h1">Rally Design System</h1>
          <p className="r-lead">
            Tokens and 8 core components used exclusively across Home, Before the Client Call, and all five tools.
          </p>
        </div>
        <div className="r-head-actions">
          <Button variant="secondary" onClick={onToggleTheme}>
            {theme === "dark" ? "☀ Preview Light theme" : "◐ Preview Dark theme"}
          </Button>
        </div>
      </header>

      {/* 1. Colours */}
      <Card>
        <CardHeader
          title="1. Colour tokens"
          subtitle="Every status, border, and surface resolves to semantic tokens in tokens.css — no one-off hex colors in screens."
        />
        <CardBody>
          <div className="r-swatch-grid">
            {COLOR_TOKENS.map((c) => (
              <div className="r-swatch" key={c.name}>
                <div className="r-swatch__color" style={{ background: c.bg }} />
                <div className="r-swatch__info">
                  <div className="r-swatch__name">{c.name}</div>
                  <div className="r-swatch__desc">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* 2. Type & 3. Spacing */}
      <div className="r-grid-2">
        <Card>
          <CardHeader title="2. Type scale" subtitle="Editorial serif headings paired with system sans & monospace metadata." />
          <CardBody>
            {TYPE_SCALE.map((t) => (
              <div className="r-type-row" key={t.token}>
                <span style={t.style}>{t.sample}</span>
                <span className="r-mono">
                  {t.token} ({t.label})
                </span>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="3. Spacing scale" subtitle="4px base grid (--space-1 to --space-16) and 44px (--tap) mobile touch targets." />
          <CardBody>
            {SPACING_SCALE.map((s) => (
              <div className="r-space-row" key={s.token}>
                <span className="r-mono">{s.token}</span>
                <span className="r-mono">{s.px}</span>
                <div className="r-space-bar" style={{ width: `var(${s.token})` }} />
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      {/* 4. The 8 Core Components */}
      <div className="r-grid-2">
        <Card>
          <CardHeader title="Button" subtitle="4 variants · 44px minimum height on touch screens" />
          <CardBody>
            <div className="r-cluster">
              <Button variant="primary">Primary action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Escalate late</Button>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Input & Select" subtitle="Consistent field height, clear button, and accessible labels" />
          <CardBody>
            <div className="r-grid-2">
              <Input
                id="ds-input"
                label="Search demo"
                placeholder="Type to test clear button…"
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                onClear={() => setDemoInput("")}
              />
              <Input
                label="Invoice amount"
                defaultValue="12,0x"
                error="Enter a number, for example 12000"
              />
              <Select
                id="ds-select"
                label="Tool filter"
                value={demoSelect}
                onChange={(e) => setDemoSelect(e.target.value)}
              >
                <option value="all">All 5 tools</option>
                <option value="projects">Projects</option>
                <option value="clients">Clients</option>
                <option value="finance">Finance</option>
              </Select>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="StatusTag" subtitle="Whose court the ball is in, and for how long. From 5 days the age turns red and the tag gets a ring." />
          <CardBody>
            <div className="r-cluster">
              <StatusTag tone="us" days={1} />
              <StatusTag tone="us" days={7} />
              <StatusTag tone="them" days={2} />
              <StatusTag tone="them" days={9} />
              <StatusTag tone="late" />
              <StatusTag tone="warn" />
              <StatusTag tone="done" />
              <StatusTag tone="tool" label="Projects" />
              <StatusTag tone="tool" label="Finance" />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Tabs" subtitle="Pill tabs with live item counts" />
          <CardBody>
            <Tabs
              ariaLabel="Design system demo tabs"
              value={demoTab}
              onChange={setDemoTab}
              items={[
                { value: "us", label: "Our move", count: 12 },
                { value: "them", label: "Waiting on them", count: 7 },
                { value: "done", label: "Done", count: 2 },
              ]}
            />
            <div role="tabpanel" id={`panel-${demoTab}`} aria-labelledby={`tab-${demoTab}`} className="r-lead">
              Showing items where it is: {demoTab === "us" ? "our move" : demoTab === "them" ? "their move" : "done"}
            </div>
          </CardBody>
        </Card>
      </div>

      <Card tone="us">
        <CardHeader
          title="Card & TableRow"
          subtitle="Unified row pattern reused across Home, Client Call Prep, and every tool"
        />
        <CardBody flush>
          <TableRow
            id="PRJ-104"
            toolLabel="Projects"
            title="Sunrise Chai 30s final sound mix & master"
            subtitle="Chai Launch · Sound Mix"
            nextStep="Upload -14 LUFS master before 1 PM"
            move="us"
            isLate
            ageLabel="1d overdue"
            owner="Jia Tan"
            actions={<Button size="sm">Mark done</Button>}
          />
          <TableRow
            id="FIN-301"
            toolLabel="Finance"
            title="Invoice #INV-204 · November retainer (₹2,15,000)"
            subtitle="Sunrise Foods · Revised GST breakup sent Monday"
            nextStep="Confirm PO clearance date on 10:30 AM call"
            move="them"
            isLate
            ageLabel="4d overdue"
            owner="Kavita Nair (Client)"
          />
        </CardBody>
      </Card>

      <div className="r-grid-2">
        <Alert
          tone="them"
          title="Alert · Last thing the client said"
          meta="Kavita Nair · WhatsApp · 28 mins ago"
        >
          “Can we lock the Chai 30s sound mix before 1 PM today? Also holding off on signing the Q1 retainer until we confirm the Oats shoot dates.”
        </Alert>

        <EmptyState
          title="EmptyState · Nothing waiting here"
          description="Used whenever filters return zero items or a role hides an unused tool."
          action={<Button variant="secondary">Clear filters</Button>}
        />
      </div>
    </div>
  );
}
