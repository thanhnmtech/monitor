---
name: Monitor
description: Self-hosted server monitoring that reads like a weather service chart; calm is bare paper, colour marks the weather.
colors:
  # Light theme (":root" in internal/site/src/index.css)
  chart-paper: "#edf2f5"
  navy-ink: "#12284a"
  card-paper: "#f8fafb"
  popover-paper: "#fbfcfd"
  field-paper: "#fdfefe"
  primary: "#17365c"
  primary-foreground: "#f4f8fb"
  secondary: "#e1e9ef"
  muted: "#e3eaf0"
  muted-ink: "#4d6079"
  accent: "#dde7ee"
  hairline: "#c5d2dd"
  input-rule: "#a9bac9"
  focus-ring: "#2f6aa3"
  table-header: "#e1e9ef"
  destructive: "#b3241b"
  destructive-foreground: "#fdf5f4"
  shell: "#12284a"
  shell-foreground: "#eaf1f7"
  shell-muted: "#1c3a63"
  shell-border: "#35527a"
  shell-ring: "#9cc3ea"
  meter: "#1b4b7a"
  tier-ok: "#2f7d5b"
  tier-watch: "#dfa417"
  tier-warning: "#d9601a"
  tier-down: "#c2261d"
  tier-watch-tint: "#fbf0cc"
  tier-warning-tint: "#fbe3d2"
  tier-down-tint: "#f6dad6"
  tier-watch-ink: "#7a5600"
  tier-warning-ink: "#a2420c"
  tier-down-ink: "#a51d15"
  ink-cpu: "#1f5c99"
  ink-memory: "#2a8a6a"
  ink-temperature: "#c9741a"
  ink-disk: "#6b54a8"
  ink-inodes: "#b8436f"
  ink-disk-write: "#a593d4"
  ink-net-rx: "#177f93"
  ink-net-tx: "#74bccb"
  ink-mem-arc: "#1c8a8f"
  ink-series-6: "#1c8a8f"
  ink-series-7: "#a8891a"
  ink-series-8: "#9a4fa3"
  ink-series-9: "#6f8f2a"
  # Dark theme (".dark"): the same chart at night
  chart-paper-night: "#0b1727"
  navy-ink-night: "#dde7f1"
  card-paper-night: "#102036"
  popover-paper-night: "#132640"
  field-paper-night: "#0c1a2d"
  primary-night: "#cfe0f1"
  primary-foreground-night: "#0d1d33"
  secondary-night: "#1a304e"
  muted-night: "#182c47"
  muted-ink-night: "#9db0c6"
  accent-night: "#1b3352"
  hairline-night: "#213853"
  input-rule-night: "#2f4a6b"
  focus-ring-night: "#6ea5da"
  table-header-night: "#142841"
  destructive-night: "#d8463b"
  shell-night: "#1a3a63"
  shell-foreground-night: "#e3ecf5"
  shell-muted-night: "#24497a"
  shell-border-night: "#3b5e8c"
  meter-night: "#6ea5da"
  tier-ok-night: "#45b08c"
  tier-watch-night: "#e6b534"
  tier-warning-night: "#e87a35"
  tier-down-night: "#e2584d"
  tier-watch-tint-night: "#3a3216"
  tier-warning-tint-night: "#40281a"
  tier-down-tint-night: "#43201f"
  tier-watch-ink-night: "#f0cd6a"
  tier-warning-ink-night: "#f3a274"
  tier-down-ink-night: "#f29088"
  ink-cpu-night: "#5b9ad6"
  ink-memory-night: "#45b08c"
  ink-temperature-night: "#e0933f"
  ink-disk-night: "#9a86d6"
  ink-inodes-night: "#d9719a"
  ink-disk-write-night: "#cdc2f0"
  ink-net-rx-night: "#4fb6c9"
  ink-net-tx-night: "#b0e0e9"
  ink-mem-arc-night: "#5cc3c6"
  ink-series-6-night: "#5cc3c6"
  ink-series-7-night: "#d6b84a"
  ink-series-8-night: "#c98bd1"
  ink-series-9-night: "#a3c45a"
