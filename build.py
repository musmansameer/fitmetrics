#!/usr/bin/env python3
"""
Injects the shared mega-menu nav + footer into every page.
Run after editing CLUSTERS below, or after adding a new calculator page.
    python3 build.py
"""
import glob, re, os

# ---- Single source of truth for site structure -------------------------------
CLUSTERS = [
    ("Body", "Body composition", "Where your weight sits and what it's made of.", [
        ("bmi-calculator.html",           "BMI Calculator",             "Body mass index &amp; weight category"),
        ("body-fat-calculator.html",      "Body Fat Calculator",        "Navy tape method, no equipment"),
        ("lean-body-mass-calculator.html","Lean Body Mass Calculator",  "Everything you weigh that isn't fat"),
        ("ideal-weight-calculator.html",  "Ideal Weight Calculator",    "Four formulas, honestly compared"),
    ]),
    ("Calories", "Calories &amp; metabolism", "How much energy your body actually uses in a day.", [
        ("tdee-calculator.html",                "TDEE Calculator",            "Total daily energy expenditure"),
        ("bmr-calculator.html",                 "BMR Calculator",             "Your resting metabolic rate"),
        ("maintenance-calorie-calculator.html", "Maintenance Calories",       "Calories to stay the same weight"),
        ("calorie-deficit-calculator.html",     "Calorie Deficit Calculator", "Daily target &amp; goal date"),
    ]),
    ("Activity", "Activity &amp; burn", "What your walking, running, and riding actually cost.", [
        ("calories-burned-walking.html", "Calories Burned Walking", "By weight, pace &amp; time"),
        ("calories-burned-running.html", "Calories Burned Running", "Per mile and per session"),
        ("calories-burned-cycling.html", "Calories Burned Cycling", "Road or stationary riding"),
        ("steps-to-calories.html",       "Steps to Calories",       "Convert your daily step count"),
    ]),
    ("Nutrition", "Nutrition &amp; intake", "Turning calorie targets into food you can actually eat.", [
        ("macro-calculator.html",       "Macro Calculator",       "Protein, carbs &amp; fat in grams"),
        ("protein-calculator.html",     "Protein Calculator",     "Daily grams by goal"),
        ("water-intake-calculator.html","Water Intake Calculator","Daily hydration target"),
    ]),
]

BRAND = "FitMetrics"


def nav_html(current):
    groups = []
    for label, _full, _lede, items in CLUSTERS:
        links = []
        for href, name, desc in items:
            cur = ' aria-current="page"' if href == current else ''
            links.append(f'        <a href="{href}"{cur}>{name}<span>{desc}</span></a>')
        links = "\n".join(links)
        groups.append(
            f'      <div class="nav-group">\n'
            f'        <button type="button" class="nav-btn" aria-expanded="false">{label} <span class="car">&#9660;</span></button>\n'
            f'        <div class="mega">\n{links}\n        </div>\n'
            f'      </div>'
        )
    groups = "\n".join(groups)
    home_cur = ' aria-current="page"' if current == "index.html" else ''
    return f'''<header class="site-head">
  <div class="head-in">
    <a class="logo" href="/">Fit<b>Metrics</b></a>
    <button class="nav-burger" id="navBurger" aria-expanded="false" aria-controls="siteNav" aria-label="Menu">&#9776;</button>
    <nav class="site-nav" id="siteNav" aria-label="Calculators">
{groups}
      <a class="nav-all" href="/"{home_cur}>All calculators</a>
    </nav>
  </div>
</header>'''


def foot_html():
    cols = []
    for label, _full, _lede, items in CLUSTERS:
        links = "\n".join(f'      <a href="{href}">{name}</a>' for href, name, _d in items)
        cols.append(f'    <div>\n      <h4>{label}</h4>\n{links}\n    </div>')
    cols = "\n".join(cols)
    return f'''<footer class="site-foot">
  <div class="foot-in">
    <div>
      <h4>{BRAND}</h4>
      <p>Fast, free body metrics calculators built on published, peer-reviewed formulas. No signup, no spam &mdash; just your numbers.</p>
    </div>
{cols}
  </div>
  <div class="foot-base">&copy; 2026 {BRAND}. Educational use only &mdash; not a substitute for professional medical advice.</div>
</footer>'''


def main():
    foot = foot_html()
    for path in sorted(glob.glob("*.html")):
        s = open(path).read()
        if "<!--NAVHERE-->" not in s:
            print("  skip (no placeholder):", path)
            continue
        s = s.replace("<!--NAVHERE-->", nav_html(os.path.basename(path)))
        s = s.replace("<!--FOOTHERE-->", foot)
        if "nav.js" not in s:
            s = s.replace("</body>", '<script src="nav.js"></script>\n</body>')
        open(path, "w").write(s)
        print("  built:", path)


if __name__ == "__main__":
    main()
