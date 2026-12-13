/* ==========================================================================
   Android: Under the Hood — Guided Story Mode, Break Android! Simulators,
   and Printable / Exportable 1-Page Study Cheat-Sheet (100% English-Only)
   ========================================================================== */

(function () {
  "use strict";

  const API = window.ANDROID_MANGA_API;
  if (!API) return;

  const STORAGE_STORY_KEY = "android_manga_3d_story_step_v1";

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_) { /* ignore */ }
  }

  /* ========================================================================
     1. GUIDED STORY MODE (10-SCENE BEGINNER MANGA WALKTHROUGH)
     ======================================================================== */
  const STORY_SCENES = [
    {
      act: "ACT I · OUTSIDE TO SILICON",
      title: "01. Meet the Android Machine",
      copy: "On the outside it looks like a simple slab of glass. Inside, 5 tightly coordinated layers work together every millisecond — from physical silicon up to your app's buttons.",
      sfx: "START!",
      modeIdx: 0,
      selectedId: "dev-os",
      cam: { rotX: 7, rotY: -22, rotZ: 0, zoom: 1.0 }
    },
    {
      act: "ACT I · OUTSIDE TO SILICON",
      title: "02. Explode the Hardware!",
      copy: "Tap into the 5 physical slabs stacked inside an 8mm chassis: 120Hz OLED Touch Glass, CNC Mid-Frame, Main PCB Motherboard, 5000mAh Battery + Vapor Pipe, and Rear Camera/NFC Shell.",
      sfx: "KABOOM!!",
      modeIdx: 1,
      hwFocus: "all",
      selectedId: "hw-glass",
      cam: { rotX: 16, rotY: -40, rotZ: 0, zoom: 0.88 }
    },
    {
      act: "ACT I · OUTSIDE TO SILICON",
      title: "03. The ARMv9 Silicon Brain",
      copy: "Peeling away the front slabs reveals the jet-black PCB. Its centerpiece is the ARMv9 SoC: Prime/Performance/Efficiency CPUs, GPU, NPU, ISP, plus isolated TrustZone TEE & pKVM security silicon.",
      sfx: "SHING! PEEL!",
      modeIdx: 1,
      hwFocus: "hw-pcb",
      selectedId: "hw-soc",
      cam: { rotX: 9, rotY: -16, rotZ: 0, zoom: 1.08 }
    },
    {
      act: "ACT I · OUTSIDE TO SILICON",
      title: "04. Fast Workbench vs. Encrypted Vault",
      copy: "Running apps live in volatile LPDDR5X RAM (stretched by zRAM and 16 KB pages), while the OS and your files stay encrypted permanently in UFS 4.0 flash with Virtual A/B seamless updates.",
      sfx: "SCAN!",
      modeIdx: 1,
      hwFocus: "hw-pcb",
      selectedId: "hw-ram",
      cam: { rotX: 10, rotY: -12, rotZ: 0, zoom: 1.12 }
    },
    {
      act: "ACT II · BOOT & KERNEL",
      title: "05. Verified Boot: Silicon to Home Screen",
      copy: "Press Power and an unbroken cryptographic chain wakes the phone: immutable Boot ROM -> XBL/TrustZone -> ABL (AVB 2.0) -> GKI Linux Kernel -> init (PID 1) -> Zygote -> system_server -> Launcher!",
      sfx: "BOOT!!",
      modeIdx: 2,
      stackFocus: "layer-kernel",
      selectedId: "boot-rom",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.05 }
    },
    {
      act: "ACT II · BOOT & KERNEL",
      title: "06. Binder IPC: The Armored Subway",
      copy: "Every Android app runs in a locked Linux sandbox and cannot read another process's RAM. Kernel Binder (/dev/binder) bridges them with a single-copy mmap buffer and unforgeable UID/PID identity.",
      sfx: "PING!",
      modeIdx: 2,
      stackFocus: "layer-kernel",
      selectedId: "kern-binder",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT III · RUNTIME & FRAMEWORK",
      title: "07. HAL Translators & Zygote Clone Engine",
      copy: "Deck 03 bridges worlds: Stable AIDL HALs adapt vendor chips, SurfaceFlinger composites frames, ART executes .dex bytecode with CMC GC, and Zygote clones new app processes in milliseconds via fork().",
      sfx: "CLONE!",
      modeIdx: 2,
      stackFocus: "layer-hal",
      selectedId: "art-zygote",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT III · RUNTIME & FRAMEWORK",
      title: "08. City Hall: Android Framework",
      copy: "Inside system_server on Deck 04 live the traffic controllers: AMS/ATMS manage app lifecycles & tasks, WMS arranges windows & routes touches, and PMS tracks every installed APK and permission.",
      sfx: "SHING! PEEL!",
      modeIdx: 2,
      stackFocus: "layer-framework",
      selectedId: "fw-ams",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT III · RUNTIME & FRAMEWORK",
      title: "09. Your Sandboxed App (APK & UID)",
      copy: "At the top sits Deck 05: your app's Manifest, compiled classes.dex, and resources — sealed inside a unique Linux UID (u0_a*) and SELinux untrusted_app domain with Scoped Storage protection.",
      sfx: "LOCKED!",
      modeIdx: 2,
      stackFocus: "layer-apps",
      selectedId: "app-sandbox",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT IV · FULL-STACK ACTION",
      title: "10. Watch All 5 Decks Race Live!",
      copy: "Now see the entire stack fire together! Step through a real Cold App Launch, a 120Hz 8.33ms UI Frame, or a Camera2 photo capture — or launch 'Break Android!' to trigger ANRs, LMKD kills, and jank!",
      sfx: "ZAP! TRACE!",
      modeIdx: 3,
      traceId: "tap-app",
      traceStep: 0,
      cam: { rotX: 54, rotY: 0, rotZ: -24, zoom: 0.76 }
    }
  ];

  /* ========================================================================
     2. INTERACTIVE "BREAK ANDROID!" FAILURE SIMULATORS STATE
     ======================================================================== */
  const LMKD_PROCS = [
    { name: "system_server", role: "OS Core", adj: -900, ramMb: 310, killAt: 101 },
    { name: "com.android.systemui", role: "Persistent", adj: -800, ramMb: 185, killAt: 101 },
    { name: "Active 3D Game", role: "TOP App", adj: 0, ramMb: 890, killAt: 101 },
    { name: "Music Streamer", role: "FGS (Perceptible)", adj: 200, ramMb: 145, killAt: 94 },
    { name: "Home Launcher", role: "HOME", adj: 600, ramMb: 190, killAt: 84 },
    { name: "Web Browser", role: "PREVIOUS", adj: 700, ramMb: 420, killAt: 72 },
    { name: "Messaging App", role: "CACHED", adj: 900, ramMb: 210, freezeAt: 28, killAt: 56 },
    { name: "News Feed App", role: "CACHED (LRU)", adj: 999, ramMb: 265, freezeAt: 18, killAt: 38 }
  ];

  const labState = {
    storyOpen: false,
    storyStep: Math.max(0, Math.min(STORY_SCENES.length - 1, Number(safeGet(STORAGE_STORY_KEY) || 0))),
    breakOpen: false,
    activeSim: "anr", // "anr" | "lmkd" | "jank" | "binder"
    // Sim 1: ANR
    anrBlockMs: 120,
    // Sim 2: LMKD
    psiPressure: 20,
    lastKilledCount: 0,
    // Sim 3: 120Hz Jank
    refreshHz: 120,
    uiWorkMs: 3.2,
    gpuWorkMs: 2.6,
    // Sim 4: Binder 1MB
    binderPageKb: 4, // 4 -> 1016 KB cap, 16 -> 992 KB cap
    binderPayloads: [
      { label: "Intent Extras", kb: 48, async: false }
    ],
    binderFixedFd: false
  };

  /* ========================================================================
     DOM REFERENCES
     ======================================================================== */
  const el = {
    btnStoryMode: document.getElementById("btn-story-mode"),
    btnBreakLab: document.getElementById("btn-break-lab"),
    btnCheatsheet: document.getElementById("btn-cheatsheet"),
    storyBar: document.getElementById("story-mode-bar"),
    breakPanel: document.getElementById("break-lab-panel"),
    cheatsheetBackdrop: document.getElementById("cheatsheet-modal-backdrop"),
    cheatsheetClose: document.getElementById("btn-close-cheatsheet"),
    cheatsheetBody: document.getElementById("cheatsheet-body"),
    btnPrintSheet: document.getElementById("btn-print-cheatsheet"),
    btnCopySheetMd: document.getElementById("btn-copy-cheatsheet-md"),
    btnDownloadSheetMd: document.getElementById("btn-download-cheatsheet-md"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    progressMeta: document.getElementById("modal-progress-meta")
  };

  function esc(str) {
    return API.esc(str);
  }

  /* ========================================================================
     STORY MODE CONTROLLER
     ======================================================================== */
  function applyStoryScene(idx) {
    const clamped = Math.max(0, Math.min(STORY_SCENES.length - 1, idx));
    labState.storyStep = clamped;
    safeSet(STORAGE_STORY_KEY, String(clamped));
    const scene = STORY_SCENES[clamped];

    API.choreograph({
      modeIdx: scene.modeIdx,
      hwFocus: scene.hwFocus || "all",
      stackFocus: scene.stackFocus || "all",
      selectedId: scene.selectedId,
      traceId: scene.traceId,
      traceStep: scene.traceStep,
      cam: scene.cam,
      sfx: scene.sfx
    });

    renderStoryBar();
  }

  function renderStoryBar() {
    if (!el.storyBar) return;
    if (el.btnStoryMode) el.btnStoryMode.classList.toggle("is-active-tool", labState.storyOpen);
    if (!labState.storyOpen) {
      el.storyBar.hidden = true;
      el.storyBar.innerHTML = "";
      return;
    }

    const idx = labState.storyStep;
    const scene = STORY_SCENES[idx];
    const pct = Math.round(((idx + 1) / STORY_SCENES.length) * 100);
    const isLast = idx === STORY_SCENES.length - 1;

    el.storyBar.hidden = false;
    el.storyBar.innerHTML = `
      <div class="story-bar-top">
        <div class="story-meta-left">
          <span class="story-badge">STORY MODE</span>
          <span class="story-act">${esc(scene.act)}</span>
          <span class="story-counter">SCENE ${String(idx + 1).padStart(2, "0")} / ${STORY_SCENES.length}</span>
        </div>
        <div class="story-dots" role="tablist" aria-label="Story Mode scenes">
          ${STORY_SCENES.map((s, i) => `
            <button
              type="button"
              class="story-dot ${i === idx ? "is-current" : ""} ${i < idx ? "is-done" : ""}"
              data-story-jump="${i}"
              title="${esc(s.title)}"
              aria-label="Jump to ${esc(s.title)}"
            >${i + 1}</button>
          `).join("")}
        </div>
        <button type="button" class="manga-btn manga-btn-sm" id="btn-story-close">Exit Story &times;</button>
      </div>

      <div class="story-progress-track" aria-hidden="true">
        <div class="story-progress-fill" style="width:${pct}%;"></div>
      </div>

      <div class="story-body-row">
        <div class="story-copy-wrap">
          <h3 class="story-scene-title">${esc(scene.title)}</h3>
          <p class="story-scene-copy">${esc(scene.copy)}</p>
        </div>
        <div class="story-nav-btns">
          <button type="button" class="manga-btn manga-btn-sm" id="btn-story-prev" ${idx === 0 ? "disabled" : ""}>&larr; Prev Panel</button>
          ${isLast
            ? `<button type="button" class="manga-btn manga-btn-sm manga-btn-spot" id="btn-story-to-break">Try Break Android! &rarr;</button>`
            : `<button type="button" class="manga-btn manga-btn-sm manga-btn-cta" id="btn-story-next">Next Panel &rarr;</button>`}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     "BREAK ANDROID!" INTERACTIVE FAILURE SIMULATORS
     ======================================================================== */
  function sync3DToActiveSim(sfx) {
    if (labState.activeSim === "anr") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-framework",
        selectedId: labState.anrBlockMs >= 5000 ? "fw-wms" : "fw-looper",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: ANR"
      });
    } else if (labState.activeSim === "lmkd") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-kernel",
        selectedId: "kern-sched",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: LMKD"
      });
    } else if (labState.activeSim === "jank") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-hal",
        selectedId: "hal-surfaceflinger",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: JANK"
      });
    } else if (labState.activeSim === "binder") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-kernel",
        selectedId: "kern-binder",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: BINDER"
      });
    }
  }

  function renderAnrSim() {
    const ms = labState.anrBlockMs;
    const pct = Math.min(100, Math.round((ms / 5000) * 100));
    const isAnr = ms >= 5000;
    const isWarn = ms >= 2000 && ms < 5000;
    const statusCls = isAnr ? "sim-status-crit" : (isWarn ? "sim-status-warn" : "sim-status-ok");
    const statusText = isAnr
      ? "ANR CRASH!! InputDispatcher 5,000ms Timeout -> /data/anr/traces.txt"
      : (isWarn
          ? `STALLED (${Math.round(ms / 8.33)} dropped 120Hz frames — approaching 5s limit!)`
          : "SMOOTH — Main Looper polls InputChannel & VSync-app freely");

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Sim 01: Block the Main Thread Looper (5s Input ANR)</h3>
            <span class="sim-status ${statusCls}">${isAnr ? "ANR TRIGGERED!" : (isWarn ? "WARNING" : "HEALTHY")}</span>
          </div>
          <p class="sim-desc">
            Drag the blocking duration (e.g., synchronous SQLite query or network call on Main Thread). When a user taps and <code>InputDispatcher</code>'s <code>mWaitQueue</code> receives no ACK for <strong>5,000 ms</strong>, Android fires an Input ANR!
          </p>
          <div class="sim-slider-row">
            <label for="sim-anr-slider"><strong>Main Thread Stall:</strong> <span class="stat-value">${ms} ms</span></label>
            <input type="range" id="sim-anr-slider" min="0" max="7000" step="100" value="${ms}" />
          </div>
          <div class="sim-preset-row">
            <button type="button" class="mini-pill" data-anr-preset="120">120 ms (Healthy)</button>
            <button type="button" class="mini-pill" data-anr-preset="3200">3,200 ms (Frozen UI)</button>
            <button type="button" class="mini-pill" data-anr-preset="5500">5,500 ms (Trigger ANR!)</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-meter-head">
            <span>InputDispatcher Wait Queue (Limit: 5,000 ms)</span>
            <span class="stat-value">${ms} / 5000 ms</span>
          </div>
          <div class="sim-meter-track">
            <div class="sim-meter-fill ${isAnr ? "is-danger" : ""}" style="width:${pct}%;"></div>
            <div class="sim-meter-threshold" style="left:100%;" title="5,000ms ANR Deadline"></div>
          </div>
          <div class="sim-callout ${statusCls}">${esc(statusText)}</div>
          <div class="sim-fix-line">
            <strong>Fix:</strong> Offload disk/network to <code>Dispatchers.IO</code> or <code>WorkManager</code>; inspect with <code>adb shell dumpsys activity exit-info</code>.
          </div>
        </div>
      </div>
    `;
  }

  function renderLmkdSim() {
    const psi = labState.psiPressure;
    let killed = 0;
    let frozen = 0;

    const rowsHtml = LMKD_PROCS.map((p) => {
      let stateTag = "ALIVE";
      let rowCls = "proc-alive";
      if (psi >= p.killAt) {
        stateTag = "SIGKILL (LMKD)";
        rowCls = "proc-killed";
        killed += 1;
      } else if (p.freezeAt && psi >= p.freezeAt) {
        stateTag = "FROZEN (cgroup)";
        rowCls = "proc-frozen";
        frozen += 1;
      }
      return `
        <div class="lmkd-proc-row ${rowCls}">
          <span class="proc-adj">adj ${p.adj}</span>
          <span class="proc-name">${esc(p.name)}</span>
          <span class="proc-role">${esc(p.role)} · ${p.ramMb}MB</span>
          <span class="proc-badge">${stateTag}</span>
        </div>
      `;
    }).join("");

    const statusCls = killed >= 3 ? "sim-status-crit" : (killed > 0 || frozen > 0 ? "sim-status-warn" : "sim-status-ok");

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Sim 02: LMKD &amp; OomAdjuster RAM Pressure</h3>
            <span class="sim-status ${statusCls}">${killed} KILLED · ${frozen} FROZEN</span>
          </div>
          <p class="sim-desc">
            Increase Linux PSI memory stall pressure (<code>/proc/pressure/memory</code>). Watch <code>CachedAppOptimizer</code> freeze cached apps first (<code>cgroup.freeze=1</code>), then watch <code>lmkd</code> reap processes via <code>pidfd_send_signal(SIGKILL)</code> from highest <code>oom_score_adj</code> downward!
          </p>
          <div class="sim-slider-row">
            <label for="sim-psi-slider"><strong>PSI Memory Pressure:</strong> <span class="stat-value">${psi}%</span></label>
            <input type="range" id="sim-psi-slider" min="0" max="100" step="2" value="${psi}" />
          </div>
          <div class="sim-preset-row">
            <button type="button" class="mini-pill" data-psi-preset="10">10% Calm</button>
            <button type="button" class="mini-pill" data-psi-preset="42">42% Cached Reap</button>
            <button type="button" class="mini-pill" data-psi-preset="78">78% Heavy Pressure</button>
            <button type="button" class="mini-pill" data-psi-preset="96">96% Critical Stall!</button>
          </div>
          <div class="sim-fix-line">
            <strong>Takeaway:</strong> Always persist UI state in <code>ViewModel</code> + <code>SavedStateHandle</code>; check live scores with <code>adb shell dumpsys activity oom</code>.
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="lmkd-board">${rowsHtml}</div>
        </div>
      </div>
    `;
  }

  function renderJankSim() {
    const budget = labState.refreshHz === 120 ? 8.33 : 16.67;
    const syncMs = 0.6;
    const total = Number((labState.uiWorkMs + syncMs + labState.gpuWorkMs).toFixed(2));
    const maxScale = 22;
    const uiW = Math.min(100, (labState.uiWorkMs / maxScale) * 100);
    const syncW = Math.min(100 - uiW, (syncMs / maxScale) * 100);
    const gpuW = Math.min(100 - uiW - syncW, (labState.gpuWorkMs / maxScale) * 100);
    const deadlineLeft = Math.min(98, (budget / maxScale) * 100);

    const isStuffing = total > budget * 1.45;
    const isJank = total > budget;
    const statusCls = isJank ? "sim-status-crit" : "sim-status-ok";
    const verdict = isStuffing
      ? `SEVERE JANK: AppDeadlineMissed + BufferStuffing (+1 frame touch latency, drops to ${Math.round(labState.refreshHz / 2)} FPS!)`
      : (isJank
          ? `JANK!! Missed ${budget}ms VSync deadline by +${(total - budget).toFixed(2)}ms — SurfaceFlinger repeats previous OLED buffer!`
          : `BUTTERY ${labState.refreshHz} FPS! Finished ${(budget - total).toFixed(2)}ms ahead of VSync-sf scanout.`);

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Sim 03: 120Hz VSync Frame Budget &amp; Jank</h3>
            <span class="sim-status ${statusCls}">${isJank ? "JANK!" : `${labState.refreshHz} FPS`}</span>
          </div>
          <div class="sim-preset-row" style="margin-bottom:6px;">
            <button type="button" class="mini-pill ${labState.refreshHz === 120 ? "is-active" : ""}" data-jank-hz="120">120 Hz (8.33 ms)</button>
            <button type="button" class="mini-pill ${labState.refreshHz === 60 ? "is-active" : ""}" data-jank-hz="60">60 Hz (16.67 ms)</button>
            <button type="button" class="mini-pill" data-jank-preset="smooth">Smooth Preset</button>
            <button type="button" class="mini-pill" data-jank-preset="jank">Trigger Jank!</button>
          </div>
          <div class="sim-slider-row">
            <label for="sim-ui-slider"><strong>UI Thread (Compose/View):</strong> <span class="stat-value">${labState.uiWorkMs.toFixed(1)} ms</span></label>
            <input type="range" id="sim-ui-slider" min="1" max="12" step="0.2" value="${labState.uiWorkMs}" />
          </div>
          <div class="sim-slider-row">
            <label for="sim-gpu-slider"><strong>RenderThread + Skia GPU:</strong> <span class="stat-value">${labState.gpuWorkMs.toFixed(1)} ms</span></label>
            <input type="range" id="sim-gpu-slider" min="1" max="10" step="0.2" value="${labState.gpuWorkMs}" />
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-meter-head">
            <span>FrameTimeline vs. VSync Deadline (${budget} ms)</span>
            <span class="stat-value">${total.toFixed(2)} / ${budget} ms</span>
          </div>
          <div class="jank-timeline-track">
            <div class="jank-seg jank-seg-ui" style="width:${uiW}%;" title="UI Thread">${labState.uiWorkMs.toFixed(1)}ms UI</div>
            <div class="jank-seg jank-seg-sync" style="width:${syncW}%;" title="Sync"></div>
            <div class="jank-seg jank-seg-gpu ${isJank ? "is-over" : ""}" style="width:${gpuW}%;" title="RenderThread/GPU">${labState.gpuWorkMs.toFixed(1)}ms GPU</div>
            <div class="jank-deadline-line" style="left:${deadlineLeft}%;">
              <span>VSYNC ${budget}ms</span>
            </div>
          </div>
          <div class="sim-callout ${statusCls}">${esc(verdict)}</div>
          <div class="sim-fix-line">
            <strong>Fix:</strong> Ship Baseline Profiles, defer Compose reads to <code>graphicsLayer {}</code>, and avoid HWC3 GPU fallback; inspect via <code>adb shell dumpsys gfxinfo &lt;pkg&gt; framestats</code>.
          </div>
        </div>
      </div>
    `;
  }

  function renderBinderSim() {
    const capKb = labState.binderPageKb === 16 ? 992 : 1016;
    const asyncCapKb = Math.floor(capKb / 2);
    const totalKb = labState.binderPayloads.reduce((sum, p) => sum + p.kb, 0);
    const asyncKb = labState.binderPayloads.filter((p) => p.async).reduce((sum, p) => sum + p.kb, 0);
    const overflowTotal = totalKb > capKb;
    const overflowAsync = asyncKb > asyncCapKb;
    const crashed = overflowTotal || overflowAsync;
    const pct = Math.min(100, Math.round((totalKb / capKb) * 100));
    const statusCls = crashed ? "sim-status-crit" : (pct >= 70 ? "sim-status-warn" : "sim-status-ok");

    const verdict = overflowTotal
      ? `CRASH!! TransactionTooLargeException — ${totalKb} KB exceeded process-wide ${capKb} KB Binder mmap cap!`
      : (overflowAsync
          ? `CRASH!! Async Flood — ${asyncKb} KB oneway transactions exceeded the ${asyncCapKb} KB half-buffer cap!`
          : (labState.binderFixedFd
              ? "OPTIMIZED! SharedMemory / ContentProvider FD passed in <1 KB — zero Binder buffer pressure!"
              : `SAFE: ${totalKb} KB / ${capKb} KB in-flight across shared process Binder mmap buffer.`));

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Sim 04: 1 MB Process-Wide Binder Buffer Overflow</h3>
            <span class="sim-status ${statusCls}">${crashed ? "EXCEPTION!" : `${totalKb} KB`}</span>
          </div>
          <p class="sim-desc">
            Stack concurrent IPC transactions onto your app's shared <code>/dev/binder</code> <code>mmap</code> buffer (<strong>${capKb} KB</strong> total, <strong>${asyncCapKb} KB</strong> max for <code>oneway</code> async calls).
          </p>
          <div class="sim-preset-row">
            <button type="button" class="mini-pill ${labState.binderPageKb === 4 ? "is-active" : ""}" data-binder-page="4">4 KB Kernel (1016 KB)</button>
            <button type="button" class="mini-pill ${labState.binderPageKb === 16 ? "is-active" : ""}" data-binder-page="16">16 KB Kernel (992 KB)</button>
          </div>
          <div class="sim-preset-row" style="margin-top:6px;">
            <button type="button" class="mini-pill" data-binder-add="intent">+ Intent Extras (120 KB)</button>
            <button type="button" class="mini-pill" data-binder-add="bundle">+ SavedState (280 KB)</button>
            <button type="button" class="mini-pill" data-binder-add="async">+ oneway Stream (320 KB)</button>
            <button type="button" class="mini-pill" data-binder-add="bitmap">+ Raw Bitmap (640 KB)</button>
          </div>
          <div class="sim-preset-row" style="margin-top:6px;">
            <button type="button" class="manga-btn manga-btn-sm manga-btn-cta" id="btn-binder-fix">Fix: Pass SharedMemory FD (&lt;1 KB)</button>
            <button type="button" class="manga-btn manga-btn-sm" id="btn-binder-clear">Clear Queue</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-meter-head">
            <span>Shared Binder mmap Buffer (Async cap: ${asyncCapKb} KB)</span>
            <span class="stat-value">${totalKb} / ${capKb} KB</span>
          </div>
          <div class="sim-meter-track">
            <div class="sim-meter-fill ${crashed ? "is-danger" : ""}" style="width:${pct}%;"></div>
            <div class="sim-meter-threshold" style="left:50%;" title="50% oneway async limit"></div>
          </div>
          <div class="binder-queue-chips">
            ${labState.binderPayloads.length
              ? labState.binderPayloads.map((p) => `<span class="binder-chip ${p.async ? "is-async" : ""}">${esc(p.label)} (${p.kb}KB${p.async ? " async" : ""})</span>`).join("")
              : `<span class="binder-chip">Buffer empty (0 KB)</span>`}
          </div>
          <div class="sim-callout ${statusCls}">${esc(verdict)}</div>
        </div>
      </div>
    `;
  }

  function renderBreakLab() {
    if (!el.breakPanel) return;
    if (el.btnBreakLab) el.btnBreakLab.classList.toggle("is-active-tool", labState.breakOpen);
    if (!labState.breakOpen) {
      el.breakPanel.hidden = true;
      el.breakPanel.innerHTML = "";
      return;
    }

    let bodyHtml = "";
    if (labState.activeSim === "anr") bodyHtml = renderAnrSim();
    else if (labState.activeSim === "lmkd") bodyHtml = renderLmkdSim();
    else if (labState.activeSim === "jank") bodyHtml = renderJankSim();
    else bodyHtml = renderBinderSim();

    el.breakPanel.hidden = false;
    el.breakPanel.innerHTML = `
      <div class="break-lab-head">
        <div class="story-meta-left">
          <span class="story-badge break-badge">BREAK ANDROID! LAB</span>
          <div class="break-sim-tabs" role="tablist" aria-label="Failure simulators">
            <button type="button" class="mini-pill ${labState.activeSim === "anr" ? "is-active" : ""}" data-sim-tab="anr">1. 5s Input ANR</button>
            <button type="button" class="mini-pill ${labState.activeSim === "lmkd" ? "is-active" : ""}" data-sim-tab="lmkd">2. LMKD RAM Kill</button>
            <button type="button" class="mini-pill ${labState.activeSim === "jank" ? "is-active" : ""}" data-sim-tab="jank">3. 120Hz Jank</button>
            <button type="button" class="mini-pill ${labState.activeSim === "binder" ? "is-active" : ""}" data-sim-tab="binder">4. 1MB Binder Crash</button>
          </div>
        </div>
        <button type="button" class="manga-btn manga-btn-sm" id="btn-break-close">Close Lab &times;</button>
      </div>
      <div class="break-lab-body">${bodyHtml}</div>
    `;
  }

  /* ========================================================================
     3. PRINTABLE & EXPORTABLE 1-PAGE STUDY CHEAT-SHEET
     ======================================================================== */
  const CHEATSHEET_MD = `# Android: Under the Hood — 1-Page Study Cheat-Sheet (Android 14–16 AOSP)

## 1. The 5-Layer Android Stack (Top -> Bottom)
- **Deck 05 · User Apps & APK**: APK/AAB, AndroidManifest.xml (Binary XML), classes.dex (D8/R8), resources.arsc (AAPT2), 4 Components, Linux UID (u0_a*) + SELinux untrusted_app + Scoped Storage FUSE.
- **Deck 04 · Android Framework (system_server)**: ATMS/AMS (Tasks, OomAdjuster, Cached Apps Freezer), WMS (WindowInsets, Predictive Back, SurfaceControl), InputFlinger (InputChannel socketpair), PMS (ComputerEngine, APK Sig v2/v3.1/v4), Main Looper + epoll + SyncBarrier + Choreographer, ViewRootImpl & Jetpack Compose.
- **Deck 03 · HAL, Native C/C++ & ART**: Stable AIDL HALs (@VintfStability), LL-NDK & linkerconfig (VNDK deprecated in Android 15), Project Mainline APEX (.capex), SurfaceFlinger (commit/composite) + BLASTBufferQueue + HWC3, Skia (Graphite/Ganesh) + Vulkan + ANGLE, Bionic Scudo, ART Service + CMC userfaultfd GC + Baseline/Startup Profiles, Zygote + USAP Pool + AppZygote, JNI (@FastNative/@CriticalNative).
- **Deck 02 · GKI 2.0 Linux Kernel**: Binder IPC (/dev/binder, 1 MB mmap, 1-copy, BINDER_FREEZE), EAS + uclamp + Task Profiles, LMKD + PSI, DRM/KMS + V4L2/DMA-BUF + ALSA/ASoC + evdev, SELinux MAC + seccomp-bpf, autosleep + wakeup_sources + Doze.
- **Deck 01 · Physical Silicon**: ARMv9 SoC (DynamIQ, PAC/BTI/MTE, TrustZone TEE, StrongBox/KeyMint/RKP, pKVM/AVF), LPDDR5X + zRAM (mmd) + 16 KB pages, UFS 4.0 + Virtual A/B COW + dm-verity + FBE Direct Boot (DE/CE), 5G Modem/RIL, CHRE Sensor Hub, LTPO 1-120Hz OLED, PMIC/ADPF.

## 2. 8-Step Verified Boot Chain
1. Boot ROM (PBL + eFuses Root of Trust)
2. Secondary Bootloader (XBL/SBL, LPDDR5X training, ARM TF-A EL3, TrustZone, pKVM EL2)
3. Android Bootloader (ABL, AVB 2.0 vbmeta, Rollback Protection, KeyMint handoff)
4. GKI Linux Kernel (4KB/16KB MMU, EAS, Binder, dm-verity, initramfs)
5. init (PID 1: dm-user/snapuserd, SELinux CIL, property_service, ueventd, apexd)
6. Zygote & USAP Pool (ART preload, CoW fork(), /dev/socket/zygote)
7. system_server (uid=1000, Bootstrap/Core/Other phases, 31 Binder threads, 60s Watchdog)
8. Home Launcher & FBE Direct Boot (DE locked boot -> CE user unlock -> BOOT_COMPLETED)

## 3. OomAdjuster / LMKD Priority Scale (/proc/<pid>/oom_score_adj)
- -1000: Native daemons (init, lmkd, surfaceflinger) — immune
- -900: system_server | -800: Persistent (SystemUI, Phone)
- 0: FOREGROUND / TOP interactive app
- 100: VISIBLE (split-screen / behind dialog)
- 200: PERCEPTIBLE (Foreground Service, active audio/nav, IME)
- 600: HOME Launcher | 700: PREVIOUS app
- 900-999: CACHED apps (frozen via cgroup.freeze=1, killed FIRST by lmkd)

## 4. Critical Hard Thresholds & Budgets
- 120 Hz Frame Budget: 8.33 ms (60 Hz: 16.67 ms)
- Input ANR Timeout: 5 seconds (InputDispatcher mWaitQueue)
- Broadcast ANR: 10 s (Foreground) / 60 s (Background)
- Service ANR: 20 s (Foreground) / 200 s (Background); FGS startForeground(): 5 s
- Android 15 FGS Caps: shortService 3 min; dataSync / mediaProcessing 6h / 24h
- Binder mmap Buffer: 1016 KB (4 KB kernel) / 992 KB (16 KB kernel) process-wide (50% async cap)
- 16 KB ELF Page Alignment: -Wl,-z,max-page-size=16384 + zipalign -P 16

## 5. Top 12 Developer ADB & Perfetto Commands
- adb shell dumpsys activity oom
- adb shell dumpsys activity processes
- adb shell dumpsys activity exit-info <pkg>
- adb shell dumpsys SurfaceFlinger --frametimeline
- adb shell dumpsys gfxinfo <pkg> framestats
- adb shell dumpsys package dexopt | grep -A 6 <pkg>
- adb shell dumpsys window windows
- adb shell dumpsys input
- adb shell dumpsys thermalservice
- adb shell dumpsys deviceidle
- adb shell getconf PAGE_SIZE && adb shell uname -r
- adb shell dmabuf_dump && adb shell cat /proc/pressure/memory
`;

  function renderCheatsheetModal() {
    if (!el.cheatsheetBody) return;
    const summary = API.getProgressSummary();
    el.cheatsheetBody.innerHTML = `
      <div class="cs-print-header">
        <div>
          <div class="cs-kicker">ANDROID: UNDER THE HOOD · 1-PAGE TECHNICAL REFERENCE</div>
          <h3 class="cs-title">Android 14–16 Internals Study Cheat-Sheet</h3>
        </div>
        <div class="cs-progress-stamp">
          EXPLORED: ${summary.discovered}/${summary.total} · QUIZZES: ${summary.quizCorrect}/${summary.quizTotal} · RANK: ${esc(summary.rank)}
        </div>
      </div>

      <div class="cs-grid">
        <section class="cs-card">
          <h4>1. THE 5-LAYER ANDROID STACK</h4>
          <ul class="cs-list">
            <li><strong>Deck 05 · Apps:</strong> APK/AAB, Binary Manifest, R8 DEX, <code>resources.arsc</code>, UID <code>u0_a*</code>, SELinux <code>untrusted_app</code>, Scoped Storage FUSE.</li>
            <li><strong>Deck 04 · Framework:</strong> <code>system_server</code> (ATMS/AMS, WMS, InputFlinger, PMS), <code>Looper/epoll/SyncBarrier</code>, Compose &amp; ViewRootImpl.</li>
            <li><strong>Deck 03 · HAL &amp; ART:</strong> Stable AIDL HALs, LL-NDK, APEX <code>.capex</code>, SurfaceFlinger + <code>BLASTBufferQueue</code> + HWC3, Skia Graphite, ART CMC <code>userfaultfd</code> GC, Zygote + USAP.</li>
            <li><strong>Deck 02 · GKI Kernel:</strong> Binder IPC (1 MB <code>mmap</code>), EAS + <code>uclamp</code>, LMKD + PSI, DRM/KMS, V4L2/DMA-BUF, SELinux MAC + <code>seccomp-bpf</code>, Doze.</li>
            <li><strong>Deck 01 · Silicon:</strong> ARMv9 (PAC/BTI/MTE), TrustZone TEE + StrongBox/KeyMint, pKVM/AVF, LPDDR5X + 16 KB pages, UFS 4.0 + Virtual A/B + FBE.</li>
          </ul>
        </section>

        <section class="cs-card">
          <h4>2. 8-STEP VERIFIED BOOT CHAIN</h4>
          <ol class="cs-list cs-ol">
            <li><strong>Boot ROM (PBL):</strong> Immutable silicon + eFuse Root of Trust verifies XBL.</li>
            <li><strong>XBL / SBL:</strong> LPDDR5X training, ARM TF-A (EL3), TrustZone, pKVM (EL2).</li>
            <li><strong>ABL &amp; AVB 2.0:</strong> Verifies <code>vbmeta</code>, rollback index, hands RoT to KeyMint.</li>
            <li><strong>GKI Kernel:</strong> 4KB/16KB MMU, EAS, Binder, <code>dm-verity</code>, spawns <code>/init</code>.</li>
            <li><strong>init (PID 1):</strong> <code>dm-user/snapuserd</code>, SELinux CIL, <code>property_service</code>, <code>apexd</code>.</li>
            <li><strong>Zygote &amp; USAP:</strong> Preloads ART classes/resources; forks apps via CoW.</li>
            <li><strong>system_server:</strong> <code>uid=1000</code>, 31 Binder threads, Bootstrap/Core/Other, 60s Watchdog.</li>
            <li><strong>Home &amp; FBE:</strong> Direct Boot (DE) &rarr; User Unlock (CE) &rarr; <code>BOOT_COMPLETED</code>.</li>
          </ol>
        </section>

        <section class="cs-card">
          <h4>3. OOM_SCORE_ADJ KILL ORDER</h4>
          <table class="cs-table">
            <thead><tr><th>Score</th><th>Bucket</th><th>LMKD Action</th></tr></thead>
            <tbody>
              <tr><td><code>-1000..-800</code></td><td>Native / System / SystemUI</td><td>Protected (immune)</td></tr>
              <tr><td><code>0</code></td><td>TOP Foreground App</td><td>Keep alive</td></tr>
              <tr><td><code>100..200</code></td><td>Visible / FGS Perceptible</td><td>Protected under normal load</td></tr>
              <tr><td><code>600..700</code></td><td>Home Launcher / Previous</td><td>Killed under heavy pressure</td></tr>
              <tr><td><code>900..999</code></td><td>CACHED (LRU)</td><td>Frozen first, killed FIRST</td></tr>
            </tbody>
          </table>
        </section>

        <section class="cs-card">
          <h4>4. HARD REAL-TIME &amp; ANR BUDGETS</h4>
          <ul class="cs-list">
            <li><strong>120 Hz VSync Budget:</strong> <code>8.33 ms</code> / frame (60 Hz: <code>16.67 ms</code>).</li>
            <li><strong>Input ANR:</strong> <code>5 s</code> (<code>InputDispatcher</code> <code>mWaitQueue</code>).</li>
            <li><strong>Broadcast ANR:</strong> <code>10 s</code> foreground / <code>60 s</code> background.</li>
            <li><strong>Service ANR:</strong> <code>20 s</code> FG / <code>200 s</code> BG; <code>startForeground()</code> within <code>5 s</code>.</li>
            <li><strong>Android 15 FGS Caps:</strong> <code>shortService</code> 3m; <code>dataSync</code>/<code>mediaProcessing</code> 6h/24h.</li>
            <li><strong>Binder mmap Cap:</strong> <code>1016 KB</code> (4KB) / <code>992 KB</code> (16KB) process-wide; 50% async cap.</li>
          </ul>
        </section>

        <section class="cs-card cs-card-wide">
          <h4>5. TOP 12 ESSENTIAL ADB &amp; PERFETTO COMMANDS</h4>
          <div class="cs-cmd-grid">
            <code>adb shell dumpsys activity oom</code>
            <code>adb shell dumpsys activity exit-info &lt;pkg&gt;</code>
            <code>adb shell dumpsys SurfaceFlinger --frametimeline</code>
            <code>adb shell dumpsys gfxinfo &lt;pkg&gt; framestats</code>
            <code>adb shell dumpsys package dexopt | grep -A 6 &lt;pkg&gt;</code>
            <code>adb shell dumpsys window windows</code>
            <code>adb shell dumpsys input</code>
            <code>adb shell dumpsys thermalservice</code>
            <code>adb shell dumpsys deviceidle</code>
            <code>adb shell getconf PAGE_SIZE &amp;&amp; adb shell uname -r</code>
            <code>adb shell dmabuf_dump</code>
            <code>adb shell cat /proc/pressure/memory</code>
          </div>
        </section>
      </div>
    `;
  }

  function updateProgressMeta() {
    if (!el.progressMeta) return;
    const s = API.getProgressSummary();
    el.progressMeta.textContent = `Saved locally: ${s.discovered}/${s.total} explored · ${s.quizCorrect}/${s.quizTotal} quiz mastery · Rank: ${s.rank}`;
  }

  /* ========================================================================
     EVENT WIRING
     ======================================================================== */
  if (el.btnStoryMode) {
    el.btnStoryMode.addEventListener("click", () => {
      labState.storyOpen = !labState.storyOpen;
      if (labState.storyOpen) {
        labState.breakOpen = false;
        renderBreakLab();
        applyStoryScene(labState.storyStep);
      } else {
        renderStoryBar();
      }
    });
  }

  if (el.storyBar) {
    el.storyBar.addEventListener("click", (e) => {
      if (e.target.closest("#btn-story-close")) {
        labState.storyOpen = false;
        renderStoryBar();
        return;
      }
      if (e.target.closest("#btn-story-prev")) {
        applyStoryScene(labState.storyStep - 1);
        return;
      }
      if (e.target.closest("#btn-story-next")) {
        applyStoryScene(labState.storyStep + 1);
        return;
      }
      if (e.target.closest("#btn-story-to-break")) {
        labState.storyOpen = false;
        renderStoryBar();
        labState.breakOpen = true;
        labState.activeSim = "anr";
        renderBreakLab();
        sync3DToActiveSim("BREAK LAB!");
        return;
      }
      const dot = e.target.closest("[data-story-jump]");
      if (dot) {
        applyStoryScene(Number(dot.getAttribute("data-story-jump")));
      }
    });
  }

  if (el.btnBreakLab) {
    el.btnBreakLab.addEventListener("click", () => {
      labState.breakOpen = !labState.breakOpen;
      if (labState.breakOpen) {
        labState.storyOpen = false;
        renderStoryBar();
        renderBreakLab();
        sync3DToActiveSim("BREAK LAB!");
      } else {
        renderBreakLab();
      }
    });
  }

  if (el.breakPanel) {
    el.breakPanel.addEventListener("click", (e) => {
      if (e.target.closest("#btn-break-close")) {
        labState.breakOpen = false;
        renderBreakLab();
        return;
      }
      const tab = e.target.closest("[data-sim-tab]");
      if (tab) {
        labState.activeSim = tab.getAttribute("data-sim-tab");
        renderBreakLab();
        sync3DToActiveSim();
        return;
      }
      const anrPreset = e.target.closest("[data-anr-preset]");
      if (anrPreset) {
        const val = Number(anrPreset.getAttribute("data-anr-preset"));
        const crossed = labState.anrBlockMs < 5000 && val >= 5000;
        labState.anrBlockMs = val;
        renderBreakLab();
        if (crossed) sync3DToActiveSim("ANR!! FREEZE!");
        return;
      }
      const psiPreset = e.target.closest("[data-psi-preset]");
      if (psiPreset) {
        labState.psiPressure = Number(psiPreset.getAttribute("data-psi-preset"));
        renderBreakLab();
        if (labState.psiPressure >= 38) API.triggerSfx("LMKD KILL!");
        return;
      }
      const hzBtn = e.target.closest("[data-jank-hz]");
      if (hzBtn) {
        labState.refreshHz = Number(hzBtn.getAttribute("data-jank-hz"));
        renderBreakLab();
        return;
      }
      const jankPreset = e.target.closest("[data-jank-preset]");
      if (jankPreset) {
        const kind = jankPreset.getAttribute("data-jank-preset");
        if (kind === "smooth") {
          labState.uiWorkMs = 3.0;
          labState.gpuWorkMs = 2.4;
          API.triggerSfx("120 FPS!");
        } else {
          labState.uiWorkMs = 7.4;
          labState.gpuWorkMs = 5.6;
          API.triggerSfx("JANK!! DROP!");
        }
        renderBreakLab();
        return;
      }
      const pageBtn = e.target.closest("[data-binder-page]");
      if (pageBtn) {
        labState.binderPageKb = Number(pageBtn.getAttribute("data-binder-page"));
        renderBreakLab();
        return;
      }
      const addBtn = e.target.closest("[data-binder-add]");
      if (addBtn) {
        const kind = addBtn.getAttribute("data-binder-add");
        const defs = {
          intent: { label: "Intent Extras", kb: 120, async: false },
          bundle: { label: "SavedState", kb: 280, async: false },
          async: { label: "oneway Stream", kb: 320, async: true },
          bitmap: { label: "Raw Bitmap", kb: 640, async: false }
        };
        if (defs[kind]) {
          labState.binderFixedFd = false;
          labState.binderPayloads.push(defs[kind]);
          const cap = labState.binderPageKb === 16 ? 992 : 1016;
          const total = labState.binderPayloads.reduce((s, p) => s + p.kb, 0);
          const asyncTot = labState.binderPayloads.filter((p) => p.async).reduce((s, p) => s + p.kb, 0);
          if (total > cap || asyncTot > Math.floor(cap / 2)) {
            API.triggerSfx("OVERFLOW!!");
          }
          renderBreakLab();
        }
        return;
      }
      if (e.target.closest("#btn-binder-fix")) {
        labState.binderPayloads = [{ label: "SharedMemory FD", kb: 1, async: false }];
        labState.binderFixedFd = true;
        API.triggerSfx("ZERO-COPY FD!");
        renderBreakLab();
        return;
      }
      if (e.target.closest("#btn-binder-clear")) {
        labState.binderPayloads = [];
        labState.binderFixedFd = false;
        renderBreakLab();
      }
    });

    function patchActiveSimLive() {
      const body = el.breakPanel.querySelector(".break-lab-body");
      if (!body) {
        renderBreakLab();
        return;
      }
      const temp = document.createElement("div");
      if (labState.activeSim === "anr") temp.innerHTML = renderAnrSim();
      else if (labState.activeSim === "lmkd") temp.innerHTML = renderLmkdSim();
      else if (labState.activeSim === "jank") temp.innerHTML = renderJankSim();
      else temp.innerHTML = renderBinderSim();

      const oldStatus = body.querySelector(".sim-status");
      const newStatus = temp.querySelector(".sim-status");
      if (oldStatus && newStatus) {
        oldStatus.className = newStatus.className;
        oldStatus.textContent = newStatus.textContent;
      }

      const oldVals = body.querySelectorAll(".sim-slider-row .stat-value");
      const newVals = temp.querySelectorAll(".sim-slider-row .stat-value");
      oldVals.forEach((node, idx) => {
        if (newVals[idx]) node.textContent = newVals[idx].textContent;
      });

      const oldVis = body.querySelector(".sim-visual-col");
      const newVis = temp.querySelector(".sim-visual-col");
      if (oldVis && newVis) {
        oldVis.innerHTML = newVis.innerHTML;
      }
    }

    el.breakPanel.addEventListener("input", (e) => {
      if (!e.target) return;
      if (e.target.id === "sim-anr-slider") {
        const val = Number(e.target.value);
        const crossed = labState.anrBlockMs < 5000 && val >= 5000;
        labState.anrBlockMs = val;
        patchActiveSimLive();
        if (crossed) sync3DToActiveSim("ANR!! FREEZE!");
      } else if (e.target.id === "sim-psi-slider") {
        const val = Number(e.target.value);
        labState.psiPressure = val;
        const killedNow = LMKD_PROCS.filter((p) => val >= p.killAt).length;
        if (killedNow > labState.lastKilledCount) {
          API.triggerSfx("LMKD KILL!");
        }
        labState.lastKilledCount = killedNow;
        patchActiveSimLive();
      } else if (e.target.id === "sim-ui-slider") {
        labState.uiWorkMs = Number(e.target.value);
        patchActiveSimLive();
      } else if (e.target.id === "sim-gpu-slider") {
        labState.gpuWorkMs = Number(e.target.value);
        patchActiveSimLive();
      }
    });
  }

  /* ---------- Printable & Exportable Cheat-Sheet Modal ---------- */
  function openCheatsheet() {
    if (!el.cheatsheetBackdrop) return;
    renderCheatsheetModal();
    el.cheatsheetBackdrop.hidden = false;
    if (el.cheatsheetClose) el.cheatsheetClose.focus();
  }

  function closeCheatsheet() {
    if (!el.cheatsheetBackdrop) return;
    el.cheatsheetBackdrop.hidden = true;
    if (el.btnCheatsheet) el.btnCheatsheet.focus();
  }

  if (el.btnCheatsheet) el.btnCheatsheet.addEventListener("click", openCheatsheet);
  if (el.cheatsheetClose) el.cheatsheetClose.addEventListener("click", closeCheatsheet);
  if (el.cheatsheetBackdrop) {
    el.cheatsheetBackdrop.addEventListener("click", (e) => {
      if (e.target === el.cheatsheetBackdrop) closeCheatsheet();
    });
  }

  if (el.btnPrintSheet) {
    el.btnPrintSheet.addEventListener("click", () => {
      window.print();
    });
  }

  if (el.btnCopySheetMd) {
    el.btnCopySheetMd.addEventListener("click", () => {
      API.copyToClipboard(CHEATSHEET_MD, el.btnCopySheetMd);
    });
  }

  if (el.btnDownloadSheetMd) {
    el.btnDownloadSheetMd.addEventListener("click", () => {
      try {
        const blob = new Blob([CHEATSHEET_MD], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "android-under-the-hood-cheatsheet.md";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        const orig = el.btnDownloadSheetMd.getAttribute("data-orig-label") || el.btnDownloadSheetMd.textContent;
        el.btnDownloadSheetMd.setAttribute("data-orig-label", orig);
        el.btnDownloadSheetMd.textContent = "Downloaded!";
        clearTimeout(el.btnDownloadSheetMd._dlTimer);
        el.btnDownloadSheetMd._dlTimer = setTimeout(() => { el.btnDownloadSheetMd.textContent = orig; }, 1400);
      } catch (_) {
        API.copyToClipboard(CHEATSHEET_MD, el.btnDownloadSheetMd);
      }
    });
  }

  /* ---------- Reset Saved Progress (2-Click Safe Confirmation) ---------- */
  let resetConfirmArmed = false;
  let resetConfirmTimer = null;
  if (el.btnResetProgress) {
    el.btnResetProgress.addEventListener("click", () => {
      if (!resetConfirmArmed) {
        resetConfirmArmed = true;
        el.btnResetProgress.textContent = "Confirm Reset?";
        el.btnResetProgress.classList.add("manga-btn-spot");
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(() => {
          resetConfirmArmed = false;
          el.btnResetProgress.textContent = "Reset Saved Progress";
          el.btnResetProgress.classList.remove("manga-btn-spot");
        }, 3500);
        return;
      }
      resetConfirmArmed = false;
      clearTimeout(resetConfirmTimer);
      el.btnResetProgress.textContent = "Reset Saved Progress";
      el.btnResetProgress.classList.remove("manga-btn-spot");
      labState.storyStep = 0;
      safeSet(STORAGE_STORY_KEY, "0");
      API.resetProgress();
      updateProgressMeta();
      if (labState.storyOpen) renderStoryBar();
    });
  }

  const stackBtn = document.getElementById("btn-stack-map");
  if (stackBtn) {
    stackBtn.addEventListener("click", () => {
      updateProgressMeta();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el.cheatsheetBackdrop && !el.cheatsheetBackdrop.hidden) {
      closeCheatsheet();
    }
  });

  updateProgressMeta();
})();