typography:
  display:
    fontFamily: "'Source Sans 3', InterVariable, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Source Sans 3', InterVariable, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 600
    lineHeight: 1.33
  title:
    fontFamily: "'Source Sans 3', InterVariable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Source Sans 3', InterVariable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
    fontFeature: "'tnum'"
  label:
    fontFamily: "'Source Sans 3', InterVariable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  "1": "4px"
  "1.5": "6px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
components:
  nav-shell:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.shell-foreground}"
    rounded: "{rounded.lg}"
    height: "56px"
    padding: "0 20px"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "8px 16px"
  button-outline:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "8px 16px"
  button-outline-hover:
    backgroundColor: "{colors.accent}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "8px 16px"
  button-ghost:
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "8px 16px"
  button-ghost-hover:
    backgroundColor: "{colors.accent}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.destructive-foreground}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "8px 16px"
  input:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.navy-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "8px 12px"
  card:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  table-header:
    backgroundColor: "{colors.table-header}"
    textColor: "{colors.muted-ink}"
    height: "40px"
    padding: "0 16px"
  table-row-watch:
    backgroundColor: "{colors.tier-watch-tint}"
    padding: "16px"
  table-row-warning:
    backgroundColor: "{colors.tier-warning-tint}"
    padding: "16px"
  table-row-down:
    backgroundColor: "{colors.tier-down-tint}"
    padding: "16px"
  alert-warning:
    backgroundColor: "{colors.tier-warning-tint}"
    textColor: "{colors.tier-warning-ink}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  alert-destructive:
    backgroundColor: "{colors.tier-down-tint}"
    textColor: "{colors.tier-down-ink}"
    rounded: "{rounded.lg}"
    padding: "16px"
  badge-watch:
    backgroundColor: "{colors.tier-watch-tint}"
    textColor: "{colors.tier-watch-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-down:
    backgroundColor: "{colors.tier-down-tint}"
    textColor: "{colors.tier-down-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  tabs-list:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "4px"
  tabs-trigger-active:
    backgroundColor: "{colors.chart-paper}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  tooltip:
    backgroundColor: "{colors.popover-paper}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
---

# Design System: Monitor

## Overview

**Creative North Star: "The Synoptic Chart"**

Monitor reads like a weather service chart of the fleet. The ground is cool pale chart paper, the writing is navy ink, and a calm machine is a bare row of numbers. Colour on a surface means weather: a row, card header, banner or badge takes a warning-tier tint only when something is wrong, so the tinted rows are read before anything else on the page. The dark theme is the same chart at night, with deep navy paper and pale ink, and every role keeps its meaning across both.

The system is dense and flat. It is built for engineers who open it daily and scan it fast: a compact type scale with tabular numerals, hairline rules instead of shadows, cards one step lighter than the ground, and one solid navy bar holding navigation in both themes. On the system detail page the charts are the body of the page and each core metric keeps its own ink, so CPU, memory, disk and network are recognised by colour before the title is read.

**Key Characteristics:**
- Cool chart-paper ground with navy ink; cards are one step lighter and outlined with a hairline.
- A fixed warning-tier order (watch yellow, warning orange, down red) drives row tints, status dots, meters, banners and badges.
- Healthy rows carry no fill; the only colour on them is a small status dot and the neutral navy meter.
- One navy navigation shell in both themes, with its own scoped tokens for every control inside it.
- Source Sans 3 with tabular numerals on a compact scale; rank comes from weight and rule, not size.
- Flat at rest; shadows belong to floating overlays only.

## Colors

A cool blue-grey paper and navy ink carry the whole interface; chroma is reserved for the warning tiers and the metric inks.

### Primary
- **Navy Ink** (`navy-ink`, night: `navy-ink-night`): all body text, headings and icons. In light it is the same value as the shell, so the nav bar reads as a block of ink.
- **Deep Chart Navy** (`primary`, night: `primary-night`): filled primary buttons, the checked switch, link text. At night it inverts to a pale blue fill with dark text.
- **Shell Navy** (`shell`, `shell-muted`, `shell-border`, `shell-foreground`): the navigation bar. It stays navy in both themes; at night it is a step lighter than the ground (`shell-night`) so the bar still reads as a band.
- **Meter Navy** (`meter`, night: `meter-night`): usage meters while a value is under the watch threshold.

