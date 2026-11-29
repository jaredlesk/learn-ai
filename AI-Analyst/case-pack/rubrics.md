# Assessment rubrics

> The curriculum is judged on decisions and artifacts, not on code. Every artifact is scored against the same five criteria so that the learner builds a consistent body of evidence.

## The five criteria

| # | Criterion | What it asks |
|---|---|---|
| 1 | **Problem framing and evidence** | Is the problem real, bounded, and worth solving? Is the baseline sourced? Are claims separated from assumptions? |
| 2 | **Data readiness and feasibility** | Can the data be accessed, used, and trusted? Is the scope realistic? Are dependencies and blockers named? |
| 3 | **Solution composition and human role** | Is the pattern appropriate? Are inputs, knowledge, tools, orchestration, and human checks designed? Is the failure path defined? |
| 4 | **Value, cost, and risk** | Is the value credible? Is the cost per case complete? Are risks owned and controlled? Is the recommendation defensible? |
| 5 | **Communication and decision** | Is the artifact clear, concise, and decision-ready? Does it answer the stakeholder's question? Is the ask explicit? |

## Scoring levels

| Level | Score | Description |
|---|---:|---|
| **Emerging** | 1 | The artifact is incomplete, generic, or asserts conclusions without evidence. A stakeholder could not make a decision from it. |
| **Developing** | 2 | The artifact covers the topic but has gaps in evidence, assumptions, or trade-offs. It needs a rewrite before a real review. |
| **Proficient** | 3 | The artifact is complete, sourced, and decision-ready. Assumptions are labeled; risks and trade-offs are explicit. This is the target for every module. |
| **Exemplary** | 4 | The artifact is complete, concise, and persuasive. It anticipates objections, quantifies uncertainty, and makes a recommendation that survives challenge. |

A module is complete at **Proficient (3)** or above on all five criteria. The capstone requires **Proficient** on all five and **Exemplary** on at least one.

## Criterion detail

### 1. Problem framing and evidence

| Level | Looks like |
|---|---|
| Emerging | "AI can improve customer service." No process, baseline, or affected user. |
| Developing | Names a process and pain, but the baseline is missing or borrowed from a vendor. |
| Proficient | Names the decision, user, volume, current cost, and baseline source. Separates fact, estimate, and assumption. |
| Exemplary | Shows why the problem matters now, who bears the cost, what happens if nothing changes, and what evidence would disprove the thesis. |

**Evidence required:** a baseline with a source; at least three verbatim stakeholder quotes; a source log; a clear problem statement that does not mention technology.

### 2. Data readiness and feasibility

| Level | Looks like |
|---|---|
| Emerging | "We have lots of data." No owner, access path, or quality assessment. |
| Developing | Lists data sources, but does not test access, quality, sensitivity, or volume. |
| Proficient | Scores each source on availability, quality, access, sensitivity, volume, and freshness. Names blockers and mitigations. Defines a minimum viable data set. |
| Exemplary | Identifies the data that would change the recommendation, estimates the cost of obtaining it, and proposes a fallback if access is denied. |

**Evidence required:** a data inventory with owners; a readiness scorecard; a privacy/access note; a go/no-go recommendation for the data.

### 3. Solution composition and human role

| Level | Looks like |
|---|---|
| Emerging | Picks a model or vendor without connecting it to the workflow. No human role. |
| Developing | Names a pattern, but the inputs, tools, knowledge, or exception path are vague. |
| Proficient | Maps the pattern to the workflow: trigger, inputs, AI step(s), human check, system of record, outcome. Defines failure and escalation. |
| Exemplary | Explains why a simpler alternative (rules, RPA, process change, human-only) is insufficient, and designs the human role to avoid automation bias. |

**Evidence required:** a one-page blueprint; a pattern selection rationale; a human-in-the-loop design; a failure-mode list.

### 4. Value, cost, and risk

| Level | Looks like |
|---|---|
| Emerging | A vendor ROI number or a single "hours saved" estimate. No risks. |
| Developing | Has costs and benefits, but omits human review, integration, run, change, or exit costs. Risks are generic. |
| Proficient | Builds cost per case, monthly cost at volume, TCO, hard vs. soft benefits, payback, sensitivity, and a risk register with owners and residual risk. |
| Exemplary | Shows which assumption flips the decision, quantifies the cost of being wrong, and includes a credible kill/exit plan. |

