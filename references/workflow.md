# Workflow

Use this workflow to decide quickly whether a new term or emerging need deserves a dedicated site or a focused content cluster.

## Outputs

- a mandatory gateway statement
- a scored opportunity card
- a one-page product brief
- a 10-page launch plan

## Fast Loop

1. Run `node /absolute/path/to/scripts/init-opportunity.mjs <slug> ["Display Name"]`.
2. Fill `00-gateway.md` first. If you cannot name the user, the scenario, the price or monetizable proxy, and the problem clearly, stop.
3. Fill `01-scorecard.md` with real evidence from communities, search, and the current SERP.
4. Apply the decision rule:
   - `Go`: no hard-stop and total score `>= 18`
   - `Watch`: no hard-stop and total score `13-17`
   - `Kill`: any hard-stop or total score `<= 12`
5. Only if the term is `Go`, complete `02-product-one-pager.md` and `03-launch-plan.md`.
6. Build the first 10 pages, launch, then run the target site's release and live checks.

## Evidence Checklist

- demand signal: Reddit, X, Discord, Steam, YouTube, TikTok, support forums
- search signal: autosuggest, related queries, search intent, trend direction, keyword shape
- SERP map: top results, domain strength, freshness, intent match, obvious gaps
- monetization: ads, affiliate, lead gen, product upsell, sponsorship
- constraints: compliance, copyright, data freshness, maintenance cost

## Default Launch Constraint

Ship a static first batch of 10 pages unless the opportunity clearly requires accounts, user state, or live data. The goal is to validate demand before adding a CMS, database, or automation layer.

## Suggested First 10 Pages

- 1 homepage
- 2 highest-intent pages
- 3 alternatives or comparison pages
- 2 explainer pages
- 2 list or long-tail pages

## Folder Convention

Each run creates:

```text
research/opportunities/YYYY-MM-DD-slug/
  00-gateway.md
  01-scorecard.md
  02-product-one-pager.md
  03-launch-plan.md
```