### Secondary
The warning tiers, in rising order. Each tier has three values: a signal colour for dots, meters and borders, a tint for surfaces, and an ink for text on that tint.
- **Calm Green** (`tier-ok`): the status dot of a system that is up. Never a surface fill beyond the 15% wash of the success badge.
- **Watch Yellow** (`tier-watch`, `tier-watch-tint`, `tier-watch-ink`): pending systems, meters past the warn threshold, the watch badge.
- **Warning Orange** (`tier-warning`, `tier-warning-tint`, `tier-warning-ink`): a triggered alert or a meter past the critical threshold; the alert banner; alert items in the sheet.
- **Down Red** (`tier-down`, `tier-down-tint`, `tier-down-ink`): a system that is down, error counts, form field errors, the "Down (n)" count when it is above zero.
- **Destructive Red** (`destructive`): destructive buttons only; a deeper red than the down tier.

### Tertiary
The metric inks. They are data colours and appear only inside charts and their legends.
- **CPU Blue** (`ink-cpu`), **Memory Green** (`ink-memory`), **Temperature Orange** (`ink-temperature`), **Disk Violet** (`ink-disk`) with its lighter **Write Violet** (`ink-disk-write`), **Inode Rose** (`ink-inodes`), the **Network Cyan pair** (`ink-net-rx` received, `ink-net-tx` sent) and **ARC Teal** (`ink-mem-arc`) for the ZFS ARC share of memory. Cache and buffers are Memory Green at 50%.
- **Breakdown inks** (`ink-series-6` teal, `ink-series-7` ochre, `ink-series-8` orchid, `ink-series-9` olive): four further fixed inks that extend the numbered set to nine for the CPU time breakdown (IRQ, SoftIRQ, Nice, Other), so a fixed multi-series chart never needs a hard-coded colour.
- Charts with an open-ended number of series (sensors, GPU, per-core CPU, containers, network monitors) do not draw from these inks; they rotate hue at a fixed saturation and lightness (52% / 44% in light, 55% / 60% at night).

### Neutral
- **Chart Paper** (`chart-paper`): the page ground.
- **Card Paper** (`card-paper`), **Popover Paper** (`popover-paper`), **Field Paper** (`field-paper`): three rising steps of near-white for cards, floating layers, and inputs and outline buttons.
- **Muted Ink** (`muted-ink`): descriptions, table headers, placeholder text, stale values of systems that are not up.
- **Hairline** (`hairline`) and **Input Rule** (`input-rule`): card and row rules; the slightly darker edge reserved for the off switch and scrollbar thumb.
- **Wash steps** (`secondary`, `muted`, `accent`, `table-header`): table header band, tab list, hover and selected fills. Meter tracks are navy ink at 12%.
- **Signal Blue** (`focus-ring`; `shell-ring` inside the nav bar): focus rings, caret, and text selection at 32%.

### Named Rules
**The Weather Rule.** A surface fill outside the neutral steps means a warning tier. Healthy rows, cards and headers stay bare paper.

**The Tier Order Rule.** Watch yellow, warning orange, down red, always in that order and always with the same meaning. A dot, its row tint and its card border take the same tier.

**The One Source Rule.** Stock Tailwind state shades (red, yellow, orange, amber, green, emerald) are remapped in the theme to the tier tokens, so a stray `red-600` or `yellow-100` still lands on the tier's ink or tint. New work names the tier tokens directly; the remap is a safety net, not a second palette.

**The Tint-and-Ink Rule.** Text on a tier tint uses that tier's ink token, never the signal colour and never plain navy on a coloured banner.

## Typography

**Display Font:** Source Sans 3 (self-hosted variable, weights 200 to 900, `size-adjust: 106%`; fallbacks InterVariable, system-ui, sans-serif)
**Body Font:** Source Sans 3 (same family)
**Label/Mono Font:** no project monospace face; `kbd` chips and code-like values fall back to the system monospace stack.

**Character:** One humanist sans does everything. It is set small and dense, with tabular numerals switched on for the whole document so columns of readings line up, and contextual ligatures switched off.

