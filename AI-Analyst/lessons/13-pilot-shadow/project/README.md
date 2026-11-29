# pilot-observatory

This is your workspace for Module 13. The full brief, milestones, and acceptance criteria are in [`../lesson.html`](../lesson.html).

## The short version

Run or simulate a three-week, five-user shadow of the approved O1 pilot: 12 dispatchers in the Pacific Northwest, 12 weeks, read-only TMS, draft-only customer updates, human send. Produce the charter, the instrumentation plan, three weekly readouts, the issue and decision logs, the feedback synthesis, the metric tracker, the final go/no-go, the lessons learned, and the 90-day scale or stop plan. You may use a simple prototype, a wireframe, a spreadsheet, or a tabletop simulation, but you must generate evidence, not fiction. Every number must be synthetic and labeled.

**Artifact:** `pilot-observatory.md` plus `metric-tracker.csv`, with source and assumption logs.

## Files

- [`TEMPLATE.md`](TEMPLATE.md) — the fill-in structure. Copy it to `pilot-observatory.md` and complete it.
- [`RUBRIC.md`](RUBRIC.md) — the standard your observatory will be judged against.
- `pilot-observatory.md` — the artifact (create it).
- `metric-tracker.csv` — the weekly metric tracker, or a Markdown table in the observatory (create it).
- `sources.md` — every case number and quote traced to a case-pack file (create it).
- `assumptions.md` — every simulated value and new threshold, with a validation method (create it).

## Definition of done

- The charter has three to five learning questions, five users, three weeks, the scope, the roles, and pre-agreed scale/extend/stop rules.
- The instrumentation plan defines each metric's population, source, cadence, owner, threshold, and privacy handling; at least one guardrail is enforced.
- Three weekly readouts open with the bottom line and lead with bad news.
- The issue log has at least eight owned issues, including a data delay, a night-shift gap, a workaround, and a model error on a reefer or customs case.
- The feedback synthesis has at least six verbatim quotes, themes, and the change each theme produced.
- The metric tracker shows baseline, weekly values, thresholds, and a signal-versus-noise interpretation for every green metric.
- The decision log has at least five decisions with rationale, owner, and evidence.
- The final recommendation is scale, extend with conditions, or stop, with evidence, conditions, a date, and what would change your mind.
- The lessons learned separate evidence from opinion.
- The 90-day scale or stop plan names owners, dates, data handling, communication, and the next decision point.
- All simulated data is labeled simulated; every new threshold is labeled `[assumption]` with a validation method.

## Rules

- **Synthetic case only.** Do not add real customer, driver, employee, or company data.
- **Generate evidence, not fiction.** If you simulate, say so in every readout. Do not present an invented observation as a real pilot result.
- **Source every case number.** Use the case baseline: 47-minute median first update, 30-minute Tier 1 SLA, 22% rework, 4.1 CSAT, about 40% proactive updates, 1,200 exceptions a day, 1,800 at peak.
- **Label every assumption and every new threshold.** Use `[assumption: ... — validate by ...]`.
- **Instrument the work, not the person.** No keystroke surveillance; document what is collected, who can see it, and how long it is retained.
- **Bad news first.** A readout that hides a miss is a status report, not a pilot result.
- **No “extend” without conditions.** An extension needs a new evidence date and new kill criteria.
