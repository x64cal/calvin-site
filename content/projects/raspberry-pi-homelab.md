---
title: Raspberry Pi homelab
date: 2026-09-20
summary: A Raspberry Pi in a Pironman 5 case, with a customized OLED status display.
type: tech
status: active
tags: [Linux, Raspberry Pi, Python]
---

My Raspberry Pi runs in a Pironman 5 case, which has a small OLED screen that shows system stats.

## What I did

I wanted to control what the screen displays, so I dug into the installed Python package and edited it directly with `grep`, `sed`, and `nano`. Now the display shows the stats I pick.

## What I learned

Navigating a Linux system from the terminal, reading someone else's Python code, and changing a running service without breaking it.
