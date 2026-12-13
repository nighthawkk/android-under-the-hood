# Android: Under the Hood — Interactive 3D Internals Atlas

An interactive **3D exploded atlas** teaching **Android 14–16 AOSP internals** from physical silicon up through the GKI Linux Kernel, Stable AIDL HALs, ART Runtime, Android Framework, and sandboxed Apps — with a **one-click Style Toggle** between **Manga Ink Edition** (`+Red` / `Pure B&W`) and **Full-Color 3D Comic Edition**.

- **Live GitHub Pages Site:** https://nighthawkk.github.io/android-under-the-hood/
- **Download 8-Page Manga Comic Book + Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-manga-comic.pdf
- **Download 1-Page Study Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-cheatsheet.pdf

## Key Features

- **One-Click Style Toggle (`Style: Manga` ↔ `Style: Color 3D`)**: Switch instantaneously between authentic Tankobon Manga ink (halftone screentones, Shuchusen speedlines, `+Red` / `Pure B&W` toggle) and vibrant Full-Color 3D Comic styling (emerald PCB with gold traces, metallic IC chips, color-coded 5-deck OS tower, Android-green Bugdroid) — persisted automatically in `localStorage`.
- **Interactive 3D Orbit, Explode, Peel & Zoom (`50%–180%`)**: Drag to rotate 360°, peel hardware slabs or OS decks individually, and zoom smoothly via toolbar controls, floating canvas HUD, mouse wheel, two-finger touch pinch, or `+` / `-` / `0` keyboard shortcuts.
- **Guided Story Mode (10 Scenes)**: Step-by-step beginner walkthrough from device exterior to silicon, Verified Boot, Binder IPC, Zygote, `system_server`, App Sandbox, and live full-stack traces with automatic 3D camera & peel choreography.
- **Break Android! Interactive Failure Labs**: 4 hands-on simulators synced live to the 3D stack:
  1. **5s Input ANR** (`Looper` stall vs. `InputDispatcher` `mWaitQueue` 5,000 ms timeout)
  2. **`LMKD` & `OomAdjuster` RAM Pressure** (live PSI pressure slider freezing & reaping 8 processes by `oom_score_adj`)
  3. **120 Hz Frame Jank & `BufferStuffing`** (live FrameTimeline vs. `8.33 ms` / `16.67 ms` VSync deadline)
  4. **1 MB Binder Buffer Overflow** (`1016 KB` / `992 KB` shared `mmap` cap, `TransactionTooLargeException`, and zero-copy `SharedMemory` FD fix)
- **3-Tab Progressive Deep Inspector**: Switch cleanly between **Internals** (Android 14–16 breakdown, Key Specs, Execution Flow, Sensei's Field Note), **AOSP & ADB Lab** (real AOSP/kernel source paths + one-click copyable `adb`/Perfetto commands), and **Mastery Quiz** (12 deep questions across all 4 chapters).
- **Saved Progress & 1-Page Printable Cheat-Sheet**: Persists Explored (`X/48`), Rank, Quiz scores (`X/12`), Story step, and Style/Ink/Label preferences in `localStorage`, plus a **1-Page Printable/Exportable Cheat-Sheet** (`Print / Save PDF`, `Copy Markdown`, `Download .md`) and live **Index & Search** across all 48 subsystems, 8 Verified Boot steps, and 5 full-stack signal traces.

## Running Locally

Zero build step and zero external dependencies — open `index.html` via any local static server:

```bash
python3 -m http.server 8770
```
