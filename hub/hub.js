(function () {
  "use strict";

  const CATALOG = Array.isArray(window.ANDROID_SERIES_CATALOG) ? window.ANDROID_SERIES_CATALOG : [];

  const VOLUMES = [
    {
      key: "vol1",
      num: "VOL. 01",
      badgeClass: "",
      title: "Android Internals Atlas",
      subtitle: "From physical silicon, GKI Kernel & Binder IPC up through Stable AIDL HALs, ART/Zygote, Framework & App Sandbox.",
      storageKey: "android_manga_3d_progress_v1",
      arenaKey: "android_uth_arena_vol1_v1",
      href: "../",
      arenaHref: "../?arena=1",
      comicPdf: "../downloads/android-under-the-hood-manga-comic.pdf",
      sheetPdf: "../downloads/android-under-the-hood-cheatsheet.pdf",
      labsLabel: "4 Break Android! Labs"
    },
    {
      key: "vol2",
      num: "VOL. 02",
      badgeClass: "is-red",
      title: "Security Research Atlas",
      subtitle: "Android 14-16 threat modeling: ARMv9 MTE/PAC, StrongBox HSM, pKVM, SELinux MAC/neverallow, seccomp, Rust HALs, IPC/WebView & Key Attestation.",
      storageKey: "android_uth_vol2_security_v1",
      arenaKey: "android_uth_arena_vol2_v1",
      href: "../vol2/",
      arenaHref: "../vol2/?arena=1",
      comicPdf: "../downloads/android-under-the-hood-vol2-security-manga.pdf",
      sheetPdf: "../downloads/android-under-the-hood-vol2-security-cheatsheet.pdf",
      labsLabel: "4 Security Audit Labs"
    },
    {
      key: "vol3",
      num: "VOL. 03",
      badgeClass: "is-red",
      title: "Performance & Perfetto Atlas",
      subtitle: "App Cold-Start TTID, Baseline Profiles, 120 Hz RenderThread/Vulkan, EAS/uclamp, ADPF, Doze/WakeLocks, ThermalHAL, ODPM power rails & Perfetto.",
      storageKey: "android_uth_vol3_perf_v1",
      arenaKey: "android_uth_arena_vol3_v1",
      href: "../vol3/",
      arenaHref: "../vol3/?arena=1",
      comicPdf: "../downloads/android-under-the-hood-vol3-perf-manga.pdf",
      sheetPdf: "../downloads/android-under-the-hood-vol3-perf-cheatsheet.pdf",
      labsLabel: "4 Perf & Battery Labs"
    }
  ];

  const STUDY_TRACKS = [
    {
      id: "track-app-dev",
      badge: "TRACK 01 · APP ENGINEER",
      title: "Android App Developer Mastery",
      desc: "Master lifecycle, UI rendering, cold-start speed, memory hygiene, and secure IPC so your production apps never jank, ANR, or leak data.",
      steps: [
        { vol: "vol1", id: "app-components", label: "App Components", href: "../?focus=app-components" },
        { vol: "vol1", id: "fw-looper", label: "Looper & Handler", href: "../?focus=fw-looper" },
        { vol: "vol3", id: "perf-app-startup", label: "Cold-Start TTID", href: "../vol3/?focus=perf-app-startup" },
        { vol: "vol3", id: "perf-app-compose", label: "Compose & Views", href: "../vol3/?focus=perf-app-compose" },
        { vol: "vol3", id: "perf-nat-pgo", label: "Baseline Profiles", href: "../vol3/?focus=perf-nat-pgo" },
        { vol: "vol2", id: "sec-app-ipc", label: "Safe IPC & PendingIntent", href: "../vol2/?focus=sec-app-ipc" },
        { vol: "vol2", id: "sec-fw-netsec", label: "TLS & Pinning", href: "../vol2/?focus=sec-fw-netsec" }
      ]
    },
    {
      id: "track-aosp",
      badge: "TRACK 02 · PLATFORM / AOSP",
      title: "AOSP & Systems Platform Engineer",
      desc: "Go beneath the SDK: Zygote COW forks, Binder kernel driver, Stable AIDL HALs, GKI Linux, EAS/uclamp scheduling, and cgroup v2 Cached Freezer.",
      steps: [
        { vol: "vol1", id: "art-zygote", label: "Zygote & ART", href: "../?focus=art-zygote" },
        { vol: "vol1", id: "kern-binder", label: "Binder Driver", href: "../?focus=kern-binder" },
        { vol: "vol1", id: "hal-treble", label: "Stable AIDL HALs", href: "../?focus=hal-treble" },
        { vol: "vol1", id: "boot-rom", label: "8-Step Boot Chain", href: "../?focus=boot-rom" },
        { vol: "vol2", id: "sec-hal-rust", label: "Rust HALs", href: "../vol2/?focus=sec-hal-rust" },
        { vol: "vol3", id: "perf-kern-eas", label: "EAS & uclamp", href: "../vol3/?focus=perf-kern-eas" },
        { vol: "vol3", id: "perf-fw-freezer", label: "Cached Freezer", href: "../vol3/?focus=perf-fw-freezer" }
      ]
    },
    {
      id: "track-sec",
      badge: "TRACK 03 · SECURITY RESEARCH",
      title: "Android Security Researcher & Bug Bounty",
      desc: "Audit trust boundaries end-to-end — from exported Activities, WebView bridges & Path Traversal down to SELinux neverallow, ARMv9 MTE & StrongBox Attestation.",
      steps: [
        { vol: "vol2", id: "sec-app-manifest", label: "Manifest & Exports", href: "../vol2/?focus=sec-app-manifest" },
        { vol: "vol2", id: "sec-app-webview", label: "WebView Audit", href: "../vol2/?focus=sec-app-webview" },
        { vol: "vol2", id: "sec-app-storage", label: "Storage & Traversal", href: "../vol2/?focus=sec-app-storage" },
        { vol: "vol2", id: "sec-fw-keystore", label: "Keystore2 & Attest", href: "../vol2/?focus=sec-fw-keystore" },
        { vol: "vol2", id: "sec-hal-scudo", label: "Scudo & MTE/CFI", href: "../vol2/?focus=sec-hal-scudo" },
        { vol: "vol2", id: "sec-kern-selinux", label: "SELinux & neverallow", href: "../vol2/?focus=sec-kern-selinux" },
        { vol: "vol2", id: "boot-avb", label: "AVB 2.0 & RoT", href: "../vol2/?focus=boot-avb" }
      ]
    },
    {
      id: "track-perf",
      badge: "TRACK 04 · SENIOR INTERVIEW & PERF",
      title: "Performance, Perfetto & Staff Interview Prep",
      desc: "Master the hard systems questions asked at Staff/Principal Android interviews: FrameTimeline jank, RenderThread, PSI/LMKD, ADPF, Doze, and Thermal Headroom.",
      steps: [
        { vol: "vol3", id: "perf-fw-choreo", label: "Choreographer & FrameTimeline", href: "../vol3/?focus=perf-fw-choreo" },
        { vol: "vol3", id: "perf-nat-render", label: "RenderThread & Vulkan", href: "../vol3/?focus=perf-nat-render" },
        { vol: "vol3", id: "perf-kern-perfetto", label: "Perfetto & ftrace", href: "../vol3/?focus=perf-kern-perfetto" },
        { vol: "vol3", id: "perf-kern-psi", label: "PSI & ZRAM Reclaim", href: "../vol3/?focus=perf-kern-psi" },
        { vol: "vol3", id: "perf-fw-adpf", label: "ADPF Hints", href: "../vol3/?focus=perf-fw-adpf" },
        { vol: "vol3", id: "perf-fw-doze", label: "Doze & WakeLocks", href: "../vol3/?focus=perf-fw-doze" },
        { vol: "vol3", id: "perf-hw-thermal", label: "Thermal & DVFS", href: "../vol3/?focus=perf-hw-thermal" }
      ]
    }
  ];

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function readJson(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  const HUB_THEME_KEY = "android_uth_hub_theme_v1";

  const hubState = {
    query: "",
    volFilter: "all",
    visualTheme: "manga",
    pureBw: false
  };

  // Load saved Hub theme first, else inherit from Vol. 01/02/03
  const savedHubTheme = readJson(HUB_THEME_KEY);
  if (savedHubTheme && (savedHubTheme.visualTheme === "color" || savedHubTheme.visualTheme === "manga")) {
    hubState.visualTheme = savedHubTheme.visualTheme;
    hubState.pureBw = Boolean(savedHubTheme.pureBw);
  } else {
    for (const v of VOLUMES) {
      const d = readJson(v.storageKey);
      if (d && (d.visualTheme === "color" || d.visualTheme === "manga")) {
        hubState.visualTheme = d.visualTheme;
        hubState.pureBw = Boolean(d.pureBw);
        break;
      }
    }
  }

  function saveHubTheme() {
    try {
      window.localStorage.setItem(HUB_THEME_KEY, JSON.stringify({
        visualTheme: hubState.visualTheme,
        pureBw: hubState.pureBw
      }));
    } catch (_) { /* ignore */ }
  }

  const el = {
    root: document.getElementById("manga-root"),
    totalModules: document.getElementById("hub-total-modules"),
    totalQuizzes: document.getElementById("hub-total-quizzes"),
    totalArena: document.getElementById("hub-total-arena"),
    volGrid: document.getElementById("hub-volumes-grid"),
    tracksGrid: document.getElementById("hub-tracks-grid"),
    searchInput: document.getElementById("hub-search-input"),
    searchMeta: document.getElementById("hub-search-meta"),
    searchResults: document.getElementById("hub-search-results"),
    filterRow: document.getElementById("hub-filter-row"),
    btnTheme: document.getElementById("btn-theme-style"),
    btnInk: document.getElementById("btn-ink-mode"),
    titleBadge: document.getElementById("brand-title-badge")
  };

  function getProgressMap() {
    const out = {};
    let sumDisc = 0;
    let sumQuiz = 0;
    let sumArena = 0;

    VOLUMES.forEach((v) => {
      const saved = readJson(v.storageKey) || {};
      const discSet = new Set(Array.isArray(saved.discovered) ? saved.discovered : []);
      let quizCorrect = 0;
      if (saved.quizAnswers && typeof saved.quizAnswers === "object") {
        Object.values(saved.quizAnswers).forEach((ans) => {
          if (ans && ans.isCorrect) quizCorrect += 1;
        });
      }
      const arena = readJson(v.arenaKey) || {};
      const arenaSolved = Array.isArray(arena.solvedIds) ? arena.solvedIds.length : 0;

      out[v.key] = {
        discSet,
        discovered: discSet.size,
        quizCorrect,
        arenaSolved
      };
      sumDisc += discSet.size;
      sumQuiz += quizCorrect;
      sumArena += arenaSolved;
    });

    return { byVol: out, sumDisc, sumQuiz, sumArena };
  }

  function applyTheme() {
    const isColor = hubState.visualTheme === "color";
    if (el.root) {
      el.root.classList.toggle("is-color-3d", isColor);
      el.root.classList.toggle("is-pure-bw", !isColor && hubState.pureBw);
    }
    if (el.btnTheme) {
      el.btnTheme.textContent = isColor ? "Style: Color 3D" : "Style: Manga";
      el.btnTheme.setAttribute("aria-pressed", String(isColor));
    }
    if (el.btnInk) {
      el.btnInk.hidden = isColor;
      el.btnInk.textContent = hubState.pureBw ? "Ink: Pure B&W" : "Ink: +Red";
    }
    if (el.titleBadge) {
      el.titleBadge.textContent = isColor ? "COLOR 3D" : "SERIES HUB";
    }
  }

  function renderHeaderAndVolumes() {
    const prog = getProgressMap();
    if (el.totalModules) el.totalModules.textContent = `${prog.sumDisc}/144`;
    if (el.totalQuizzes) el.totalQuizzes.textContent = `${prog.sumQuiz}/36`;
    if (el.totalArena) el.totalArena.textContent = `${prog.sumArena}/18`;

    if (el.volGrid) {
      el.volGrid.innerHTML = VOLUMES.map((v) => {
        const p = prog.byVol[v.key];
        const pct = Math.min(100, Math.round((p.discovered / 48) * 100));
        return `
          <article class="hub-vol-card">
            <div class="hub-vol-top">
              <span class="hub-vol-badge ${v.badgeClass}">${esc(v.num)}</span>
              <span class="story-step-count">${pct}% COMPLETE</span>
            </div>
            <h2 class="hub-vol-title">${esc(v.title)}</h2>
            <p class="hub-vol-desc">${esc(v.subtitle)}</p>
            <div class="hub-stat-row">
              <div class="hub-stat-chip"><small>MODULES</small><strong>${p.discovered}/48</strong></div>
              <div class="hub-stat-chip"><small>QUIZZES</small><strong>${p.quizCorrect}/12</strong></div>
              <div class="hub-stat-chip"><small>ARENA</small><strong>${p.arenaSolved}/6</strong></div>
            </div>
            <div class="story-progress-track"><div class="story-progress-fill" style="width:${pct}%"></div></div>
            <div class="hub-vol-actions">
              <a class="manga-btn manga-btn-sm manga-btn-cta" href="${esc(v.href)}">Open 3D Atlas &rarr;</a>
              <a class="manga-btn manga-btn-sm manga-btn-spot" href="${esc(v.arenaHref)}">Triage Arena</a>
              <a class="manga-btn manga-btn-sm" href="${esc(v.comicPdf)}" download>Comic PDF (8p)</a>
              <a class="manga-btn manga-btn-sm" href="${esc(v.sheetPdf)}" download>Cheat-Sheet (1p)</a>
            </div>
          </article>
        `;
      }).join("");
    }

    if (el.tracksGrid) {
      el.tracksGrid.innerHTML = STUDY_TRACKS.map((tr) => {
        const doneCount = tr.steps.filter((s) => prog.byVol[s.vol].discSet.has(s.id)).length;
        const pct = Math.round((doneCount / tr.steps.length) * 100);
        return `
          <article class="hub-track-card">
            <div class="hub-vol-top">
              <span class="story-badge">${esc(tr.badge)}</span>
              <span class="story-step-count">${doneCount}/${tr.steps.length} DONE</span>
            </div>
            <h3 class="sim-title">${esc(tr.title)}</h3>
            <p class="hub-vol-desc">${esc(tr.desc)}</p>
            <div class="story-progress-track"><div class="story-progress-fill" style="width:${pct}%"></div></div>
            <div class="hub-track-steps">
              ${tr.steps.map((s) => {
                const isDone = prog.byVol[s.vol].discSet.has(s.id);
                return `<a class="mini-pill ${isDone ? "is-active" : ""}" style="text-decoration:none;" href="${esc(s.href)}">${isDone ? "&#10003; " : ""}${esc(s.label)}</a>`;
              }).join("")}
            </div>
          </article>
        `;
      }).join("");
    }
  }

  function renderSearch() {
    if (!el.searchResults) return;
    const q = (hubState.query || "").trim().toLowerCase();
    const matches = CATALOG.filter((item) => {
      if (hubState.volFilter !== "all" && item.vol !== hubState.volFilter) return false;
      if (!q) return true;
      return item.haystack.includes(q);
    });

    if (el.searchMeta) {
      el.searchMeta.textContent = q
        ? `Found ${matches.length} matching modules & traces for "${hubState.query.trim()}"`
        : `Showing ${Math.min(matches.length, 24)} of ${matches.length} modules & traces across all 3 volumes — type to filter!`;
    }

    const shown = q ? matches.slice(0, 40) : matches.slice(0, 24);
    if (!shown.length) {
      el.searchResults.innerHTML = `<div class="sim-callout sim-status-warn">No modules matched "${esc(hubState.query)}". Try searching: Binder, SELinux, MTE, Perfetto, Doze, RenderThread, StrongBox, or Zygote!</div>`;
      return;
    }

    el.searchResults.innerHTML = shown.map((m) => `
      <a class="hub-result-card" href="${esc(m.href)}">
        <div class="hub-vol-top">
          <span class="story-badge">${esc(m.volLabel)}</span>
          <span class="story-step-count">${esc(m.badge)}</span>
        </div>
        <strong>${esc(m.title)}</strong>
        <span style="font-size:0.8rem;color:var(--ink-mid);font-weight:700;">${esc(m.summary)}</span>
      </a>
    `).join("");
  }

  if (el.searchInput) {
    el.searchInput.addEventListener("input", (e) => {
      hubState.query = e.target.value || "";
      renderSearch();
    });
  }

  if (el.filterRow) {
    el.filterRow.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hub-vol]");
      if (!btn) return;
      hubState.volFilter = btn.getAttribute("data-hub-vol");
      el.filterRow.querySelectorAll("[data-hub-vol]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderSearch();
    });
  }

  if (el.btnTheme) {
    el.btnTheme.addEventListener("click", () => {
      hubState.visualTheme = hubState.visualTheme === "color" ? "manga" : "color";
      saveHubTheme();
      applyTheme();
    });
  }

  if (el.btnInk) {
    el.btnInk.addEventListener("click", () => {
      hubState.pureBw = !hubState.pureBw;
      saveHubTheme();
      applyTheme();
    });
  }

  applyTheme();
  renderHeaderAndVolumes();
  renderSearch();
})();
