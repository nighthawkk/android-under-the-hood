/* ==========================================================================
   Android: Under the Hood — Interactive 3D Engine, Zoom & Dual-Theme Art
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ANDROID_MANGA_DATA;
  if (!DATA) return;

  // Build master lookup, discovery totals, and full-text encyclopedia search index
  const ITEMS_BY_ID = new Map();
  const DISCOVERABLE_IDS = new Set();
  const SEARCH_INDEX = [];
  const MODE_DISCOVERABLES = {
    device: [],
    hardware: [],
    stack: [],
    tracer: []
  };

  function registerSearchItem(entry) {
    const aospPaths = Array.isArray(entry.aospPaths) ? entry.aospPaths : [];
    const adbCommands = Array.isArray(entry.adbCommands) ? entry.adbCommands : [];
    const specs = Array.isArray(entry.specs) ? entry.specs : [];
    const flow = Array.isArray(entry.flow) ? entry.flow : [];
    const terms = Array.isArray(entry.terms) ? entry.terms : [];

    const haystack = [
      entry.id,
      entry.name,
      entry.shortLabel,
      entry.badge,
      entry.categoryLabel,
      entry.narrator,
      entry.cloud,
      entry.internals,
      entry.proTip,
      ...specs,
      ...flow,
      ...terms,
      ...aospPaths,
      ...adbCommands.map((c) => `${c.cmd || ""} ${c.note || ""}`)
    ].filter(Boolean).join(" ").toLowerCase();

    SEARCH_INDEX.push({
      kind: "item",
      id: entry.id,
      title: entry.name,
      subtitle: entry.narrator || entry.badge || "",
      categoryLabel: entry.categoryLabel,
      modeIndex: entry.modeIndex,
      focusId: entry.focusId || "all",
      aospPaths,
      adbCommands,
      haystack
    });
  }

  (DATA.deviceParts || []).forEach((p) => {
    const enriched = {
      ...p,
      modeIndex: 0,
      modeId: "device",
      categoryLabel: "Ch.00 · 3D Phone",
      focusId: "all"
    };
    ITEMS_BY_ID.set(p.id, enriched);
    DISCOVERABLE_IDS.add(p.id);
    MODE_DISCOVERABLES.device.push(p.id);
    registerSearchItem(enriched);
  });

  (DATA.hardwareParts || []).forEach((p) => {
    const focusId = p.slabId || p.id;
    const enriched = {
      ...p,
      modeIndex: 1,
      modeId: "hardware",
      categoryLabel: "Ch.01 · Hardware 3D",
      focusId
    };
    ITEMS_BY_ID.set(p.id, enriched);
    DISCOVERABLE_IDS.add(p.id);
    MODE_DISCOVERABLES.hardware.push(p.id);
    registerSearchItem(enriched);
  });

  (DATA.stackDecks || []).forEach((deck) => {
    (deck.modules || []).forEach((m) => {
      const enriched = {
        ...m,
        deckId: deck.id,
        modeIndex: 2,
        modeId: "stack",
        categoryLabel: `Ch.02 · ${deck.shortName}`,
        focusId: deck.id
      };
      ITEMS_BY_ID.set(m.id, enriched);
      DISCOVERABLE_IDS.add(m.id);
      MODE_DISCOVERABLES.stack.push(m.id);
      registerSearchItem(enriched);
    });
    if (Array.isArray(deck.bootSteps)) {
      deck.bootSteps.forEach((b) => {
        const enriched = {
          ...b,
          deckId: deck.id,
          isBootStep: true,
          modeIndex: 2,
          modeId: "stack",
          categoryLabel: "Ch.02 · Boot Relay",
          focusId: deck.id
        };
        ITEMS_BY_ID.set(b.id, enriched);
        DISCOVERABLE_IDS.add(b.id);
        MODE_DISCOVERABLES.stack.push(b.id);
        registerSearchItem(enriched);
      });
    }
  });

  (DATA.traces || []).forEach((t) => {
    const stepPaths = (t.steps || []).map((s) => s.aospPath).filter(Boolean);
    const adbCommands = t.adbCmd ? [{ cmd: t.adbCmd, note: t.summary || t.title }] : [];
    const haystack = [
      t.id,
      t.title,
      t.budget,
      t.summary,
      t.adbCmd,
      ...(t.steps || []).map((s) => `${s.layerName || ""} ${s.actor || ""} ${s.sfx || ""} ${s.cloudText || ""} ${s.techNote || ""} ${s.aospPath || ""}`)
    ].filter(Boolean).join(" ").toLowerCase();

    SEARCH_INDEX.push({
      kind: "trace",
      id: t.id,
      title: `Trace: ${t.title}`,
      subtitle: t.summary || "",
      categoryLabel: "Ch.03 · Signal Trace",
      modeIndex: 3,
      focusId: "all",
      aospPaths: stepPaths,
      adbCommands,
      haystack
    });
  });

  const DEFAULT_CAMERAS = {
    device: { rotX: 7, rotY: -22, rotZ: 0, zoom: 1.0 },
    hardware: { rotX: 15, rotY: -40, rotZ: 0, zoom: 0.88 },
    stack: { rotX: 54, rotY: 0, rotZ: -26, zoom: 0.76 },
    tracer: { rotX: 54, rotY: 0, rotZ: -24, zoom: 0.76 }
  };

  const DECK_THEME = {
    "layer-apps": {
      toneClass: "deck-tone-apps",
      rim: "#262626",
      hdrBg: "#0D0D0D",
      hdrInk: "#FFFFFF",
      badgeBg: "#FFFFFF",
      badgeInk: "#0D0D0D",
      tabBg: "#FFFFFF",
      tabInk: "#0D0D0D",
      tab: "05 APPS",
      wingL: "APK Package",
      wingR: "Runtime Sandbox"
    },
    "layer-framework": {
      toneClass: "deck-tone-framework",
      rim: "#3F3F46",
      hdrBg: "#FFFFFF",
      hdrInk: "#0D0D0D",
      badgeBg: "#0D0D0D",
      badgeInk: "#FFFFFF",
      tabBg: "#0D0D0D",
      tabInk: "#FFFFFF",
      tab: "04 FRAME",
      wingL: "Row 1: system_server",
      wingR: "Row 2: App Toolkit"
    },
    "layer-hal": {
      toneClass: "deck-tone-hal",
      rim: "#18181B",
      hdrBg: "#0D0D0D",
      hdrInk: "#FFFFFF",
      badgeBg: "var(--spot)",
      badgeInk: "#FFFFFF",
      tabBg: "#FFFFFF",
      tabInk: "#0D0D0D",
      tab: "03 HAL/ART",
      wingL: "HAL & Native C/C++",
      wingR: "ART & Zygote VM"
    },
    "layer-kernel": {
      toneClass: "deck-tone-kernel",
      rim: "#27272A",
      hdrBg: "#FFFFFF",
      hdrInk: "#0D0D0D",
      badgeBg: "#0D0D0D",
      badgeInk: "#FFFFFF",
      tabBg: "#0D0D0D",
      tabInk: "#FFFFFF",
      tab: "02 KERNEL",
      wingL: "IPC & Drivers",
      wingR: "Security & Power"
    },
    "layer-hw": {
      toneClass: "deck-tone-hw",
      rim: "#0D0D0D",
      hdrBg: "#0D0D0D",
      hdrInk: "#FFFFFF",
      badgeBg: "#FFFFFF",
      badgeInk: "#0D0D0D",
      tabBg: "#FFFFFF",
      tabInk: "#0D0D0D",
      tab: "01 SILICON",
      wingL: "Compute & Memory",
      wingR: "I/O & Radios"
    }
  };

  const DECK_THEME_COLOR = {
    "layer-apps": {
      toneClass: "deck-tone-apps",
      frontBg: "#E7FAF7",
      rim: "#0F766E",
      hdrBg: "#14B8A6",
      hdrInk: "#FFFFFF",
      badgeBg: "#FFFFFF",
      badgeInk: "#0F766E",
      tabBg: "#14B8A6",
      tabInk: "#FFFFFF",
      chipSide: "#5EEAD4",
      chipSideDark: "#0F766E",
      tab: "05 APPS",
      wingL: "APK Package",
      wingR: "Runtime Sandbox"
    },
    "layer-framework": {
      toneClass: "deck-tone-framework",
      frontBg: "#EBF3FF",
      rim: "#1D4ED8",
      hdrBg: "#3B82F6",
      hdrInk: "#FFFFFF",
      badgeBg: "#FFFFFF",
      badgeInk: "#1D4ED8",
      tabBg: "#3B82F6",
      tabInk: "#FFFFFF",
      chipSide: "#93C5FD",
      chipSideDark: "#1D4ED8",
      tab: "04 FRAME",
      wingL: "Row 1: system_server",
      wingR: "Row 2: App Toolkit"
    },
    "layer-hal": {
      toneClass: "deck-tone-hal",
      frontBg: "#FFF0F1",
      rim: "#BE123C",
      hdrBg: "#FF595E",
      hdrInk: "#FFFFFF",
      badgeBg: "#FFFFFF",
      badgeInk: "#BE123C",
      tabBg: "#FF595E",
      tabInk: "#FFFFFF",
      chipSide: "#FDA4AF",
      chipSideDark: "#BE123C",
      tab: "03 HAL/ART",
      wingL: "HAL & Native C/C++",
      wingR: "ART & Zygote VM"
    },
    "layer-kernel": {
      toneClass: "deck-tone-kernel",
      frontBg: "#FFF6E5",
      rim: "#C2410C",
      hdrBg: "#FF9F1C",
      hdrInk: "#141414",
      badgeBg: "#141414",
      badgeInk: "#FFE14D",
      tabBg: "#FF9F1C",
      tabInk: "#141414",
      chipSide: "#FCD34D",
      chipSideDark: "#C2410C",
      tab: "02 KERNEL",
      wingL: "IPC & Drivers",
      wingR: "Security & Power"
    },
    "layer-hw": {
      toneClass: "deck-tone-hw",
      frontBg: "#EAF7FF",
      rim: "#0369A1",
      hdrBg: "#38BDF8",
      hdrInk: "#141414",
      badgeBg: "#141414",
      badgeInk: "#FFFFFF",
      tabBg: "#38BDF8",
      tabInk: "#141414",
      chipSide: "#7DD3FC",
      chipSideDark: "#0369A1",
      tab: "01 SILICON",
      wingL: "Compute & Memory",
      wingR: "I/O & Radios"
    }
  };

  const DECK_Z_MAP = {
    "layer-apps": 220,
    "layer-framework": 110,
    "layer-hal": 0,
    "layer-kernel": -110,
    "layer-hw": -220
  };

  const VOL = DATA.volumeConfig || {};
  const STORAGE_KEY = VOL.storageKey || "android_manga_3d_progress_v1";

  function loadPersistedState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  const saved = loadPersistedState();
  const initialDiscovered = new Set([DATA.modes[0].defaultPartId]);
  if (saved && Array.isArray(saved.discovered)) {
    saved.discovered.forEach((id) => {
      if (DISCOVERABLE_IDS.has(id)) initialDiscovered.add(id);
    });
  }

  const state = {
    modeIndex: 0,
    selectedId: DATA.modes[0].defaultPartId,
    discovered: initialDiscovered,
    explodePct: 100,
    showCallouts: saved && typeof saved.showCallouts === "boolean" ? saved.showCallouts : true,
    pureBw: saved && typeof saved.pureBw === "boolean" ? saved.pureBw : false,
    visualTheme: saved && saved.visualTheme === "color" ? "color" : "manga",
    hwFocus: "all",
    stackFocus: "all",
    cam: { ...DEFAULT_CAMERAS.device },
    camPreset: "iso",
    autoOrbit: false,
    autoOrbitRaf: null,
    calloutRaf: null,
    traceId: (DATA.traces && DATA.traces[0] && DATA.traces[0].id) || "tap-app",
    traceStep: 0,
    traceTimer: null,
    inspectorTab: "internals",
    quizAnswers: (saved && saved.quizAnswers && typeof saved.quizAnswers === "object") ? { ...saved.quizAnswers } : {},
    quizActiveIdx: {},
    searchQuery: ""
  };

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        discovered: [...state.discovered],
        quizAnswers: state.quizAnswers,
        pureBw: state.pureBw,
        visualTheme: state.visualTheme,
        showCallouts: state.showCallouts
      }));
    } catch (_) {
      /* ignore storage restrictions in sandboxed frames */
    }
  }

  const el = {
    root: document.getElementById("manga-root"),
    brandKicker: document.getElementById("brand-kicker"),
    brandTitleBadge: document.getElementById("brand-title-badge"),
    modeNav: document.getElementById("mode-nav"),
    stageDepthTag: document.getElementById("stage-depth-tag"),
    stageTitle: document.getElementById("stage-title"),
    pageFolio: document.getElementById("page-folio"),
    viewportArcStamp: document.getElementById("viewport-arc-stamp"),
    stageNarratorText: document.getElementById("stage-narrator-text"),
    controlsBar: document.getElementById("controls-3d-bar"),
    viewport: document.getElementById("viewport-3d"),
    sceneRig: document.getElementById("scene-rig"),
    calloutOverlay: document.getElementById("callout-overlay"),
    calloutSvg: document.getElementById("callout-svg"),
    calloutClouds: document.getElementById("callout-clouds"),
    mobileCalloutPill: document.getElementById("mobile-callout-pill"),
    hudZoomOut: document.getElementById("hud-zoom-out"),
    hudZoomIn: document.getElementById("hud-zoom-in"),
    hudZoomPct: document.getElementById("hud-zoom-pct"),
    hudZoomReset: document.getElementById("hud-zoom-reset"),
    sfxLayer: document.getElementById("sfx-layer"),
    bootStrip: document.getElementById("boot-relay-strip"),
    stageHint: document.getElementById("stage-hint"),
    btnPrevMode: document.getElementById("btn-prev-mode"),
    btnPrimaryCta: document.getElementById("btn-primary-cta"),
    btnReassemble: document.getElementById("btn-reassemble"),
    btnStackMap: document.getElementById("btn-stack-map"),
    btnThemeStyle: document.getElementById("btn-theme-style"),
    btnInkMode: document.getElementById("btn-ink-mode"),
    discoveryValue: document.getElementById("discovery-value"),
    rankValue: document.getElementById("rank-value"),
    inspectorPanel: document.getElementById("inspector-panel"),
    inspectorBadge: document.getElementById("inspector-badge"),
    inspectorStatus: document.getElementById("inspector-status"),
    inspectorTitle: document.getElementById("inspector-title"),
    inspectorNarrator: document.getElementById("inspector-narrator"),
    cloudKicker: document.getElementById("cloud-kicker"),
    inspectorCloud: document.getElementById("inspector-cloud"),
    inspectorTabs: document.getElementById("inspector-tabs"),
    tabQuizLabel: document.getElementById("tab-quiz-label"),
    tabPanelInternals: document.getElementById("tab-panel-internals"),
    tabPanelLab: document.getElementById("tab-panel-lab"),
    tabPanelQuiz: document.getElementById("tab-panel-quiz"),
    traceInspectorStrip: document.getElementById("trace-inspector-strip"),
    inspectorInternals: document.getElementById("inspector-internals"),
    specsSection: document.getElementById("specs-section"),
    inspectorSpecs: document.getElementById("inspector-specs"),
    flowSection: document.getElementById("flow-section"),
    inspectorFlow: document.getElementById("inspector-flow"),
    termsSection: document.getElementById("terms-section"),
    inspectorTerms: document.getElementById("inspector-terms"),
    inspectorProtip: document.getElementById("inspector-protip"),
    inspectorAospPaths: document.getElementById("inspector-aosp-paths"),
    inspectorAdbCommands: document.getElementById("inspector-adb-commands"),
    quizBox: document.getElementById("quiz-box"),
    modalBackdrop: document.getElementById("stack-modal-backdrop"),
    modalClose: document.getElementById("btn-close-modal"),
    indexSearchInput: document.getElementById("index-search-input"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    modalSearchMeta: document.getElementById("modal-search-meta"),
    stackCutawayList: document.getElementById("stack-cutaway-list")
  };

  /* ---------- Utility Helpers ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return esc(str)
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function truncateWords(str, maxLen) {
    const clean = String(str == null ? "" : str).replace(/`/g, "").replace(/\*\*([^*]+)\*\*/g, "$1");
    if (clean.length <= maxLen) return clean;
    const trimmed = clean.slice(0, maxLen).replace(/\s+\S*$/, "");
    return (trimmed || clean.slice(0, maxLen)) + "...";
  }

  function getCurrentMode() {
    return DATA.modes[state.modeIndex] || DATA.modes[0];
  }

  function getCurrentTrace() {
    return (DATA.traces || []).find((t) => t.id === state.traceId) || DATA.traces[0];
  }

  function getChapterQuizList(modeId) {
    const raw = DATA.quizzes && DATA.quizzes[modeId];
    if (!raw) return [];
    return Array.isArray(raw) ? raw : [raw];
  }

  function getChapterQuizStats(modeId) {
    const list = getChapterQuizList(modeId);
    let solved = 0;
    list.forEach((_, idx) => {
      const ans = state.quizAnswers[`${modeId}:${idx}`];
      if (ans && ans.isCorrect) solved += 1;
    });
    return { solved, total: list.length };
  }

  function getRankTitle() {
    const ratio = DISCOVERABLE_IDS.size ? state.discovered.size / DISCOVERABLE_IDS.size : 0;
    let rank = (DATA.ranks && DATA.ranks[0] && DATA.ranks[0].title) || "NOVICE";
    (DATA.ranks || []).forEach((r) => {
      if (ratio >= r.minRatio) rank = r.title;
    });
    return rank;
  }

  async function copyToClipboard(text, btnEl) {
    if (!text) return;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (_) {
        ok = false;
      }
    }
    if (btnEl) {
      const orig = btnEl.getAttribute("data-orig-label") || btnEl.textContent;
      btnEl.setAttribute("data-orig-label", orig);
      btnEl.textContent = ok ? "Copied!" : "Failed";
      btnEl.classList.add("is-copied");
      clearTimeout(btnEl._copyTimer);
      btnEl._copyTimer = setTimeout(() => {
        btnEl.textContent = orig;
        btnEl.classList.remove("is-copied");
      }, 1500);
    }
  }

  function triggerSfx(text) {
    if (!text) return;
    el.sfxLayer.innerHTML = "";
    const burst = document.createElement("div");
    burst.className = "sfx-burst";
    burst.textContent = text;
    el.sfxLayer.appendChild(burst);
    setTimeout(() => {
      if (burst.parentNode === el.sfxLayer) {
        el.sfxLayer.removeChild(burst);
      }
    }, 780);
  }

  function stopTraceAutoPlay() {
    if (state.traceTimer) {
      clearInterval(state.traceTimer);
      state.traceTimer = null;
    }
  }

  function stopAutoOrbit() {
    state.autoOrbit = false;
    el.viewport.classList.remove("is-auto-orbit");
    if (state.autoOrbitRaf) {
      cancelAnimationFrame(state.autoOrbitRaf);
      state.autoOrbitRaf = null;
    }
  }

  function clampZoom(z) {
    return Math.max(0.5, Math.min(1.8, Number(z.toFixed(2))));
  }

  function syncZoomUI() {
    const pct = Math.round(state.cam.zoom * 100);
    if (el.hudZoomPct) el.hudZoomPct.textContent = `${pct}%`;
    const slider = document.getElementById("zoom-slider");
    const valSpan = document.getElementById("zoom-val");
    if (slider) slider.value = String(pct);
    if (valSpan) valSpan.textContent = `${pct}%`;
  }

  function applyCameraTransform() {
    const { rotX, rotY, rotZ, zoom } = state.cam;
    el.sceneRig.style.transform = `scale3d(${zoom}, ${zoom}, ${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;
    syncZoomUI();
  }

  function setZoom(nextZoom, immediate = false) {
    state.cam.zoom = clampZoom(nextZoom);
    if (immediate) {
      el.viewport.classList.add("is-zooming");
      applyCameraTransform();
      syncCalloutsOnce();
      clearTimeout(setZoom._t);
      setZoom._t = setTimeout(() => el.viewport.classList.remove("is-zooming"), 120);
    } else {
      applyCameraTransform();
      animateCalloutSync(540);
    }
  }

  function resetCurrentCamera() {
    stopAutoOrbit();
    state.camPreset = "iso";
    const modeId = getCurrentMode().id;
    if (modeId === "hardware" && state.hwFocus !== "all") {
      state.cam = state.hwFocus === "hw-pcb"
        ? { rotX: 9, rotY: -16, rotZ: 0, zoom: 1.08 }
        : { rotX: 11, rotY: -20, rotZ: 0, zoom: 1.04 };
    } else if (modeId === "stack" && state.stackFocus !== "all") {
      state.cam = { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 };
    } else {
      state.cam = { ...DEFAULT_CAMERAS[modeId] };
    }
    applyCameraTransform();
    renderControlsBar();
    animateCalloutSync(560);
  }

  function startAutoOrbitLoop() {
    if (state.autoOrbitRaf) cancelAnimationFrame(state.autoOrbitRaf);
    let lastTs = performance.now();
    function tick(now) {
      if (!state.autoOrbit) return;
      const dt = Math.min(48, now - lastTs);
      lastTs = now;
      const modeId = getCurrentMode().id;
      if (modeId === "stack" || modeId === "tracer") {
        state.cam.rotZ += dt * 0.018;
      } else {
        state.cam.rotY += dt * 0.022;
      }
      applyCameraTransform();
      syncCalloutsOnce();
      state.autoOrbitRaf = requestAnimationFrame(tick);
    }
    state.autoOrbitRaf = requestAnimationFrame(tick);
  }

  /* ---------- Sumi-Ink (Manga) & Vibrant Comic (Color 3D) SVG Mini Icons ---------- */
  function getMangaModuleIcon(id, iconKey) {
    const isColor = state.visualTheme === "color";
    const stroke = 'stroke="#0D0D0D" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
    const spot = isColor ? "#FF595E" : "var(--spot)";
    const tone = isColor ? "#FFE14D" : "#DCD8CE";
    const cDark = isColor ? "#1E293B" : "#0D0D0D";
    const cTeal = isColor ? "#14B8A6" : "#0D0D0D";
    const cBlue = isColor ? "#3B82F6" : "#0D0D0D";
    const cGreen = isColor ? "#3DDC84" : "#0D0D0D";
    const cAmber = isColor ? "#FF9F1C" : "#DCD8CE";
    const cCyan = isColor ? "#38BDF8" : "#FFFFFF";
    const map = {
      "app-manifest": `<rect x="4" y="2" width="14" height="18" rx="1.5" fill="${isColor ? "#CCFBF1" : "#FFFFFF"}" ${stroke}/><line x1="7" y1="7" x2="15" y2="7" ${stroke}/><line x1="7" y1="11" x2="15" y2="11" ${stroke}/><circle cx="11" cy="15.5" r="2" fill="${spot}" ${stroke}/>`,
      "app-dex": `<rect x="3" y="4" width="16" height="14" rx="1.5" fill="${cDark}" ${stroke}/><polyline points="7,9 10,11 7,13" fill="none" stroke="${isColor ? "#3DDC84" : "#FFFFFF"}" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="13" x2="15" y2="13" stroke="${isColor ? "#FFE14D" : "#FFFFFF"}" stroke-width="2" stroke-linecap="round"/>`,
      "app-res": `<rect x="3" y="4" width="16" height="14" rx="1.5" fill="${cCyan}" ${stroke}/><circle cx="8" cy="9" r="1.8" fill="${tone}" ${stroke}/><polyline points="4,16 9,12 13,15 16,11 19,16" fill="${cGreen}" ${stroke}/>`,
      "app-components": `<rect x="3" y="3" width="7" height="7" fill="${cTeal}" ${stroke}/><rect x="12" y="3" width="7" height="7" fill="${isColor ? "#FFE14D" : "#FFFFFF"}" ${stroke}/><rect x="3" y="12" width="7" height="7" fill="${isColor ? "#38BDF8" : tone}" ${stroke}/><rect x="12" y="12" width="7" height="7" fill="${spot}" ${stroke}/>`,
      "app-sandbox": `<rect x="4" y="9" width="14" height="10" rx="1.5" fill="${cTeal}" ${stroke}/><path d="M7 9 V6 A4 4 0 0 1 15 6 V9" fill="none" ${stroke}/><circle cx="11" cy="14" r="1.8" fill="#FFFFFF"/>`,
      "fw-ams": `<rect x="3" y="12" width="16" height="6" fill="${cBlue}" ${stroke}/><rect x="5" y="7" width="12" height="5" fill="${isColor ? "#93C5FD" : "#FFFFFF"}" ${stroke}/><rect x="7" y="3" width="8" height="4" fill="${tone}" ${stroke}/>`,
      "fw-wms": `<rect x="3" y="3" width="12" height="10" fill="${isColor ? "#93C5FD" : tone}" ${stroke}/><rect x="7" y="8" width="12" height="10" fill="#FFFFFF" ${stroke}/><line x1="7" y1="11" x2="19" y2="11" ${stroke}/>`,
      "fw-pms": `<polygon points="11,2 19,6 19,16 11,20 3,16 3,6" fill="${isColor ? "#FDE68A" : "#FFFFFF"}" ${stroke}/><polyline points="3,6 11,10 19,6" fill="${cAmber}" ${stroke}/><line x1="11" y1="10" x2="11" y2="20" ${stroke}/>`,
      "fw-ipc": `<rect x="3" y="5" width="16" height="12" fill="${isColor ? "#DBEAFE" : "#FFFFFF"}" ${stroke}/><polyline points="3,6 11,12 19,6" fill="none" ${stroke}/><circle cx="11" cy="12" r="1.8" fill="${spot}"/>`,
      "fw-looper": `<path d="M17 11 A6 6 0 1 1 15 6.5" fill="none" stroke="${isColor ? "#2563EB" : spot}" stroke-width="2.5" stroke-linecap="round"/><polygon points="16,3 18,8 13,7" fill="${spot}"/>`,
      "fw-views": `<rect x="3" y="3" width="16" height="16" fill="#FFFFFF" ${stroke}/><rect x="6" y="6" width="10" height="4" fill="${cBlue}"/><rect x="6" y="12" width="4" height="4" fill="${cGreen}" ${stroke}/><rect x="12" y="12" width="4" height="4" fill="${spot}" ${stroke}/>`,
      "hal-treble": `<rect x="3" y="7" width="6" height="8" fill="${cBlue}" ${stroke}/><rect x="13" y="7" width="6" height="8" fill="${cGreen}" ${stroke}/><line x1="9" y1="9.5" x2="13" y2="9.5" stroke="${spot}" stroke-width="2"/><line x1="9" y1="12.5" x2="13" y2="12.5" ${stroke}/>`,
      "hal-surfaceflinger": `<polygon points="11,3 19,7 11,11 3,7" fill="${cCyan}" ${stroke}/><polyline points="3,11 11,15 19,11" fill="none" stroke="${cBlue}" stroke-width="2"/><polyline points="3,15 11,19 19,15" fill="none" stroke="${spot}" stroke-width="2"/>`,
      "hal-native": `<circle cx="11" cy="11" r="6" fill="${spot}" ${stroke}/><circle cx="11" cy="11" r="2.4" fill="#FFFFFF"/>`,
      "art-runtime": `<polygon points="12,2 5,12 11,12 9,20 17,9 11,9" fill="${isColor ? "#FFE14D" : spot}" ${stroke}/>`,
      "art-zygote": `<circle cx="6" cy="11" r="3" fill="${cGreen}" ${stroke}/><circle cx="16" cy="6" r="2.5" fill="${cCyan}" ${stroke}/><circle cx="16" cy="16" r="2.5" fill="${spot}" ${stroke}/><path d="M9 11 L13.5 7 M9 11 L13.5 15" fill="none" ${stroke}/>`,
      "art-jni": `<path d="M3 15 Q11 6 19 15" fill="none" stroke="${spot}" stroke-width="2.4"/><line x1="3" y1="16" x2="19" y2="16" ${stroke}/><line x1="7" y1="11" x2="7" y2="16" ${stroke}/><line x1="15" y1="11" x2="15" y2="16" ${stroke}/>`,
      "kern-binder": `<path d="M3 14 C7 6, 15 16, 19 8" fill="none" stroke="${isColor ? "#FF9F1C" : spot}" stroke-width="3.6" stroke-linecap="round"/><path d="M3 14 C7 6, 15 16, 19 8" fill="none" ${stroke}/>`,
      "kern-sched": `<path d="M4 16 A7 7 0 0 1 18 16 Z" fill="${isColor ? "#FEF3C7" : "#FFFFFF"}" ${stroke}/><line x1="11" y1="15" x2="15" y2="9" stroke="${spot}" stroke-width="2.4" stroke-linecap="round"/>`,
      "kern-drivers": `<rect x="4" y="4" width="14" height="14" fill="${cAmber}" ${stroke}/><circle cx="11" cy="11" r="3.5" fill="${cDark}"/>`,
      "kern-selinux": `<path d="M11 2 L18 5 V11 C18 15.5 14.5 18.5 11 20 C7.5 18.5 4 15.5 4 11 V5 Z" fill="${isColor ? "#147D45" : "#0D0D0D"}" ${stroke}/><polyline points="8,11 10.3,13.5 14.5,8.5" fill="none" stroke="${isColor ? "#FFE14D" : "#FFFFFF"}" stroke-width="2" stroke-linecap="round"/>`,
      "kern-power": `<path d="M14 4 A7 7 0 1 0 18 15 A5.5 5.5 0 1 1 14 4 Z" fill="${isColor ? "#6366F1" : "#0D0D0D"}" ${stroke}/>`,
      "stack-hw-soc": `<rect x="5" y="5" width="12" height="12" fill="${cCyan}" ${stroke}/><rect x="8.5" y="8.5" width="5" height="5" fill="${isColor ? "#1E293B" : spot}"/><line x1="8" y1="2" x2="8" y2="5" ${stroke}/><line x1="14" y1="2" x2="14" y2="5" ${stroke}/><line x1="8" y1="17" x2="8" y2="20" ${stroke}/><line x1="14" y1="17" x2="14" y2="20" ${stroke}/>`,
      "stack-hw-mem": `<rect x="3" y="6" width="16" height="10" fill="${cGreen}" ${stroke}/><rect x="6" y="9" width="3.5" height="4" fill="${cDark}"/><rect x="12.5" y="9" width="3.5" height="4" fill="${cDark}"/>`,
      "stack-hw-io": `<rect x="6" y="2" width="10" height="18" rx="2" fill="${cCyan}" ${stroke}/><circle cx="11" cy="11" r="2.2" fill="${tone}" ${stroke}/>`,
      "stack-hw-comms": `<circle cx="11" cy="15" r="2" fill="${cBlue}"/><path d="M7 11.5 Q11 7.5 15 11.5" fill="none" stroke="${cTeal}" stroke-width="2" stroke-linecap="round"/><path d="M4.5 8.5 Q11 2.5 17.5 8.5" fill="none" stroke="${spot}" stroke-width="2.1" stroke-linecap="round"/>`,
      "sec-shield": `<path d="M11 2 L18 5 V11 C18 15.5 14.5 18.5 11 20 C7.5 18.5 4 15.5 4 11 V5 Z" fill="${spot}" ${stroke}/><circle cx="11" cy="10.5" r="2.6" fill="#FFFFFF" ${stroke}/>`,
      "sec-key": `<circle cx="8" cy="11" r="4" fill="${tone}" ${stroke}/><line x1="12" y1="11" x2="19" y2="11" ${stroke}/><line x1="16" y1="11" x2="16" y2="14.5" ${stroke}/><line x1="19" y1="11" x2="19" y2="14.5" ${stroke}/>`,
      "sec-bug": `<ellipse cx="11" cy="12" rx="4.5" ry="5.5" fill="${spot}" ${stroke}/><circle cx="11" cy="5.5" r="2" fill="${cDark}" ${stroke}/><line x1="4" y1="9" x2="7" y2="10" ${stroke}/><line x1="18" y1="9" x2="15" y2="10" ${stroke}/><line x1="4" y1="14" x2="7" y2="13.5" ${stroke}/><line x1="18" y1="14" x2="15" y2="13.5" ${stroke}/>`,
      "sec-hook": `<circle cx="11" cy="5.5" r="2.5" fill="${cCyan}" ${stroke}/><path d="M11 8 V14 A3.5 3.5 0 0 1 4.5 14" fill="none" stroke="${spot}" stroke-width="2.4" stroke-linecap="round"/>`,
      "sec-radar": `<circle cx="11" cy="11" r="8" fill="${isColor ? "#DBEAFE" : "#FFFFFF"}" ${stroke}/><circle cx="11" cy="11" r="4" fill="none" stroke="${cBlue}" stroke-width="1.5"/><line x1="11" y1="11" x2="16.5" y2="6.5" stroke="${spot}" stroke-width="2.2" stroke-linecap="round"/>`,
      "sec-vault": `<rect x="3" y="4" width="16" height="14" rx="2" fill="${cDark}" ${stroke}/><circle cx="11" cy="11" r="4" fill="${tone}" ${stroke}/><circle cx="11" cy="11" r="1.4" fill="${cDark}"/>`,
      "perf-flame": `<path d="M11 2 C14.5 6 17 8.8 17 13 A6 6 0 0 1 5 13 C5 9.8 6.8 7.5 8.5 6 C8.5 8 9.6 9 10.6 9 C9.8 6.8 10.2 4.3 11 2 Z" fill="${spot}" ${stroke}/><path d="M11 10.5 C12.8 12.2 13.5 13.8 13.5 15.2 A2.5 2.5 0 0 1 8.5 15.2 C8.5 13.6 9.5 12 11 10.5 Z" fill="${tone}"/>`,
      "perf-battery": `<rect x="3" y="6" width="14.5" height="10" rx="1.8" fill="${cGreen}" ${stroke}/><rect x="17.5" y="9" width="2.2" height="4" fill="${cDark}"/><polygon points="11.5,7.5 8.2,11.5 10.8,11.5 9.5,14.8 13.4,10.5 10.8,10.5" fill="${tone}"/>`,
      "perf-clock": `<circle cx="11" cy="11" r="8" fill="${isColor ? "#FEF3C7" : "#FFFFFF"}" ${stroke}/><polyline points="11,6 11,11 15,13" fill="none" stroke="${spot}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
      "perf-therm": `<rect x="8.5" y="2.5" width="5" height="11.5" rx="2.5" fill="${isColor ? "#FFFFFF" : "#FFFFFF"}" ${stroke}/><circle cx="11" cy="15.5" r="3.8" fill="${spot}" ${stroke}/><line x1="11" y1="6.5" x2="11" y2="14" stroke="${spot}" stroke-width="2.2" stroke-linecap="round"/>`,
      "perf-cpu": `<rect x="5" y="5" width="12" height="12" rx="1.5" fill="${cBlue}" ${stroke}/><rect x="8" y="8" width="6" height="6" fill="${tone}" ${stroke}/><line x1="8" y1="2" x2="8" y2="5" ${stroke}/><line x1="14" y1="2" x2="14" y2="5" ${stroke}/><line x1="8" y1="17" x2="8" y2="20" ${stroke}/><line x1="14" y1="17" x2="14" y2="20" ${stroke}/><line x1="2" y1="11" x2="5" y2="11" ${stroke}/><line x1="17" y1="11" x2="20" y2="11" ${stroke}/>`,
      "perf-trace": `<rect x="2.5" y="3.5" width="17" height="15" rx="1.5" fill="${isColor ? "#EFF6FF" : "#FFFFFF"}" ${stroke}/><rect x="4.5" y="6" width="6" height="2.4" fill="${spot}"/><rect x="7" y="10" width="9" height="2.4" fill="${cTeal}"/><rect x="4.5" y="14" width="11" height="2.4" fill="${cDark}"/>`
    };
    const inner = map[id] || map[iconKey] || `<circle cx="11" cy="11" r="7" fill="${cCyan}" ${stroke}/>`;
    return `<span class="chip-icon"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">${inner}</svg></span>`;
  }

  /* ---------- Stepped Rounded 3D Prism Builder ---------- */
  function buildRoundedSlab3D(opts) {
    const {
      id,
      w,
      h,
      d,
      r = 24,
      zOffset = 0,
      yOffset = 0,
      frontBg = "#FFFFFF",
      backBg = "#171717",
      rimBg = "#404040",
      slices = 4,
      frontHtml = "",
      backHtml = "",
      extraHtml = "",
      extraClass = "",
      dataAttr = ""
    } = opts;

    let sliceMarkup = "";
    for (let i = 1; i <= slices; i++) {
      const t = i / (slices + 1);
      const sz = (d / 2) - t * d;
      sliceMarkup += `<div class="slab-slice" style="background:${rimBg}; transform: translateZ(${sz.toFixed(1)}px);"></div>`;
    }

    const styleVars = `--w:${w}px; --h:${h}px; --d:${d}px; --r:${r}px; transform: translate3d(0, ${yOffset}px, ${zOffset}px);`;
    return `
      <div class="slab-3d ${extraClass}" ${dataAttr} data-slab-id="${esc(id)}" style="${styleVars}">
        ${sliceMarkup}
        <div class="slab-face-back" style="background:${backBg};">${backHtml}</div>
        <div class="slab-face-front" style="background:${frontBg};">${frontHtml}</div>
        ${extraHtml}
      </div>
    `;
  }

  function buildChip3D(opts) {
    const {
      id,
      left,
      top,
      w,
      h,
      d = 12,
      title,
      sub = "",
      iconHtml = "",
      bg = "#FFFFFF",
      side = "#262626",
      sideDark = "#0D0D0D",
      isIcChip = false,
      isSelected = false,
      isActiveTracer = false,
      diveAction = false,
      anchorId = "",
      anchorPos = "left:50%; top:50%;"
    } = opts;

    const cls = `chip-3d ${isIcChip ? "ic-chip" : ""} ${isSelected ? "is-selected" : ""} ${isActiveTracer ? "is-active-tracer" : ""}`;
    const style = `left:${left}px; top:${top}px; --cw:${w}px; --ch:${h}px; --cd:${d}px; --chip-bg:${bg}; --chip-side:${side}; --chip-side-dark:${sideDark};`;

    return `
      <div class="${cls}" data-part="${esc(id)}" role="button" tabindex="0" aria-label="${esc(title)}" style="${style}">
        <div class="chip-shadow"></div>
        <div class="chip-face chip-face-top">
          ${iconHtml}
          <div class="chip-title">${esc(title)}</div>
          ${sub ? `<div class="chip-sub">${esc(sub)}</div>` : ""}
          ${diveAction ? `<span class="chip-dive-tag" data-action="dive-stack">${esc((VOL.phone && VOL.phone.diveLabel) || "DIVE OS")} &rarr;</span>` : ""}
          ${anchorId ? `<span class="anchor-3d" data-anchor-id="${esc(anchorId)}" style="${anchorPos}"></span>` : ""}
        </div>
        <div class="chip-face chip-face-right"></div>
        <div class="chip-face chip-face-left"></div>
        <div class="chip-face chip-face-front"></div>
        <div class="chip-face chip-face-back"></div>
      </div>
    `;
  }

  /* ========================================================================
     CH.00 SCENE: 3D ANDROID SMARTPHONE (MANGA INK & FULL-COLOR 3D)
     ======================================================================== */
  function renderDevice3D() {
    const isColor = state.visualTheme === "color";
    const ph = VOL.phone || {};
    const statusBarFill = isColor ? "#1E293B" : "#0D0D0D";
    const batteryFill = isColor ? "#3DDC84" : "#FFFFFF";
    const clockBg = isColor ? "#FFFDF5" : "#FFFFFF";
    const clockBadgeFill = isColor ? "#3B82F6" : "#0D0D0D";
    const heroPanelBg = isColor ? "url(#colorPhoneGrad)" : "#FFFFFF";
    const bugdroidHead = isColor ? "#3DDC84" : "#FFFFFF";
    const bugdroidTorso = isColor ? "#147D45" : "#0D0D0D";
    const ctaFill = isColor ? "#FFE14D" : "#FFFFFF";
    const ctaTopText = isColor ? "#D90429" : "var(--spot)";
    const appIcon1 = isColor ? "#3DDC84" : "#0D0D0D";
    const appIcon2 = isColor ? "#E0F2FE" : "#FFFFFF";
    const appIcon3 = isColor ? "#FEF3C7" : "url(#mangaPhoneDots)";
    const appIcon3Inner = isColor ? "#FF9F1C" : "#0D0D0D";
    const appIcon4 = isColor ? "#EDE9FE" : "#FFFFFF";
    const appIcon4Inner = isColor ? "#3B82F6" : "#0D0D0D";

    const frontHtml = `
      <div class="phone-front-bezel" data-action="explode-hardware" role="button" tabindex="0" aria-label="Tap 3D phone screen to explode into hardware layers">
        <div class="phone-oled-screen">
          <svg viewBox="0 0 206 410" width="100%" height="100%" aria-hidden="true">
            <defs>
              <pattern id="mangaPhoneDots" width="5" height="5" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="0.9" fill="#0D0D0D" opacity="0.22" />
              </pattern>
              <linearGradient id="colorPhoneGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#E0F7FA" />
                <stop offset="100%" stop-color="#DCFCE7" />
              </linearGradient>
            </defs>

            <!-- Status Bar & Punch Hole Camera -->
            <rect x="0" y="0" width="206" height="28" fill="${statusBarFill}" />
            <text x="14" y="18" font-family="monospace" font-size="11" font-weight="900" fill="${isColor ? "#38BDF8" : "#FFFFFF"}">${esc(ph.netLabel || "5G")}</text>
            <circle cx="103" cy="14" r="5" fill="#171717" stroke="#FFFFFF" stroke-width="1.6" />
            <rect x="166" y="9" width="24" height="10" rx="2" fill="none" stroke="#FFFFFF" stroke-width="1.6" />
            <rect x="168" y="11" width="18" height="6" fill="${batteryFill}" />

            <!-- Clock Panel -->
            <rect x="14" y="38" width="178" height="56" rx="${isColor ? "8" : "0"}" fill="${clockBg}" stroke="#0D0D0D" stroke-width="2.6" />
            ${isColor ? "" : '<rect x="14" y="38" width="178" height="56" fill="url(#mangaPhoneDots)" opacity="0.35" />'}
            <text x="24" y="75" font-family="Impact, sans-serif" font-size="30" fill="#0D0D0D">${esc(ph.clock || "10:15")}</text>
            <rect x="116" y="46" width="66" height="21" rx="${isColor ? "4" : "0"}" fill="${clockBadgeFill}" />
            <text x="149" y="61" text-anchor="middle" font-family="Impact, sans-serif" font-size="12" letter-spacing="0.6" fill="#FFFFFF">${esc(ph.badge || "GEN 5")}</text>
            <text x="149" y="84" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="900" fill="#0D0D0D">${esc(ph.sub || "API 36 · 120Hz")}</text>

            <!-- Heroic Bugdroid Splash Panel -->
            <g transform="translate(103, 148)">
              <rect x="-89" y="-44" width="178" height="88" rx="${isColor ? "10" : "0"}" fill="${heroPanelBg}" stroke="#0D0D0D" stroke-width="2.6" />
              <g stroke="${isColor ? "#0EA5E9" : "#0D0D0D"}" stroke-width="1.2" opacity="${isColor ? "0.28" : "0.35"}">
                <line x1="-88" y1="-42" x2="-38" y2="-16" />
                <line x1="-88" y1="0" x2="-44" y2="0" />
                <line x1="-88" y1="42" x2="-38" y2="16" />
                <line x1="88" y1="-42" x2="38" y2="-16" />
                <line x1="88" y1="0" x2="44" y2="0" />
                <line x1="88" y1="42" x2="38" y2="16" />
                <line x1="-45" y1="-44" x2="-22" y2="-22" />
                <line x1="45" y1="-44" x2="22" y2="-22" />
              </g>
              <rect x="34" y="-36" width="46" height="17" rx="${isColor ? "4" : "0"}" fill="${isColor ? "#FF595E" : "var(--spot)"}" stroke="#0D0D0D" stroke-width="1.8" />
              <text x="57" y="-24" text-anchor="middle" font-family="Impact, sans-serif" font-size="11" letter-spacing="0.5" fill="#FFFFFF">${esc(ph.stamp || "BOOT!!")}</text>

              <line x1="-11" y1="-16" x2="-19" y2="-28" stroke="#0D0D0D" stroke-width="3" stroke-linecap="round" />
              <line x1="11" y1="-16" x2="19" y2="-28" stroke="#0D0D0D" stroke-width="3" stroke-linecap="round" />
              <path d="M -25 -2 A 25 22 0 0 1 25 -2 Z" fill="${bugdroidHead}" stroke="#0D0D0D" stroke-width="2.8" />
              <polygon points="-16,-12 -6,-9 -14,-6" fill="#0D0D0D" />
              <polygon points="16,-12 6,-9 14,-6" fill="#0D0D0D" />
              <circle cx="-11" cy="-9.5" r="1.2" fill="#FFFFFF" />
              <circle cx="11" cy="-9.5" r="1.2" fill="#FFFFFF" />
              <rect x="-27" y="2" width="54" height="25" rx="4" fill="${bugdroidTorso}" stroke="#0D0D0D" stroke-width="2.4" />
              <text x="0" y="19" text-anchor="middle" font-family="Impact, sans-serif" font-size="11" letter-spacing="0.6" fill="#FFFFFF">${esc(ph.torso || "ANDROID")}</text>
            </g>

            <!-- Jagged Action Burst CTA -->
            <g transform="translate(18, 206)">
              <polygon points="8,6 44,0 85,5 126,0 164,6 172,34 162,62 124,68 85,63 42,68 6,60 0,33" fill="#0D0D0D" transform="translate(3,3)" />
              <polygon points="8,6 44,0 85,5 126,0 164,6 172,34 162,62 124,68 85,63 42,68 6,60 0,33" fill="${ctaFill}" stroke="#0D0D0D" stroke-width="2.8" />
              <text x="86" y="30" text-anchor="middle" font-family="Impact, sans-serif" font-size="17" fill="${ctaTopText}">${esc(ph.ctaTop || "BAM!! TAP PHONE")}</text>
              <text x="86" y="51" text-anchor="middle" font-family="Impact, sans-serif" font-size="14.5" fill="#0D0D0D">${esc(ph.ctaBottom || "EXPLODE IN 3D!")}</text>
            </g>

            <!-- App Icon Row -->
            <g transform="translate(16, 294)">
              <rect x="0" y="0" width="36" height="36" rx="${isColor ? "8" : "0"}" fill="${appIcon1}" stroke="#0D0D0D" stroke-width="2.2" />
              <circle cx="18" cy="18" r="8" fill="#FFFFFF" stroke="${isColor ? "#0D0D0D" : "none"}" stroke-width="${isColor ? "1.6" : "0"}" />
              <rect x="46" y="0" width="36" height="36" rx="${isColor ? "8" : "0"}" fill="${appIcon2}" stroke="#0D0D0D" stroke-width="2.2" />
              <polygon points="60,12 72,18 60,24" fill="${isColor ? "#FF595E" : "var(--spot)"}" stroke="#0D0D0D" stroke-width="1.8" />
              <rect x="92" y="0" width="36" height="36" rx="${isColor ? "8" : "0"}" fill="${appIcon3}" stroke="#0D0D0D" stroke-width="2.2" />
              <rect x="102" y="10" width="16" height="16" rx="${isColor ? "3" : "0"}" fill="${appIcon3Inner}" />
              <rect x="138" y="0" width="36" height="36" rx="${isColor ? "8" : "0"}" fill="${appIcon4}" stroke="#0D0D0D" stroke-width="2.2" />
              <circle cx="156" cy="18" r="7" fill="${appIcon4Inner}" />
            </g>

            <!-- Bottom Search Pill & Gesture Bar -->
            <rect x="20" y="348" width="166" height="28" rx="${isColor ? "14" : "0"}" fill="#FFFFFF" stroke="#0D0D0D" stroke-width="2.2" />
            <text x="103" y="366" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="900" fill="#0D0D0D">Spin 360° or Zoom +/-</text>
            <rect x="68" y="392" width="70" height="5" rx="3" fill="#0D0D0D" />
          </svg>
          <span class="anchor-3d" data-anchor-id="dev-screen" style="left:6%; top:24%;"></span>
          <span class="anchor-3d" data-anchor-id="dev-os" style="left:6%; top:76%;"></span>
          <span class="anchor-3d" data-anchor-id="dev-buttons" style="left:98%; top:36%;"></span>
          <span class="anchor-3d" data-anchor-id="dev-camera" style="left:96%; top:16%;"></span>
        </div>
      </div>
    `;

    const backHtml = `
      <div class="phone-back-shell" data-part="dev-camera">
        <div class="camera-visor-3d">
          <div class="lens-optic"></div>
          <div class="lens-optic"></div>
          <div class="lens-optic" style="width:24px; height:24px;"></div>
          <div class="lens-flash"></div>
        </div>
        <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
          <circle cx="66" cy="66" r="52" fill="none" stroke="${isColor ? "#38BDF8" : "#FFFFFF"}" stroke-width="3" stroke-dasharray="8 5" />
          <circle cx="66" cy="66" r="38" fill="none" stroke="${isColor ? "#FFE14D" : "var(--spot)"}" stroke-width="2.4" stroke-dasharray="5 4" />
          <path d="M 47 72 A 19 18 0 0 1 85 72 Z" fill="${isColor ? "#3DDC84" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="2.4" />
          <circle cx="58" cy="64" r="2.2" fill="#0D0D0D" />
          <circle cx="74" cy="64" r="2.2" fill="#0D0D0D" />
          <text x="66" y="96" text-anchor="middle" font-family="Impact, sans-serif" font-size="12" fill="#FFFFFF">${esc(ph.rearCoil || "Qi + NFC COIL")}</text>
        </svg>
        <div style="font-family:monospace; font-size:10px; font-weight:900; color:#FFFFFF; letter-spacing:1px; border:1.5px solid ${isColor ? "#38BDF8" : "#FFFFFF"}; padding:2px 8px;">${esc(ph.rearBadge || "REAR SPEC · TITANIUM")}</div>
      </div>
    `;

    const sideButtonsHtml = `
      <div class="phone-side-button" data-part="dev-buttons" style="right:-5px; top:104px; height:52px; transform: translateZ(0px);"></div>
      <div class="phone-side-button" data-part="dev-buttons" style="right:-5px; top:170px; height:32px; background:${isColor ? "#FF595E" : "var(--spot)"}; transform: translateZ(0px);"></div>
    `;

    const shadow = `<div class="stage-floor-shadow" style="--sw:240px; --sh:70px; transform: translate3d(0, 232px, -30px) rotateX(82deg);"></div>`;

    return shadow + buildRoundedSlab3D({
      id: "phone-shell",
      w: 224,
      h: 432,
      d: 22,
      r: 32,
      slices: 5,
      frontBg: isColor ? "#1E293B" : "#0D0D0D",
      backBg: isColor ? "#1E293B" : "#171717",
      rimBg: isColor ? "#94A3B8" : "#D4D4D8",
      frontHtml,
      backHtml,
      extraHtml: sideButtonsHtml
    });
  }

  /* ========================================================================
     CH.01 SCENE: MANGA 3D EXPLODED HARDWARE TEARDOWN (5 INKED SLABS)
     ======================================================================== */
  function getHardwareSlabTransform(slab, spread, focusIdx, idx) {
    let z = slab.z * spread;
    let y = 0;
    if (focusIdx !== -1) {
      if (idx < focusIdx) {
        z += 150;
        y = -90;
      } else if (idx === focusIdx) {
        z = 48;
      } else {
        z -= 40;
      }
    }
    return { z, y };
  }

  function renderHardware3D() {
    const isColor = state.visualTheme === "color";
    const hw = VOL.hardware || {};
    const chips = hw.chips || {};
    const spread = state.explodePct / 100;
    const sel = state.selectedId;
    const focusIdx = state.hwFocus === "all"
      ? -1
      : DATA.hardwareSlabs.findIndex((s) => s.id === state.hwFocus);

    const glassHtml = `
      <div class="slab-surface" style="background:${isColor ? "rgba(224,242,254,0.84)" : "rgba(255,255,255,0.84)"}; overflow:hidden;">
        <svg viewBox="0 0 228 380" width="100%" height="100%" aria-hidden="true">
          <defs>
            <pattern id="mangaTouchGrid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="${isColor ? "#0284C7" : "#0D0D0D"}" stroke-width="0.7" opacity="0.28" />
            </pattern>
          </defs>
          <rect x="6" y="6" width="216" height="368" rx="22" fill="url(#mangaTouchGrid)" stroke="#0D0D0D" stroke-width="2" />
          <line x1="22" y1="110" x2="108" y2="24" stroke="${isColor ? "#FFFFFF" : "#0D0D0D"}" stroke-width="${isColor ? "6" : "3"}" opacity="${isColor ? "0.65" : "0.18"}" />
          <line x1="22" y1="145" x2="142" y2="25" stroke="${isColor ? "#FFFFFF" : "#0D0D0D"}" stroke-width="${isColor ? "3" : "1.5"}" opacity="${isColor ? "0.5" : "0.18"}" />
          <circle cx="114" cy="24" r="6" fill="#0D0D0D" />
          <rect x="20" y="40" width="188" height="28" rx="${isColor ? "4" : "0"}" fill="${isColor ? "#0284C7" : "#0D0D0D"}" />
          <text x="114" y="59" text-anchor="middle" font-family="Impact, sans-serif" font-size="13.5" fill="#FFFFFF">${esc(hw.glassTitle || "01. OLED GLASS & TOUCH")}</text>
          <rect x="76" y="328" width="76" height="36" rx="${isColor ? "4" : "0"}" fill="${isColor ? "#1E293B" : "#0D0D0D"}" stroke="#0D0D0D" stroke-width="2" />
          <text x="114" y="350" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="900" fill="${isColor ? "#38BDF8" : "#FFFFFF"}">${esc(hw.glassFlex || "DSI FLEX")}</text>
        </svg>
        <span class="anchor-3d" data-anchor-id="hw-glass" style="left:8%; top:26%;"></span>
      </div>
    `;

    const frameHtml = `
      <div class="slab-surface" style="background:${isColor ? "#CBD5E1" : "#EAE7DE"};">
        <svg viewBox="0 0 228 380" width="100%" height="100%" aria-hidden="true">
          <defs>
            <pattern id="mangaFrameHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="${isColor ? "#475569" : "#0D0D0D"}" stroke-width="1.4" opacity="0.22" />
            </pattern>
          </defs>
          <rect x="14" y="14" width="200" height="352" rx="20" fill="url(#mangaFrameHatch)" stroke="#0D0D0D" stroke-width="2.4" />
          <rect x="24" y="54" width="180" height="252" rx="12" fill="${isColor ? "#F8FAFC" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="2" stroke-dasharray="6 4" />
          <rect x="24" y="20" width="180" height="24" rx="${isColor ? "4" : "0"}" fill="${isColor ? "#334155" : "#0D0D0D"}" />
          <text x="114" y="37" text-anchor="middle" font-family="Impact, sans-serif" font-size="13" fill="#FFFFFF">${esc(hw.frameTitle || "02. CNC MID-FRAME")}</text>
          <rect x="4" y="76" width="10" height="12" fill="${isColor ? "#FF595E" : "var(--spot)"}" stroke="#0D0D0D" stroke-width="1.6" />
          <rect x="214" y="76" width="10" height="12" fill="${isColor ? "#FF595E" : "var(--spot)"}" stroke="#0D0D0D" stroke-width="1.6" />
          <rect x="4" y="294" width="10" height="12" fill="${isColor ? "#FF595E" : "var(--spot)"}" stroke="#0D0D0D" stroke-width="1.6" />
          <rect x="214" y="294" width="10" height="12" fill="${isColor ? "#FF595E" : "var(--spot)"}" stroke="#0D0D0D" stroke-width="1.6" />
          <circle cx="24" cy="28" r="5" fill="${isColor ? "#FFE14D" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="2" />
          <circle cx="204" cy="28" r="5" fill="${isColor ? "#FFE14D" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="2" />
          <circle cx="24" cy="352" r="5" fill="${isColor ? "#FFE14D" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="2" />
          <circle cx="204" cy="352" r="5" fill="${isColor ? "#FFE14D" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="2" />
          <text x="114" y="178" text-anchor="middle" font-family="Impact, sans-serif" font-size="15" fill="#0D0D0D">${esc(hw.frameCenter || "THERMAL CHASSIS")}</text>
          <text x="114" y="198" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="900" fill="#475569">${esc(hw.frameSub || "RF BANDS + GPIO KEYS")}</text>
          <rect x="70" y="324" width="88" height="32" rx="${isColor ? "4" : "0"}" fill="${isColor ? "#1E293B" : "#0D0D0D"}" />
          <text x="114" y="344" text-anchor="middle" font-family="monospace" font-size="11" font-weight="900" fill="${isColor ? "#FFE14D" : "#FFFFFF"}">${esc(hw.framePort || "USB-C / DAC")}</text>
        </svg>
        <span class="anchor-3d" data-anchor-id="hw-frame" style="left:94%; top:44%;"></span>
      </div>
    `;

    const icSide = isColor ? "#334155" : "#525252";
    const icSideDark = isColor ? "#0F172A" : "#262626";
    const pcbHtml = `
      <div class="slab-surface pcb-surface">
        <svg class="pcb-bg-svg" viewBox="0 0 228 380" aria-hidden="true">
          <g stroke="${isColor ? "#FACC15" : "#FFFFFF"}" stroke-width="2" fill="none" opacity="${isColor ? "0.86" : "0.72"}">
            <polyline points="66,156 66,178" />
            <polyline points="122,82 140,82" />
            <polyline points="122,126 140,148" />
            <polyline points="174,116 174,132" />
            <polyline points="66,248 66,274" />
            <polyline points="174,218 174,274" />
            <polyline points="18,40 18,354 210,354 210,40" stroke-dasharray="4 6" opacity="0.55" />
          </g>
          <g fill="${isColor ? "#FACC15" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="1">
            <circle cx="20" cy="24" r="4" /><circle cx="208" cy="24" r="4" />
            <circle cx="20" cy="356" r="4" /><circle cx="208" cy="356" r="4" />
          </g>
          <rect x="24" y="12" width="180" height="24" rx="${isColor ? "4" : "0"}" fill="${isColor ? "#FFE14D" : "#FFFFFF"}" stroke="#0D0D0D" stroke-width="2" />
          <text x="114" y="28" text-anchor="middle" font-family="Impact, sans-serif" font-size="12.5" fill="#0D0D0D">${esc(isColor ? (hw.pcbColorTitle || "03. EMERALD PCB MOTHERBOARD") : (hw.pcbMangaTitle || "03. SUMI PCB MOTHERBOARD"))}</text>
        </svg>

        ${buildChip3D({
          id: "hw-soc", left: 14, top: 48, w: 112, h: 114, d: 18,
          title: (chips["hw-soc"] && chips["hw-soc"].title) || "ARMv9 SoC",
          sub: (chips["hw-soc"] && chips["hw-soc"].sub) || "CPU · GPU · NPU",
          isIcChip: true, side: icSide, sideDark: icSideDark,
          isSelected: sel === "hw-soc", diveAction: true,
          anchorId: "hw-soc", anchorPos: "left:4%; top:50%;"
        })}
        ${buildChip3D({
          id: "hw-ram", left: 136, top: 48, w: 78, h: 68, d: 14,
          title: (chips["hw-ram"] && chips["hw-ram"].title) || "LPDDR5X",
          sub: (chips["hw-ram"] && chips["hw-ram"].sub) || "12GB RAM",
          isIcChip: true, side: icSide, sideDark: icSideDark,
          isSelected: sel === "hw-ram",
          anchorId: "hw-ram", anchorPos: "left:96%; top:50%;"
        })}
        ${buildChip3D({
          id: "hw-storage", left: 136, top: 128, w: 78, h: 90, d: 14,
          title: (chips["hw-storage"] && chips["hw-storage"].title) || "UFS 4.0",
          sub: (chips["hw-storage"] && chips["hw-storage"].sub) || "/sys /data",
          isIcChip: true, side: icSide, sideDark: icSideDark,
          isSelected: sel === "hw-storage",
          anchorId: "hw-storage", anchorPos: "left:96%; top:50%;"
        })}
        ${buildChip3D({
          id: "hw-modem", left: 14, top: 176, w: 112, h: 78, d: 13,
          title: (chips["hw-modem"] && chips["hw-modem"].title) || "5G MODEM",
          sub: (chips["hw-modem"] && chips["hw-modem"].sub) || "Wi-Fi · BLE · RIL",
          isIcChip: true, side: icSide, sideDark: icSideDark,
          isSelected: sel === "hw-modem",
          anchorId: "hw-modem", anchorPos: "left:4%; top:50%;"
        })}
        ${buildChip3D({
          id: "hw-sensors", left: 14, top: 268, w: 200, h: 76, d: 14,
          title: (chips["hw-sensors"] && chips["hw-sensors"].title) || "SENSOR HUB & CAMERA ISP",
          sub: (chips["hw-sensors"] && chips["hw-sensors"].sub) || "CHRE Gyro · MIPI CSI-2",
          isIcChip: true, side: icSide, sideDark: icSideDark,
          isSelected: sel === "hw-sensors",
          anchorId: "hw-sensors", anchorPos: "left:4%; top:50%;"
        })}
      </div>
    `;

    const batteryHtml = `
      <div class="slab-surface" style="background:${isColor ? "#FFFDF5" : "#FAF8F2"};">
        <svg viewBox="0 0 228 380" width="100%" height="100%" aria-hidden="true">
          <defs>
            <pattern id="mangaBatDots" width="5" height="5" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="#0D0D0D" opacity="0.22" />
            </pattern>
          </defs>
          <rect x="20" y="14" width="188" height="24" rx="${isColor ? "4" : "0"}" fill="${isColor ? "#147D45" : "#0D0D0D"}" />
          <text x="114" y="30" text-anchor="middle" font-family="Impact, sans-serif" font-size="13" fill="#FFFFFF">${esc(hw.batTitle || "04. BATTERY & COOLING")}</text>
          <path d="M 38 120 L 38 66 C 38 52 52 52 72 52 L 178 52" fill="none" stroke="${isColor ? "#C2410C" : "#0D0D0D"}" stroke-width="14" stroke-linecap="round" />
          <path d="M 38 120 L 38 66 C 38 52 52 52 72 52 L 178 52" fill="none" stroke="${isColor ? "#FDBA74" : "#FFFFFF"}" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 5" />
          <text x="122" y="55" text-anchor="middle" font-family="monospace" font-size="9" font-weight="900" fill="${isColor ? "#141414" : "#0D0D0D"}">${esc(hw.batPipe || "VAPOR PIPE")}</text>
          <rect x="24" y="80" width="180" height="218" rx="8" fill="${isColor ? "#147D45" : "#0D0D0D"}" stroke="#0D0D0D" stroke-width="3" />
          <rect x="34" y="94" width="160" height="190" rx="5" fill="${isColor ? "#3DDC84" : "#FFFFFF"}" />
          ${isColor ? "" : '<rect x="34" y="94" width="160" height="190" rx="5" fill="url(#mangaBatDots)" />'}
          <polygon points="118,116 96,158 115,158 107,194 140,148 119,148" fill="${isColor ? "#FFE14D" : "var(--spot)"}" stroke="#0D0D0D" stroke-width="2.5" />
          <text x="114" y="224" text-anchor="middle" font-family="Impact, sans-serif" font-size="21" fill="#0D0D0D">${esc(hw.batMain || "5000 mAh")}</text>
          <text x="114" y="246" text-anchor="middle" font-family="monospace" font-size="11" font-weight="900" fill="#0D0D0D">${esc(hw.batSub || "3.88V Li-Ion CELL")}</text>
          <rect x="24" y="312" width="180" height="44" rx="${isColor ? "6" : "0"}" fill="${isColor ? "#1E293B" : "#0D0D0D"}" />
          <text x="114" y="339" text-anchor="middle" font-family="Impact, sans-serif" font-size="13.5" fill="${isColor ? "#FFE14D" : "#FFFFFF"}">${esc(hw.batBottom || "PMIC POWER REGULATOR")}</text>
        </svg>
        <span class="anchor-3d" data-anchor-id="hw-battery" style="left:94%; top:50%;"></span>
      </div>
    `;

    const backHtml = `
      <div class="phone-back-shell">
        <div class="camera-visor-3d">
          <div class="lens-optic"></div>
          <div class="lens-optic"></div>
          <div class="lens-flash"></div>
        </div>
        <svg width="136" height="136" viewBox="0 0 136 136" aria-hidden="true">
          <circle cx="68" cy="68" r="54" fill="none" stroke="${isColor ? "#38BDF8" : "#FFFFFF"}" stroke-width="3.5" stroke-dasharray="8 5" />
          <circle cx="68" cy="68" r="38" fill="none" stroke="${isColor ? "#FFE14D" : "var(--spot)"}" stroke-width="2.5" stroke-dasharray="5 4" />
          <text x="68" y="66" text-anchor="middle" font-family="Impact, sans-serif" font-size="15" fill="#FFFFFF">${esc(hw.backCoil || "NFC + Qi")}</text>
          <text x="68" y="84" text-anchor="middle" font-family="monospace" font-size="10" font-weight="900" fill="${isColor ? "#7DD3FC" : "#D4D4D8"}">${esc(hw.backSub || "WIRELESS COIL")}</text>
        </svg>
        <div style="font-family:Impact,sans-serif; font-size:13px; background:${isColor ? "#FFE14D" : "#FFFFFF"}; color:#0D0D0D; border:2px solid #0D0D0D; padding:2px 10px;">
          ${esc(hw.backTitle || "05. REAR GLASS SHELL")}
        </div>
        <span class="anchor-3d" data-anchor-id="hw-back" style="left:92%; top:66%;"></span>
      </div>
    `;

    const slabContents = {
      "hw-glass": { frontBg: isColor ? "rgba(224,242,254,0.86)" : "rgba(255,255,255,0.86)", rimBg: isColor ? "#38BDF8" : "#D4D4D8", d: 8, slices: 2, html: glassHtml },
      "hw-frame": { frontBg: isColor ? "#CBD5E1" : "#EAE7DE", rimBg: isColor ? "#64748B" : "#71717A", d: 12, slices: 3, html: frameHtml },
      "hw-pcb": { frontBg: isColor ? "#0F5E3C" : "#141414", rimBg: isColor ? "#064E3B" : "#27272A", d: 14, slices: 4, html: pcbHtml },
      "hw-battery": { frontBg: isColor ? "#FFFDF5" : "#FAF8F2", rimBg: isColor ? "#147D45" : "#52525B", d: 18, slices: 4, html: batteryHtml },
      "hw-back": { frontBg: isColor ? "#1E293B" : "#171717", rimBg: isColor ? "#0F172A" : "#0D0D0D", d: 10, slices: 3, html: backHtml }
    };

    const slabsHtml = DATA.hardwareSlabs.map((slab, idx) => {
      const cfg = slabContents[slab.id];
      const pos = getHardwareSlabTransform(slab, spread, focusIdx, idx);
      const isPeeledAway = focusIdx !== -1 && idx < focusIdx;
      const isBehind = focusIdx !== -1 && idx > focusIdx;
      const isSel = sel === slab.id;
      return buildRoundedSlab3D({
        id: slab.id,
        w: 228,
        h: 380,
        d: cfg.d,
        r: 28,
        slices: cfg.slices,
        zOffset: pos.z,
        yOffset: pos.y,
        frontBg: cfg.frontBg,
        backBg: cfg.rimBg,
        rimBg: cfg.rimBg,
        frontHtml: cfg.html,
        extraClass: `${isPeeledAway ? "is-peeled-away" : ""} ${isBehind ? "is-behind" : ""} ${isSel ? "is-selected" : ""}`,
        dataAttr: `data-part="${esc(slab.id)}" role="button" tabindex="0" aria-label="${esc(slab.fullLabel)}"`
      });
    }).join("");

    const rodLen = Math.max(80, Math.round(420 * spread));
    const rods = focusIdx === -1 ? [
      [-104, -176],
      [104, -176],
      [-104, 176],
      [104, 176]
    ].map(([rx, ry]) => `
      <div class="guide-rod" style="--rod-len:${rodLen}px; transform: translate3d(${rx}px, ${ry}px, 0) rotateX(90deg);"></div>
    `).join("") : "";

    return rods + slabsHtml;
  }

  /* ========================================================================
     CH.02 & CH.03 SCENE: 5-DECK ARCHITECTURE TOWER (MANGA & COLOR 3D)
     ======================================================================== */
  function getDeckTransform(deck, spread, isTracer, focusIdx, idx) {
    const baseZ = DECK_Z_MAP[deck.id] || 0;
    let z = baseZ * spread;
    let y = 0;
    if (!isTracer && focusIdx !== -1) {
      if (idx < focusIdx) {
        z += 180;
        y = -110;
      } else if (idx === focusIdx) {
        z = 30;
      } else {
        z = -120 - (idx - focusIdx) * 45;
      }
    }
    return { z, y };
  }

  function renderStack3D(isTracer) {
    const isColor = state.visualTheme === "color";
    const themeMap = isColor ? DECK_THEME_COLOR : DECK_THEME;
    const deckOverrides = VOL.deckLabels || {};
    const spread = state.explodePct / 100;
    const sel = state.selectedId;
    const focusIdx = (!isTracer && state.stackFocus !== "all")
      ? DATA.stackDecks.findIndex((d) => d.id === state.stackFocus)
      : -1;

    const trace = getCurrentTrace();
    const safeTraceIdx = trace && trace.steps.length ? Math.min(state.traceStep, trace.steps.length - 1) : 0;
    const activeStep = (isTracer && trace && trace.steps) ? trace.steps[safeTraceIdx] : null;

    const decksHtml = DATA.stackDecks.map((deck, idx) => {
      const baseTheme = themeMap[deck.id];
      const ov = deckOverrides[deck.id] || {};
      const theme = { ...baseTheme, ...ov };
      const pos = getDeckTransform(deck, spread, isTracer, focusIdx, idx);
      const isPeeledAway = !isTracer && focusIdx !== -1 && idx < focusIdx;
      const isBehind = !isTracer && focusIdx !== -1 && idx > focusIdx;
      const isActiveTracerDeck = isTracer && activeStep && activeStep.deckId === deck.id;
      const tierCode = deck.tierCode || `L${deck.layerIndex || (5 - idx)}`;

      const cols = deck.modules.length <= 4 ? 2 : 3;
      const cw = cols === 2 ? 174 : 114;
      const ch = 66;
      const gapX = cols === 2 ? 14 : 10;
      const startX = 4;

      const modulesHtml = deck.modules.map((mod, mIdx) => {
        const col = mIdx % cols;
        const row = Math.floor(mIdx / cols);
        const left = startX + col * (cw + gapX);
        const top = 4 + row * (ch + 10);
        const isModActiveTracer = isActiveTracerDeck && activeStep.moduleId === mod.id;
        return buildChip3D({
          id: mod.id,
          left,
          top,
          w: cw,
          h: ch,
          d: 12,
          title: mod.shortLabel,
          sub: isModActiveTracer ? activeStep.sfx : "",
          iconHtml: getMangaModuleIcon(mod.id, mod.iconKey),
          bg: "#FFFFFF",
          side: theme.chipSide || "#262626",
          sideDark: theme.chipSideDark || "#0D0D0D",
          isSelected: !isTracer && sel === mod.id,
          isActiveTracer: isModActiveTracer,
          anchorId: mod.id
        });
      }).join("");

      const deckStyleVars = `--deck-hdr-bg:${theme.hdrBg}; --deck-hdr-ink:${theme.hdrInk}; --deck-badge-bg:${theme.badgeBg}; --deck-badge-ink:${theme.badgeInk}; --deck-tab-bg:${theme.tabBg}; --deck-tab-ink:${theme.tabInk};`;

      const frontHtml = `
        <div class="arch-deck-surface ${theme.toneClass}" style="${deckStyleVars}">
          <div class="deck-edge-tab" data-deck-click="${esc(deck.id)}"><span class="deck-edge-tier">${esc(tierCode)}</span>${esc(theme.tab)}</div>
          <div class="arch-deck-header">
            <span class="arch-deck-title">${esc(deck.title)}</span>
            <span class="arch-deck-badge">${esc(deck.tag)}</span>
          </div>
          <div class="deck-wing-labels">
            <span>${esc(theme.wingL)}</span>
            <span>${esc(theme.wingR)}</span>
          </div>
          <div class="deck-modules-grid">
            ${modulesHtml}
          </div>
          <span class="anchor-3d" data-anchor-id="${esc(deck.id)}-L" style="left:1%; top:50%;"></span>
          <span class="anchor-3d" data-anchor-id="${esc(deck.id)}-R" style="left:99%; top:50%;"></span>
        </div>
      `;

      return buildRoundedSlab3D({
        id: deck.id,
        w: 392,
        h: 222,
        d: 14,
        r: 12,
        slices: 3,
        zOffset: pos.z,
        yOffset: pos.y,
        frontBg: theme.frontBg || "#FFFFFF",
        backBg: isColor ? theme.rim : "#171717",
        rimBg: theme.rim,
        frontHtml,
        extraClass: `${isPeeledAway ? "is-peeled-away" : ""} ${isBehind ? "is-behind" : ""} ${isActiveTracerDeck ? "is-active-tracer" : ""}`,
        dataAttr: `data-deck-click="${esc(deck.id)}"`
      });
    }).join("");

    const floorShadow = `<div class="stage-floor-shadow" style="--sw:420px; --sh:240px; transform: translate3d(0, 0, ${Math.round(-258 * spread)}px);"></div>`;

    const pillarLen = Math.max(90, Math.round(440 * spread));
    const rails = (focusIdx === -1) ? `
      <div class="binder-rail" style="--pillar-len:${pillarLen}px; transform: translate3d(-186px, -100px, 0) rotateX(90deg);"></div>
      <div class="binder-rail" style="--pillar-len:${pillarLen}px; transform: translate3d(186px, -100px, 0) rotateX(90deg);"></div>
    ` : "";

    let beaconHtml = "";
    if (isTracer && activeStep) {
      const targetDeck = DATA.stackDecks.find((d) => d.id === activeStep.deckId) || DATA.stackDecks[0];
      const bz = getDeckTransform(targetDeck, spread, true, -1, 0).z + 24;
      beaconHtml = `
        <div class="signal-beacon" style="transform: translate3d(272px, 42px, ${bz}px) rotateX(-54deg);">
          &#9889; ${esc(activeStep.sfx)}
        </div>
      `;
    }

    return floorShadow + rails + decksHtml + beaconHtml;
  }

  /* ========================================================================
     LIVE 2D MANGA CALLOUT BALLOONS & INK LEADER LINES
     ======================================================================== */
  function getActiveCalloutSpecs() {
    const modeId = getCurrentMode().id;
    const co = VOL.callouts || {};

    if (modeId === "device") {
      if (Array.isArray(co.device)) return co.device;
      return [
        { id: "dev-screen", anchorId: "dev-screen", title: "DISPLAY & TOUCH", text: "120Hz OLED + capacitive grid", side: "left", slot: 0 },
        { id: "dev-os", anchorId: "dev-os", title: "5-LAYER OS INSIDE", text: "Tap phone to explode in 3D!", side: "left", slot: 1 },
        { id: "dev-camera", anchorId: "dev-camera", title: "3D CAMERA VISOR", text: "Spin 180° to inspect rear optics", side: "right", slot: 0 },
        { id: "dev-buttons", anchorId: "dev-buttons", title: "GPIO & USB-C", text: "Power, Volume & ADB bridge", side: "right", slot: 1 }
      ];
    }

    if (modeId === "hardware") {
      if (state.hwFocus === "hw-pcb") {
        if (Array.isArray(co.hardwarePcb)) return co.hardwarePcb;
        return [
          { id: "hw-soc", anchorId: "hw-soc", title: "ARMv9 SoC", text: "CPU + GPU + NPU + ISP die", side: "left", slot: 0 },
          { id: "hw-modem", anchorId: "hw-modem", title: "5G / WI-FI MODEM", text: "Dedicated radio processor", side: "left", slot: 1 },
          { id: "hw-ram", anchorId: "hw-ram", title: "LPDDR5X RAM", text: "Fast volatile workbench", side: "right", slot: 0 },
          { id: "hw-storage", anchorId: "hw-storage", title: "UFS 4.0 FLASH", text: "/boot, /system, /data", side: "right", slot: 1 }
        ];
      }
      if (state.hwFocus !== "all") {
        const part = ITEMS_BY_ID.get(state.hwFocus);
        return part ? [{ id: part.id, anchorId: part.id, title: part.shortLabel.toUpperCase(), text: truncateWords(part.narrator, 48), side: "right", slot: 0 }] : [];
      }
      if (Array.isArray(co.hardwareAll)) return co.hardwareAll;
      return [
        { id: "hw-glass", anchorId: "hw-glass", title: "01. OLED GLASS", text: "Capacitive mesh + DSI flex", side: "left", slot: 0 },
        { id: "hw-soc", anchorId: "hw-soc", title: "03. PCB & 5 CHIPS", text: "Click to peel open silicon!", side: "left", slot: 1 },
        { id: "hw-battery", anchorId: "hw-battery", title: "04. BATTERY + PIPE", text: "5000mAh + vapor cooling", side: "right", slot: 0 },
        { id: "hw-back", anchorId: "hw-back", title: "05. REAR & VISOR", text: "Triple optics + Qi/NFC coil", side: "right", slot: 1 }
      ];
    }

    if (modeId === "stack") {
      if (state.stackFocus === "all") {
        if (Array.isArray(co.stackAll)) return co.stackAll;
        return [
          { id: "app-manifest", anchorId: "layer-apps-L", title: "05 · USER APPS", text: "APK · Manifest · Sandbox", side: "left", slot: 0 },
          { id: "fw-ams", anchorId: "layer-framework-R", title: "04 · FRAMEWORK", text: "AMS · WMS · PMS · Looper", side: "right", slot: 0 },
          { id: "art-zygote", anchorId: "layer-hal-L", title: "03 · HAL & ART", text: "AIDL · SurfaceFlinger · Zygote", side: "left", slot: 1 },
          { id: "kern-binder", anchorId: "layer-kernel-R", title: "02 · LINUX KERNEL", text: "Binder IPC · Boot Relay", side: "right", slot: 1 }
        ];
      }
      const deck = DATA.stackDecks.find((d) => d.id === state.stackFocus);
      if (!deck) return [];
      const activeMod = deck.modules.find((m) => m.id === state.selectedId) || deck.modules[0];
      return [
        { id: activeMod.id, anchorId: activeMod.id, title: activeMod.shortLabel.toUpperCase(), text: truncateWords(activeMod.narrator, 52), side: "left", slot: 0 }
      ];
    }

    if (modeId === "tracer") {
      const trace = getCurrentTrace();
      if (!trace || !trace.steps || !trace.steps.length) return [];
      const stepIdx = Math.min(state.traceStep, trace.steps.length - 1);
      const step = trace.steps[stepIdx];
      return [
        {
          id: step.moduleId,
          anchorId: `${step.deckId}-L`,
          title: `STEP ${stepIdx + 1}/${trace.steps.length} · ${step.sfx}`,
          text: `${step.layerName}: ${step.actor}`,
          side: "left",
          slot: step.deckId === "layer-apps" || step.deckId === "layer-framework" ? 0 : 1
        }
      ];
    }

    return [];
  }

  let lastCalloutHtml = "";

  function syncCalloutsOnce() {
    const vpRect = el.viewport.getBoundingClientRect();
    if (!vpRect.width || !vpRect.height) return;

    const specs = getActiveCalloutSpecs();
    const isMobile = vpRect.width < 600;

    const selItem = ITEMS_BY_ID.get(state.selectedId);
    if (getCurrentMode().id === "tracer") {
      const trace = getCurrentTrace();
      if (trace && trace.steps && trace.steps.length) {
        const stepIdx = Math.min(state.traceStep, trace.steps.length - 1);
        const step = trace.steps[stepIdx];
        el.mobileCalloutPill.innerHTML = `<span style="color:var(--spot);">STEP ${stepIdx + 1}/${trace.steps.length} (${esc(step.sfx)}):</span> ${esc(step.layerName)} — ${esc(step.actor)}`;
      }
    } else if (selItem) {
      el.mobileCalloutPill.innerHTML = `<span style="color:var(--spot);">${esc(selItem.shortLabel)}:</span> ${formatRichText(selItem.narrator)}`;
    }

    el.calloutOverlay.classList.toggle("is-hidden", !state.showCallouts);

    if (isMobile || !state.showCallouts) {
      el.calloutSvg.innerHTML = "";
      if (lastCalloutHtml !== "") {
        el.calloutClouds.innerHTML = "";
        lastCalloutHtml = "";
      }
      return;
    }

    const slotTop = [18, Math.max(170, vpRect.height - 146)];
    let svgLines = "";
    let cloudsHtml = "";

    specs.forEach((spec) => {
      const anchor = el.sceneRig.querySelector(`[data-anchor-id="${spec.anchorId}"]`);
      const leftPx = spec.side === "left" ? 12 : Math.max(12, vpRect.width - 180);
      const topPx = slotTop[spec.slot] || 18;
      const isSel = state.selectedId === spec.id || getCurrentMode().id === "tracer";

      cloudsHtml += `
        <button type="button" class="floating-cloud ${isSel ? "is-selected" : ""}" data-callout-part="${esc(spec.id)}" style="left:${leftPx}px; top:${topPx}px;">
          <span class="floating-cloud-title">${esc(spec.title)}</span>
          <p class="floating-cloud-text">${esc(spec.text)}</p>
        </button>
      `;

      if (anchor) {
        const aRect = anchor.getBoundingClientRect();
        const ax = Math.max(14, Math.min(vpRect.width - 14, aRect.left + aRect.width / 2 - vpRect.left));
        const ay = Math.max(14, Math.min(vpRect.height - 14, aRect.top + aRect.height / 2 - vpRect.top));
        const cx = spec.side === "left" ? leftPx + 168 : leftPx;
        const cy = topPx + 28;
        const midX = (ax + cx) / 2;
        const pathD = `M ${cx.toFixed(1)} ${cy.toFixed(1)} Q ${midX.toFixed(1)} ${cy.toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)}`;
        svgLines += `
          <path d="${pathD}" fill="none" stroke="#FFFFFF" stroke-width="5.2" opacity="0.92" />
          <path d="${pathD}" fill="none" stroke="#0D0D0D" stroke-width="2.2" stroke-dasharray="5 4" />
          <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="4.8" fill="var(--spot)" stroke="#0D0D0D" stroke-width="2" />
        `;
      }
    });

    el.calloutSvg.innerHTML = svgLines;
    if (cloudsHtml !== lastCalloutHtml) {
      el.calloutClouds.innerHTML = cloudsHtml;
      lastCalloutHtml = cloudsHtml;
    }
  }

  function animateCalloutSync(durationMs = 580) {
    if (state.calloutRaf) cancelAnimationFrame(state.calloutRaf);
    const start = performance.now();
    function frame(now) {
      syncCalloutsOnce();
      if (now - start < durationMs) {
        state.calloutRaf = requestAnimationFrame(frame);
      } else {
        state.calloutRaf = null;
      }
    }
    state.calloutRaf = requestAnimationFrame(frame);
  }

  /* ========================================================================
     UI RENDERING CONTROLLERS
     ======================================================================== */
  function renderMasthead() {
    const isColor = state.visualTheme === "color";
    el.discoveryValue.textContent = `${state.discovered.size}/${DISCOVERABLE_IDS.size}`;
    el.rankValue.textContent = getRankTitle();
    el.root.classList.toggle("is-color-3d", isColor);
    el.root.classList.toggle("is-pure-bw", !isColor && state.pureBw);
    if (el.btnThemeStyle) {
      el.btnThemeStyle.textContent = isColor ? "Style: Color 3D" : "Style: Manga";
      el.btnThemeStyle.setAttribute("aria-pressed", String(isColor));
    }
    if (el.btnInkMode) {
      el.btnInkMode.hidden = isColor;
      el.btnInkMode.textContent = state.pureBw ? "Ink: Pure B&W" : "Ink: +Red";
    }
    if (el.brandTitleBadge) {
      el.brandTitleBadge.textContent = isColor ? "COLOR 3D" : "MANGA";
    }
    if (el.brandKicker) {
      el.brandKicker.textContent = isColor
        ? (VOL.brandKickerColor || "FULL-COLOR 3D COMIC ATLAS · ANDROID INTERNALS")
        : (VOL.brandKickerManga || "SHONEN TECH ATLAS · ANDROID INTERNALS");
    }

    el.modeNav.innerHTML = DATA.modes.map((m, idx) => {
      const ids = MODE_DISCOVERABLES[m.id] || [];
      const found = ids.filter((id) => state.discovered.has(id)).length;
      const countBadge = ids.length ? `<span class="chapter-count">${found}/${ids.length}</span>` : `<span class="chapter-count">LIVE</span>`;
      return `
        <button type="button" class="chapter-step ${idx === state.modeIndex ? "is-active" : ""}" data-mode-index="${idx}">
          <span class="chapter-num">${esc(m.chNum)}</span>
          <span>${esc(m.shortName)}</span>
          ${countBadge}
        </button>
      `;
    }).join("");
  }

  function renderControlsBar() {
    const mode = getCurrentMode();
    const showExplode = mode.id === "hardware" || mode.id === "stack" || mode.id === "tracer";
    const zoomPct = Math.round(state.cam.zoom * 100);

    let focusRow = "";
    if (mode.id === "hardware") {
      focusRow = `
        <div class="controls-row">
          <div class="pill-group" aria-label="Focus hardware slab">
            <span style="font-size:0.78rem; font-weight:900;">Peel Slab:</span>
            <button type="button" class="mini-pill ${state.hwFocus === "all" ? "is-active" : ""}" data-hw-focus="all">All 5 Slabs</button>
            ${DATA.hardwareSlabs.map((s) => `
              <button type="button" class="mini-pill ${state.hwFocus === s.id ? "is-active" : ""}" data-hw-focus="${esc(s.id)}">${esc(s.label)}</button>
            `).join("")}
          </div>
        </div>
      `;
    } else if (mode.id === "stack") {
      focusRow = `
        <div class="controls-row">
          <div class="pill-group" aria-label="Peel architecture deck">
            <span style="font-size:0.78rem; font-weight:900;">Peel Deck:</span>
            <button type="button" class="mini-pill ${state.stackFocus === "all" ? "is-active" : ""}" data-stack-focus="all">All 5 Decks</button>
            ${DATA.stackDecks.map((d) => `
              <button type="button" class="mini-pill ${state.stackFocus === d.id ? "is-active" : ""}" data-stack-focus="${esc(d.id)}">${esc(d.shortName)}</button>
            `).join("")}
          </div>
        </div>
      `;
    } else if (mode.id === "tracer") {
      const trace = getCurrentTrace();
      focusRow = `
        <div class="controls-row">
          <div class="pill-group" aria-label="3D Signal Scenarios">
            ${DATA.traces.map((t) => `
              <button type="button" class="mini-pill ${t.id === state.traceId ? "is-active" : ""}" data-trace-id="${esc(t.id)}">${esc(t.title)}</button>
            `).join("")}
          </div>
          <div class="pill-group">
            <button type="button" class="manga-btn manga-btn-sm" id="btn-trace-prev" ${state.traceStep === 0 ? "disabled" : ""}>&larr; Prev</button>
            <span class="ink-stat">Step <span class="stat-value">${state.traceStep + 1}/${trace.steps.length}</span></span>
            <button type="button" class="manga-btn manga-btn-sm manga-btn-cta" id="btn-trace-next">Next &rarr;</button>
            <button type="button" class="manga-btn manga-btn-sm manga-btn-spot" id="btn-trace-play">${state.traceTimer ? "Pause" : "Auto-Play"}</button>
          </div>
        </div>
      `;
    }

    el.controlsBar.innerHTML = `
      <div class="controls-row">
        <div class="pill-group" aria-label="3D camera presets">
          <button type="button" class="mini-pill ${state.camPreset === "iso" ? "is-active" : ""}" data-cam-preset="iso">3/4 Exploded</button>
          <button type="button" class="mini-pill ${state.camPreset === "front" ? "is-active" : ""}" data-cam-preset="front">Front</button>
          <button type="button" class="mini-pill ${state.camPreset === "side" ? "is-active" : ""}" data-cam-preset="side">Side Cutaway</button>
          <button type="button" class="mini-pill ${state.camPreset === "top" ? "is-active" : ""}" data-cam-preset="top">Top View</button>
          <button type="button" class="mini-pill ${state.autoOrbit ? "is-active" : ""}" id="btn-auto-orbit">
            ${state.autoOrbit ? "Stop Spin" : "Auto-Spin"}
          </button>
          <button type="button" class="mini-pill ${state.showCallouts ? "is-active" : ""}" id="btn-toggle-callouts">
            Labels: ${state.showCallouts ? "On" : "Off"}
          </button>
        </div>

        <div class="pill-group">
          <div class="slider-control" aria-label="Zoom 3D scene">
            <span>Zoom:</span>
            <button type="button" class="zoom-step-btn" id="btn-zoom-out" aria-label="Zoom out">&minus;</button>
            <input type="range" id="zoom-slider" min="50" max="180" value="${zoomPct}" aria-label="3D zoom level" />
            <button type="button" class="zoom-step-btn" id="btn-zoom-in" aria-label="Zoom in">+</button>
            <span class="stat-value" id="zoom-val">${zoomPct}%</span>
            <button type="button" class="mini-pill" id="btn-reset-view" style="padding:2px 6px;">Reset</button>
          </div>
          ${showExplode ? `
            <label class="slider-control">
              <span>Explode:</span>
              <input type="range" id="explode-slider" min="0" max="100" value="${state.explodePct}" aria-label="3D explode distance" />
              <span class="stat-value" id="explode-val">${state.explodePct}%</span>
            </label>
          ` : ""}
        </div>
      </div>
      ${focusRow}
    `;
  }

  function renderBootStrip() {
    const mode = getCurrentMode();
    const kernelDeck = DATA.stackDecks.find((d) => d.id === "layer-kernel");
    const bootSteps = (kernelDeck && Array.isArray(kernelDeck.bootSteps)) ? kernelDeck.bootSteps : [];
    const isBootSelected = bootSteps.some((b) => b.id === state.selectedId);
    const shouldShow = mode.id === "stack" && bootSteps.length > 0 && (
      state.stackFocus === "layer-kernel" ||
      isBootSelected ||
      String(state.selectedId || "").startsWith("kern-") ||
      String(state.selectedId || "").startsWith("sec-kern-") ||
      String(state.selectedId || "").startsWith("perf-kern-") ||
      String(state.selectedId || "").startsWith("boot-")
    );

    if (!shouldShow) {
      el.bootStrip.hidden = true;
      el.bootStrip.innerHTML = "";
      return;
    }

    el.bootStrip.hidden = false;
    el.bootStrip.innerHTML = `
      <div class="boot-relay-head">${esc(VOL.bootStripTitle || `BOOT RELAY · POWER-ON SEQUENCE (STEPS 1 -> ${bootSteps.length}):`)}</div>
      <div class="boot-relay-pills">
        ${bootSteps.map((b) => `
          <button type="button" class="boot-pill ${state.selectedId === b.id ? "is-active" : ""}" data-part="${esc(b.id)}">
            ${esc(b.shortLabel)}
          </button>
        `).join("")}
      </div>
    `;
  }

  function renderScene3D() {
    const mode = getCurrentMode();
    el.stageDepthTag.textContent = mode.tag;
    el.stageTitle.textContent = mode.title;
    el.pageFolio.textContent = mode.pageFolio;
    if (el.viewportArcStamp) {
      el.viewportArcStamp.textContent = mode.arcStamp || mode.jpArc || "";
    }
    el.stageNarratorText.innerHTML = formatRichText(mode.narrator);
    el.btnPrevMode.disabled = state.modeIndex === 0;
    el.btnPrimaryCta.textContent = mode.ctaLabel;

    let sceneHtml = "";
    if (mode.id === "device") {
      sceneHtml = renderDevice3D();
    } else if (mode.id === "hardware") {
      sceneHtml = renderHardware3D();
    } else if (mode.id === "stack") {
      sceneHtml = renderStack3D(false);
    } else {
      sceneHtml = renderStack3D(true);
    }

    el.sceneRig.innerHTML = sceneHtml;
    applyCameraTransform();
    animateCalloutSync(580);
  }

  function syncInspectorTabsUI() {
    const active = state.inspectorTab;
    if (el.inspectorTabs) {
      el.inspectorTabs.querySelectorAll("[data-inspector-tab]").forEach((btn) => {
        const isMatch = btn.getAttribute("data-inspector-tab") === active;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-selected", isMatch ? "true" : "false");
      });
    }
    if (el.tabPanelInternals) el.tabPanelInternals.hidden = active !== "internals";
    if (el.tabPanelLab) el.tabPanelLab.hidden = active !== "lab";
    if (el.tabPanelQuiz) el.tabPanelQuiz.hidden = active !== "quiz";
  }

  function setInspectorTab(nextTab) {
    if (nextTab !== "internals" && nextTab !== "lab" && nextTab !== "quiz") return;
    state.inspectorTab = nextTab;
    syncInspectorTabsUI();
  }

  function buildAdbCardHtml(cmd, note) {
    const safeCmd = String(cmd || "").trim();
    if (!safeCmd) return "";
    return `
      <div class="adb-card">
        <div class="adb-card-head">
          <code class="adb-cmd-code">${esc(safeCmd)}</code>
          <button type="button" class="adb-copy-btn" data-copy-cmd="${esc(safeCmd)}" aria-label="Copy ADB command">Copy</button>
        </div>
        ${note ? `<div class="adb-card-note">${formatRichText(note)}</div>` : ""}
      </div>
    `;
  }

  function renderLabContent(aospPaths, adbCommands, activePath = "") {
    const paths = Array.isArray(aospPaths) ? aospPaths.filter(Boolean) : [];
    const cmds = Array.isArray(adbCommands) ? adbCommands.filter((c) => c && c.cmd) : [];

    if (el.inspectorAospPaths) {
      if (paths.length) {
        el.inspectorAospPaths.innerHTML = paths.map((p) => {
          const isAct = activePath && p === activePath;
          return `<li class="aosp-path-item ${isAct ? "is-active-path" : ""}">${esc(p)}</li>`;
        }).join("");
      } else {
        el.inspectorAospPaths.innerHTML = `<li class="lab-empty-note">Select a module or trace step to view exact AOSP &amp; kernel paths.</li>`;
      }
    }

    if (el.inspectorAdbCommands) {
      if (cmds.length) {
        el.inspectorAdbCommands.innerHTML = cmds.map((c) => buildAdbCardHtml(c.cmd, c.note)).join("");
      } else {
        el.inspectorAdbCommands.innerHTML = `<p class="lab-empty-note">No ADB commands attached to this entry yet.</p>`;
      }
    }
  }

  function renderInspector() {
    const mode = getCurrentMode();
    const quizStats = getChapterQuizStats(mode.id);
    if (el.tabQuizLabel) {
      el.tabQuizLabel.textContent = `Quiz (${quizStats.solved}/${quizStats.total})`;
    }

    if (mode.id === "tracer") {
      const trace = getCurrentTrace();
      if (!trace || !trace.steps || !trace.steps.length) return;
      const stepIdx = Math.min(state.traceStep, trace.steps.length - 1);
      state.traceStep = stepIdx;
      const step = trace.steps[stepIdx];

      el.inspectorBadge.textContent = `SIGNAL TRACE · STEP ${stepIdx + 1}/${trace.steps.length}`;
      el.inspectorStatus.textContent = step.layerName.toUpperCase();
      el.inspectorTitle.textContent = `${trace.title}: ${step.actor}`;
      el.inspectorNarrator.innerHTML = formatRichText(trace.summary || "");
      el.cloudKicker.textContent = `${step.layerName.toUpperCase()} SAYS (${step.sfx}):`;
      el.inspectorCloud.innerHTML = formatRichText(step.cloudText || "");

      if (el.traceInspectorStrip) {
        el.traceInspectorStrip.hidden = false;
        el.traceInspectorStrip.innerHTML = `
          <div class="trace-meta-row">
            <span class="quiz-tag">LIVE TRACE TELEMETRY</span>
          </div>
          ${trace.budget ? `<div class="trace-budget-badge">BUDGET: ${formatRichText(trace.budget)}</div>` : ""}
          ${step.aospPath ? `<div class="trace-step-path"><strong>AOSP PATH:</strong> ${esc(step.aospPath)}</div>` : ""}
          ${trace.adbCmd ? buildAdbCardHtml(trace.adbCmd, `Capture & inspect "${trace.title}" live via ADB / Perfetto`) : ""}
        `;
      }

      el.inspectorInternals.innerHTML = formatRichText(step.techNote || "");

      if (el.specsSection) {
        el.specsSection.hidden = true;
        el.inspectorSpecs.innerHTML = "";
      }

      if (el.flowSection && el.inspectorFlow) {
        el.flowSection.hidden = false;
        el.inspectorFlow.innerHTML = trace.steps.map((s, idx) => `
          <button type="button" class="flow-node flow-node-btn ${idx === stepIdx ? "is-active" : ""}" data-trace-step-jump="${idx}">
            <span class="flow-step-idx">${idx + 1}</span>
            <span>${esc(s.actor)}</span>
          </button>
          ${idx < trace.steps.length - 1 ? `<span class="flow-arrow" aria-hidden="true">&rarr;</span>` : ""}
        `).join("");
      }

      const traceChips = [step.layerName, step.actor, step.sfx].filter(Boolean);
      if (el.termsSection) el.termsSection.hidden = !traceChips.length;
      el.inspectorTerms.innerHTML = traceChips
        .map((t) => `<span class="term-chip">${esc(t)}</span>`)
        .join("");

      el.inspectorProtip.innerHTML = formatRichText("Orbit and zoom the 3D manga tower while stepping through! Click any step pill in Execution Flow or click any deck on stage to jump straight to that layer.");

      // Populate Tab 2 (AOSP & ADB Lab) for the active trace & linked module
      const uniquePaths = [];
      if (step.aospPath) uniquePaths.push(step.aospPath);
      trace.steps.forEach((s) => {
        if (s.aospPath && !uniquePaths.includes(s.aospPath)) uniquePaths.push(s.aospPath);
      });
      const labCmds = [];
      if (trace.adbCmd) {
        labCmds.push({ cmd: trace.adbCmd, note: `Primary trace inspection command for "${trace.title}" (${trace.budget || "full-stack"}).` });
      }
      const linkedMod = ITEMS_BY_ID.get(step.moduleId);
      if (linkedMod && Array.isArray(linkedMod.adbCommands)) {
        linkedMod.adbCommands.forEach((c) => {
          if (c && c.cmd && !labCmds.some((x) => x.cmd === c.cmd)) {
            labCmds.push(c);
          }
        });
      }
      renderLabContent(uniquePaths, labCmds, step.aospPath || "");

      renderQuizBox();
      syncInspectorTabsUI();
      return;
    }

    if (el.traceInspectorStrip) {
      el.traceInspectorStrip.hidden = true;
      el.traceInspectorStrip.innerHTML = "";
    }

    const item = ITEMS_BY_ID.get(state.selectedId) || ITEMS_BY_ID.get(mode.defaultPartId);
    if (!item) return;

    const isFound = state.discovered.has(item.id);
    el.inspectorBadge.textContent = item.badge || mode.tag;
    el.inspectorStatus.textContent = isFound ? "READ" : "NEW!";
    el.inspectorTitle.textContent = item.name || "";
    el.inspectorNarrator.innerHTML = formatRichText(item.narrator || "");
    el.cloudKicker.textContent = `${(item.shortLabel || item.name || "MODULE").toUpperCase()} SAYS:`;
    el.inspectorCloud.innerHTML = formatRichText(item.cloud || "");
    el.inspectorInternals.innerHTML = formatRichText(item.internals || "");

    const specs = Array.isArray(item.specs) ? item.specs.filter(Boolean) : [];
    if (el.specsSection && el.inspectorSpecs) {
      el.specsSection.hidden = specs.length === 0;
      el.inspectorSpecs.innerHTML = specs.map((s) => `<li>${formatRichText(s)}</li>`).join("");
    }

    const flow = Array.isArray(item.flow) ? item.flow.filter(Boolean) : [];
    if (el.flowSection && el.inspectorFlow) {
      el.flowSection.hidden = flow.length === 0;
      el.inspectorFlow.innerHTML = flow.map((stepText, idx) => `
        <span class="flow-node">
          <span class="flow-step-idx">${idx + 1}</span>
          <span>${esc(stepText)}</span>
        </span>
        ${idx < flow.length - 1 ? `<span class="flow-arrow" aria-hidden="true">&rarr;</span>` : ""}
      `).join("");
    }

    const terms = Array.isArray(item.terms) ? item.terms.filter(Boolean) : [];
    if (el.termsSection) el.termsSection.hidden = terms.length === 0;
    el.inspectorTerms.innerHTML = terms
      .map((term) => `<span class="term-chip">${esc(term)}</span>`)
      .join("");

    el.inspectorProtip.innerHTML = formatRichText(item.proTip || "");

    renderLabContent(item.aospPaths || [], item.adbCommands || []);
    renderQuizBox();
    syncInspectorTabsUI();
  }

  function renderQuizBox() {
    const mode = getCurrentMode();
    const quizList = getChapterQuizList(mode.id);
    const { solved, total } = getChapterQuizStats(mode.id);

    if (el.tabQuizLabel) {
      el.tabQuizLabel.textContent = `Quiz (${solved}/${total})`;
    }

    if (!quizList.length) {
      el.quizBox.innerHTML = `<p class="lab-empty-note">No mastery quiz questions available for this chapter.</p>`;
      return;
    }

    const curIdx = Math.max(0, Math.min(quizList.length - 1, state.quizActiveIdx[mode.id] || 0));
    state.quizActiveIdx[mode.id] = curIdx;
    const quiz = quizList[curIdx];
    const ansKey = `${mode.id}:${curIdx}`;
    const answered = state.quizAnswers[ansKey];
    const letters = ["A", "B", "C", "D", "E", "F"];
    const allClear = solved === total && total > 0;

    el.quizBox.innerHTML = `
      <div class="quiz-header">
        <span class="quiz-tag">MASTERY QUIZ &middot; ${esc(mode.chNum)}</span>
        <span class="quiz-score-badge ${allClear ? "is-all-clear" : ""}">${solved}/${total} CLEAR</span>
      </div>

      <div class="quiz-nav-strip" role="group" aria-label="Select chapter question">
        ${quizList.map((_, idx) => {
          const a = state.quizAnswers[`${mode.id}:${idx}`];
          const isSolved = a && a.isCorrect;
          const statusMark = isSolved ? " &#10003;" : (a && !a.isCorrect ? " !" : "");
          return `
            <button type="button" class="quiz-pill ${idx === curIdx ? "is-active" : ""} ${isSolved ? "is-solved" : ""}" data-quiz-q="${idx}">
              Q${idx + 1}${statusMark}
            </button>
          `;
        }).join("")}
      </div>

      <p class="quiz-question">Q${curIdx + 1}. ${formatRichText(quiz.question)}</p>

      <div class="quiz-options">
        ${(quiz.options || []).map((opt, idx) => {
          let cls = "";
          if (answered && answered.pickedIndex === idx) {
            cls = answered.isCorrect ? "is-correct" : "is-wrong";
          } else if (answered && answered.isCorrect && idx === quiz.answerIndex) {
            cls = "is-correct";
          }
          return `
            <button type="button" class="quiz-option ${cls}" data-quiz-opt="${idx}">
              <span class="quiz-opt-letter">${letters[idx] || idx + 1}</span>
              <span>${formatRichText(opt)}</span>
            </button>
          `;
        }).join("")}
      </div>

      ${answered ? `
        <div class="quiz-feedback">
          ${answered.isCorrect
            ? `<strong>CORRECT!!</strong> ${formatRichText(quiz.explain || "")}`
            : "Not quite! Orbit the 3D layers, check Internals or AOSP Lab, and try another option."}
        </div>
      ` : ""}

      <div class="quiz-footer">
        <button type="button" class="manga-btn manga-btn-sm" data-quiz-step="-1" ${curIdx === 0 ? "disabled" : ""}>&larr; Prev Q</button>
        <span class="quiz-progress-label">Question ${curIdx + 1} / ${total}</span>
        <button type="button" class="manga-btn manga-btn-sm manga-btn-cta" data-quiz-step="1" ${curIdx >= total - 1 ? "disabled" : ""}>Next Q &rarr;</button>
      </div>
    `;
  }

  function findMatchTag(entry, tokens) {
    for (const p of entry.aospPaths || []) {
      const lp = p.toLowerCase();
      if (tokens.some((tok) => lp.includes(tok))) return `PATH: ${p}`;
    }
    for (const c of entry.adbCommands || []) {
      const lc = `${c.cmd || ""} ${c.note || ""}`.toLowerCase();
      if (tokens.some((tok) => lc.includes(tok))) return `ADB: ${c.cmd}`;
    }
    return "";
  }

  function renderStackModalList() {
    const rawQuery = (state.searchQuery || "").trim();
    const query = rawQuery.toLowerCase();

    if (el.btnClearSearch) {
      el.btnClearSearch.hidden = rawQuery.length === 0;
    }

    if (query.length > 0) {
      const tokens = query.split(/\s+/).filter(Boolean);
      const matches = SEARCH_INDEX.filter((entry) => tokens.every((tok) => entry.haystack.includes(tok)));

      if (el.modalSearchMeta) {
        el.modalSearchMeta.textContent = `${matches.length} ${matches.length === 1 ? "MATCH" : "MATCHES"} FOR "${rawQuery}"`;
      }

      if (!matches.length) {
        el.stackCutawayList.innerHTML = `
          <div class="search-empty-state">
            No matching components, AOSP paths, or ADB commands for "${esc(rawQuery)}". Try terms like "Binder", "SurfaceFlinger", "Zygote", "dumpsys", "perfetto", or "UFS".
          </div>
        `;
        return;
      }

      el.stackCutawayList.innerHTML = matches.map((entry) => {
        const matchTag = findMatchTag(entry, tokens);
        return `
          <button
            type="button"
            class="stack-layer-card"
            data-jump-kind="${esc(entry.kind)}"
            data-jump-id="${esc(entry.id)}"
            data-jump-mode="${entry.modeIndex}"
            data-jump-focus="${esc(entry.focusId || "all")}"
          >
            <div class="stack-layer-body">
              <span class="stack-layer-title">${esc(entry.title)}</span>
              <span class="stack-layer-sub">${esc(truncateWords(entry.subtitle, 105))}</span>
              ${matchTag ? `<span class="search-match-tag">${esc(matchTag)}</span>` : ""}
            </div>
            <span class="stack-layer-meta">${esc(entry.categoryLabel)} &rarr;</span>
          </button>
        `;
      }).join("");
      return;
    }

    if (el.modalSearchMeta) {
      el.modalSearchMeta.textContent = `${DATA.modes.length} CHAPTERS · ${DISCOVERABLE_IDS.size} COMPONENTS & BOOT STEPS · ${(DATA.traces || []).length} SIGNAL TRACES`;
    }

    const chapterCards = [
      { title: "Ch.00 · 3D Android Device", sub: "Inked flagship smartphone + manga Bugdroid splash & rear camera visor", modeIdx: 0, focus: "all" },
      { title: "Ch.01 · 3D Silicon Teardown", sub: "OLED Glass, CNC Frame, Sumi PCB + 5 Raised Chips, Battery, Rear Shell", modeIdx: 1, focus: "all" },
      ...(DATA.stackDecks || []).map((d) => ({
        title: `Ch.02 · ${d.title}`,
        sub: `${d.tierCode || ""} ${d.tag}`.trim(),
        modeIdx: 2,
        focus: d.id
      })),
      { title: "Ch.03 · Live 3D Signal Tracer", sub: "Watch real taps, 120Hz frames, photos, volume keys, and Doze pushes race across all 5 decks", modeIdx: 3, focus: "all" }
    ];

    const traceCards = (DATA.traces || []).map((t) => `
      <button
        type="button"
        class="stack-layer-card"
        data-jump-kind="trace"
        data-jump-id="${esc(t.id)}"
        data-jump-mode="3"
        data-jump-focus="all"
      >
        <div class="stack-layer-body">
          <span class="stack-layer-title">${esc(t.title)}</span>
          <span class="stack-layer-sub">${esc(truncateWords(t.summary || "", 110))}</span>
          ${t.budget ? `<span class="search-match-tag">BUDGET: ${esc(truncateWords(t.budget, 64))} · ${(t.steps || []).length} STEPS</span>` : ""}
        </div>
        <span class="stack-layer-meta">TRACE &rarr;</span>
      </button>
    `).join("");

    el.stackCutawayList.innerHTML = `
      <span class="modal-section-heading">CHAPTERS &amp; 5-TIER ARCHITECTURE DECKS</span>
      ${chapterCards.map((item) => `
        <button type="button" class="stack-layer-card" data-jump-kind="chapter" data-jump-mode="${item.modeIdx}" data-jump-focus="${esc(item.focus || "all")}">
          <div class="stack-layer-body">
            <span class="stack-layer-title">${esc(item.title)}</span>
            <span class="stack-layer-sub">${esc(item.sub)}</span>
          </div>
          <span class="stack-layer-meta">JUMP &rarr;</span>
        </button>
      `).join("")}
      <span class="modal-section-heading">LIVE 3D SIGNAL TRACES (CH.03)</span>
      ${traceCards}
    `;
  }

  function renderAll() {
    saveProgress();
    renderMasthead();
    renderControlsBar();
    renderScene3D();
    renderBootStrip();
    renderInspector();
    if (!el.modalBackdrop.hidden) {
      renderStackModalList();
    }
  }

  /* ---------- Mode, Focus & Selection Actions ---------- */
  function syncSceneSelectionInPlace() {
    const sel = state.selectedId;
    const isTracer = getCurrentMode().id === "tracer";
    el.sceneRig.querySelectorAll(".chip-3d").forEach((node) => {
      node.classList.toggle("is-selected", !isTracer && node.getAttribute("data-part") === sel);
    });
    el.sceneRig.querySelectorAll(".slab-3d").forEach((node) => {
      node.classList.toggle("is-selected", !isTracer && node.getAttribute("data-slab-id") === sel);
    });
  }

  function selectPart(partId, sfxText = "PING!") {
    if (!partId || !ITEMS_BY_ID.has(partId)) return;
    const wasNew = !state.discovered.has(partId);
    state.selectedId = partId;
    state.discovered.add(partId);
    if (wasNew) triggerSfx(sfxText);
    saveProgress();
    renderMasthead();
    syncSceneSelectionInPlace();
    renderBootStrip();
    renderInspector();
    syncCalloutsOnce();
    if (!el.modalBackdrop.hidden) {
      renderStackModalList();
    }
  }

  function setHardwareFocus(slabId) {
    const target = (slabId !== "all" && state.hwFocus === slabId) ? "all" : slabId;
    state.hwFocus = target;
    state.camPreset = "iso";
    if (target === "hw-pcb") {
      state.selectedId = "hw-soc";
      state.discovered.add("hw-soc");
      state.cam = { rotX: 9, rotY: -16, rotZ: 0, zoom: 1.08 };
    } else if (target === "all") {
      state.cam = { ...DEFAULT_CAMERAS.hardware };
    } else {
      state.selectedId = target;
      state.discovered.add(target);
      state.cam = { rotX: 11, rotY: -20, rotZ: 0, zoom: 1.04 };
    }
    triggerSfx(target === "all" ? "ALL SLABS!" : "SHING! PEEL!");
    renderAll();
  }

  function setStackFocus(deckId) {
    const target = (deckId !== "all" && state.stackFocus === deckId) ? "all" : deckId;
    state.stackFocus = target;
    state.camPreset = "iso";
    if (target === "all") {
      state.cam = { ...DEFAULT_CAMERAS.stack };
    } else {
      const deck = DATA.stackDecks.find((d) => d.id === target);
      if (deck && deck.modules[0]) {
        state.selectedId = deck.modules[0].id;
        state.discovered.add(deck.modules[0].id);
      }
      state.cam = { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 };
    }
    triggerSfx(target === "all" ? "ALL DECKS!" : "SHING! PEEL!");
    renderAll();
  }

  function goToMode(nextIdx, opts = {}) {
    const clamped = Math.max(0, Math.min(DATA.modes.length - 1, nextIdx));
    stopTraceAutoPlay();
    stopAutoOrbit();
    state.modeIndex = clamped;
    const mode = getCurrentMode();

    state.explodePct = 100;
    state.hwFocus = opts.hwFocus || "all";
    state.stackFocus = opts.stackFocus || "all";
    state.cam = { ...DEFAULT_CAMERAS[mode.id] };
    state.camPreset = "iso";

    if (mode.id === "hardware" && state.hwFocus !== "all") {
      state.cam = state.hwFocus === "hw-pcb"
        ? { rotX: 9, rotY: -16, rotZ: 0, zoom: 1.08 }
        : { rotX: 11, rotY: -20, rotZ: 0, zoom: 1.04 };
    }

    if (mode.id === "stack" && state.stackFocus !== "all") {
      state.cam = { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 };
    }

    if (opts.traceId && mode.id === "tracer") {
      state.traceId = opts.traceId;
      state.traceStep = 0;
    }

    if (opts.selectedId && ITEMS_BY_ID.has(opts.selectedId)) {
      state.selectedId = opts.selectedId;
    } else if (opts.stackFocus && opts.stackFocus !== "all" && mode.id === "stack") {
      const deck = DATA.stackDecks.find((d) => d.id === opts.stackFocus);
      state.selectedId = (deck && deck.modules[0]) ? deck.modules[0].id : mode.defaultPartId;
    } else if (opts.hwFocus && opts.hwFocus !== "all" && mode.id === "hardware") {
      state.selectedId = opts.hwFocus === "hw-pcb" ? "hw-soc" : opts.hwFocus;
    } else {
      state.selectedId = mode.defaultPartId;
    }

    if (state.selectedId && ITEMS_BY_ID.has(state.selectedId)) {
      state.discovered.add(state.selectedId);
    }
    triggerSfx(opts.sfx || (clamped === 0 ? "SNAP!" : "KABOOM!!"));
    renderAll();
  }

  /* ---------- Interactive 3D Pointer Drag Orbit & Pinch/Wheel Zoom ---------- */
  let dragState = null;
  let suppressNextClick = false;
  const activePointers = new Map();
  let pinchStartDist = 0;
  let pinchStartZoom = 1;

  el.viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (e.target.closest(".floating-cloud") || e.target.closest(".viewport-zoom-hud") || e.target.closest(".chip-dive-tag")) return;

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 2) {
      const pts = [...activePointers.values()];
      pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchStartZoom = state.cam.zoom;
      dragState = null;
      return;
    }

    dragState = {
      startX: e.clientX,
      startY: e.clientY,
      startRotX: state.cam.rotX,
      startRotY: state.cam.rotY,
      startRotZ: state.cam.rotZ,
      moved: false
    };
  });

  window.addEventListener("pointermove", (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (activePointers.size === 2 && pinchStartDist > 0) {
      const pts = [...activePointers.values()];
      const curDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      setZoom(pinchStartZoom * (curDist / pinchStartDist), true);
      return;
    }

    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) > 6) {
      dragState.moved = true;
      state.camPreset = "custom";
      stopAutoOrbit();
      el.viewport.classList.add("is-dragging");
      renderControlsBar();
    }
    if (!dragState.moved) return;

    const modeId = getCurrentMode().id;
    state.cam.rotX = Math.max(-85, Math.min(85, dragState.startRotX - dy * 0.38));
    if (modeId === "stack" || modeId === "tracer") {
      state.cam.rotZ = dragState.startRotZ + dx * 0.42;
    } else {
      state.cam.rotY = dragState.startRotY + dx * 0.45;
    }
    applyCameraTransform();
    syncCalloutsOnce();
  });

  function clearPointer(e) {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) pinchStartDist = 0;
    if (!dragState) return;
    if (dragState.moved) {
      suppressNextClick = true;
      setTimeout(() => { suppressNextClick = false; }, 40);
    }
    dragState = null;
    el.viewport.classList.remove("is-dragging");
  }

  window.addEventListener("pointerup", clearPointer);
  window.addEventListener("pointercancel", clearPointer);

  el.viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.08 : 0.08;
    setZoom(state.cam.zoom + delta, true);
  }, { passive: false });

  /* ---------- HUD Zoom Buttons & Ink Mode Toggle ---------- */
  el.hudZoomOut.addEventListener("click", () => setZoom(state.cam.zoom - 0.15));
  el.hudZoomIn.addEventListener("click", () => setZoom(state.cam.zoom + 0.15));
  el.hudZoomReset.addEventListener("click", resetCurrentCamera);

  if (el.btnThemeStyle) {
    el.btnThemeStyle.addEventListener("click", () => {
      state.visualTheme = state.visualTheme === "color" ? "manga" : "color";
      saveProgress();
      renderAll();
      triggerSfx(state.visualTheme === "color" ? "COLOR 3D!!" : "MANGA INK!!");
    });
  }

  el.btnInkMode.addEventListener("click", () => {
    state.pureBw = !state.pureBw;
    saveProgress();
    renderMasthead();
    triggerSfx(state.pureBw ? "PURE B&W!" : "+RED INK!");
  });

  /* ---------- Event Delegation ---------- */
  el.modeNav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mode-index]");
    if (!btn) return;
    goToMode(Number(btn.getAttribute("data-mode-index")));
  });

  el.btnPrevMode.addEventListener("click", () => {
    if (state.modeIndex > 0) goToMode(state.modeIndex - 1);
  });

  el.btnPrimaryCta.addEventListener("click", () => {
    if (state.modeIndex < DATA.modes.length - 1) {
      goToMode(state.modeIndex + 1);
    } else {
      goToMode(0, { sfx: "SNAP!" });
    }
  });

  el.btnReassemble.addEventListener("click", () => {
    goToMode(0, { sfx: "SNAP!" });
  });

  el.controlsBar.addEventListener("input", (e) => {
    if (e.target && e.target.id === "zoom-slider") {
      setZoom(Number(e.target.value) / 100, true);
      return;
    }

    if (e.target && e.target.id === "explode-slider") {
      state.explodePct = Number(e.target.value);
      const valEl = document.getElementById("explode-val");
      if (valEl) valEl.textContent = `${state.explodePct}%`;
      el.viewport.classList.add("is-sliding");
      const modeId = getCurrentMode().id;
      const spread = state.explodePct / 100;
      if (modeId === "hardware") {
        const fIdx = state.hwFocus === "all" ? -1 : DATA.hardwareSlabs.findIndex((s) => s.id === state.hwFocus);
        DATA.hardwareSlabs.forEach((slab, idx) => {
          const pos = getHardwareSlabTransform(slab, spread, fIdx, idx);
          const node = el.sceneRig.querySelector(`[data-slab-id="${slab.id}"]`);
          if (node) node.style.transform = `translate3d(0, ${pos.y}px, ${pos.z}px)`;
        });
      } else if (modeId === "stack" || modeId === "tracer") {
        const isTracer = modeId === "tracer";
        const fIdx = (!isTracer && state.stackFocus !== "all") ? DATA.stackDecks.findIndex((d) => d.id === state.stackFocus) : -1;
        DATA.stackDecks.forEach((deck, idx) => {
          const pos = getDeckTransform(deck, spread, isTracer, fIdx, idx);
          const node = el.sceneRig.querySelector(`[data-slab-id="${deck.id}"]`);
          if (node) node.style.transform = `translate3d(0, ${pos.y}px, ${pos.z}px)`;
        });
      }
      syncCalloutsOnce();
    }
  });

  el.controlsBar.addEventListener("change", (e) => {
    if (e.target && e.target.id === "explode-slider") {
      el.viewport.classList.remove("is-sliding");
      renderScene3D();
    }
  });

  el.controlsBar.addEventListener("click", (e) => {
    if (e.target.closest("#btn-zoom-out")) {
      setZoom(state.cam.zoom - 0.15);
      return;
    }
    if (e.target.closest("#btn-zoom-in")) {
      setZoom(state.cam.zoom + 0.15);
      return;
    }
    if (e.target.closest("#btn-reset-view")) {
      resetCurrentCamera();
      return;
    }
    if (e.target.closest("#btn-toggle-callouts")) {
      state.showCallouts = !state.showCallouts;
      saveProgress();
      renderControlsBar();
      syncCalloutsOnce();
      return;
    }

    const presetBtn = e.target.closest("[data-cam-preset]");
    if (presetBtn) {
      stopAutoOrbit();
      const preset = presetBtn.getAttribute("data-cam-preset");
      state.camPreset = preset;
      const modeId = getCurrentMode().id;
      const curZoom = state.cam.zoom;
      if (preset === "iso") {
        state.cam = { ...DEFAULT_CAMERAS[modeId], zoom: curZoom };
      } else if (preset === "front") {
        state.cam = (modeId === "stack" || modeId === "tracer")
          ? { rotX: 68, rotY: 0, rotZ: 0, zoom: curZoom }
          : { rotX: 3, rotY: 0, rotZ: 0, zoom: curZoom };
      } else if (preset === "side") {
        state.cam = (modeId === "stack" || modeId === "tracer")
          ? { rotX: 80, rotY: 0, rotZ: -4, zoom: curZoom }
          : { rotX: 10, rotY: -76, rotZ: 0, zoom: curZoom };
      } else if (preset === "top") {
        state.cam = (modeId === "stack" || modeId === "tracer")
          ? { rotX: 22, rotY: 0, rotZ: -12, zoom: curZoom }
          : { rotX: 58, rotY: 0, rotZ: -20, zoom: curZoom };
      }
      applyCameraTransform();
      renderControlsBar();
      animateCalloutSync(560);
      return;
    }

    if (e.target.closest("#btn-auto-orbit")) {
      if (state.autoOrbit) {
        stopAutoOrbit();
        renderControlsBar();
      } else {
        state.autoOrbit = true;
        el.viewport.classList.add("is-auto-orbit");
        renderControlsBar();
        startAutoOrbitLoop();
      }
      return;
    }

    const hwFocusBtn = e.target.closest("[data-hw-focus]");
    if (hwFocusBtn) {
      setHardwareFocus(hwFocusBtn.getAttribute("data-hw-focus"));
      return;
    }

    const stackFocusBtn = e.target.closest("[data-stack-focus]");
    if (stackFocusBtn) {
      setStackFocus(stackFocusBtn.getAttribute("data-stack-focus"));
      return;
    }

    const traceScenarioBtn = e.target.closest("[data-trace-id]");
    if (traceScenarioBtn) {
      stopTraceAutoPlay();
      state.traceId = traceScenarioBtn.getAttribute("data-trace-id");
      state.traceStep = 0;
      const t = getCurrentTrace();
      if (t && t.steps && t.steps[0]) triggerSfx(t.steps[0].sfx);
      renderAll();
      return;
    }

    if (e.target.closest("#btn-trace-prev")) {
      stopTraceAutoPlay();
      if (state.traceStep > 0) {
        state.traceStep -= 1;
        renderAll();
      }
      return;
    }

    if (e.target.closest("#btn-trace-next")) {
      stopTraceAutoPlay();
      const trace = getCurrentTrace();
      state.traceStep = (state.traceStep + 1) % trace.steps.length;
      triggerSfx(trace.steps[state.traceStep].sfx);
      renderAll();
      return;
    }

    if (e.target.closest("#btn-trace-play")) {
      if (state.traceTimer) {
        stopTraceAutoPlay();
        renderControlsBar();
      } else {
        state.traceTimer = setInterval(() => {
          const trace = getCurrentTrace();
          state.traceStep = (state.traceStep + 1) % trace.steps.length;
          triggerSfx(trace.steps[state.traceStep].sfx);
          renderAll();
        }, 2300);
        renderControlsBar();
      }
    }
  });

  el.viewport.addEventListener("click", (e) => {
    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }
    if (e.target.closest(".viewport-zoom-hud")) return;

    const calloutBtn = e.target.closest("[data-callout-part]");
    if (calloutBtn) {
      const pid = calloutBtn.getAttribute("data-callout-part");
      if (getCurrentMode().id === "hardware" && pid === "hw-soc" && state.hwFocus === "all") {
        setHardwareFocus("hw-pcb");
        return;
      }
      selectPart(pid);
      return;
    }

    const diveBtn = e.target.closest("[data-action='dive-stack']");
    if (diveBtn) {
      goToMode(2, { sfx: "ZAP! OS TOWER!" });
      return;
    }

    const explodeBtn = e.target.closest("[data-action='explode-hardware']");
    if (explodeBtn) {
      goToMode(1, { sfx: "KABOOM!!" });
      return;
    }

    const partEl = e.target.closest("[data-part]");
    if (partEl) {
      const pid = partEl.getAttribute("data-part");
      if (getCurrentMode().id === "hardware" && pid === "hw-pcb" && state.hwFocus === "all") {
        setHardwareFocus("hw-pcb");
        return;
      }
      selectPart(pid);
      return;
    }

    const deckEl = e.target.closest("[data-deck-click]");
    if (deckEl) {
      const deckId = deckEl.getAttribute("data-deck-click");
      if (getCurrentMode().id === "tracer") {
        const trace = getCurrentTrace();
        const matchIdx = trace.steps.findIndex((s) => s.deckId === deckId);
        if (matchIdx !== -1) {
          stopTraceAutoPlay();
          state.traceStep = matchIdx;
          triggerSfx(trace.steps[matchIdx].sfx);
          renderAll();
        }
      } else {
        setStackFocus(deckId);
      }
    }
  });

  el.viewport.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const interactive = e.target.closest("[role='button']");
    if (!interactive) return;
    e.preventDefault();
    interactive.click();
  });

  el.bootStrip.addEventListener("click", (e) => {
    const bootBtn = e.target.closest("[data-part]");
    if (bootBtn) {
      selectPart(bootBtn.getAttribute("data-part"), "BOOT!");
    }
  });

  /* ---------- Inspector Tabs, Copy Buttons, Trace Step Jumps & Quiz Deck ---------- */
  if (el.inspectorTabs) {
    el.inspectorTabs.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-inspector-tab]");
      if (!tabBtn) return;
      setInspectorTab(tabBtn.getAttribute("data-inspector-tab"));
    });
  }

  if (el.inspectorPanel) {
    el.inspectorPanel.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-cmd]");
      if (copyBtn) {
        copyToClipboard(copyBtn.getAttribute("data-copy-cmd"), copyBtn);
        return;
      }

      const flowStepBtn = e.target.closest("[data-trace-step-jump]");
      if (flowStepBtn && getCurrentMode().id === "tracer") {
        const nextStep = Number(flowStepBtn.getAttribute("data-trace-step-jump"));
        const trace = getCurrentTrace();
        if (!Number.isNaN(nextStep) && trace && trace.steps[nextStep]) {
          stopTraceAutoPlay();
          state.traceStep = nextStep;
          triggerSfx(trace.steps[nextStep].sfx);
          renderAll();
        }
      }
    });
  }

  el.quizBox.addEventListener("click", (e) => {
    const mode = getCurrentMode();
    const quizList = getChapterQuizList(mode.id);
    if (!quizList.length) return;

    const qPill = e.target.closest("[data-quiz-q]");
    if (qPill) {
      state.quizActiveIdx[mode.id] = Number(qPill.getAttribute("data-quiz-q"));
      renderQuizBox();
      return;
    }

    const stepBtn = e.target.closest("[data-quiz-step]");
    if (stepBtn) {
      const delta = Number(stepBtn.getAttribute("data-quiz-step"));
      const cur = state.quizActiveIdx[mode.id] || 0;
      state.quizActiveIdx[mode.id] = Math.max(0, Math.min(quizList.length - 1, cur + delta));
      renderQuizBox();
      return;
    }

    const optBtn = e.target.closest("[data-quiz-opt]");
    if (!optBtn) return;
    const curIdx = state.quizActiveIdx[mode.id] || 0;
    const quiz = quizList[curIdx];
    const picked = Number(optBtn.getAttribute("data-quiz-opt"));
    const isCorrect = picked === quiz.answerIndex;
    state.quizAnswers[`${mode.id}:${curIdx}`] = { pickedIndex: picked, isCorrect };
    saveProgress();
    if (isCorrect) triggerSfx("CORRECT!!");
    renderQuizBox();
  });

  /* ---------- Searchable Encyclopedia Index Modal ---------- */
  el.btnStackMap.addEventListener("click", () => {
    renderStackModalList();
    el.modalBackdrop.hidden = false;
    if (el.indexSearchInput) {
      el.indexSearchInput.value = state.searchQuery;
      el.indexSearchInput.focus();
      el.indexSearchInput.select();
    } else {
      el.modalClose.focus();
    }
  });

  function closeModal() {
    el.modalBackdrop.hidden = true;
    el.btnStackMap.focus();
  }

  el.modalClose.addEventListener("click", closeModal);
  el.modalBackdrop.addEventListener("click", (e) => {
    if (e.target === el.modalBackdrop) closeModal();
  });

  if (el.indexSearchInput) {
    el.indexSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value || "";
      renderStackModalList();
    });
  }

  if (el.btnClearSearch) {
    el.btnClearSearch.addEventListener("click", () => {
      state.searchQuery = "";
      if (el.indexSearchInput) {
        el.indexSearchInput.value = "";
        el.indexSearchInput.focus();
      }
      renderStackModalList();
    });
  }

  el.stackCutawayList.addEventListener("click", (e) => {
    const card = e.target.closest("[data-jump-mode]");
    if (!card) return;
    const kind = card.getAttribute("data-jump-kind") || "chapter";
    const jumpId = card.getAttribute("data-jump-id") || "";
    const modeIdx = Number(card.getAttribute("data-jump-mode"));
    const focus = card.getAttribute("data-jump-focus") || "all";
    closeModal();

    if (kind === "trace") {
      goToMode(3, { traceId: jumpId, sfx: "ZAP! TRACE!" });
      return;
    }

    if (kind === "item" && ITEMS_BY_ID.has(jumpId)) {
      const target = ITEMS_BY_ID.get(jumpId);
      goToMode(target.modeIndex, {
        hwFocus: target.modeIndex === 1 ? (target.focusId || "all") : "all",
        stackFocus: target.modeIndex === 2 ? (target.focusId || "all") : "all",
        selectedId: target.id,
        sfx: target.isBootStep ? "BOOT!" : "SHING! PEEL!"
      });
      return;
    }

    goToMode(modeIdx, {
      hwFocus: modeIdx === 1 ? (focus || "all") : "all",
      stackFocus: modeIdx === 2 ? (focus || "all") : "all"
    });
  });

  window.addEventListener("resize", () => syncCalloutsOnce());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.modalBackdrop.hidden) {
      closeModal();
      return;
    }
    if (!el.modalBackdrop.hidden) return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "+" || e.key === "=") {
      setZoom(state.cam.zoom + 0.15);
    } else if (e.key === "-" || e.key === "_") {
      setZoom(state.cam.zoom - 0.15);
    } else if (e.key === "0") {
      resetCurrentCamera();
    }
  });

  /* ---------- Public Bridge for Story Mode, Failure Labs & Cheat-Sheet ---------- */
  window.ANDROID_MANGA_API = {
    esc,
    triggerSfx,
    copyToClipboard,
    choreograph(opts = {}) {
      stopTraceAutoPlay();
      stopAutoOrbit();
      const targetMode = typeof opts.modeIdx === "number" ? opts.modeIdx : state.modeIndex;
      state.modeIndex = Math.max(0, Math.min(DATA.modes.length - 1, targetMode));
      const mode = getCurrentMode();
      state.explodePct = 100;
      state.hwFocus = opts.hwFocus || "all";
      state.stackFocus = opts.stackFocus || "all";
      if (opts.traceId && mode.id === "tracer") {
        state.traceId = opts.traceId;
        state.traceStep = typeof opts.traceStep === "number" ? opts.traceStep : 0;
      }
      if (opts.selectedId && ITEMS_BY_ID.has(opts.selectedId)) {
        state.selectedId = opts.selectedId;
        state.discovered.add(opts.selectedId);
      } else {
        state.selectedId = mode.defaultPartId;
      }
      state.cam = opts.cam ? { ...opts.cam } : { ...DEFAULT_CAMERAS[mode.id] };
      if (opts.sfx) triggerSfx(opts.sfx);
      renderAll();
    },
    getProgressSummary() {
      let quizTotal = 0;
      let quizCorrect = 0;
      DATA.modes.forEach((m) => {
        const list = getChapterQuizList(m.id);
        quizTotal += list.length;
        list.forEach((_, idx) => {
          const ans = state.quizAnswers[`${m.id}:${idx}`];
          if (ans && ans.isCorrect) quizCorrect += 1;
        });
      });
      return {
        discovered: state.discovered.size,
        total: DISCOVERABLE_IDS.size,
        quizCorrect,
        quizTotal,
        rank: getRankTitle()
      };
    },
    getVisualTheme() {
      return state.visualTheme;
    },
    setVisualTheme(theme) {
      state.visualTheme = theme === "color" ? "color" : "manga";
      saveProgress();
      renderAll();
    },
    focusPartById(partId, opts = {}) {
      if (!partId) return false;
      if (ITEMS_BY_ID.has(partId)) {
        const target = ITEMS_BY_ID.get(partId);
        goToMode(target.modeIndex, {
          hwFocus: target.modeIndex === 1 ? (target.focusId || "all") : "all",
          stackFocus: target.modeIndex === 2 ? (target.focusId || "all") : "all",
          selectedId: target.id,
          sfx: opts.sfx || (target.isBootStep ? "BOOT!" : "SHING! FOCUS!")
        });
        return true;
      }
      const traceMatch = Array.isArray(DATA.traces) && DATA.traces.find((t) => t.id === partId);
      if (traceMatch) {
        goToMode(3, { traceId: traceMatch.id, sfx: opts.sfx || "ZAP! TRACE!" });
        return true;
      }
      return false;
    },
    resetProgress() {
      state.discovered = new Set([DATA.modes[0].defaultPartId]);
      state.quizAnswers = {};
      state.quizActiveIdx = {};
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
      triggerSfx("RESET!");
      renderAll();
    }
  };

  /* ---------- Apply Optional Deep-Link Query Parameters (?focus=, ?trace=) ---------- */
  try {
    const params = new URLSearchParams(window.location.search || "");
    const focusParam = params.get("focus");
    const traceParam = params.get("trace");
    if (traceParam && Array.isArray(DATA.traces) && DATA.traces.some((t) => t.id === traceParam)) {
      goToMode(3, { traceId: traceParam, sfx: "ZAP! TRACE!" });
    } else if (focusParam && ITEMS_BY_ID.has(focusParam)) {
      window.ANDROID_MANGA_API.focusPartById(focusParam, { sfx: "FOCUS!" });
    } else {
      renderAll();
    }
  } catch (_) {
    renderAll();
  }
})();