### Hierarchy
- **Display** (700, 1.875rem, line-height 1, -0.025em): the login wordmark only. The nav wordmark is the same treatment at 1.35rem.
- **Headline** (600, 1.5rem rising to 1.6rem from the `sm` breakpoint): the system name on the detail page; the one page-level title.
- **Title** (600, 1.25rem, line-height 1, -0.025em): card titles ("All Systems", "CPU Usage"). Dialog titles use 1.125rem at the same weight.
- **Body** (400, 0.875rem, line-height 1.43): table cells, descriptions, form text, button labels (600) and tab labels (500).
- **Label** (600, 0.75rem): badges, chart axes and legends, tooltip rows, field errors.

### Named Rules
**The Tabular Rule.** Every numeral is tabular. Readings in tables also tighten tracking (-0.025em) so a value and its meter fit one cell.

**The Weight-Before-Size Rule.** Sizes stay between 0.75rem and 1.25rem inside the app; hierarchy comes from 400 / 500 / 600 and from rules. Only the system name and the login wordmark go larger.

## Layout

A single centred column, capped at 1500px with 16px side padding. The navy shell sits at the top of that column as a 56px bar with 16px above and below it; the page content follows as a stack of cards. The home page is one card holding the systems table; the system detail page is an info card followed by a two-column grid of chart cards that collapses to one column on narrow screens.

Spacing follows a 4px base. Inline gaps are mostly 8px, with 4px and 6px inside controls and 12px to 16px between groups; cards pad 24px. Controls are 40px tall (36px inside the shell and for small buttons), table header rows 40px, table cells pad 16px.

Density is the point: the systems table shows about a dozen readings per row at 0.875rem. Below the `md` breakpoint the nav collapses to wordmark, theme toggle, search and a menu, and the systems table is replaced by a stack of system cards whose header band takes the tier tint that the row would have had.

## Elevation & Depth

Flat with tonal layering. Depth at rest is carried by three paper steps (ground, card, popover) and a 1px hairline around each card; nothing on the page casts a shadow while idle.

### Shadow Vocabulary
- **Overlay** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): dialogs, sheets, dropdown menus, toasts.
- **Menu** (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): select lists and submenus; also the hover lift on a clickable system card in the grid view.
- **Chart tooltip** (`box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`): the chart hover tooltip.
- **Seat** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): the active tab inside a tab list.

### Named Rules
**The Flat-At-Rest Rule.** Cards, tables, banners and the nav shell have no shadow. A shadow means the element is floating above the page or responding to the pointer.

## Shapes

Gently rounded and consistent. The base radius is 8px for cards, banners and the nav shell; controls (buttons, inputs, menus, tooltips, tab lists) use 6px; items inside menus and the active tab use 4px. Fully round is kept for status dots, meters and their tracks, badges and the switch.

Borders are 1px hairlines. Rows are separated by a hairline at 70% strength, the table header by a filled band. List tables are not framed: each sits between a top and a bottom hairline and runs square to the edges of its card, with no rounded border of its own. A tier never appears as a side stripe: it colours the whole row, the whole card header, or the whole card border.

## Components

### Buttons
Quiet and compact; only one filled button appears per view.
- **Shape:** softly rounded (6px), 40px tall with 16px side padding; small 36px / 12px; icon 40px square.
- **Primary:** Deep Chart Navy fill, near-white text, weight 600 at 0.875rem. Hover drops the fill to 90%.
- **Outline:** Field Paper fill with a hairline border; hover takes the accent wash at 70%. This is the default for toolbar actions, including Add System inside the shell.
- **Ghost / Secondary / Link:** ghost has no fill until hover (accent wash); secondary uses the secondary wash; link is primary-coloured text that underlines on hover.
- **Destructive:** Destructive Red fill with near-white text.
- **Focus:** a 2px Signal Blue ring offset 2px from the control, on every interactive element.

### Chips
- **Badges:** fully round, 0.75rem at weight 600, 2px by 10px padding. Tier badges use tint and ink (watch, down); the success badge is Calm Green at 15% with navy text; default, secondary and outline follow the button fills.
- **Status dot:** a small round dot before a system name: green up, yellow pending, orange alerting, red down, navy at 30% paused. The dot always matches the row's tier.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** Card Paper on the Chart Paper ground.
- **Shadow Strategy:** none at rest (see Elevation & Depth).
- **Border:** 1px hairline. In the grid view a problem system's card border takes its tier colour at 70 to 80% and its header band takes the tier tint.
- **Internal Padding:** 24px; the title sits at 1.25rem with a muted 0.875rem description under it.

