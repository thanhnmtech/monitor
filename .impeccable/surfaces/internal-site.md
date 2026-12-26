---
version: 1
slug: "internal-site"
primary_target: "internal/site"
related_targets: []
---

# Surface brief: Monitor web UI (internal/site)

Scope: the whole authenticated app plus login. Mode: Operate.
Audience and job: internal engineers checking fleet health daily and responding to alerts. The first thing to read is which machine has a problem.
Constraints: appearance only. Navigation, layout and the position of every function stay as they are. Light and dark themes both ship. Display name is Monitor.
Chosen direction: Synoptic Chart, locked by the user on the decision page from the sketch at `.impeccable/mocks/decision/assigned.html`.
Unresolved: no logo asset supplied; a wordmark set in the UI face stands in.

## Direction contract

THESIS: The fleet reads like a weather service chart: calm is bare paper, and colour appears only where there is weather. Refuses the category default of a near-black dashboard with neon status dots and a grey-plus-one-accent shell.

OWN-WORLD: Cool pale chart paper (#EDF2F5) with navy ink (#12284A); a solid navy navigation bar as the shell; cards one step lighter than the ground with a hairline rule. Warning tiers in fixed order: yellow watch, orange warning, red down. Source Sans 3 with tabular numerals on a compact product scale (xs to xl in UI, 2xl and 3xl only for page titles and the login wordmark), rank by weight and rule. Dark theme is the same chart at night: deep navy ground, pale ink. CPU, memory, disk and network each keep one ink on every screen. Charts are the body ink; card chrome is a hairline.

STORY: The engineer opens the app, sees tinted rows before anything else, opens the affected system, reads its charts.

FIRST VIEWPORT: Navy nav bar (wordmark, search, icon links, Add System) across the top; below it the All Systems card with title, filter and view controls, then the table. Down and alerting rows carry a full-row tier tint; healthy rows are bare. Meters in navy, switching to tier ink past threshold. Primary action Add System sits at the right end of the nav bar.

FORM: Synoptic chart and storm-warning bulletin, position 6 of 7 on the grounded list. seed:7e1ac6c576cbd291. Signature move: full-row warning-tier tint on problem rows.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
