---
title: Hydra
date: 2026-11-10
summary: A native macOS toolkit in SwiftUI. OpenPGP encryption, hashing, network tools, and more, all in one app with no accounts or servers.
type: tech
status: shipped
tags: [Swift, macOS, encryption]
---

My first real Swift project, and the one I keep coming back to. Hydra is a macOS app that bundles the little tools I was tired of hunting down separately, all behind one clean window with no login, no account, and no server. Everything runs locally on the machine.

## What's in it

- **OpenPGP**: create or import key pairs, save contacts by their public keys, and encrypt and decrypt messages, backed by a local GnuPG keyring
- **Network**: quick network checks and lookups
- **Hashing**: hash text and files
- **Python**: a built-in scratchpad for running Python
- **Colors**: pick an accent that themes the whole app, saved locally

## How it's built

SwiftUI for macOS 13 and up, structured as a Swift package. I had never written Swift before this, so I built it with Claude Code and learned the language and how macOS apps are put together as I went, including how public-key encryption actually works under the hood.