### Inputs / Fields
- **Style:** Field Paper fill, 1px hairline border, 6px radius, 40px tall, 0.875rem text, muted placeholder.
- **Focus:** 2px Signal Blue ring with a 2px offset.
- **Error / Disabled:** an invalid field takes a red border with a 0.75rem Down Red ink message beneath it; disabled fields drop to 50% opacity.
- **Switch:** fully round 44px by 24px track, Input Rule when off and primary when on.

### Navigation
- **Shell:** a solid navy bar, 56px tall, 8px radius, inset in the page column. It holds the wordmark, the search trigger with its key hints, icon links with tooltips, the theme toggle, the account menu and Add System at the right end.
- **Scoped tokens:** the bar redefines background, foreground, muted, accent, border, ring and field for everything inside it, so standard ghost and outline buttons render correctly on navy without bespoke classes. Hover is the shell-muted step.
- **Wordmark:** "Monitor" in weight 700 with tight tracking, preceded by the pressure-centre mark (two closed isobars around a centre point, drawn in the current text colour).
- **Tabs:** a muted 40px track with 4px padding; the active tab is a ground-coloured 4px-radius seat with navy text.

### Systems Table (signature)
The fleet view and the reason the system exists.
- **Frame:** none. The table sits between a top and a bottom hairline inside its card; the same holds for every list table (containers, monitors, Proxmox, systemd, S.M.A.R.T., package updates, alert history, quiet hours, tokens).
- **Header:** a filled wash band, 40px tall, weight 600 muted labels with a leading icon and sort affordance.
- **Rows:** bare Card Paper divided by hairlines; hover takes the muted wash at 50%.
- **Tier tint:** a down system's whole row takes the down tint; a system with a triggered alert or a CPU, memory or disk reading past the critical threshold takes the warning tint; a pending system takes the watch tint. Hover on a tinted row lowers the tint to 75%. Paused systems are untinted and set in muted ink.
- **Meters:** an 8px fully round bar on a 12% navy track beside the percentage. Meter Navy below the warn threshold (default 65%), Watch Yellow above it, Warning Orange above the critical threshold (default 90%). Systems that are not up show a neutral 30% bar.

### Alert Banner
A full-width warning-tier band under the nav: warning tint fill, a 60% warning border, warning ink for icon, title and description, and a transparent outline button in the same ink that opens the details sheet. The destructive variant swaps in the down tint, border and ink.

### Chart Cards
A card with title, muted description and an optional menu button, then the plot. Areas are filled with their metric ink at reduced opacity under a solid line of the same ink; gridlines and axes are hairline-weight with 0.75rem tabular labels; the legend is a centred row of small square swatches.

## Do's and Don'ts

### Do:
- **Do** leave healthy rows, cards and headers as bare paper; let the tier tint be the only fill in a list.
- **Do** keep the tier order and meaning fixed: watch yellow for pending or past-warn, warning orange for alerts and past-critical, down red for down and errors.
- **Do** pair every tier tint with its own ink token for text and icons on it.
- **Do** keep the nav shell navy in both themes and style controls inside it through the shell's scoped tokens.
- **Do** give CPU, memory, disk, inodes and network their assigned ink wherever that metric is charted.
- **Do** keep numerals tabular and UI text between 0.75rem and 1.25rem.
- **Do** take fixed chart series from the nine numbered inks and their named companions rather than hard-coding a colour.
- **Do** define every colour for both themes; the dark theme is the same chart at night, not a separate design.

### Don't:
- **Don't** tint a row, card or banner for emphasis, grouping or decoration; a tint is a status claim.
- **Don't** use the tier tokens for chart series or brand accents.
- **Don't** mark a tier with a side stripe or a lone icon; tint the whole row or card header.
- **Don't** add shadows to cards, tables or the shell at rest.
- **Don't** wrap a list table in its own bordered, rounded frame inside a card; top and bottom rules are enough.
- **Don't** introduce a second typeface or sizes above 1.25rem inside the app beyond the system name and the login wordmark.
- **Don't** hard-code colours inside the nav shell; anything that bypasses the scoped tokens breaks on navy.
