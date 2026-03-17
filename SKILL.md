---
name: new-opportunity-evaluator
description: Evaluate whether a new term or emerging demand is worth building into a site. Use this skill when the user wants a fast go/watch/kill decision, a reusable SOP for launching SEO sites, or a one-page opportunity brief and first-10-page plan.
---

# New Opportunity Evaluator

Use this skill when a user wants to judge whether a new term, new demand, or early market phrase deserves a site or content cluster.

## Quick Start

1. Run `node /absolute/path/to/scripts/init-opportunity.mjs <slug> ["Display Name"]` from the target project directory.
2. Deliver all user-facing markdown outputs in Simplified Chinese unless the user explicitly asks for another language.
3. Fill `00-gateway.md` first. If the user, scenario, monetization path, or problem is unclear, stop.
4. Fill `01-scorecard.md` with evidence from communities, search behavior, and current SERPs.
5. Apply the rule from [references/workflow.md](references/workflow.md):
   - `Go`: no hard-stop and score `>= 18`
   - `Watch`: no hard-stop and score `13-17`
   - `Kill`: any hard-stop or score `<= 12`
6. Only after `Go`, complete `02-product-one-pager.md` and `03-launch-plan.md`.

## When To Read More

- For the full operating loop and evidence checklist, read [references/workflow.md](references/workflow.md).
- For the actual deliverables, use the markdown templates in `assets/opportunity/`.

## Default Guardrails

- Default to a static first release with 10 pages.
- Do not add CMS, database, auth, or automation unless the demand clearly requires them.
- Kill weak ideas early. The point is decision speed, not research theater.
