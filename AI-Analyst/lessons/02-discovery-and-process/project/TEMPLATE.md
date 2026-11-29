# Discovery pack — [process and scope]

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Decision owner:** [name, role]
**Decision requested:** [approve a pilot boundary / fund more discovery / defer]
**Opportunity ID:** [O1, O2, etc.]
**Prior artifact:** [link to your Module 01 opportunity thesis]

---

## 1. Scope and decision

**Decision this pack supports:** [one sentence. Name the choice, not the technology.]

**Unit of analysis:** [process, exception type, customer tier, region, shift]

**In scope:** [what you examined]

**Out of scope:** [what you deliberately excluded, and why]

> **Decision statement:** [complete: "For ___ exceptions in ___, help ___ decide ___ so that ___."]

**What would make this discovery unnecessary:** [evidence that would let the decision owner stop now]

**Decision boundary:** [decision: what is in and out of the pilot recommendation]

---

## 2. Stakeholders

| Stakeholder | Role | What they do in the process | What they want | What they fear | Evidence they trust | Interview status |
|---|---|---|---|---|---|---|
| [name] | [role] | [step or decision] | [outcome] | [risk] | [metric or artifact] | [case pack / mock / none] |
| [name] | [role] | [step or decision] | [outcome] | [risk] | [metric or artifact] | [status] |
| [name] | [role] | [step or decision] | [outcome] | [risk] | [metric or artifact] | [status] |

**Who decides whether the tool is used:** [name, role]

**Who can veto the pilot:** [name, role and reason]

---

## 3. Interview guide

**Opening:** "I am not testing you or the process. I am trying to see the work as it actually happens. Can you walk me through the last exception you handled?"

**Last-case questions**

1. What triggered it, and how did you find out?
2. What did you look at first? What did you open next?
3. What did you do when the systems disagreed?
4. Who else did you contact, and why?
5. What did you write down, and where?

**Exception and workaround questions**

1. What is the strangest version of this you have seen?
2. What do you do that is not in the SOP?
3. What would break if you stopped doing that workaround?
4. What happens at 2 a.m. that is different?

**System and data questions**

1. Which source do you trust for which decision?
2. What do you copy and paste?
3. What is missing from the system after you finish?

**Close**

1. Who else should I talk to?
2. What did I not ask that I should have?

**Mock interview plan:** [who plays the role, which stakeholder, what you will test, how you will record it]

---

## 4. Process map

### 4.1 Happy path

```text
[draw the intended sequence here in ASCII or Mermaid]
[role] → [system] → [decision] → [handoff] → [outcome]
```

### 4.2 Exceptions

```text
[draw the branches where the happy path fails]
[trigger] → [who notices] → [workaround or escalation] → [customer impact]
```

### 4.3 Workarounds

```text
[draw the informal steps that keep the process moving]
[official gap] → [informal step] → [why it exists] → [candidate requirement]
```

**Legend:** [role] [system] [decision] [handoff] [rework loop] [workaround]

---

## 5. Step table

| # | Step | Role | System | Input | Output | Time per case | Volume per day | Source |
|---:|---|---|---|---|---|---:|---:|---|
| 1 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: file / section] |
| 2 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: ...] |
| 3 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: ...] |
| 4 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: ...] |
| 5 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: ...] |
| 6 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: ...] |
| 7 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: ...] |
| 8 | [step] | [role] | [system] | [input] | [output] | [minutes] | [count] | [source: ...] |

**Reconciliation:** [sum of step times] vs. [12-minute average handle time]. Gap: [minutes]. Likely cause: [missing step / waiting / rework / measurement error].

---

## 6. Pain points with quotes

| Pain point | Step | Verbatim quote | Speaker and source | Frequency or severity evidence | Fact or claim? | What would verify it |
|---|---|---|---|---|---|---|
| [pain] | [step] | “[exact words]” | [name, transcript section] | [volume, time, or "unknown"] | [fact / claim] | [method] |
| [pain] | [step] | “[exact words]” | [name, transcript section] | [evidence] | [fact / claim] | [method] |
| [pain] | [step] | “[exact words]” | [name, transcript section] | [evidence] | [fact / claim] | [method] |
| [pain] | [step] | “[exact words]” | [name, transcript section] | [evidence] | [fact / claim] | [method] |
| [pain] | [step] | “[exact words]” | [name, transcript section] | [evidence] | [fact / claim] | [method] |
| [pain] | [step] | “[exact words]” | [name, transcript section] | [evidence] | [fact / claim] | [method] |
| [pain] | [step] | “[exact words]” | [name, transcript section] | [evidence] | [fact / claim] | [method] |
| [pain] | [step] | “[exact words]” | [name, transcript section] | [evidence] | [fact / claim] | [method] |

**Three pain points that most affect the 30-minute Tier 1 SLA:**

1. [pain point and evidence]
2. [pain point and evidence]
3. [pain point and evidence]

---

## 7. Exceptions and workarounds

