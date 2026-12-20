# Rally: five tools, one home

Projects, Clients, Finance, Hiring and Sales in one app, built around one question that every item in every tool can answer: **whose move is it?**

- Live: https://anubhav1450.github.io/wyrd-rally/
- Code: https://github.com/anubhav1450/wyrd-rally
- Built for the Wyrd "Five apps, one home" brief (Part 2 of the frontend intern trial).
- Research and product notes: [research.md](research.md). It holds what I read before building, what I found, and what I decided because of it.

## The idea

The five tools look different but share one thing: every task, invoice, candidate and deal is waiting on someone to act next. Rally gives each item one of three courts:

- **Our move:** the next step is ours.
- **Waiting on them:** a client, candidate, vendor or prospect has the ball.
- **Done.**

Think of a relay race. At any moment the baton is either in our hands or in someone else's, and the whole game is knowing which. Rally shows that for every piece of work, so nobody has to ask "are we waiting on them, or are they waiting on us?"

```mermaid
flowchart LR
    U["Our move<br/>the next step is ours"] -- "we pass the ball" --> T["Waiting on them<br/>client, candidate, vendor"]
    T -- "they reply" --> U
    U -- "finished" --> D["Done"]
    T -. "waiting too long" .-> N["Nudge at 24h, 48h, 72h"]
```

Everything else is built from that: how long the ball has been in a court, when a follow-up is due, how often it has gone back and forth.

**What is not new.** The brief itself asks to make "waiting on client vs waiting on us" obvious, and "ball in court" already exists elsewhere (for example in Procore's RFIs). What we did is apply one model across five tools and make the waiting time derive from dates instead of being typed in. I did a light search and found no product doing exactly this, but I cannot prove none exists.

## What is in the app

| Screen | What it does |
|---|---|
| **Home** | What needs attention today. "Our move" and "Waiting on them" side by side, late work first. Filters: tool, Late, Due today, Follow-ups due. A strip of today's client calls. |
| **Before the client call** | One page per client, pulled from all five tools. The client's last message sits at the top, visible without scrolling on a laptop and a phone. Then a rule-based opener, what we owe them, what they owe us, what they may raise, what moved since the last call, and a countdown. |
| **Tool pages** | One tool's items, grouped by court. |
| **Design system** | Colour, type scale, spacing and all eight components, with a theme switch. |

**Home.** Left is what we must do, right is what we are waiting for. Red means late.

<img src="docs/home.png" alt="Home screen" width="760">

**Before the client call.** The client's last message is at the top. Next to it, a suggested way to open the call.

<img src="docs/call-page.png" alt="Before the client call page" width="760">

One client, pulled from all five tools:

```mermaid
flowchart LR
    P[Projects] --> B
    C[Clients] --> B
    F[Finance] --> B
    H[Hiring] --> B
    S[Sales] --> B
    B["One client,<br/>one page"] --> M["Their last message"]
    B --> L["We owe them / They owe us"]
    B --> R["What they may raise"]
```

**Navigation and the two-tool person.** The sidebar has a "View as" switch. Editor sees only Projects and Clients under "Your tools". The other three sit under a collapsible "More tools", so nobody is locked out. Home says how many items are waiting in tools outside the current view.

**Pass the ball.** Any open item can move to the other side with an optional note. Each move is saved in a per-item history, announced to screen readers with an Undo, and counted. An item whose ball has crossed three times is tagged "Stuck in a rally".

**Follow-up nudges.** Items waiting on others get a tag at 24 hours (follow-up due), 48 (second nudge) and 72 (escalate). Only the other side's visible activity can restart that clock, not our own edits.

## Design system

One source of truth: `src/styles/tokens.css`. Screens use tokens only.

- **Colour has a job.** Orange is us, teal is them, green is done, red is lateness only. Colour is never the only signal: every tag also has a symbol and a word.
- **Light and dark themes** from the same tokens. Text and background pairs were checked for at least 4.5:1 contrast in both.
- **Type scale and spacing** are tokens, not loose values.
- **Eight components** in `src/components/ui/`: Button, Input and Select, StatusTag, Card, TableRow, Tabs, Alert, EmptyState. Both screens are built only from these.
- **Accessibility built in:** arrow-key tabs, labelled inputs with hint and error text, 44 px touch targets, focus handling for the phone menu, an announced Undo.
- Rows size to their card (container query), so the two-column Home stays readable.

## How it is built

Vite 8, React 19, plain CSS, hash routing with no router library, oxlint. No backend.

```
src/
  styles/tokens.css      colour, type, spacing, themes
  components/ui/         the design system components
  clock.js               fixed demo clock; derives ages, late, nudges, bounces
  store.js               moves people make, saved on top of the sample data
  brief.js               rules for the client-call page (ledgers, landmines, opener)
  data/rallyData.js      sample company: 4 clients, 24 items across 5 tools
  pages/                 Home, ToolPage, CallPage, DesignSystemPage
```

Two choices worth knowing:

- **A fixed demo "now".** Items store dates and a history of moves, never "3d overdue" text. Ages are derived in `src/clock.js` from one fixed time (21 Dec 2026, 10:30 IST), so the demo reads the same whenever it is opened. Change `DEMO_NOW` to use the real clock. The countdown ticks in real seconds from that time.
- **Moves are events on top of the data.** Moves are saved in the browser (`localStorage`) as a short list, and the sample data never changes.

## Run it

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
```

## How AI tools were used

I used two AI tools and I am the one who directed, reviewed and accepted the work.

- **Antigravity** wrote a first version of the sample data (`src/data/rallyData.js`) and a first version of the component library and design-system page (`src/components/ui/`, `DesignSystemPage.jsx`).
- **Claude Code** did the product research and wrote the PRD, then built design tokens, the app shell and navigation, Home, the clock and data model, follow-up nudges, Pass the ball and the client-call page. It also reviewed Antigravity's components against mine, kept one library, and ported the accessibility fixes into it.
- Research was web search, summarised by Claude Code. I treated vendor claims (tool-switching statistics especially) as signals, not facts.
- Every commit was built and linted before committing. Features were checked in a browser at laptop and phone widths.

Commits where Claude Code wrote most of the code carry a `Co-Authored-By` line.

## Limits and what I left out

- No backend, login or real integrations. Everything is sample data.
- No automated tests. I checked behaviour by hand in the browser and with small scripts.
- The opener and "what they may raise" come from simple rules, so they can sound stiff and only cover the cases I wrote.
- Research was light: a handful of searches, no user interviews, and many sources are vendors.
- Landmine rules were checked on the four sample clients only.
- The "stuck in a rally" threshold of three crossings is a guess.
- Not done: a time-travel control for the demo clock, dark-theme review of every screen, drag and drop, search.
