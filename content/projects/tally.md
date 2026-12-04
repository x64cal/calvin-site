---
title: Tally
date: 2026-11-15
summary: A native macOS budget and income tracker built in SwiftUI. 50/30/20 budgeting, a live dashboard, and everything stored locally in one file.
type: tech
status: shipped
tags: [Swift, macOS, Finance]
---

A budget and income tracker I built for myself in SwiftUI, for Apple Silicon Macs. No accounts, no servers, no tracking. Everything lives in one JSON file on the Mac.

## What it does

- A setup that takes your income by source and pay frequency, converts it to a monthly figure, and can fill in budget limits using the 50/30/20 rule (Needs, Wants, Savings and Debt)
- A dashboard with income versus spent, safe-to-spend per day, a spending pace chart, a category donut, budget progress, and tips like over-budget categories, projected overspend, bills due soon, and goal pacing
- Transactions you can search and filter by type, category, or month, with payees that auto-fill their usual category
- A savings goal with an optional target date, and Tally works out the monthly amount to hit it

## How it's built

SwiftUI for macOS 14 and up, built as a Swift package with a build script that produces an optimized arm64 app. It pairs with my budgeting habit and was a good excuse to go deeper on SwiftUI charts and local data.