| ID | Exception or workaround | Trigger | Who does it | Official gap it fills | Frequency or severity | Candidate requirement |
|---|---|---|---|---|---|---|
| E1 | [item] | [trigger] | [role] | [gap] | [source or assumption] | [requirement] |
| E2 | [item] | [trigger] | [role] | [gap] | [source or assumption] | [requirement] |
| E3 | [item] | [trigger] | [role] | [gap] | [source or assumption] | [requirement] |
| W1 | [workaround] | [trigger] | [role] | [gap] | [source or assumption] | [requirement] |
| W2 | [workaround] | [trigger] | [role] | [gap] | [source or assumption] | [requirement] |
| W3 | [workaround] | [trigger] | [role] | [gap] | [source or assumption] | [requirement] |

---

## 8. Baseline

| Metric | Current value | Definition | Source | Type | Confidence |
|---|---:|---|---|---|---|
| Exceptions per day | 1,200 average; 1,800 peak | [definition] | [source: process-notes.md, Volumes and baseline] | Fact | High |
| Average handle time | 12 minutes | [definition] | [source: process-notes.md, time study 2026] | Fact | Medium |
| Rework rate | 22% | [definition] | [source: process-notes.md, ticketing sample] | Fact | Medium |
| Median first update | 47 minutes | [definition] | [source: process-notes.md, customer SLA report] | Fact | Medium |
| Resolution time | 4.6 hours median | [definition] | [source: process-notes.md, TMS] | Fact | Medium |
| Cost per exception | $18 fully loaded | [what is included] | [source: process-notes.md, finance estimate] | Estimate | Low |
| High-severity exceptions | 7% | [definition] | [source: process-notes.md, operations] | Fact | Medium |
| After-hours exceptions | 18% | [definition] | [assumption: operations estimate; validate against 12 months of TMS timestamps] | Assumption | Low |

**What the baseline does not tell you:** [definition gaps, missing timestamps, attribution, or population differences]

**Peak implication:** [what changes at 1,800 exceptions per day]

---

## 9. Contradictions and open questions

### Contradiction map

| Topic | Claim A and source | Claim B and source | Why it matters | How to verify | Owner | Needed by |
|---|---|---|---|---|---|---|
| Source of truth | [claim, speaker] | [claim, speaker] | [decision affected] | [query, sample, or observation] | [role] | [date] |
| Proactive updates | [claim, speaker] | [claim, speaker] | [decision affected] | [method] | [role] | [date] |
| Cost per exception | [claim, source] | [claim, source] | [decision affected] | [method] | [role] | [date] |
| Data access | [claim, speaker] | [claim, speaker] | [decision affected] | [method] | [role] | [date] |

### Open questions ranked by decision impact

1. [question] — [why it could change the scope] — [cheapest way to answer] — [owner] — [date]
2. [question] — [impact] — [method] — [owner] — [date]
3. [question] — [impact] — [method] — [owner] — [date]
4. [question] — [impact] — [method] — [owner] — [date]
5. [question] — [impact] — [method] — [owner] — [date]

---

## 10. Recommendation

**Recommended pilot boundary:** [step, exception population, region or shift, and output type]

**Why this boundary:** [two or three sentences tied to the map, baseline, and contradictions]

**What the pilot should test:** [the decision or assumption, not the model]

**What is explicitly excluded:** [write-back, other regions, other exception types, customer-facing send]

**Conditions:** [access, frontline co-design, named owner, legal review]

**Stop condition for discovery:** [what evidence would make you stop before a pilot]

---

## 11. Mock interview reflection

**Role played:** [Tasha / Andre / other]
**Who played it:** [partner or AI role-play]
**What I expected:** [one paragraph]
**What surprised me:** [one paragraph]
**What changed in the map or questions:** [specific change]
**What I will re-ask:** [question]

---

## 12. What would change my mind

- [evidence that would change the scope]
- [evidence that would change the recommended step]
- [evidence that would make a process change or rules queue the better answer]
- [evidence that would stop the pilot]

---

## Source log

| Claim or quote | Source file | Section, speaker, or line | Accessed | Type |
|---|---|---|---|---|
| [claim] | [file] | [section] | [date] | Fact / estimate / opinion |
| [claim] | [file] | [section] | [date] | Fact / estimate / opinion |
| [claim] | [file] | [section] | [date] | Fact / estimate / opinion |
| [claim] | [file] | [section] | [date] | Fact / estimate / opinion |

## Assumption log

| Assumption | Why it is needed | Confidence | Validation method | Owner |
|---|---|---|---|---|
| [assumption: ...] | [decision it supports] | High / medium / low | [method] | [role] |
| [assumption: ...] | [decision it supports] | High / medium / low | [method] | [role] |
| [assumption: ...] | [decision it supports] | High / medium / low | [method] | [role] |

## Review record

| Reviewer | Role | Hardest question | Response | Date |
|---|---|---|---|---|
| [name] | [Tasha / Andre / Elena / Sam] | [question] | [answer] | [date] |

## Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
