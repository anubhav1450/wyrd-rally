# Rally: Research and Product Requirements

**Project:** Part 2 of the Wyrd frontend assignment ("Five apps, one home")
**Working name:** Rally
**Status:** Draft v1, 20 December 2026
**Purpose of this file:** One place that explains what we are building, why, what we learned from research, and what is still undecided. It is a local working document and is not committed to git.

---

## 1. Summary

A company runs five separate tools: Projects, Clients, Finance, Hiring and Sales. People jump between them all day, and each one looks and works differently.

We are building one app that holds all five. The idea that ties them together is a single question that every item in every tool can answer: **whose move is it?** A task, an invoice, a candidate reply and a stalled deal are all the same kind of thing: something waiting on one person to act next. Rally shows that clearly, shows how long it has been waiting, and helps the team act.

Be honest about where the idea comes from. The brief already asks us to "make it obvious what is waiting on the client and what is waiting on us". We took that one requirement and used it as the backbone for the whole app. The concept of "ball in court" also already exists in other fields (see section 5). What we add is applying it across five business tools at once and making the waiting time trustworthy.

## 2. What the brief requires (not our invention)

These come straight from the assignment and are the minimum we must deliver:

- One app that holds Projects, Clients, Finance, Hiring and Sales.
- Navigation that stops people getting lost, including a view for someone who only uses two tools (for example an editor who only needs Projects and Clients).
- A design system on its own page: colours, a type scale, spacing, and 6 to 8 core components (button, input, table row, status tag, card, tabs, empty state, alert).
- Two screens built only from that system:
  - **Home:** what needs my attention today, across all five tools.
  - **Before the client call:** one client page that pulls what we need from every tool.
- It must be obvious what is waiting on the client and what is waiting on us.
- It must show the last thing the client said without scrolling.
- Commit as we go, deploy it, and write a short note on how AI tools were used.

## 3. The problem

People who work across several tools lose track of where things stand. They pay for it in three ways:

1. **Switching cost.** Each new tool means rebuilding context: where was I, what is stuck, who owes me what.
2. **Hidden waiting.** Work that is blocked on someone else looks the same as work we can do right now. Late and stuck items get lost in the list.
3. **No single view of a client.** Before a client call, someone has to open several tools and piece together the story.

## 4. What the research found

We searched for how teams and researchers handle this. Findings are grouped by what they mean for us. Source links are in section 15.

**How others approach consolidating tools**
- Google's UX team surveyed 10,000 developers and interviewed 25 of them for an hour each. They then drew a story map and a service blueprint before deciding how to merge internal tools. Lesson: understand who does what first, then combine.
- Riot Games wrote that every new tool means re-establishing context. This is the same pain we are solving.
- A media company merged several customer-support tools into one platform and built a design system underneath. Lesson: consolidation and a shared design system go together.

**How big the problem is (use carefully)**
- Several articles say people switch apps around 1,200 times a day and lose about four hours a week. These numbers are repeated everywhere but nearly always second-hand, and most sources are vendors that sell a single platform. We treat them as a rough signal, not as facts to quote.

**Dashboard versus queue**
- Several sources agree that a good home screen should lead with what needs attention, not with a full overview. A dashboard shows state. A queue helps you decide and act.
- One guide says to sort by what is waiting, not by newest first, and to show only the fields that help you decide what to do.
- Front separates items into "needs attention now", "later" and "done".
- Lesson: our Home should be an attention queue, which it already is.

**What a good client-call brief contains**
- Vendors (HubSpot, Gong, Amplitude, Relevance AI) describe very similar briefs: what happened last, open commitments from both sides, risks, a goal for the call, and questions to ask.
- One useful point: a brief should show what is new since the last conversation, not repeat the record.
- Limit: we found no real UX research on brief design, only vendor templates. Treat this as practice, not proof.

**How to show "waiting too long"**
- Measure how long something has waited from the last activity the other side can see. Internal notes or automatic touches should not restart the clock.
- Follow-ups often run on a rhythm such as 24, 48 and 72 hours.
- A small age badge is a common pattern. Thresholds can depend on the type of waiting.

## 5. What already exists, and what is left for us

Being honest matters here, because the reviewer will notice if we oversell.

