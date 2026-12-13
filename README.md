# Android: Under the Hood — Interactive 3D Internals, Security & Performance Trilogy

![Android: Under the Hood Interactive 3D Preview](assets/demo-preview.gif)

An interactive **3D exploded atlas** in three companion volumes teaching **Android 14–16 AOSP internals** (Vol. 01), **Android Security Research** (Vol. 02), and **Performance, Battery & Perfetto Tracing** (Vol. 03) — with a **one-click Style Toggle** (`Style: Manga` ↔ `Style: Color 3D`), **Spot-the-Bug & Incident Triage Arena** (18 hands-on cases + downloadable Manga Completion Certificates), and a **Unified Series Hub**.

### Unified Series Hub & Shareable Kits
- **Series Hub (Bookshelf, Global Search & Role Tracks):** https://nighthawkk.github.io/android-under-the-hood/hub/
- **5-Slide LinkedIn Cheat-Sheet Carousel PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-linkedin-carousel.pdf
- **60 fps Pure Manga Demo Video (`.mp4`):** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-demo.mp4
- **60 fps Demo Video (`.webm`):** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-demo.webm

### Vol. 01 — Android Internals Atlas
- **Live Site (Vol. 01):** https://nighthawkk.github.io/android-under-the-hood/
- **8-Page Manga Comic Book + Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-manga-comic.pdf
- **1-Page Study Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-cheatsheet.pdf

### Vol. 02 — Android Security Research Atlas
- **Live Site (Vol. 02):** https://nighthawkk.github.io/android-under-the-hood/vol2/
- **8-Page Security Manga Comic + Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-vol2-security-manga.pdf
- **1-Page Security Researcher Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-vol2-security-cheatsheet.pdf

### Vol. 03 — Android Performance, Battery & Perfetto Atlas
- **Live Site (Vol. 03):** https://nighthawkk.github.io/android-under-the-hood/vol3/
- **8-Page Performance Manga Comic + Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-vol3-perf-manga.pdf
- **1-Page Performance & Perfetto Cheat-Sheet PDF:** https://nighthawkk.github.io/android-under-the-hood/downloads/android-under-the-hood-vol3-perf-cheatsheet.pdf

## Key Features

- **144 Interactive 3D Modules, 15 Live Traces & 36 Mastery Quizzes** across 3 companion volumes with independent progress persistence and one-click `Series Hub` / `Vol.01` / `Vol.02` / `Vol.03` switching.
- **Interactive Spot-the-Bug & Incident Triage Arena (`18 Cases`) + Manga Certificate**: Click the exact broken/vulnerable/bottleneck line in real `ANR traces.txt`, `AndroidManifest.xml`, Kotlin WebView/PendingIntent, `network_security_config.xml`, SELinux AVC, Cold-Start, RenderThread, WakeLock, and Thermal snippets, pick the production fix, see the affected 3D layer highlight live, and download a custom PNG **Manga Completion Certificate**.
- **Unified Series Hub (`/hub/`)**: Live combined mastery dashboard (`X/144` modules, `X/36` quizzes, `X/18` Arena cases), **Global Cross-Volume Search** with deep-linking (`?focus=` / `?trace=`), and **4 Role-Based Study Tracks** (*Android App Dev*, *AOSP/Platform Engineer*, *Security Researcher*, *Performance & Staff Interview Prep*).
- **12 Interactive Hands-On Simulators**: 4 **Break Android!** labs (Vol. 01), 4 **Security Audit Labs** (Vol. 02), and 4 **Perf & Battery Labs** (Vol. 03: Flamegraph Jank, Cold-Start TTID, Battery/WakeLocks, Thermal & DVFS).
- **One-Click Style Toggle (`Style: Manga` ↔ `Style: Color 3D`)** & **6 Offline Printable PDFs**.

## Running Locally

Zero build step and zero external dependencies — open `index.html`, `vol2/index.html`, `vol3/index.html`, or `hub/index.html` via any local static server:

```bash
python3 -m http.server 8770
```
