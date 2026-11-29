# Project 10 — Handoff pack + vendor scorecard

## The artifact

A handoff pack and weighted vendor scorecard for your chosen Harborline opportunity (default **O1, exception triage and response**). It turns the blueprint, evaluation plan, cost model, and risk register into a contract a builder can execute and a reviewer can score.

The artifact must include eight user stories with testable acceptance criteria, five non-functional requirements, three failure-case demo scenarios, a 30-minute demo script, a six-criterion weighted scorecard, ten engineering questions, reference-check questions, an RFP outline, and an exit plan.

## The decision

> Who builds the pilot, against what requirements, and how do we know they can operate it and let us leave?

The recommendation is build, buy, or partner, plus a shortlist or a no-bid decision. Sam Patel owns the technical gate. Priya Nair owns the compliance gate. Karen Liu owns the commercial gate. Tasha Brooks decides whether the dispatchers will use it.

## Files

| File | Use |
|---|---|
| `README.md` | This brief |
| `TEMPLATE.md` | Fill-in structure for the artifact |
| `RUBRIC.md` | Assessment criteria and must-pass conditions |

Create your artifact as `handoff-pack.md`, with `sources.md` and `assumptions.md` beside it.

## Steps

1. Read your Module 06 blueprint, Module 07 evaluation plan, Module 08 cost model, and Module 09 risk register. Read the Sam, Priya, Karen, and Tasha interviews in `case-pack/interview-transcripts.md` and `case-pack/stakeholders.md`.
2. Copy `TEMPLATE.md` to `handoff-pack.md`.
3. Write the outcome and pilot boundary. Pull the primary metric and guardrails from the evaluation plan.
4. Write eight user stories across the happy path, failure path, and escalation. Convert each into given/when/then acceptance criteria.
5. Set five NFRs: latency, availability, audit, privacy, and support. Give each a threshold and a test.
6. Write data contracts for the TMS, mailbox, and CRM. Mark every copy and read-only path.
7. Write three failure-case demos and a 30-minute demo script with a data-flow walkthrough.
8. Build the six-criterion scorecard. Weights sum to 100; define 0–3 evidence levels before scoring.
9. Write ten engineering questions, reference-check questions, the RFP outline, and the exit plan.
10. Review against `RUBRIC.md` and run the IT and compliance simulations in `case-pack/stakeholder-simulations.md`.

## Definition of done

- Eight user stories have testable acceptance criteria covering the happy path, failure path, and escalation.
- Five NFRs have thresholds and test methods.
- Three failure-case demos have setup, expected behavior, and pass criteria.
- The demo script runs 30 minutes and includes happy path, failure path, and data flow.
- The scorecard has six criteria, weights summing to 100, and a 0–3 guide.
- Ten engineering questions cover data flow, identity, logging, model swap, outage, support, latency, residency, and exit.
- Reference-check questions and an RFP outline are complete.
- The exit plan names export, deletion, unwind, replacement, time, cost, and owner.
- The artifact passes every must-pass condition in `RUBRIC.md`.

## Rules

- **Synthetic case only.** Use the Harborline case pack. Do not add real customer, driver, employee, or vendor data.
- **No real vendor names.** Use Vendor A, Vendor B, and Vendor C for comparisons.
- **Source every number and requirement.** Trace it to the blueprint, evaluation plan, cost model, risk register, or case pack. If it is new, label it `[assumption]`.
- **No invented vendor capabilities.** A vendor claim is not a requirement until it is tested. Score missing evidence as zero.
- **No invented NFR targets.** If Harborline has no threshold, label it `[assumption]` and name the pilot test that will set it.
- **Test the failure path.** A handoff that only specifies the happy path is a demo script, not a contract.
- **Make an explicit recommendation.** State build, buy, or partner, the shortlist or no-bid, the conditions, and the evidence still missing.
