---
title: Reverse engineering lab
date: 2026-08-01
summary: "Recovering how compiled software works from the finished binary: reading assembly, rebuilding data structures in memory, and instrumenting programs at runtime, all in an isolated lab."
type: tech
status: active
tags: [x86/x64 assembly, Ghidra, C++, Windows internals]
---

Reverse engineering is the discipline of recovering how a system works from the finished product, when you don't have the source, the documentation, or anyone to ask. I've been doing it since I was a kid taking games apart to see how they stored things, and it's still the thread that taught me the most about how computers actually work underneath the abstractions.

This is a walk through how I approach it.

## The lab

Everything happens in an **isolated virtual machine**: networking off, a clean snapshot I can roll back to, and nothing that can reach anything real. The rules I work by are boring on purpose:

- Take a snapshot before every session, and revert when I'm done
- Never run unknown code on a host machine, only inside the sandbox
- Keep notes like a lab notebook: hypothesis, what I tried, what the bytes actually did

The toolchain:

- **Ghidra** and **IDA** for static disassembly and decompilation
- **x64dbg** and **WinDbg** for live debugging
- **Cheat Engine** and **ReClass** for mapping data structures in memory
- A pile of small C++ and Python scripts I've written to automate the tedious parts

## Static analysis: reading the binary at rest

Static analysis is reading a program *without running it*. A disassembler turns machine code back into assembly; a decompiler goes a step further and reconstructs C-like pseudocode. Most of the real work is reading x86-64 assembly and recognizing shapes: function prologues, calling conventions, loops, and struct field access.

Here's what a simple accessor looks like once it's been compiled and then disassembled:

```x86asm
; int get_health(Player* p)  ->  return p->health;
push    rbp
mov     rbp, rsp
mov     rax, [rcx]          ; rcx = Player*  (first arg, Win64 convention)
mov     eax, [rax + 0x40]   ; health lives at offset 0x40 in the struct
pop     rbp
ret
```

Reading that tells me two things for free: the `Player` object stores an `int` at **offset 0x40**, and the function takes its argument in `rcx`. That's enough to start rebuilding the structure.

## Mapping the data: structs in memory

Once I've recovered a few offsets, I rebuild the layout as a C struct. Memory is just a flat run of bytes; the struct is the map that gives those bytes meaning.

```c
// Reconstructed from offsets found in the disassembler
struct Player {
    char           name[0x20];  // 0x00
    void*          model;       // 0x20
    float          pos[3];      // 0x28   x, y, z
    int            health;      // 0x40
    int            armor;       // 0x44
    struct Player* target;      // 0x48   points at another Player
};
```

That `target` field is where it gets interesting, because now one object points at another and I'm walking a graph of structures instead of a single blob.

## Pointer chains

Real programs don't keep the things you care about at a fixed address. A value is usually reached by following a **chain**: a static base address, add an offset, dereference, add another offset, dereference again, until you land on the field. Resolving that by hand is tedious, so I script it.

```cpp
// Follow base -> [+off0] -> [+off1] -> ... -> final field address
uintptr_t resolve(uintptr_t base, const std::vector<uintptr_t>& offsets) {
    uintptr_t addr = base;
    for (size_t i = 0; i + 1 < offsets.size(); ++i) {
        addr = *reinterpret_cast<uintptr_t*>(addr + offsets[i]);
        if (!addr) return 0;              // null pointer along the way, bail
    }
    return addr + offsets.back();          // last offset is the field itself
}
```

## Finding code that moves: signature scanning

Addresses shift every time a program is recompiled or updated, so hardcoding them breaks on the next patch. Instead I search for a short, stable **byte signature** with wildcards over the parts that change, and find the code by its shape rather than its location.

```cpp
// Scan a byte range for a pattern; 'x' = must match, '?' = wildcard
uint8_t* find(uint8_t* begin, size_t len, const uint8_t* pat, const char* mask) {
    size_t n = std::strlen(mask);
    for (size_t i = 0; i + n <= len; ++i) {
        bool hit = true;
        for (size_t j = 0; j < n; ++j)
            if (mask[j] == 'x' && begin[i + j] != pat[j]) { hit = false; break; }
        if (hit) return begin + i;
    }
    return nullptr;
}
```

Find the function by its fingerprint once, and it keeps working across updates even as everything around it moves.

## Dynamic analysis and hooking

Static reading only gets you so far. Some behavior you only see while the program runs, so a debugger lets me set breakpoints, watch a value change in real time, and step one instruction at a time. From there, **function hooking** (redirecting a call through my own code, with a trampoline back to the original) lets me observe or alter behavior at runtime. It's the same technique security researchers use to instrument malware and that defensive tools use to watch an operating system from the inside.

## Why any of this matters to me

Strip away the tools and reverse engineering is one skill: sit with a complicated system you were never handed the manual for, form a hypothesis, test it against what the bytes actually do, and refine until it makes sense. That's debugging, it's research, and honestly it's not far from reading a patient who can't tell you what's wrong. The subject changes. The discipline doesn't. That habit is the main thing I'm carrying from the machines into medicine.
