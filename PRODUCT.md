# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A small internal engineering team that administers its own servers. They open the app every day to check server health and come back to it when an alert fires. They are fluent in infrastructure terms (CPU, load average, containers, SMART, systemd).

## Product Purpose

Monitor is a self-hosted server monitoring app: a hub that stores metrics, runs alerts and serves the web UI, plus a lightweight agent on each monitored machine. Success on a daily visit means seeing which machine has a problem (down, alert firing, resources running out) before anything else; healthy machines recede.

## Positioning

A private fork of Beszel (github.com/thanhnmtech/monitor), rebranded as "Monitor". Lightweight hub-and-agent monitoring with history, container stats, and alerts, run on the team's own infrastructure.

## Operating Context

- Daily health check of the whole fleet from the systems list.
- Incident response: alert fires, open the affected system, read its charts.
- Screens: systems list (home), system detail (CPU, memory, disk, network, containers, temperature, GPU), containers, Proxmox, systemd, S.M.A.R.T., network monitors, settings, login.
- Light and dark themes both exist and are user-switchable.

## Capabilities and Constraints

- Web UI lives in `internal/site`: React 19, shadcn/ui on Radix, Tailwind CSS 4, Recharts, Lingui for translations, Biome, Bun.
- User-facing strings are wrapped with Lingui; `internal/site/src/locales/` is not committed.
- The redesign changes appearance only. Navigation structure and the position of every function stay where they are; nobody should have to relearn the app.
- Open: whether upstream Beszel updates will still be merged into this fork (not confirmed as a constraint).

## Brand Commitments

- Display name: Monitor (replaces Beszel in the UI).
- No logo or other brand asset has been supplied yet.

## Evidence on Hand

- The running hub and agent supply real metrics; no screenshots or brand assets are on hand.

## Product Principles

1. Problems first: a down or alerting machine outranks everything healthy on the screen.
2. Same map, new surface: structure, navigation, and function placement are fixed.
3. Built for daily, fluent use: density and scan speed over explanation.
