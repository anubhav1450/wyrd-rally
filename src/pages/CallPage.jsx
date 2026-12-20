import { useEffect, useState } from "react";
import { Alert, Card, CardBody, CardHeader, EmptyState, Select, StatusTag, TableRow } from "../components/ui";
import PassBall from "../components/PassBall.jsx";
import { buildBrief } from "../brief.js";
import { CLIENTS, TOOL_MAP } from "../data/rallyData.js";
import { formatWhen, liveNow, relativeTime } from "../clock.js";
import { useRally } from "../store.js";

const MOVE_WORD = { us: "Our move", them: "Waiting on them", done: "Done" };

/** Minutes and seconds to the call, ticking from the demo clock. Announced only when asked (aria-live off). */
function Countdown({ callAt }) {
  const [now, setNow] = useState(liveNow);
  useEffect(() => {
    const t = setInterval(() => setNow(liveNow()), 1000);
    return () => clearInterval(t);
  }, []);
  const secs = Math.round((new Date(callAt) - now) / 1000);
  if (secs <= 0) return <span className="r-countdown is-live">Call time</span>;
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const pad = (n) => String(n).padStart(2, "0");
  const text = h > 0 ? `${h}h ${pad(m)}m` : `${pad(m)}:${pad(s)}`;
  const soon = secs <= 15 * 60;
  return (
    <span className={`r-countdown ${soon ? "is-soon" : ""}`.trim()} role="timer" aria-live="off">
      <span className="r-countdown__label">Call in</span> {text}
    </span>
  );
}

function ledgerRow(i) {
  return (
    <TableRow
      key={i.id}
      id={i.id}
      toolLabel={TOOL_MAP[i.tool].label}
      title={i.title}
      subtitle={i.detail}
      nextStep={i.nextStep}
      move={i.move}
      isLate={i.isLate}
      ageLabel={i.ageLabel}
      nudge={i.nudge}
      stuck={i.stuck}
      owner={i.owner}
      actions={<PassBall item={i} />}
    />
  );
}

/** Before the client call: one page that pulls from all five tools. */
export default function CallPage({ clientId }) {
  const { items } = useRally();
  const client = CLIENTS.find((c) => c.id === clientId);
  if (!client) {
    return <EmptyState title="That client does not exist" description="Pick one from the Client list on Home." />;
  }
  const brief = buildBrief(client, items);
  const msg = client.lastClientMessage;
  const calls = [...CLIENTS].sort((a, b) => new Date(a.callAt) - new Date(b.callAt));

  return (
    <div className="r-stack">
      <header className="r-page-head">
        <div>
          <p className="r-eyebrow">Before the client call</p>
          <h1 className="r-h1">{client.name}</h1>
          <p className="r-lead">
            {client.contactName}, {client.contactRole.split(" · ")[0]} · {formatWhen(client.callAt)} · Account lead {client.accountLead}
          </p>
        </div>
        <div className="r-head-actions">
          <Countdown callAt={client.callAt} />
          <Select label="Client" id="call-client" value={client.id} onChange={(e) => { window.location.hash = `#/clients/${e.target.value}/call`; }}>
            {calls.map((c) => (
              <option key={c.id} value={c.id}>{c.name} · {formatWhen(c.callAt)}</option>
            ))}
          </Select>
        </div>
      </header>

      <div className="r-call-top">
        <figure className="r-lastmsg">
          <figcaption className="r-lastmsg__meta">
            Last message · {msg.channel} · {relativeTime(msg.at)}
          </figcaption>
          <blockquote className="r-lastmsg__quote">{msg.quote}</blockquote>
          <p className="r-lastmsg__who">{msg.sender}</p>
        </figure>

        <Card tone="us">
          <CardHeader title="How to open" subtitle="Worked out from the items below" />
          <CardBody>
            <ol className="r-opener">
              {brief.opener.map((t) => <li key={t}>{t}</li>)}
            </ol>
            <p className="r-goal"><strong>Goal for the call:</strong> {client.callAgenda[0]}</p>
          </CardBody>
        </Card>
      </div>

      <div className="r-grid-2">
        <Card tone="us">
          <CardHeader title="We owe them" subtitle={`${brief.weOwe.length} items · the next step is ours`} />
          <CardBody flush>
            {brief.weOwe.length ? brief.weOwe.map(ledgerRow) : <EmptyState title="Nothing owed" description="Nothing is waiting on us for this client." />}
          </CardBody>
        </Card>
        <Card tone="them">
          <CardHeader title="They owe us" subtitle={`${brief.theyOwe.length} items · we are waiting`} />
          <CardBody flush>
            {brief.theyOwe.length ? brief.theyOwe.map(ledgerRow) : <EmptyState title="Nothing owed" description="We are not waiting on this client." />}
          </CardBody>
        </Card>
      </div>

      <div className="r-grid-2">
        <Card>
          <CardHeader title="What they may raise" subtitle="Links we found across the five tools" />
          <CardBody>
            {brief.landmines.length === 0 ? (
              <p className="r-muted">Nothing risky found across the tools.</p>
            ) : (
              <ul className="r-mines">
                {brief.landmines.map((m) => (
                  <li key={m.key}>
                    <Alert tone="warn" title={m.title}>
                      {m.text}
                    </Alert>
                  </li>
                ))}
              </ul>
            )}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Since the last call" subtitle={`Last call ${formatWhen(client.lastCallAt)}`} />
          <CardBody>
            {brief.since.length === 0 ? (
              <p className="r-muted">The ball has not moved since the last call.</p>
            ) : (
              <ul className="r-since">
                {brief.since.map((h, i) => (
                  <li key={`${h.item?.id || "msg"}-${h.at}-${i}`}>
                    <StatusTag tone={h.message ? "tool" : h.to} label={h.message ? "Message" : MOVE_WORD[h.to]} />
                    <span>
                      {h.item ? <><strong>{h.item.id}</strong> {h.item.title}. </> : null}{h.note}
                      <em> · {h.by}, {relativeTime(h.at)}</em>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader title="Agenda" subtitle={`Retainer ${client.retainerValue}`} />
        <CardBody>
          <ol className="r-opener">{client.callAgenda.map((a) => <li key={a}>{a}</li>)}</ol>
        </CardBody>
      </Card>
    </div>
  );
}