- **Ball in court exists.** In construction software (Procore), an RFI has a "ball in court" holder. When someone replies, the ball moves automatically. Overdue reminders go to whoever holds the ball. So the core concept is real and proven.
- **Waiting and age indicators exist** in CRMs and ticket tools.
- **Client-call briefs exist** as vendor features.
- **What we did not find:** a product that applies one "whose move" model across projects, clients, finance, hiring and sales together, with a waiting clock that only the other side's activity can reset. We cannot prove nobody has built this. We only did a light search.

So our claim should be modest: we borrow a proven idea and apply it across tools, and we make the waiting time more trustworthy than a simple "created X days ago".

## 6. Product idea

**Every item has one owner of the next move.** Each item is in one of three courts:

- **Us:** the next step is ours.
- **Them:** we are waiting on a client, candidate, vendor or prospect.
- **Done.**

Each item also carries three facts: whose court, how long it has been there, and the last word on it. Everything in the app is built from these.

## 7. Who it is for and what they need

- **Studio lead or producer** (sees all five tools): wants to know what is on fire and what is waiting on others, at 10 am.
- **Editor** (uses two tools): wants only Projects and Clients, with the rest out of the way but never locked.
- **Finance and ops person** (uses two tools): wants Clients and Finance.
- **Account lead before a call:** has ten minutes and needs the whole client story on one page.

## 8. Goals and non-goals

**Goals**
- Make "whose move" visible on every item in every tool.
- Make late and stalled work obvious without reading.
- Let a person prepare for a client call in under ten minutes from one page.
- Look and behave like one product, because everything is built from one design system.
- Work on a laptop and a phone, in light and dark themes.

**Non-goals (for this assignment)**
- No real backend, login, or live data. We use realistic sample data in a file.
- No real email, chat or calendar integration.
- No AI-written content. Suggested wording is produced by simple rules so it is predictable.

## 9. Features

### 9.1 Required by the brief (mostly built)
- Design system page: colours, type scale, spacing, eight components.
- Navigation with role views, and a "More tools" area so nobody is locked out.
- Home screen with "Our move" and "Waiting on them" side by side.
- Tool pages that split items by whose move it is.
- Before-the-client-call page.

### 9.2 Signature features (what we add)

**A. A real waiting clock**
- Each item stores when the ball last changed courts and when the other side last did something we can see.
- The age shown is calculated from that, never typed in by hand.
- Internal notes and automatic touches do not reset the clock.
- Age bands follow a follow-up rhythm (default 24, 48 and 72 hours), and can differ by kind of item. When an item hits a band, the app says "follow-up due".
- Past the stalled point, the age turns red and the tag gets a ring, so old items stand out without reading.

**B. Pass the ball**
- One action moves an item from Us to Them (or back), with a short note.
- Each move is saved to a small history for that item.
- The number of times an item has bounced back and forth is shown. An item that keeps bouncing is flagged as "stuck in a rally". The exact threshold (for example three bounces) is still to be decided.

**C. Before-the-client-call page**
- Top of page, no scrolling: the client's last message (who, when, which channel).
- What changed since the last call.
- Two separate lists: "we owe them" and "they owe us", each with how long.
- Landmines: things the client may raise, found by looking across tools. For example an overdue invoice together with a late project for the same client.
- A suggested opener and the goal for the call, written by simple rules from the data.
- A ten-minute countdown to the call.

## 10. Data changes needed

Today each item has a text age such as "3d overdue". That is not good enough for features A and B. Items need:

- `move`: us, them or done (kept the name `move` in the code; the PRD calls it the court).
- `courtSince`: when the ball last changed courts.
- `lastTheirActivityAt`: the last activity the other side can see.
- `history`: a list of moves, each with time, from, to, who, and an optional note.
- `dueAt`: a real date.
- For each client: the time of the last call and the last message, so "since last call" can be worked out.

All ages are then calculated from these.

## 11. Screens

| Screen | Purpose | Key content |
|---|---|---|
| Home | What needs attention today | Counts; Our move and Waiting on them columns; late first; role and tool filters; note on what is hidden by the role |
| Tool pages | One tool's items | Grouped by court |
| Before the client call | Prepare in ten minutes | Last message first; two ledgers; landmines; opener; countdown |
| Design system | The shared language | Colour, type, spacing, all components, themes |
| Shell and navigation | Never get lost | Role view, More tools, mobile menu |

