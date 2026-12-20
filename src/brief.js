const PRIORITY_POINTS = { urgent: 30, high: 15, normal: 0 };

/** Same idea as Home: late first, then due today, then priority, then how long we have waited. */
export function weight(item) {
  return (
    (item.isLate ? 100 : 0) +
    (item.dueToday ? 50 : 0) +
    (PRIORITY_POINTS[item.priority] || 0) +
    (item.nudge ? item.nudge.level * 10 : 0)
  );
}

const byWeight = (a, b) => weight(b) - weight(a);

/** Everything one client needs before a call, pulled from all five tools. Rules only, no AI. */
export function buildBrief(client, allItems) {
  const items = allItems.filter((i) => i.clientId === client.id);
  const open = items.filter((i) => i.move !== "done");
  const weOwe = open.filter((i) => i.move === "us").sort(byWeight);
  const theyOwe = open.filter((i) => i.move === "them").sort(byWeight);
  const done = items.filter((i) => i.move === "done");

  // Moves of the ball since the last call, newest first. The first entry of an item is its creation.
  const since = [];
  for (const item of items) {
    item.history.forEach((h, idx) => {
      const after = new Date(h.at) > new Date(client.lastCallAt);
      if (after && (idx > 0 || h.to === "done")) since.push({ item, ...h });
    });
  }
  const msg = client.lastClientMessage;
  if (new Date(msg.at) > new Date(client.lastCallAt)) {
    since.push({ message: true, at: msg.at, by: msg.sender, note: `Wrote on ${msg.channel}` });
  }
  since.sort((a, b) => new Date(b.at) - new Date(a.at));

  return {
    items,
    weOwe,
    theyOwe,
    done,
    since,
    landmines: landmines(open, items),
    opener: opener(weOwe, theyOwe, done),
  };
}

function landmines(open, items) {
  const out = [];
  const tool = (t, f = () => true) => open.filter((i) => i.tool === t && f(i));

  // Money and delivery are late together: the client can connect the two.
  const lateInvoices = tool("finance", (i) => i.isLate);
  const lateWork = tool("projects", (i) => i.isLate);
  for (const inv of lateInvoices) {
    const work = lateWork[0];
    if (!work) break;
    out.push({
      key: `pay-${inv.id}-${work.id}`,
      title: "Late invoice and late delivery together",
      text: `${inv.id} is past its due date and ${work.id} is ${work.ageLabel}. They may link the two.`,
      ids: [inv.id, work.id],
    });
  }

  // A renewal is open while an invoice is stuck.
  const renewals = tool("sales", (i) => i.move === "us" || i.move === "them");
  const stuckInvoices = open.filter((i) => i.tool === "finance" && (i.isLate || i.nudge));
  if (renewals.length && stuckInvoices.length) {
    out.push({
      key: "renewal-invoice",
      title: "Renewal open while money is stuck",
      text: `${renewals[0].id} is open and ${stuckInvoices[0].id} has not been settled. Clear the invoice before asking for a signature.`,
      ids: [renewals[0].id, stuckInvoices[0].id],
    });
  }

  // Our own late work in any tool.
  for (const i of open.filter((x) => x.move === "us" && x.isLate && x.tool !== "projects")) {
    out.push({ key: `late-${i.id}`, title: "Our late item", text: `${i.id} is ${i.ageLabel}. Say what happens next: ${i.nextStep}.`, ids: [i.id] });
  }

  // The ball keeps coming back.
  for (const i of items.filter((x) => x.stuck && x.move !== "done")) {
    out.push({
      key: `rally-${i.id}`,
      title: "Stuck in a rally",
      text: `${i.id} has gone back and forth ${i.stuck} times. Raise it directly instead of sending it again.`,
      ids: [i.id],
    });
  }

  // They are far past the escalation point.
  for (const i of open.filter((x) => x.move === "them" && x.nudge && x.nudge.level >= 3)) {
    out.push({
      key: `esc-${i.id}`,
      title: "Waiting too long on them",
      text: `${i.id} has waited ${i.ageLabel.replace("Waiting ", "")}. Ask for a date, not another update.`,
      ids: [i.id],
    });
  }
  return out;
}

function opener(weOwe, theyOwe, done) {
  const steps = [];
  const ownIt = weOwe.find((i) => i.isLate) || weOwe[0];
  if (ownIt) {
    steps.push(
      ownIt.isLate
        ? `Own it first: ${ownIt.title} is ${ownIt.ageLabel}. Say what happens next: ${ownIt.nextStep}.`
        : `Start with what we are about to deliver: ${ownIt.title}. ${ownIt.nextStep}.`,
    );
  } else if (done[0]) {
    steps.push(`Good news first: ${done[0].title} is done.`);
  }
  const ask = theyOwe[0];
  if (ask) steps.push(`Then ask for the one thing we are waiting on: ${ask.title} (${ask.ageLabel.toLowerCase()}).`);
  return steps;
}
