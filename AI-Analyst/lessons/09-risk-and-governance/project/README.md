# Project 09 — Risk register + governance checklist

## The artifact

A risk register and governance checklist for your chosen Harborline opportunity (default **O1, exception triage and response**). It supports the go/no-go decision for a 12-week, single-region pilot.

The artifact must show 10 real risks with causes, consequences, likelihood, impact, controls, residual risk, and owners; the trust boundaries and data flow; meaningful human oversight; a red-team plan; vendor and audit controls; three go/no-go conditions; and the failures that would stop the pilot.

## The decision

> Should Harborline approve this pilot, approve it with conditions, or decline — and who owns the residual risk?

Elena Ruiz, COO, owns the pilot decision. Priya Nair has veto power over customs and compliance controls. Sam Patel has veto power over data flow, identity, logging, residency, support, and exit.

## Files

| File | Use |
|---|---|
| `README.md` | This brief |
| `TEMPLATE.md` | Fill-in structure for the artifact |
| `RUBRIC.md` | Assessment criteria and must-pass conditions |

Create your artifact as `risk-register.md`, with `sources.md` and `assumptions.md` beside it.

## Steps

1. Read your Module 08 cost model, Module 07 evaluation plan, `case-pack/stakeholders.md`, `case-pack/data-inventory.md`, and the Priya and Sam interviews.
2. Copy `TEMPLATE.md` to `risk-register.md`.
3. Draw the trust boundaries and data flow from source to action. Mark every copy, vendor, and access point.
4. List failure modes by category. Convert the 10 that matter into full register rows with all eight fields.
5. Define the likelihood and impact scales. Score inherent and residual risk and name an owner for each residual.
6. Design meaningful human oversight. Name the role, evidence, approval point, override authority, and sampling method.
7. Write the red-team plan for prompt injection, hallucination, PII leakage, automation bias, and vendor failure.
8. Write the vendor, audit, retention, and exit controls.
9. Set three go/no-go conditions and the stop list.
10. Review against `RUBRIC.md` and run the compliance and IT simulations in `case-pack/stakeholder-simulations.md`.

## Definition of done

- Ten risks have all eight fields and a named owner.
- The trust-boundary diagram shows every data copy, vendor, and access point.
- Human oversight is specific enough to test and not a rubber stamp.
- The red-team plan covers the five required attack classes with pass criteria.
- Vendor controls include no training, retention, deletion, audit, residency, identity, and exit.
- Three go/no-go conditions have an owner, a date, and a test.
- The stop list names specific failures that end the pilot without debate.
- Source and assumption logs make every quote and scoring judgment traceable.
- The artifact passes every must-pass condition in `RUBRIC.md`.

## Rules

- **Synthetic case only.** Use the Harborline case pack. Do not add real customer, driver, employee, or vendor data.
- **No real personal data.** The case is synthetic; keep it that way, including in prompts and logs.
- **Source every number and claim.** Cite the case pack file and section. Do not invent a quote, a policy, or a limit.
- **No real vendor names in the memo.** Use roles or Vendor A, Vendor B, and Vendor C.
- **Label scoring judgments.** Likelihood, impact, and residual risk are judgments; label them `[assumption]` with a basis.
- **A generic risk is not a risk.** No “accuracy” or “adoption” rows without a specific failure mode and consequence.
- **No high-severity residual without an owner and a test.** If the control cannot be tested, redesign it.
- **No vendor guarantees.** “SOC 2 certified” is not a control; it is one input to a review.
- **Make a go/no-go recommendation.** State the conditions, the owner, and the stop trigger.