## 12. Design rules

- All colours, sizes and spacing come from tokens. No loose values in screens.
- Colour has a job: orange for us, teal for them, green for done, red only for lateness.
- Colour is never the only signal. Tags also carry a symbol and a word.
- Text and background pairs meet at least 4.5 to 1 contrast in both themes (checked when the tokens were made).
- Touch targets are at least 44 px on phones.
- Rows adapt to the width of the card they sit in, so two columns stay readable.

## 13. How we will know it works

- Someone can say what is waiting on us versus on a client within five seconds of opening Home.
- The last client message is visible on the call page without scrolling on a laptop and a phone.
- The Editor view shows only two tools in the sidebar and does not hide the others completely.
- Ages shown on screen match the timestamps in the data, and change when time passes or when the ball is passed.
- Light and dark themes both pass a contrast check.
- Empty, normal and busy states all look right.
- No console errors; lint and build pass.

## 14. Risks and open questions

- **Looks too ordinary.** The idea is distinct but the screens could still look like any dashboard. The signature features above are meant to fix this. We should review the screens honestly once they exist.
- **Idea is not fully new.** We say this openly rather than claim novelty we cannot prove.
- **Suggested opener quality.** Rule-based wording can sound stiff. We keep it short and factual.
- **Fake clocks.** Decided: the demo runs on a fixed "now" (21 Dec 2026, 10:30 IST, set in one place in `src/clock.js`) so every reviewer sees the same ages. A time-travel control may be added later.
- **Bounce threshold** for "stuck in a rally" is a guess until we try it on the data.
- **Research limits.** Many sources are vendors. We did not interview users. We say so in the README.
- **Two tools in one folder.** Another AI tool also edited this project once, which created duplicate files. Rule going forward: one tool writes to this folder at a time.

## 15. Build status

**Done**
1. Project scaffold, app named Rally.
2. Design tokens: colours, type scale, spacing, light and dark themes.
3. Components library (eight components), with keyboard and screen-reader support.
4. Design system page with theme toggle.
5. Shell and navigation with role views and tool pages.
6. Home screen.
7. Data model change (section 10).
8. Waiting clock and nudge bands (9.2 A).
9. Pass the ball and history (9.2 B).
10. Before-the-client-call page (9.2 C).
11. README, pushed to GitHub and deployed.

## 16. Sources

- Google internal tools study (survey, interviews, service blueprint): https://arxiv.org/pdf/2506.16107v1
- Riot Games on tool context cost: https://www.riotgames.com/es/news/improving-developer-experience-operating-services
- Design-led tool consolidation case: https://www.thinkcompany.com/work/global-media-and-tech-company
- App switching and sprawl figures (vendor, second-hand): https://hubstaff.com/blog/how-many-work-tools-are-too-many/
- Dashboards versus exception workflows: https://www.antoinebuteau.com/the-end-of-the-dashboard-series-6-from-monitoring-to-exception-workflows.md
- Inbox as a work queue: https://www.saasframe.io/md/blog/saas-inbox-design-examples
- Ball in court in Procore RFIs: https://support.procore.com/products/online/user-guide/project-level/rfi/tutorials/shift-the-ball-in-court-on-an-rfi
- Account pre-call brief (Amplitude): https://amplitude.com/agent-library/account-pre-call-brief
- Customer meeting guide (HubSpot): https://blog.hubspot.com/service/customer-meeting
- Meeting briefs (Relevance AI): https://relevanceai.com/docs/guides/sales/meeting-briefs
- Stale follow-up cadence and clock rules (Thread): https://helpdocs.getthread.com/skill-library/qa-and-closure/stale-ticket-followup-cadence
- Age indicator pattern: https://github.com/decentpatterns/library/blob/master/patterns/age-indicator/index.md
- Earlier research on navigation (Atlassian): https://www.atlassian.com/blog/design/designing-atlassians-new-navigation
- Cross-product navigation (LogRocket): https://blog.logrocket.com/ux-design/cross-product-navigation-ux/
- Account console and brief (Gong): https://help.gong.io/docs/intro-to-the-account-page
