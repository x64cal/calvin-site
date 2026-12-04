---
title: Reverse engineering lab
date: 2026-08-01
summary: Taking compiled software apart to understand how it works at the memory and assembly level, in an isolated lab.
type: tech
status: active
tags: [Assembly, Windows internals, Ghidra]
---

This is the oldest thread in my tech background and the one that taught me the most. It started with me wanting to understand how programs actually work once they're running, not just the source code but what's happening in memory while they execute.

## What I do

I take compiled programs apart in an isolated virtual machine and trace how they behave: reading the raw x86/x64 assembly, mapping out data structures in memory, following pointer chains, and figuring out logic that was never documented. I work with the standard tools for this, including Ghidra, IDA, and x64dbg.

## Why it matters

Reverse engineering is really just one skill: sitting with something complicated, with no manual, until it makes sense. That's the same thing I do with a new piece of equipment on a shift or a patient I'm trying to read. The subject changes, the habit doesn't.
