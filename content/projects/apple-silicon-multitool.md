---
title: Apple Silicon multi-tool in Swift
date: 2026-10-15
summary: A native macOS utility with OpenPGP encryption, a VPN checker, and a system specs view. My first Swift project.
type: tech
status: paused
tags: [Swift, macOS, encryption]
---

I used Kleopatra for PGP encryption for a while and wanted something native to Apple Silicon, so I built my own. I had never written Swift before, so I built it with Claude Code and learned the language as I went.

## What it does

- Encrypts and decrypts files and text with OpenPGP keys
- Checks whether a VPN is actually working, using an IP lookup API
- Shows system specs for the Mac it's running on

## What I learned

Swift and SwiftUI basics, how macOS apps are structured, and how public key encryption works under the hood. It started as a test concept, so it isn't released yet.
