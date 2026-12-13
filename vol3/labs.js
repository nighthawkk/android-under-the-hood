(function () {
  "use strict";

  const DATA = window.ANDROID_MANGA_DATA;
  const API = window.ANDROID_MANGA_API;
  if (!DATA || !API) return;

  const esc = API.esc;
  const STORY_STORAGE_KEY = "android_uth_vol3_story_step_v1";

  const STORY_SCENES = [
    {
      act: "ACT I · PERF BUDGETS & TELEMETRY",
      title: "01. Milliseconds, Megabytes & Milliwatts",
      copy: "Every smooth Android app lives inside three tight budgets: 8.33 ms per 120 Hz frame, lean PSS RAM, and ~4 W sustained thermal power!",
      choreo: { modeIdx: 0, selectedId: "dev-os", sfx: "VOL.03 START!!" }
    },
    {
      act: "ACT I · PERF BUDGETS & TELEMETRY",
      title: "02. 120 Hz LTPO OLED & Adaptive Refresh Rate",
      copy: "LTPO screens drop down to 1-10 Hz when idle — unless a rogue offscreen animation keeps calling invalidate() and pins the panel at 120 Hz!",
      choreo: { modeIdx: 0, selectedId: "dev-screen", sfx: "120HZ!!" }
    },
    {
      act: "ACT II · PERF SILICON & THERMAL",
      title: "03. Prime/Big/LITTLE SoC & Tile-Based GPU",
      copy: "Mobile ARM SoCs pair tiny LITTLE cores with huge Prime cores and tiled GPUs — keeping rendering inside tile SRAM avoids costly DRAM flushes!",
      choreo: { modeIdx: 1, hwFocus: "hw-pcb", selectedId: "hw-soc", sfx: "SILICON!!" }
    },
    {
      act: "ACT II · PERF SILICON & THERMAL",
      title: "04. 16 KB Pages, ZRAM & ODPM Power Rails",
      copy: "Android 15/16's 16 KB pages quadruple TLB reach, while hardware ODPM rails plot exact milliwatts per CPU/GPU/Display rail inside Perfetto!",
      choreo: { modeIdx: 1, hwFocus: "hw-battery", selectedId: "hw-battery", sfx: "ODPM mW!!" }
    },
    {
      act: "ACT III · STARTUP & RENDERING STACK",
      title: "05. Cold Start TTID & Baseline Profiles",
      copy: "Eliminating eager ContentProviders and shipping a Baseline Profile (`speed-profile`) turns 1,100 ms sluggish cold launches into crisp < 350 ms launches!",
      choreo: { modeIdx: 2, stackFocus: "layer-apps", selectedId: "perf-app-startup", sfx: "TTID!!" }
    },
    {
      act: "ACT III · STARTUP & RENDERING STACK",
      title: "06. Choreographer, RenderThread & FrameTimeline",
      copy: "Choreographer drives UI recording while RenderThread dispatches Skia Vulkan commands — FrameTimeline tracks every vsyncId end-to-end!",
      choreo: { modeIdx: 2, stackFocus: "layer-hal", selectedId: "perf-nat-render", sfx: "VSYNC!!" }
    },
    {
      act: "ACT IV · KERNEL EAS, DOZE & PERFETTO",
      title: "07. EAS, uclamp & ADPF Performance Hints",
      copy: "ADPF reports real frame durations to PowerHAL -> Linux EAS/uclamp so render threads smoothly run on Big cores without max-clock battery waste!",
      choreo: { modeIdx: 2, stackFocus: "layer-kernel", selectedId: "perf-kern-eas", sfx: "UCLAMP!!" }
    },
    {
      act: "ACT IV · KERNEL EAS, DOZE & PERFETTO",
      title: "08. Doze Mode, Cached Freezer & Suspend-to-RAM",
      copy: "Cached apps freeze at 0% CPU in cgroup v2, WorkManager coalesces radio wakeups, and zero WakeLocks let Linux enter ~15 mW Suspend-to-RAM!",
      choreo: { modeIdx: 2, stackFocus: "layer-framework", selectedId: "perf-fw-doze", sfx: "SLEEP!!" }
    },
    {
      act: "ACT V · LIVE PERFETTO TRACES",
      title: "09. Trace a Real 120 Hz Frame & Cold Start!",
      copy: "Watch all 5 decks light up in sequence during a live Perfetto Cold Start and FrameTimeline capture — then try the 4 Perf Labs & Triage Arena!",
      choreo: { modeIdx: 3, traceId: "trace-cold-start", traceStep: 0, sfx: "PERFETTO!!" }
    },
    {
      act: "ACT V · LIVE PERFETTO TRACES",
      title: "10. Beat the Thermal Cliff!",
      copy: "Use PowerManager.getThermalHeadroom() and addThermalStatusListener() so sustained workloads hold a smooth 60 fps instead of collapsing to 18 fps!",
      choreo: { modeIdx: 3, traceId: "trace-thermal-cliff", traceStep: 2, sfx: "MASTERED!!" }
    }
  ];

  const labState = {
    storyOpen: false,
    storyIdx: 0,
    breakOpen: false,
    activeSim: "flame", // "flame" | "startup" | "battery" | "thermal"
    // Lab 1: Flamegraph Jank
    hz: 120,
    composeMs: 2.2,
    renderMs: 2.8,
    saveLayerBug: false,
    // Lab 2: Cold-Start TTID
    eagerProviders: 4,
    baselineProfile: true,
    r8StartupDex: true,
    // Lab 3: Battery & WakeLocks
    wakeLockLeak: false,
    unbatchedPings: false,
    sensorBatching: true,
    // Lab 4: Thermal & DVFS
    sustainedWatts: 5.8,
    thermalListener: true
  };

  try {
    const savedStep = Number(window.localStorage.getItem(STORY_STORAGE_KEY));
    if (!Number.isNaN(savedStep) && savedStep >= 0 && savedStep < STORY_SCENES.length) {
      labState.storyIdx = savedStep;
    }
  } catch (_) { /* ignore */ }

  const el = {
    btnStory: document.getElementById("btn-story-mode"),
    btnBreakLab: document.getElementById("btn-break-lab"),
    btnCheatsheet: document.getElementById("btn-cheatsheet"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    modalProgressMeta: document.getElementById("modal-progress-meta"),
    storyBar: document.getElementById("story-mode-bar"),
    breakPanel: document.getElementById("break-lab-panel"),
    arenaPanel: document.getElementById("arena-panel"),
    csBackdrop: document.getElementById("cheatsheet-modal-backdrop"),
    csBody: document.getElementById("cheatsheet-body"),
    csClose: document.getElementById("btn-close-cheatsheet"),
    csPrint: document.getElementById("btn-print-cheatsheet"),
    csCopyMd: document.getElementById("btn-copy-cheatsheet-md"),
    csDownloadMd: document.getElementById("btn-download-cheatsheet-md")
  };

  function closeOtherPanels(except) {
    if (except !== "story" && labState.storyOpen) {
      labState.storyOpen = false;
      renderStoryBar();
    }
    if (except !== "break" && labState.breakOpen) {
      labState.breakOpen = false;
      renderBreakLab();
    }
    if (except !== "arena" && el.arenaPanel && !el.arenaPanel.hidden) {
      const arenaClose = document.getElementById("btn-arena-close");
      if (arenaClose) arenaClose.click();
    }
  }

  function renderStoryBar() {
    if (!el.storyBar) return;
    if (el.btnStory) el.btnStory.classList.toggle("is-active-tool", labState.storyOpen);
    if (!labState.storyOpen) {
      el.storyBar.hidden = true;
      el.storyBar.innerHTML = "";
      return;
    }
    const scene = STORY_SCENES[labState.storyIdx];
    const pct = Math.round(((labState.storyIdx + 1) / STORY_SCENES.length) * 100);
    el.storyBar.hidden = false;
    el.storyBar.innerHTML = `
      <div class="story-top-row">
        <div class="story-meta-left">
          <span class="story-badge">VOL.03 STORY</span>
          <span class="story-act">${esc(scene.act)}</span>
          <span class="story-step-count">SCENE ${String(labState.storyIdx + 1).padStart(2, "0")} / ${STORY_SCENES.length}</span>
        </div>
        <div class="story-dots" role="tablist" aria-label="Performance story scenes">
          ${STORY_SCENES.map((_, idx) => `
            <button type="button" class="story-dot ${idx === labState.storyIdx ? "is-current" : ""} ${idx < labState.storyIdx ? "is-done" : ""}" data-story-jump="${idx}" aria-label="Jump to scene ${idx + 1}">${idx + 1}</button>
          `).join("")}
        </div>
        <button type="button" class="manga-btn manga-btn-sm" id="btn-story-close">Exit Story &times;</button>
      </div>
      <div class="story-progress-track"><div class="story-progress-fill" style="width:${pct}%"></div></div>
      <div class="story-body-row">
        <div class="story-copy-wrap">
          <h3 class="story-scene-title">${esc(scene.title)}</h3>
          <p class="story-scene-copy">${esc(scene.copy)}</p>
        </div>
        <div class="story-nav-btns">
          <button type="button" class="manga-btn manga-btn-sm" id="btn-story-prev" ${labState.storyIdx === 0 ? "disabled" : ""}>&larr; Prev Scene</button>
          <button type="button" class="manga-btn manga-btn-sm manga-btn-cta" id="btn-story-next">${labState.storyIdx === STORY_SCENES.length - 1 ? "Finish Story" : "Next Scene &rarr;"}</button>
        </div>
      </div>
    `;
  }

  function applyStoryScene(idx) {
    labState.storyIdx = Math.max(0, Math.min(STORY_SCENES.length - 1, idx));
    try { window.localStorage.setItem(STORY_STORAGE_KEY, String(labState.storyIdx)); } catch (_) { /* ignore */ }
    API.choreograph(STORY_SCENES[labState.storyIdx].choreo);
    renderStoryBar();
  }

  function renderFlameLab() {
    const budget = labState.hz === 120 ? 8.33 : 16.67;
    const gpuPenalty = labState.saveLayerBug ? 6.4 : 1.1;
    const totalMs = +(labState.composeMs + labState.renderMs + gpuPenalty).toFixed(2);
    const jank = totalMs > budget;
    const cls = jank ? "sim-status-crit" : "sim-status-ok";
    const pct = Math.min(100, Math.round((totalMs / (budget * 1.4)) * 100));
    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 01: FrameTimeline &amp; Flamegraph Budget</h3>
            <span class="sim-status ${cls}" data-live="flame-badge">${jank ? "JANK!! MISSED VSYNC" : "LOCKED " + labState.hz + " FPS"}</span>
          </div>
          <p class="sim-desc">Tune UI/Compose time, RenderThread work, and toggle per-item <code>canvas.saveLayer()</code> against the VSync deadline!</p>
          <div class="sim-preset-row" style="margin-bottom:8px;">
            <button type="button" class="mini-pill ${labState.hz === 120 ? "is-active" : ""}" data-hz="120">120 Hz (8.33 ms)</button>
            <button type="button" class="mini-pill ${labState.hz === 60 ? "is-active" : ""}" data-hz="60">60 Hz (16.67 ms)</button>
            <button type="button" class="mini-pill ${labState.saveLayerBug ? "is-active" : ""}" data-perf-toggle="saveLayerBug">saveLayer() Overdraw: ${labState.saveLayerBug ? "ON (+6.4 ms)" : "OFF"}</button>
          </div>
          <label class="sim-slider-label">UI / Compose Measure+Draw: <strong data-live="compose-val">${labState.composeMs.toFixed(1)} ms</strong></label>
          <input type="range" class="sim-slider" id="sim-compose-ms" min="0.8" max="12" step="0.2" value="${labState.composeMs}" />
          <label class="sim-slider-label" style="margin-top:6px;">RenderThread Skia Sync: <strong data-live="render-val">${labState.renderMs.toFixed(1)} ms</strong></label>
          <input type="range" class="sim-slider" id="sim-render-ms" min="0.8" max="10" step="0.2" value="${labState.renderMs}" />
        </div>
        <div class="sim-visual-col">
          <div class="sim-meter-bar">
            <div class="sim-meter-fill ${jank ? "is-crit" : ""}" data-live="flame-fill" style="width:${pct}%"></div>
          </div>
          <div class="sim-callout ${cls}" data-live="flame-verdict">
            <strong>TOTAL FRAME: ${totalMs} ms / ${budget} ms budget</strong> —
            ${jank ? "FrameTimeline RED (App Deadline Missed)! Next VSync repeats previous frame & risks BufferStuffing. Defer Compose state reads & remove saveLayer()!" : "FrameTimeline GREEN! GPU signals sync_file fence with " + (budget - totalMs).toFixed(2) + " ms headroom."}
          </div>
        </div>
      </div>
    `;
  }

  function renderStartupLab() {
    const zygoteMs = 45;
    const providerMs = labState.eagerProviders * 95;
    const artMs = labState.baselineProfile ? 55 : 245;
    const ioMs = labState.r8StartupDex ? 40 : 135;
    const uiMs = 115;
    const ttid = zygoteMs + providerMs + artMs + ioMs + uiMs;
    const fast = ttid <= 420;
    const cls = fast ? "sim-status-ok" : ttid <= 750 ? "sim-status-warn" : "sim-status-crit";
    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 02: Cold-Start TTID Bottleneck Simulator</h3>
            <span class="sim-status ${cls}" data-live="startup-badge">TTID: ${ttid} ms</span>
          </div>
          <p class="sim-desc">See how eager manifest <code>ContentProviders</code>, Baseline Profiles (<code>speed-profile</code>), and R8 DEX Startup Layout directly control Cold-Start TTID!</p>
          <label class="sim-slider-label">Eager SDK ContentProviders at boot: <strong data-live="prov-val">${labState.eagerProviders} providers (+${providerMs} ms)</strong></label>
          <input type="range" class="sim-slider" id="sim-eager-prov" min="0" max="8" step="1" value="${labState.eagerProviders}" />
          <div class="sim-preset-row" style="margin-top:8px;">
            <button type="button" class="mini-pill ${labState.baselineProfile ? "is-active" : ""}" data-perf-toggle="baselineProfile">Baseline Profile (AOT): ${labState.baselineProfile ? "ON" : "OFF (verify)"}</button>
            <button type="button" class="mini-pill ${labState.r8StartupDex ? "is-active" : ""}" data-perf-toggle="r8StartupDex">R8 Startup DEX Layout: ${labState.r8StartupDex ? "ON" : "OFF"}</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-callout ${cls}" data-live="startup-verdict">
            <strong>BREAKDOWN:</strong> Zygote ${zygoteMs}ms + Providers ${providerMs}ms + ART ${artMs}ms + DEX I/O ${ioMs}ms + First Draw ${uiMs}ms = <strong>${ttid} ms</strong>.
            ${fast ? "Best-in-class < 420 ms launch!" : "Remove eager providers via Jetpack App Startup and ship a Baseline Profile to get under 400 ms!"}
          </div>
        </div>
      </div>
    `;
  }

  function renderBatteryLab() {
    const baseDraw = 15; // Suspend-to-RAM mW
    const wlDraw = labState.wakeLockLeak ? 210 : 0;
    const modemDraw = labState.unbatchedPings ? 185 : 12;
    const sensorDraw = labState.sensorBatching ? 2 : 75;
    const totalMw = baseDraw + wlDraw + modemDraw + sensorDraw;
    const pctPerHr = (totalMw / 190).toFixed(2);
    const ok = totalMw < 60;
    const cls = ok ? "sim-status-ok" : "sim-status-crit";
    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 03: Overnight Battery, WakeLocks &amp; RRC Tail</h3>
            <span class="sim-status ${cls}">${totalMw} mW (~${pctPerHr}%/hr)</span>
          </div>
          <p class="sim-desc">Toggle background power anti-patterns to see how WakeLocks, cellular RRC tails, and unbatched sensors block Linux Suspend-to-RAM!</p>
          <div class="sim-preset-row">
            <button type="button" class="mini-pill ${labState.wakeLockLeak ? "is-active" : ""}" data-perf-toggle="wakeLockLeak">Leaked PARTIAL_WAKE_LOCK: ${labState.wakeLockLeak ? "LEAK!" : "NONE"}</button>
            <button type="button" class="mini-pill ${labState.unbatchedPings ? "is-active" : ""}" data-perf-toggle="unbatchedPings">30s Unbatched 5G Pings: ${labState.unbatchedPings ? "ON (RRC Tail!)" : "Batched"}</button>
            <button type="button" class="mini-pill ${labState.sensorBatching ? "is-active" : ""}" data-perf-toggle="sensorBatching">CHRE Sensor Batching: ${labState.sensorBatching ? "ON (2 mW)" : "OFF (AP Wake)"}</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-callout ${cls}">
            <strong>SLEEP STATE:</strong> ${labState.wakeLockLeak ? "SUSPEND BLOCKED! AP CPU held awake all night by PARTIAL_WAKE_LOCK." : "Suspend-to-RAM (~15 mW) active cleanly!"}
            ${labState.unbatchedPings ? " 5G modem trapped in RRC_CONNECTED tail (+185 mW)." : " WorkManager coalesces radio bursts cleanly."}
          </div>
        </div>
      </div>
    `;
  }

  function renderThermalLab() {
    const effectiveW = labState.thermalListener ? Math.min(labState.sustainedWatts, 3.8) : labState.sustainedWatts;
    const skinC = +(31 + effectiveW * 2.55).toFixed(1);
    const cliff = !labState.thermalListener && labState.sustainedWatts > 4.6;
    const fps = cliff ? 22 : labState.thermalListener && labState.sustainedWatts > 4.6 ? 60 : 120;
    const cls = cliff ? "sim-status-crit" : skinC > 41 ? "sim-status-warn" : "sim-status-ok";
    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 04: Thermal Envelope, DVFS &amp; ThermalHeadroom</h3>
            <span class="sim-status ${cls}" data-live="therm-badge">${skinC} C &middot; ${fps} FPS</span>
          </div>
          <p class="sim-desc">Push sustained SoC power past the ~4 W passive chassis limit and compare ignoring ThermalHAL vs. adapting via <code>getThermalHeadroom()</code>!</p>
          <label class="sim-slider-label">Sustained Workload Power Demand: <strong data-live="watts-val">${labState.sustainedWatts.toFixed(1)} W</strong></label>
          <input type="range" class="sim-slider" id="sim-watts" min="2.0" max="8.5" step="0.3" value="${labState.sustainedWatts}" />
          <div class="sim-preset-row" style="margin-top:8px;">
            <button type="button" class="mini-pill ${labState.thermalListener ? "is-active" : ""}" data-perf-toggle="thermalListener">ThermalStatusListener Adaptation: ${labState.thermalListener ? "ON (Graceful 60 fps)" : "OFF (Thermal Cliff!)"}</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-callout ${cls}" data-live="therm-verdict">
            <strong>MINUTE-5 STATUS:</strong> ${cliff ? "THERMAL_STATUS_CRITICAL!! Skin temp hit " + skinC + " C — kernel hard-capped CPU/GPU OPPs and FPS collapsed to 22 fps!" : "Skin temp stabilized at " + skinC + " C — sustained " + fps + " fps with zero thermal cliff!"}
          </div>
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
    let body = "";
    if (labState.activeSim === "flame") body = renderFlameLab();
    else if (labState.activeSim === "startup") body = renderStartupLab();
    else if (labState.activeSim === "battery") body = renderBatteryLab();
    else body = renderThermalLab();

    el.breakPanel.hidden = false;
    el.breakPanel.innerHTML = `
      <div class="break-lab-head">
        <div class="story-meta-left">
          <span class="story-badge break-badge">VOL.03 PERF LABS</span>
          <div class="break-sim-tabs" role="tablist" aria-label="Performance Simulators">
            <button type="button" class="mini-pill ${labState.activeSim === "flame" ? "is-active" : ""}" data-sim-tab="flame">1. Flamegraph Jank</button>
            <button type="button" class="mini-pill ${labState.activeSim === "startup" ? "is-active" : ""}" data-sim-tab="startup">2. Cold-Start TTID</button>
            <button type="button" class="mini-pill ${labState.activeSim === "battery" ? "is-active" : ""}" data-sim-tab="battery">3. Battery &amp; WakeLocks</button>
            <button type="button" class="mini-pill ${labState.activeSim === "thermal" ? "is-active" : ""}" data-sim-tab="thermal">4. Thermal &amp; DVFS</button>
          </div>
        </div>
        <button type="button" class="manga-btn manga-btn-sm" id="btn-break-close">Close Lab &times;</button>
      </div>
      <div class="break-lab-body">${body}</div>
    `;
  }

  function patchLiveSlider(id) {
    if (!el.breakPanel) return;
    if (id === "sim-compose-ms" || id === "sim-render-ms") {
      const budget = labState.hz === 120 ? 8.33 : 16.67;
      const totalMs = +(labState.composeMs + labState.renderMs + (labState.saveLayerBug ? 6.4 : 1.1)).toFixed(2);
      const jank = totalMs > budget;
      const pct = Math.min(100, Math.round((totalMs / (budget * 1.4)) * 100));
      const cVal = el.breakPanel.querySelector('[data-live="compose-val"]');
      const rVal = el.breakPanel.querySelector('[data-live="render-val"]');
      const badge = el.breakPanel.querySelector('[data-live="flame-badge"]');
      const fill = el.breakPanel.querySelector('[data-live="flame-fill"]');
      const verd = el.breakPanel.querySelector('[data-live="flame-verdict"]');
      if (cVal) cVal.textContent = `${labState.composeMs.toFixed(1)} ms`;
      if (rVal) rVal.textContent = `${labState.renderMs.toFixed(1)} ms`;
      if (badge) { badge.textContent = jank ? "JANK!! MISSED VSYNC" : `LOCKED ${labState.hz} FPS`; badge.className = `sim-status ${jank ? "sim-status-crit" : "sim-status-ok"}`; }
      if (fill) { fill.style.width = `${pct}%`; fill.classList.toggle("is-crit", jank); }
      if (verd) {
        verd.className = `sim-callout ${jank ? "sim-status-crit" : "sim-status-ok"}`;
        verd.innerHTML = `<strong>TOTAL FRAME: ${totalMs} ms / ${budget} ms budget</strong> — ${jank ? "FrameTimeline RED (App Deadline Missed)! Next VSync repeats previous frame & risks BufferStuffing. Defer Compose state reads & remove saveLayer()!" : "FrameTimeline GREEN! GPU signals sync_file fence with " + (budget - totalMs).toFixed(2) + " ms headroom."}`;
      }
    } else if (id === "sim-eager-prov") {
      const providerMs = labState.eagerProviders * 95;
      const artMs = labState.baselineProfile ? 55 : 245;
      const ioMs = labState.r8StartupDex ? 40 : 135;
      const ttid = 45 + providerMs + artMs + ioMs + 115;
      const fast = ttid <= 420;
      const cls = fast ? "sim-status-ok" : ttid <= 750 ? "sim-status-warn" : "sim-status-crit";
      const pVal = el.breakPanel.querySelector('[data-live="prov-val"]');
      const badge = el.breakPanel.querySelector('[data-live="startup-badge"]');
      const verd = el.breakPanel.querySelector('[data-live="startup-verdict"]');
      if (pVal) pVal.textContent = `${labState.eagerProviders} providers (+${providerMs} ms)`;
      if (badge) { badge.textContent = `TTID: ${ttid} ms`; badge.className = `sim-status ${cls}`; }
      if (verd) {
        verd.className = `sim-callout ${cls}`;
        verd.innerHTML = `<strong>BREAKDOWN:</strong> Zygote 45ms + Providers ${providerMs}ms + ART ${artMs}ms + DEX I/O ${ioMs}ms + First Draw 115ms = <strong>${ttid} ms</strong>. ${fast ? "Best-in-class < 420 ms launch!" : "Remove eager providers via Jetpack App Startup and ship a Baseline Profile to get under 400 ms!"}`;
      }
    } else if (id === "sim-watts") {
      const effectiveW = labState.thermalListener ? Math.min(labState.sustainedWatts, 3.8) : labState.sustainedWatts;
      const skinC = +(31 + effectiveW * 2.55).toFixed(1);
      const cliff = !labState.thermalListener && labState.sustainedWatts > 4.6;
      const fps = cliff ? 22 : labState.thermalListener && labState.sustainedWatts > 4.6 ? 60 : 120;
      const cls = cliff ? "sim-status-crit" : skinC > 41 ? "sim-status-warn" : "sim-status-ok";
      const wVal = el.breakPanel.querySelector('[data-live="watts-val"]');
      const badge = el.breakPanel.querySelector('[data-live="therm-badge"]');
      const verd = el.breakPanel.querySelector('[data-live="therm-verdict"]');
      if (wVal) wVal.textContent = `${labState.sustainedWatts.toFixed(1)} W`;
      if (badge) { badge.textContent = `${skinC} C · ${fps} FPS`; badge.className = `sim-status ${cls}`; }
      if (verd) {
        verd.className = `sim-callout ${cls}`;
        verd.innerHTML = `<strong>MINUTE-5 STATUS:</strong> ${cliff ? "THERMAL_STATUS_CRITICAL!! Skin temp hit " + skinC + " C — kernel hard-capped CPU/GPU OPPs and FPS collapsed to 22 fps!" : "Skin temp stabilized at " + skinC + " C — sustained " + fps + " fps with zero thermal cliff!"}`;
      }
    }
  }

  function sync3DToSim(sim) {
    const map = {
      flame: { modeIdx: 2, stackFocus: "layer-hal", selectedId: "perf-nat-render", sfx: "120HZ!!" },
      startup: { modeIdx: 2, stackFocus: "layer-apps", selectedId: "perf-app-startup", sfx: "TTID!!" },
      battery: { modeIdx: 2, stackFocus: "layer-framework", selectedId: "perf-fw-doze", sfx: "DOZE!!" },
      thermal: { modeIdx: 2, stackFocus: "layer-hw", selectedId: "perf-hw-thermal", sfx: "THERMAL!!" }
    };
    if (map[sim]) API.choreograph(map[sim]);
  }

  function buildCheatsheetMarkdown() {
    return [
      "# Android: Under the Hood — Vol. 03 Performance & Perfetto Cheat-Sheet",
      "",
      "## 1. Key Performance & Power Budgets (Android 14-16)",
      "- **120 Hz Frame Budget:** 8.33 ms / frame (16.67 ms at 60 Hz) across UI + RenderThread + GPU + SurfaceFlinger.",
      "- **Cold-Start Target:** < 400 ms TTID via Baseline Profiles (`speed-profile`), R8 DEX Startup Layout, and lazy Jetpack App Startup.",
      "- **Sustained Thermal Envelope:** ~3.5-4.5 W (~42 C skin cap); adapt at `THERMAL_STATUS_MODERATE`/`SEVERE` via `getThermalHeadroom()`.",
      "- **Overnight Idle Battery:** < 0.4%/hr via cgroup v2 Cached Freezer (0% CPU), WorkManager batching, and Suspend-to-RAM (~15 mW).",
      "",
      "## 2. Top 10 Perfetto & ADB Diagnostic Commands",
      "1. `adb shell am start-activity -W -S <pkg>/<act>` — Measure Cold-Start TTID",
      "2. `adb shell dumpsys package dexopt | grep -A4 <pkg>` — Verify `speed-profile` vs `verify`",
      "3. `adb shell dumpsys gfxinfo <pkg> framestats` — Frame percentiles & jank counts",
      "4. `adb shell perfetto -o /data/misc/perfetto-traces/t.pftrace -t 10s sched freq idle am wm gfx view binder_driver`",
      "5. `adb shell dumpsys power | grep -A10 'Wake Locks'` — Catch leaked WakeLocks",
      "6. `adb shell dumpsys deviceidle force-idle` — Force Deep Doze testing",
      "7. `adb shell dumpsys thermalservice` & `cmd thermalservice override-status 3` — Thermal QA",
      "8. `adb shell dumpsys powerstats` — Hardware ODPM milliwatt power rails",
      "9. `adb shell cat /proc/pressure/memory` — Linux PSI memory reclaim pressure",
      "10. `adb shell getconf PAGESIZE && adb shell dmabuf_dump` — 16 KB page & DMA-BUF check"
    ].join("\n");
  }

  function renderCheatsheetBody() {
    if (!el.csBody) return;
    el.csBody.innerHTML = `
      <div class="cs-grid">
        <div class="cs-card">
          <h3>1. 5-Deck Performance Architecture</h3>
          <ul>
            <li><strong>05 App Perf:</strong> Cold-Start TTID/TTFD, Compose Strong Skipping, R8 Startup DEX, Android Vitals &amp; Macrobenchmark.</li>
            <li><strong>04 Framework:</strong> Choreographer FrameTimeline, Doze &amp; Standby Buckets, Cached Apps Freezer (0% CPU), ADPF &amp; WorkManager.</li>
            <li><strong>03 Render &amp; ART:</strong> HWUI RenderThread (Skia/Vulkan), ART Baseline Profiles (<code>speed-profile</code>), CMC GC, SurfaceFlinger &amp; PowerHAL.</li>
            <li><strong>02 Kernel EAS:</strong> Energy-Aware Scheduling + <code>uclamp</code>, <code>perfetto/ftrace</code>, PSI + ZRAM, F2FS, Suspend-to-RAM.</li>
            <li><strong>01 Perf Silicon:</strong> DVFS OPPs &amp; ThermalHAL, Tiled Mobile GPU (TBDR), ODPM Hardware Power Rails, 16 KB TLB &amp; LPDDR5X.</li>
          </ul>
        </div>
        <div class="cs-card">
          <h3>2. Top Performance Diagnostic Commands</h3>
          <div class="cs-cmd-list">
            <code>adb shell am start-activity -W -S &lt;pkg&gt;/&lt;act&gt;</code>
            <code>adb shell dumpsys package dexopt | grep -A4 &lt;pkg&gt;</code>
            <code>adb shell dumpsys gfxinfo &lt;pkg&gt; framestats</code>
            <code>adb shell dumpsys power | grep -A10 "Wake Locks"</code>
            <code>adb shell dumpsys thermalservice</code>
            <code>adb shell dumpsys powerstats</code>
            <code>adb shell cat /proc/pressure/memory</code>
            <code>adb shell getconf PAGESIZE &amp;&amp; adb shell dmabuf_dump</code>
          </div>
        </div>
      </div>
    `;
  }

  if (el.btnStory) {
    el.btnStory.addEventListener("click", () => {
      const opening = !labState.storyOpen;
      closeOtherPanels("story");
      labState.storyOpen = opening;
      if (opening) applyStoryScene(labState.storyIdx);
      else renderStoryBar();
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
        applyStoryScene(labState.storyIdx - 1);
        return;
      }
      if (e.target.closest("#btn-story-next")) {
        if (labState.storyIdx >= STORY_SCENES.length - 1) {
          labState.storyOpen = false;
          renderStoryBar();
        } else {
          applyStoryScene(labState.storyIdx + 1);
        }
        return;
      }
      const dot = e.target.closest("[data-story-jump]");
      if (dot) applyStoryScene(Number(dot.getAttribute("data-story-jump")));
    });
  }

  if (el.btnBreakLab) {
    el.btnBreakLab.addEventListener("click", () => {
      const opening = !labState.breakOpen;
      closeOtherPanels("break");
      labState.breakOpen = opening;
      if (opening) sync3DToSim(labState.activeSim);
      renderBreakLab();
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
        sync3DToSim(labState.activeSim);
        renderBreakLab();
        return;
      }
      const hzBtn = e.target.closest("[data-hz]");
      if (hzBtn) {
        labState.hz = Number(hzBtn.getAttribute("data-hz"));
        renderBreakLab();
        return;
      }
      const tog = e.target.closest("[data-perf-toggle]");
      if (tog) {
        const key = tog.getAttribute("data-perf-toggle");
        labState[key] = !labState[key];
        renderBreakLab();
      }
    });

    el.breakPanel.addEventListener("input", (e) => {
      const id = e.target && e.target.id;
      if (id === "sim-compose-ms") labState.composeMs = Number(e.target.value);
      else if (id === "sim-render-ms") labState.renderMs = Number(e.target.value);
      else if (id === "sim-eager-prov") labState.eagerProviders = Number(e.target.value);
      else if (id === "sim-watts") labState.sustainedWatts = Number(e.target.value);
      else return;
      patchLiveSlider(id);
    });
  }

  if (el.btnCheatsheet && el.csBackdrop) {
    el.btnCheatsheet.addEventListener("click", () => {
      renderCheatsheetBody();
      el.csBackdrop.hidden = false;
    });
  }
  if (el.csClose && el.csBackdrop) {
    el.csClose.addEventListener("click", () => { el.csBackdrop.hidden = true; });
    el.csBackdrop.addEventListener("click", (e) => {
      if (e.target === el.csBackdrop) el.csBackdrop.hidden = true;
    });
  }
  if (el.csPrint) el.csPrint.addEventListener("click", () => window.print());
  if (el.csCopyMd) {
    el.csCopyMd.addEventListener("click", () => {
      API.copyToClipboard(buildCheatsheetMarkdown()).then((ok) => {
        if (ok) {
          if (!el.csCopyMd.dataset.origLabel) el.csCopyMd.dataset.origLabel = el.csCopyMd.textContent;
          el.csCopyMd.textContent = "Copied!";
          clearTimeout(el.csCopyMd._t);
          el.csCopyMd._t = setTimeout(() => { el.csCopyMd.textContent = el.csCopyMd.dataset.origLabel; }, 1400);
        }
      });
    });
  }
  if (el.csDownloadMd) {
    el.csDownloadMd.addEventListener("click", () => {
      const blob = new Blob([buildCheatsheetMarkdown()], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "android-under-the-hood-vol3-perf-cheatsheet.md";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      if (!el.csDownloadMd.dataset.origLabel) el.csDownloadMd.dataset.origLabel = el.csDownloadMd.textContent;
      el.csDownloadMd.textContent = "Downloaded!";
      clearTimeout(el.csDownloadMd._t);
      el.csDownloadMd._t = setTimeout(() => { el.csDownloadMd.textContent = el.csDownloadMd.dataset.origLabel; }, 1400);
    });
  }

  let resetArmed = false;
  let resetTimer = null;
  if (el.btnResetProgress) {
    el.btnResetProgress.addEventListener("click", () => {
      if (!resetArmed) {
        resetArmed = true;
        el.btnResetProgress.textContent = "Click Again to Confirm Reset";
        resetTimer = setTimeout(() => {
          resetArmed = false;
          el.btnResetProgress.textContent = "Reset Saved Progress";
        }, 4000);
        return;
      }
      clearTimeout(resetTimer);
      resetArmed = false;
      el.btnResetProgress.textContent = "Reset Saved Progress";
      API.resetProgress();
      try {
        window.localStorage.removeItem(STORY_STORAGE_KEY);
        window.localStorage.removeItem("android_uth_arena_vol3_v1");
      } catch (_) { /* ignore */ }
      if (el.modalProgressMeta) el.modalProgressMeta.textContent = "Vol. 03 Saved locally: 1/48 profiled";
    });
  }
})();
