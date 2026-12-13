# Android: Under the Hood — Interactive 3D Internals & Security Atlas

An interactive **3D exploded atlas** in two companion volumes teaching **Android 14–16 AOSP internals** (Vol. 01) and **Android Security Research** (Vol. 02) — with a **one-click Style Toggle** between **Manga Ink Edition** (`+Red` / `Pure B&W`) and **Full-Color 3D Comic Edition**.

### Vol. 01 — Android Internals Atlas
- **Live Site (Vol. 01):** https://nighthawkk.github.io/android-under-the-hood/
- **Download Vol. 01 8-Page Manga Comic Book + Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-manga-comic.pdf
- **Download Vol. 01 1-Page Study Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-cheatsheet.pdf

### Vol. 02 — Android Security Research Atlas
- **Live Site (Vol. 02):** https://nighthawkk.github.io/android-under-the-hood/vol2/
- **Download Vol. 02 8-Page Security Manga Comic + Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-vol2-security-manga.pdf
- **Download Vol. 02 1-Page Security Researcher Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-vol2-security-cheatsheet.pdf

## Key Features

- **One-Click Volume Switcher (`Vol. 01: Internals` ↔ `Vol. 02: Security`)**: Jump seamlessly between AOSP architecture fundamentals and defensive Android 14–16 security auditing with independent progress tracking.
- **One-Click Style Toggle (`Style: Manga` ↔ `Style: Color 3D`)**: Switch instantaneously between Tankobon Manga ink (`+Red` / `Pure B&W`) and Full-Color 3D Comic styling — persisted automatically in `localStorage`.
- **Interactive 3D Orbit, Explode, Peel & Zoom (`50%–180%`)**: Drag to rotate 360°, peel hardware slabs or OS/security decks individually, and zoom via toolbar, floating HUD, scroll wheel, pinch, or `+` / `-` / `0`.
- **Vol. 01 — Internals & Failure Labs**: 48 AOSP subsystems, 10-scene Guided Story Mode, 8-step Verified Boot Relay, 5 live full-stack traces, 12 Mastery Quizzes, and 4 **Break Android!** simulators (`5s ANR`, `LMKD RAM Pressure`, `120 Hz Frame Jank`, `1 MB Binder Cap`).
- **Vol. 02 — Security Research & Audit Labs**: 48 security modules across 5 Defense-in-Depth tiers (ARMv9 MTE/PAC, StrongBox HSM & Weaver, pKVM EL2, SELinux MAC/`neverallow`/`allowxperm`, `seccomp-bpf`, Rust HALs, Scudo/CFI, Keystore2, App IPC/WebView/APK v2-v4), 8-step Verified Boot & Hardware Key Attestation Chain, 5 Attack-Defense Traces, 10-scene Security Story Mode, 12 Security Quizzes, and 4 interactive **Audit Labs** (`SELinux AVC`, `IPC & Intents`, `ARMv9 MTE/CFI`, `Key Attestation & TLS Pinning`).
- **Printable & Downloadable Resources**: Offline 8-page Manga Comic + Pull-Out Cheat-Sheet PDFs, standalone 1-page Cheat-Sheet PDFs, in-app printable Cheat-Sheet modals (`Print`, `Copy Markdown`, `Download .md`), and live `Index & Search`.

## Running Locally

Zero build step and zero external dependencies — open `index.html` or `vol2/index.html` via any local static server:

```bash
python3 -m http.server 8770
```
