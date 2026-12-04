---
title: Ironlog
date: 2026-12-04
summary: An open-source training and nutrition log anyone can use, free. Protein, lifts, bodyweight and habits, saved on your own device.
type: tech
status: shipped
tags: [Open source, JavaScript, Health]
---

I built a gym tracker for myself first: protein, bodyweight, lifts with estimated 1RM and a plate loader, and daily habits. It worked well enough that I pulled out everything specific to me and turned it into a free app anyone can use.

## What it does

- A protein scoreboard against your own goal, with a 4-week grid for streaks
- Fast food logging, barcode scanning, and a meal builder
- Bodyweight trend with a 7-day average, rate per week, and distance to goal
- Lift logging with automatic PRs, progress charts, a plate loader, and working-weight percentages

## How it's built

One self-contained HTML file, no framework and no build step. Everything stores on your own device, so there's no account and nothing gets sent anywhere. It works in lb or kg, lets you add your own lifts, and has JSON backup so you can move your data between phones.

**[Try it live](https://x64cal.github.io/ironlog/)** · **[Source on GitHub](https://github.com/x64cal/ironlog)**