**Evidence required:** a cost model with assumptions; a benefits table; a sensitivity table; a risk register; a recommendation with conditions.

### 5. Communication and decision

| Level | Looks like |
|---|---|
| Emerging | A document dump. The reader cannot find the decision or the ask. |
| Developing | Clear prose, but too long, too technical, or missing the stakeholder's question. |
| Proficient | One-page decision memo, one diagram, three numbers, explicit ask, and an owner/date. |
| Exemplary | Anticipates the top objections, tells a compelling but honest story, and makes the next decision obvious. |

**Evidence required:** a one-page memo; a stakeholder map; an objection/response table; a 90-second oral summary; a demo or walkthrough script.

## Artifact-specific indicators

Use these as quick checks for each project. The full lesson rubric repeats the relevant rows.

| Artifact | Must have | Red flag |
|---|---|---|
| Opportunity thesis | Decision, user, baseline, why AI, why not, evidence gaps | Technology-first framing; no baseline |
| Discovery pack | Process map, volumes, pain points with quotes, exceptions, open questions | A generic interview summary with no verbatim evidence |
| Data readiness | Source inventory, owner, access, quality, sensitivity, blockers, minimum viable set | "Data is available" with no access path |
| Opportunity portfolio | Criteria, weights, scores, sensitivity, shortlist, reasons to defer | A ranked list with no criteria or no "no" |
| Pattern selection | Pattern, inputs, knowledge/tools, human check, failure modes, simpler alternative | A vendor product in search of a problem |
| Solution blueprint | Trigger-to-outcome diagram, system of record, human role, exception path, testable requirements | An architecture diagram with no user or failure path |
| Evaluation plan | Baseline, business and model metrics, test set, thresholds, pilot scope, kill criteria | "We'll measure accuracy" with no business metric |
| Cost model | Cost per case, volume, TCO, hard/soft benefits, payback, sensitivity | A license quote presented as a business case |
| Risk register | Likelihood, impact, mitigation, residual, owner, go/no-go conditions | A list of generic risks with no owners |
| Handoff pack | User stories, acceptance criteria, NFRs, failure-case demo, vendor scorecard | Requirements that cannot be tested |
| Executive readout | BLUF, three numbers, stakeholder map, objections, 90-day plan, ask | A technology narrative with no decision |
| Capstone | Integrated evidence chain, assumption log, pilot charter, defense, kill criteria | A summary of prior artifacts with no new decision |
| Pilot observatory | Weekly readouts, issue log, feedback synthesis, metric tracker, go/no-go | A status report that hides bad news |

## Capstone rubric

The capstone is scored by a panel playing the investment committee. Each criterion is worth 20%.

| Criterion | Weight | Proficient looks like | Exemplary looks like |
|---|---:|---|---|
| Problem framing and evidence | 20% | Clear decision, baseline, and evidence chain | Anticipates disconfirming evidence and explains what would change the thesis |
| Data readiness and feasibility | 20% | Realistic scope, access path, blockers, minimum viable data | Has a fallback if the primary data is denied |
| Solution composition and human role | 20% | Pattern fits, blueprint is coherent, human check is designed | Explains why simpler alternatives fail and how automation bias is controlled |
| Value, cost, and risk | 20% | Unit economics, TCO, sensitivity, risk register | Quantifies the cost of being wrong and has a credible exit |
| Communication and decision | 20% | One-page memo, clear ask, strong Q&A | Changes the committee's mind or earns a conditional approval |

**Must-pass conditions:**

- No unsourced number presented as fact.
- No high-severity risk without an owner and a control.
- No customer-facing or high-stakes output without a human approval step.
- No pilot without a baseline, a decision date, and kill criteria.
- No claim that a vendor or platform guarantees an outcome.

## Feedback format

Use this structure for peer or instructor feedback:

1. **Decision:** What decision does this artifact ask for? Is it clear?
2. **Strongest evidence:** What would survive a CFO/COO/compliance challenge?
3. **Weakest assumption:** What would change the recommendation if wrong?
4. **Missing control:** What risk has no owner or mitigation?
5. **One rewrite:** What is the single highest-leverage improvement?
6. **Score:** 1-4 on each of the five criteria, with a one-sentence justification.
