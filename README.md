# FitMetrics — 16-page health calculator site (Clusters 1–3 complete)

Static, zero-dependency, no build step required to deploy. Every calculator is
pure client-side JavaScript on a real pre-rendered HTML page.

## Structure — 4 clusters, 16 pages

**Homepage (`index.html`)** is now a hub: hero + all 16 calculators in cluster
blocks. BMI moved to its own page at `bmi-calculator.html`.

| Cluster | Pages |
|---|---|
| **Body** | bmi-calculator · body-fat-calculator · lean-body-mass-calculator · ideal-weight-calculator |
| **Calories** | tdee-calculator · bmr-calculator · maintenance-calorie-calculator · calorie-deficit-calculator |
| **Activity** | calories-burned-walking · calories-burned-running · calories-burned-cycling · steps-to-calories |
| **Nutrition** | macro-calculator · protein-calculator · water-intake-calculator |

## Navigation
Header carries a 4-group mega menu (Body / Calories / Activity / Nutrition),
each dropdown listing its tools with one-line descriptions. Collapses to a
burger menu under 860px. Hover-opens on desktop, click-opens everywhere,
Escape closes. Footer mirrors the same four clusters.

## build.py — regenerate nav + footer
`CLUSTERS` at the top of `build.py` is the single source of truth for site
structure. To add a calculator:
1. Create the page with `<!--NAVHERE-->` and `<!--FOOTHERE-->` placeholders
   where the header and footer go.
2. Add it to the right cluster in `CLUSTERS`.
3. Run `python3 build.py` — nav, mega menus, footers, and aria-current states
   rebuild across every page.

## Before you deploy — 3 find-and-replace steps
1. **Brand:** `FitMetrics` → your brand (also `BRAND` in build.py, and the
   `Fit<b>Metrics</b>` logo markup inside build.py's nav_html).
2. **Domain:** `https://fitmetrics.example` → your real domain. Fixes
   canonicals, OG tags, schema URLs, and sitemap.xml in one pass.
3. **Reviewer:** `[Name], Certified Nutrition Coach` → your hired reviewer's
   real name + credential. E-E-A-T — do not skip on health pages.

## Vercel
`vercel.json` sets `cleanUrls: true` so pages serve at `/tdee-calculator`
(no .html), matching the canonicals. Push and Vercel redeploys automatically.

## After pushing
1. Check all 16 URLs load and the mega menu opens on mobile + desktop.
2. Search Console → resubmit sitemap.xml (now 16 URLs).
3. Request indexing for the new pages, highest value first:
   /calories-burned-walking · /steps-to-calories · /maintenance-calorie-calculator
   · /calories-burned-running · /calories-burned-cycling · /bmi-calculator
4. Note `/` changed meaning (was BMI, now hub). If Search Console already
   indexed `/` as your BMI page, request indexing on both `/` and
   `/bmi-calculator` so Google re-reads the split.

## Formulas implemented
- BMI: 703 × lb / in² (CDC)
- BMR: Mifflin-St Jeor; Katch-McArdle when body fat % supplied
- TDEE / maintenance: BMR × activity factor (1.2–1.9)
- Deficit: 3,500 cal/lb model, floors at 1,200 (F) / 1,500 (M)
- Macros: protein 0.8–1.0 g/lb by goal, fat 25% kcal, carbs remainder
- Body fat: US Navy circumference method; ACE categories
- Ideal weight: Devine, Robinson, Miller, Hamwi
- Lean mass: Boer formula, or weight × (1 − BF%)
- Activity burn: MET × 3.5 × kg ÷ 200 × minutes (Compendium of Physical Activities)
- Steps: stride = height × 0.415, then MET math on derived distance

All formula outputs were tested against reference values, and page copy was
corrected where prose figures disagreed with calculator output.

## Cluster 4 candidates (next build)
one-rep-max · heart-rate-zones · max-heart-rate-by-age · pace-calculator ·
army-body-fat · bmi-for-women · bmi-for-men · waist-to-hip-ratio
