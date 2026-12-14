/* ==========================================================================
   Android: Under the Hood — VOL. 02: Security Research Edition
   Guided 10-Scene Security Story Mode, 4 Interactive Audit & Break Labs,
   Printable 1-Page Security Researcher Cheat-Sheet & Progress Reset
   ========================================================================== */

(function () {
  "use strict";

  const API = window.ANDROID_MANGA_API;
  if (!API) return;

  const STORAGE_STORY_KEY = "android_uth_vol2_story_step_v1";

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_) { /* ignore */ }
  }

  /* ========================================================================
     1. GUIDED 10-SCENE SECURITY RESEARCHER STORY MODE
     ======================================================================== */
  const STORY_SCENES = [
    {
      act: "ACT I · PERIMETER & THREAT MODEL",
      title: "01. Map the 5-Layer Defense-in-Depth Model",
      copy: "Android assumes any single layer can have a bug. To audit an app or OS, think in trust boundaries: App Sandbox -> Framework Guards -> Rust/Scudo -> SELinux/Kernel -> Hardware Silicon!",
      sfx: "AUDIT!!",
      modeIdx: 0,
      selectedId: "dev-os",
      cam: { rotX: 7, rotY: -22, rotZ: 0, zoom: 1.0 }
    },
    {
      act: "ACT I · PERIMETER & THREAT MODEL",
      title: "02. Explode the Hardware Security Perimeter",
      copy: "Peel open the 5 physical slabs: Trusted UI / Anti-Tapjacking glass, JTAG-fused USB-C chassis, Hardware Trust PCB, Voltage-Glitch guards, and NFC/UWB/eSE rear antennas.",
      sfx: "SCAN!!",
      modeIdx: 1,
      hwFocus: "all",
      selectedId: "hw-glass",
      cam: { rotX: 16, rotY: -40, rotZ: 0, zoom: 0.88 }
    },
    {
      act: "ACT I · PERIMETER & THREAT MODEL",
      title: "03. ARMv9 MTE, PAC & Hardware Trust Silicon",
      copy: "Zoom into Slab 03! ARMv9 MTE stamps 16-byte RAM granules with 4-bit lock-and-key tags to trap Use-After-Free in silicon, while PAC signs return addresses against ROP chains.",
      sfx: "MTE LOCK!",
      modeIdx: 1,
      hwFocus: "hw-pcb",
      selectedId: "hw-soc",
      cam: { rotX: 9, rotY: -16, rotZ: 0, zoom: 1.08 }
    },
    {
      act: "ACT I · PERIMETER & THREAT MODEL",
      title: "04. StrongBox HSM & Weaver Anti-Brute-Force",
      copy: "StrongBox (like Titan M2) is a separate tamper-resistant security chip on the PCB. It enforces hardware PIN backoff (Weaver) and signs unforgeable Hardware Key Attestation certs.",
      sfx: "VAULT!",
      modeIdx: 1,
      hwFocus: "hw-pcb",
      selectedId: "hw-sensors",
      cam: { rotX: 10, rotY: -12, rotZ: 0, zoom: 1.12 }
    },
    {
      act: "ACT II · KERNEL & MANDATORY ACCESS CONTROL",
      title: "05. 8-Step Verified Boot & Hardware Attestation Chain",
      copy: "From immutable mask ROM & eFuses -> TF-A (EL3) -> pKVM (EL2) -> AVB 2.0 rollback check -> dm-verity -> SELinux Enforcing -> Weaver/FBE -> StrongBox Attestation!",
      sfx: "BOOT VERIFY!",
      modeIdx: 2,
      stackFocus: "layer-kernel",
      selectedId: "boot-rot",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.05 }
    },
    {
      act: "ACT II · KERNEL & MANDATORY ACCESS CONTROL",
      title: "06. SELinux Enforcing, MCS & CTS neverallow",
      copy: "Even UID 0 is caged by SELinux! Every process has a domain + unique MCS categories (`c100,c256`), and Google's CTS `neverallow` suite rejects overly permissive vendor rules.",
      sfx: "AVC DENY!",
      modeIdx: 2,
      stackFocus: "layer-kernel",
      selectedId: "sec-kern-selinux",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT III · RUST, SANDBOXES & FRAMEWORK GUARDS",
      title: "07. Memory-Safe Rust, Scudo & isolatedProcess",
      copy: "Android's shift to Rust (`keystore2`, UWB, Bluetooth, pvmfw) slashed memory-safety CVEs from 76% to <24%. Combine with `isolatedProcess` (`u0_i*`) for zero-privilege parsing!",
      sfx: "HARDENED!",
      modeIdx: 2,
      stackFocus: "layer-hal",
      selectedId: "sec-hal-rust",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT III · RUST, SANDBOXES & FRAMEWORK GUARDS",
      title: "08. Framework Guards: Binder Auth & Keystore2",
      copy: "Inside `system_server`, `Binder.getCallingUid()` is kernel-stamped and unforgeable. Watch out for Confused Deputy bugs (`enforceCallingOrSelfPermission` & `clearCallingIdentity` traps)!",
      sfx: "GUARD!",
      modeIdx: 2,
      stackFocus: "layer-framework",
      selectedId: "sec-fw-ipc-guard",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT III · RUST, SANDBOXES & FRAMEWORK GUARDS",
      title: "09. Auditing App IPC, WebViews & APK Binaries",
      copy: "On Deck 05 live the highest-frequency app bugs: exported components, Intent Redirection, mutable implicit PendingIntents, ContentProvider path traversal, and unsafe WebView JS bridges.",
      sfx: "INSPECT!",
      modeIdx: 2,
      stackFocus: "layer-apps",
      selectedId: "sec-app-ipc",
      cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.06 }
    },
    {
      act: "ACT IV · LIVE ATTACK-DEFENSE TRACES",
      title: "10. Watch Mitigations Trap Real Attacks Live!",
      copy: "Step through 5 full-stack security traces (Intent Redirection, SELinux AVC Denial, ARMv9 MTE UAF catch, StrongBox Attestation, TLS Pinning) — or open 'Audit Labs!' to test them live!",
      sfx: "DEFEND!!",
      modeIdx: 3,
      traceId: "trace-intent-hijack",
      traceStep: 0,
      cam: { rotX: 54, rotY: 0, rotZ: -24, zoom: 0.76 }
    }
  ];

  /* ========================================================================
     2. INTERACTIVE "AUDIT LABS!" SECURITY SIMULATORS STATE
     ======================================================================== */
  const SELINUX_MATRIX = {
    untrusted_app: {
      "block_boot": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:block_device:s0", tclass: "blk_file", perm: "read write",
        reason: "BLOCKED BY SELINUX + CTS NEVERALLOW! Untrusted apps can never open raw flash block partitions."
      },
      "other_app_data": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:app_data_file:s0:c210,c256", tclass: "file", perm: "open read",
        reason: "BLOCKED BY SELINUX MCS! Both apps share `untrusted_app`, but unique MCS categories (`c100` vs `c210`) isolate `/data/data/`."
      },
      "gpu_ioctl": {
        allowed: true, neverallow: false,
        tctx: "u:object_r:gpu_device:s0", tclass: "chr_file", perm: "ioctl",
        reason: "ALLOWED (FILTERED BY allowxperm)! Apps need GPU access for Vulkan/GLES — making vendor GPU `ioctl()` handlers the #1 kernel research surface!"
      },
      "ptrace_other": {
        allowed: false, neverallow: true,
        tctx: "u:r:untrusted_app:s0:c210,c256", tclass: "process", perm: "ptrace",
        reason: "BLOCKED BY SELINUX + CTS NEVERALLOW! Cross-app `ptrace` is forbidden so malware cannot dump another app's RAM."
      },
      "binder_keystore": {
        allowed: true, neverallow: false,
        tctx: "u:r:keystore:s0", tclass: "binder", perm: "call",
        reason: "ALLOWED TO CALL `keystore2`! Hardware KeyMint enforces per-UID key isolation so the app can only touch its OWN keys."
      }
    },
    isolated_app: {
      "block_boot": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:block_device:s0", tclass: "blk_file", perm: "read write",
        reason: "BLOCKED! `isolated_app` has zero device-node access and zero permissions."
      },
      "other_app_data": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:app_data_file:s0:c100,c256", tclass: "file", perm: "open read",
        reason: "BLOCKED! `isolated_app` cannot even open its OWN host app's `/data/data/` directory without an explicit passed FD!"
      },
      "gpu_ioctl": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:gpu_device:s0", tclass: "chr_file", perm: "ioctl",
        reason: "BLOCKED! Isolated renderer sandboxes have NO direct GPU driver access — reducing kernel attack surface dramatically!"
      },
      "ptrace_other": {
        allowed: false, neverallow: true,
        tctx: "u:r:untrusted_app:s0:c100,c256", tclass: "process", perm: "ptrace",
        reason: "BLOCKED! `isolated_app` is strictly caged with `seccomp-bpf` and zero `ptrace` rights."
      },
      "binder_keystore": {
        allowed: false, neverallow: true,
        tctx: "u:r:keystore:s0", tclass: "binder", perm: "call",
        reason: "BLOCKED! `isolated_app` cannot even query `servicemanager` or call `keystore2` directly!"
      }
    },
    mediacodec: {
      "block_boot": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:block_device:s0", tclass: "blk_file", perm: "read write",
        reason: "BLOCKED! Post-Stagefright split strips raw storage access from `mediacodec`."
      },
      "other_app_data": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:app_data_file:s0:c100,c256", tclass: "file", perm: "open read",
        reason: "BLOCKED! `media.swcodec` only receives explicit shared `DMA-BUF` / `ashmem` FDs — zero filesystem browsing!"
      },
      "gpu_ioctl": {
        allowed: true, neverallow: false,
        tctx: "u:object_r:gpu_device:s0", tclass: "chr_file", perm: "ioctl",
        reason: "ALLOWED (HARDWARE CODEC ONLY)! Hardware video codecs access dedicated V4L2/GPU nodes guarded by `allowxperm`."
      },
      "ptrace_other": {
        allowed: false, neverallow: true,
        tctx: "u:r:untrusted_app:s0:c100,c256", tclass: "process", perm: "ptrace",
        reason: "BLOCKED BY CTS NEVERALLOW! Media processes can never ptrace apps or system services."
      },
      "binder_keystore": {
        allowed: false, neverallow: true,
        tctx: "u:r:keystore:s0", tclass: "binder", perm: "call",
        reason: "BLOCKED! Decoders do not hold Keystore access; DRM keys live in isolated `mediadrmserver` + TEE."
      }
    },
    system_server: {
      "block_boot": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:block_device:s0", tclass: "blk_file", perm: "read write",
        reason: "BLOCKED EVEN FOR `system_server`! Raw partition writes belong strictly to `update_engine` / recovery, never `system_server`."
      },
      "other_app_data": {
        allowed: false, neverallow: true,
        tctx: "u:object_r:app_data_file:s0:c100,c256", tclass: "file", perm: "open read",
        reason: "BLOCKED BY CTS NEVERALLOW! Even `system_server` (UID 1000) is forbidden from directly reading arbitrary `app_data_file` contents!"
      },
      "gpu_ioctl": {
        allowed: true, neverallow: false,
        tctx: "u:object_r:gpu_device:s0", tclass: "chr_file", perm: "ioctl",
        reason: "ALLOWED (RESTRICTED)! Used for system UI compositing & boot/window surfaces via SurfaceFlinger."
      },
      "ptrace_other": {
        allowed: false, neverallow: true,
        tctx: "u:r:untrusted_app:s0:c100,c256", tclass: "process", perm: "ptrace",
        reason: "BLOCKED! Crash dumps are collected via dedicated `tombstoned` / signal IPC, not `system_server` ptrace."
      },
      "binder_keystore": {
        allowed: true, neverallow: false,
        tctx: "u:r:keystore:s0", tclass: "binder", perm: "call",
        reason: "ALLOWED! `system_server` manages lockscreen & Wi-Fi/VPN system key namespaces via Keystore2."
      }
    }
  };

  const BUG_MITIGATION_DEFS = {
    uaf: {
      label: "Native Heap Use-After-Free",
      catches: ["mte", "scudo"],
      best: "mte",
      trap: "SIGSEGV (SEGV_MTESERR) / Scudo Chunk Checksum Abort!",
      detail: "ARMv9 MTE re-tags freed 16-byte granules immediately on `free()`; Scudo quarantine + checksummed headers also disrupt deterministic UAF reuse."
    },
    heap_oob: {
      label: "Linear Heap Buffer Overflow",
      catches: ["mte", "scudo"],
      best: "mte",
      trap: "SIGSEGV (SEGV_MTESERR) / Scudo Corrupted Chunk Header!",
      detail: "Adjacent Scudo chunks carry distinct MTE 4-bit tags and CRC-checksummed headers, trapping out-of-bounds writes instantly."
    },
    rop: {
      label: "Stack Return-Address ROP",
      catches: ["pac", "cfi"],
      best: "pac",
      trap: "PAC Authentication Failure (Invalid Pointer Tag -> SIGSEGV)!",
      detail: "ARMv9 Pointer Authentication (`PACIASP`/`AUTIASP`) or ShadowCallStack (`x18`) cryptographically verifies return addresses before `RET`."
    },
    vtable: {
      label: "C++ Vtable / Indirect-Call Hijack",
      catches: ["cfi", "pac"],
      best: "cfi",
      trap: "SIGILL / SIGABRT (LLVM CFI Jump-Table Violation)!",
      detail: "LLVM CFI validates the exact type hash of every indirect call target before jumping, and BTI restricts jumps to valid landing pads."
    },
    io_uring: {
      label: "Kernel `io_uring` / `userfaultfd` Race",
      catches: ["seccomp"],
      best: "seccomp",
      trap: "SIGSYS (SECCOMP_RET_TRAP — Syscall Blocked Before Kernel Entry)!",
      detail: "Zygote's `seccomp-bpf` allowlist blocks `io_uring` and `userfaultfd` outright in `untrusted_app` processes before kernel code ever executes."
    }
  };

  const labState = {
    storyOpen: false,
    storyStep: Math.max(0, Math.min(STORY_SCENES.length - 1, Number(safeGet(STORAGE_STORY_KEY) || 0))),
    breakOpen: false,
    activeSim: "selinux", // "selinux" | "ipc" | "mte" | "attest"
    // Lab 1: SELinux
    seDomain: "untrusted_app",
    seAction: "block_boot",
    // Lab 2: IPC & Manifest Auditor
    ipcExported: true,
    ipcMutablePending: true,
    ipcForwardIntent: false,
    ipcUncheckedUri: false,
    ipcTargetSdk: 35,
    // Lab 3: Exploit Mitigation Matrix
    bugClass: "uaf",
    mitMte: true,
    mitScudo: true,
    mitPac: true,
    mitCfi: true,
    mitSeccomp: true,
    // Lab 4: Attestation & TLS Pinning
    attKeyLevel: "strongbox", // "strongbox" | "tee" | "software"
    attRequireStrongBox: true,
    attLocked: true,
    attGreenAvb: true,
    attServerNonce: true,
    tlsUserCa: true,
    tlsPinning: true,
    tlsReleaseUserCaBug: false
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
          <span class="story-badge">VOL.02 STORY</span>
          <span class="story-act">${esc(scene.act)}</span>
          <span class="story-counter">SCENE ${String(idx + 1).padStart(2, "0")} / ${STORY_SCENES.length}</span>
        </div>
        <div class="story-dots" role="tablist" aria-label="Security Story Mode scenes">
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
            ? `<button type="button" class="manga-btn manga-btn-sm manga-btn-spot" id="btn-story-to-break">Try Audit Labs! &rarr;</button>`
            : `<button type="button" class="manga-btn manga-btn-sm manga-btn-cta" id="btn-story-next">Next Panel &rarr;</button>`}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     "AUDIT LABS!" INTERACTIVE SECURITY SIMULATORS
     ======================================================================== */
  function sync3DToActiveSim(sfx) {
    if (labState.activeSim === "selinux") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-kernel",
        selectedId: "sec-kern-selinux",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: SELINUX"
      });
    } else if (labState.activeSim === "ipc") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-apps",
        selectedId: "sec-app-ipc",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: IPC"
      });
    } else if (labState.activeSim === "mte") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-hw",
        selectedId: "sec-hw-mte",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: MTE"
      });
    } else if (labState.activeSim === "attest") {
      API.choreograph({
        modeIdx: 2,
        stackFocus: "layer-framework",
        selectedId: "sec-fw-integrity",
        cam: { rotX: 34, rotY: 0, rotZ: -12, zoom: 1.04 },
        sfx: sfx || "LAB: ATTEST"
      });
    }
  }

  function renderSelinuxLab() {
    const dom = labState.seDomain;
    const act = labState.seAction;
    const res = SELINUX_MATRIX[dom][act];
    const sctx = dom === "untrusted_app" ? "u:r:untrusted_app:s0:c100,c256"
      : (dom === "isolated_app" ? "u:r:isolated_app:s0:c100,c256" : `u:r:${dom}:s0`);
    const statusCls = res.allowed ? "sim-status-warn" : "sim-status-ok";
    const avcLine = res.allowed
      ? `POLICY MATCH: allow ${dom} ${res.tctx.split(":")[2]}:${res.tclass} { ${res.perm} };`
      : `avc: denied { ${res.perm} } scontext=${sctx} tcontext=${res.tctx} tclass=${res.tclass} permissive=0`;

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 01: SELinux AVC &amp; CTS neverallow Auditor</h3>
            <span class="sim-status ${statusCls}">${res.allowed ? "ALLOWED (AUDITED)" : (res.neverallow ? "DENIED + NEVERALLOW" : "AVC DENIED")}</span>
          </div>
          <p class="sim-desc">
            Select a <strong>Source SELinux Domain</strong> (<code>scontext</code>) and a <strong>Target Operation</strong> to test Android's Enforcing MAC policy &amp; MCS isolation!
          </p>
          <div class="sim-preset-row" style="margin-bottom:6px;">
            <span style="font-size:0.76rem; font-weight:900;">Domain:</span>
            ${["untrusted_app", "isolated_app", "mediacodec", "system_server"].map((d) => `
              <button type="button" class="mini-pill ${dom === d ? "is-active" : ""}" data-se-domain="${d}">${d}</button>
            `).join("")}
          </div>
          <div class="sim-preset-row">
            <span style="font-size:0.76rem; font-weight:900;">Action:</span>
            <button type="button" class="mini-pill ${act === "block_boot" ? "is-active" : ""}" data-se-action="block_boot">open /dev/block/boot</button>
            <button type="button" class="mini-pill ${act === "other_app_data" ? "is-active" : ""}" data-se-action="other_app_data">read other app_data</button>
            <button type="button" class="mini-pill ${act === "gpu_ioctl" ? "is-active" : ""}" data-se-action="gpu_ioctl">ioctl /dev/kgsl-3d0</button>
            <button type="button" class="mini-pill ${act === "ptrace_other" ? "is-active" : ""}" data-se-action="ptrace_other">ptrace other app</button>
            <button type="button" class="mini-pill ${act === "binder_keystore" ? "is-active" : ""}" data-se-action="binder_keystore">binder keystore2</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-callout ${res.allowed ? "sim-status-warn" : "sim-status-crit"}">
            ${esc(res.reason)}
          </div>
          <div class="sim-fix-line" style="font-family:var(--font-mono); font-size:0.74rem; word-break:break-all; margin-bottom:6px;">
            ${esc(avcLine)}
          </div>
          <div class="sim-fix-line">
            <strong>Audit Tip:</strong> Pull <code>/sys/fs/selinux/policy</code> on a test build and run <code>sesearch --allow -s ${esc(dom)}</code> to enumerate its exact reachability!
          </div>
        </div>
      </div>
    `;
  }

  function renderIpcLab() {
    const findings = [];
    let score = 0;

    if (labState.ipcExported && labState.ipcForwardIntent) {
      score += 40;
      findings.push({
        sev: "HIGH",
        title: "Intent Redirection",
        note: "Exported component forwards untrusted nested Intent -> attacker can launch internal non-exported Activities or steal FileProvider URIs!"
      });
    }
    if (labState.ipcMutablePending) {
      if (labState.ipcTargetSdk >= 34) {
        score += 10;
        findings.push({
          sev: "BLOCKED (API 34+)",
          title: "Mutable Implicit PendingIntent",
          note: "Android 14+ throws SecurityException/IllegalArgumentException at creation time! Switch to FLAG_IMMUTABLE."
        });
      } else {
        score += 35;
        findings.push({
          sev: "HIGH",
          title: "PendingIntent Hijacking",
          note: "On targetSdk < 34, a malicious co-resident app can intercept an implicit FLAG_MUTABLE PendingIntent and rewrite target/extras!"
        });
      }
    }
    if (labState.ipcExported && labState.ipcUncheckedUri) {
      score += 35;
      findings.push({
        sev: "CRITICAL",
        title: "ContentProvider Path Traversal",
        note: "Concatenating `uri.lastPathSegment` into `new File()` without `canonicalPath.startsWith(baseDir)` leaks arbitrary private files!"
      });
    }
    if (labState.ipcExported && findings.length === 0) {
      score = 15;
      findings.push({
        sev: "INFO",
        title: "Exported Entry Point Guarded",
        note: "Component is exported cleanly — verify strict input validation and `protectionLevel=\"signature\"` if intended only for companion apps."
      });
    }
    if (!labState.ipcExported) {
      score = 0;
      findings.push({
        sev: "SAFE",
        title: "Non-Exported Component",
        note: "Component is private (`android:exported=\"false\"`); external apps cannot invoke it directly!"
      });
    }

    const capped = Math.min(100, score);
    const statusCls = capped >= 35 ? "sim-status-crit" : (capped > 0 ? "sim-status-warn" : "sim-status-ok");

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 02: App IPC, PendingIntent &amp; URI Auditor</h3>
            <span class="sim-status ${statusCls}">RISK: ${capped}/100</span>
          </div>
          <p class="sim-desc">
            Toggle realistic manifest &amp; IPC code patterns to audit how co-resident attackers probe exported components — and how <strong>Android 14–15 Safer Intents</strong> respond!
          </p>
          <div class="sim-preset-row" style="margin-bottom:6px;">
            <button type="button" class="mini-pill ${labState.ipcTargetSdk === 35 ? "is-active" : ""}" data-ipc-sdk="35">targetSdk 35 (Android 15)</button>
            <button type="button" class="mini-pill ${labState.ipcTargetSdk === 32 ? "is-active" : ""}" data-ipc-sdk="32">targetSdk 32 (Legacy)</button>
          </div>
          <div class="sim-preset-row">
            <button type="button" class="mini-pill ${labState.ipcExported ? "is-active" : ""}" data-ipc-toggle="ipcExported">exported="${labState.ipcExported}"</button>
            <button type="button" class="mini-pill ${labState.ipcMutablePending ? "is-active" : ""}" data-ipc-toggle="ipcMutablePending">Mutable Implicit PendingIntent</button>
            <button type="button" class="mini-pill ${labState.ipcForwardIntent ? "is-active" : ""}" data-ipc-toggle="ipcForwardIntent">Forward Nested Intent</button>
            <button type="button" class="mini-pill ${labState.ipcUncheckedUri ? "is-active" : ""}" data-ipc-toggle="ipcUncheckedUri">Unchecked Uri Path</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-meter-head">
            <span>IPC Attack Surface Risk Score</span>
            <span class="stat-value">${capped} / 100</span>
          </div>
          <div class="sim-meter-track">
            <div class="sim-meter-fill ${capped >= 35 ? "is-danger" : ""}" style="width:${capped}%;"></div>
          </div>
          <div class="lmkd-board">
            ${findings.map((f) => `
              <div class="lmkd-proc-row ${f.sev === "CRITICAL" || f.sev === "HIGH" ? "proc-killed" : ""}" style="text-decoration:none; grid-template-columns: 92px minmax(0, 1fr);">
                <span class="proc-adj">${esc(f.sev)}</span>
                <span><strong>${esc(f.title)}:</strong> ${esc(f.note)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderMteLab() {
    const bug = BUG_MITIGATION_DEFS[labState.bugClass] || BUG_MITIGATION_DEFS.uaf;
    const activeMap = {
      mte: labState.mitMte,
      scudo: labState.mitScudo,
      pac: labState.mitPac,
      cfi: labState.mitCfi,
      seccomp: labState.mitSeccomp
    };
    const caughtBy = bug.catches.filter((k) => activeMap[k]);
    const isBlocked = caughtBy.length > 0;
    const statusCls = isBlocked ? "sim-status-ok" : "sim-status-crit";

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 03: ARMv9 &amp; Compiler Exploit Mitigation Matrix</h3>
            <span class="sim-status ${statusCls}">${isBlocked ? `TRAPPED (${caughtBy.join(" + ").toUpperCase()})` : "UNMITIGATED!"}</span>
          </div>
          <p class="sim-desc">
            Pick a native memory/kernel vulnerability class and toggle Android's hardware &amp; compiler defenses to see which layer stops exploitation!
          </p>
          <div class="sim-preset-row" style="margin-bottom:6px;">
            ${Object.keys(BUG_MITIGATION_DEFS).map((k) => `
              <button type="button" class="mini-pill ${labState.bugClass === k ? "is-active" : ""}" data-mte-bug="${k}">${esc(BUG_MITIGATION_DEFS[k].label)}</button>
            `).join("")}
          </div>
          <div class="sim-preset-row">
            <button type="button" class="mini-pill ${labState.mitMte ? "is-active" : ""}" data-mte-toggle="mitMte">ARMv9 MTE: ${labState.mitMte ? "ON" : "OFF"}</button>
            <button type="button" class="mini-pill ${labState.mitScudo ? "is-active" : ""}" data-mte-toggle="mitScudo">Scudo: ${labState.mitScudo ? "ON" : "OFF"}</button>
            <button type="button" class="mini-pill ${labState.mitPac ? "is-active" : ""}" data-mte-toggle="mitPac">PAC/BTI: ${labState.mitPac ? "ON" : "OFF"}</button>
            <button type="button" class="mini-pill ${labState.mitCfi ? "is-active" : ""}" data-mte-toggle="mitCfi">LLVM CFI: ${labState.mitCfi ? "ON" : "OFF"}</button>
            <button type="button" class="mini-pill ${labState.mitSeccomp ? "is-active" : ""}" data-mte-toggle="mitSeccomp">seccomp: ${labState.mitSeccomp ? "ON" : "OFF"}</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-callout ${statusCls}">
            ${isBlocked
              ? `MITIGATED! ${esc(bug.trap)}`
              : `EXPLOITABLE WINDOW! None of the active mitigations catch ${esc(bug.label)} — enable ${esc(bug.best.toUpperCase())} or rewrite in Memory-Safe Rust!`}
          </div>
          <div class="sim-fix-line">
            <strong>How it works:</strong> ${esc(bug.detail)}
          </div>
        </div>
      </div>
    `;
  }

  function renderAttestLab() {
    const levelMap = {
      strongbox: { label: "STRONGBOX (2)", short: "StrongBox HSM" },
      tee: { label: "TRUSTED_ENVIRONMENT (1)", short: "SoC TEE" },
      software: { label: "SOFTWARE (0)", short: "Software" }
    };
    const curLevel = levelMap[labState.attKeyLevel] || levelMap.strongbox;

    let attOk = true;
    let attWarn = false;
    let attVerdict = "TRUSTED (HTTP 200) — StrongBox X.509 chain verified: attestationSecurityLevel & keyMintSecurityLevel == STRONGBOX (2), RootOfTrust LOCKED/VERIFIED, fresh challenge matched.";

    if (labState.attKeyLevel === "software") {
      attOk = false;
      attVerdict = "REJECTED (HTTP 403) — KeyDescription reports SecurityLevel = SOFTWARE (0). Key was not hardware-backed (emulator / software keystore); rejected regardless of policy!";
    } else if (!labState.attLocked || !labState.attGreenAvb) {
      attOk = false;
      attVerdict = `REJECTED (HTTP 403) — ${curLevel.short} KeyDescription RootOfTrust reports unlocked bootloader or ORANGE verifiedBootState!`;
    } else if (!labState.attServerNonce) {
      attOk = false;
      attVerdict = "REPLAY VULNERABILITY! Without verifying a single-use server attestationChallenge nonce, an attacker can replay a captured valid cert chain!";
    } else if (labState.attRequireStrongBox && labState.attKeyLevel === "tee") {
      attOk = false;
      attVerdict = "REJECTED BY BACKEND POLICY (HTTP 403) — Valid TEE key (TRUSTED_ENVIRONMENT = 1) with intact Google cert chain & GREEN boot, BUT rejected because backend policy requires keyMintSecurityLevel == STRONGBOX (2) (blocks silent StrongBox-to-TEE fallback)!";
    } else if (!labState.attRequireStrongBox && labState.attKeyLevel === "tee") {
      attOk = true;
      attWarn = true;
      attVerdict = "ACCEPTED (TEE FALLBACK) — Valid TRUSTED_ENVIRONMENT (1) X.509 chain verified. Allowed because backend policy permits TEE fallback; switch policy to STRONGBOX ONLY to reject TEE-backed keys.";
    }

    const tlsMitmBlocked = !labState.tlsUserCa || (!labState.tlsReleaseUserCaBug) || labState.tlsPinning;
    const statusCls = (!attOk || !tlsMitmBlocked) ? "sim-status-crit" : (attWarn ? "sim-status-warn" : "sim-status-ok");
    const attCls = !attOk ? "sim-status-crit" : (attWarn ? "sim-status-warn" : "sim-status-ok");

    let tlsVerdict = "TLS 1.3 VERIFIED (System CA + SPKI Pin Enforced)";
    if (labState.tlsUserCa && labState.tlsReleaseUserCaBug && !labState.tlsPinning) {
      tlsVerdict = "MITM INTERCEPTED!! Release `network_security_config` trusted `<certificates src=\"user\"/>` with no SPKI pinning!";
    } else if (labState.tlsUserCa && !labState.tlsReleaseUserCaBug) {
      tlsVerdict = "MITM BLOCKED BY API 24+ DEFAULT! Release build ignores User-installed proxy CA (System CAs only).";
    } else if (labState.tlsUserCa && labState.tlsPinning) {
      tlsVerdict = "MITM BLOCKED BY SPKI PIN! Conscrypt rejected mismatched public-key SHA-256 hash (`SSLPeerUnverifiedException`).";
    }

    const asn1Line = `OID 1.3.6.1.4.1.11129.2.1.17 -> attestationSecurityLevel=${curLevel.label} | keyMintSecurityLevel=${curLevel.label} | deviceLocked=${labState.attLocked} | verifiedBootState=${labState.attGreenAvb ? "VERIFIED(0)" : "UNVERIFIED(2)"} | challenge=${labState.attServerNonce ? "FRESH_NONCE" : "MISSING"}`;

    return `
      <div class="sim-grid">
        <div class="sim-controls-col">
          <div class="sim-head-row">
            <h3 class="sim-title">Lab 04: Hardware Key Attestation &amp; TLS Pinning</h3>
            <span class="sim-status ${statusCls}">${(!attOk || !tlsMitmBlocked) ? "REJECTED / FINDING!" : (attWarn ? "TEE FALLBACK" : "TRUSTED")}</span>
          </div>
          <p class="sim-desc">
            Test backend <code>KeyDescription</code> verification — including rejecting a valid <strong>TEE-backed</strong> key when policy requires <strong>StrongBox</strong> — plus TLS <code>network_security_config.xml</code> MITM checks!
          </p>
          <div class="sim-preset-row" style="margin-bottom:6px;">
            <button type="button" class="mini-pill ${labState.attKeyLevel === "strongbox" ? "is-active" : ""}" data-att-level="strongbox">Key: STRONGBOX (2)</button>
            <button type="button" class="mini-pill ${labState.attKeyLevel === "tee" ? "is-active" : ""}" data-att-level="tee">Key: TEE (1)</button>
            <button type="button" class="mini-pill ${labState.attKeyLevel === "software" ? "is-active" : ""}" data-att-level="software">Key: SOFTWARE (0)</button>
            <button type="button" class="mini-pill ${labState.attRequireStrongBox ? "is-active" : ""}" data-att-toggle="attRequireStrongBox">Backend Policy: ${labState.attRequireStrongBox ? "STRONGBOX ONLY" : "ALLOW TEE"}</button>
          </div>
          <div class="sim-preset-row" style="margin-bottom:6px;">
            <button type="button" class="mini-pill ${labState.attLocked ? "is-active" : ""}" data-att-toggle="attLocked">Bootloader Locked: ${labState.attLocked ? "YES" : "NO"}</button>
            <button type="button" class="mini-pill ${labState.attGreenAvb ? "is-active" : ""}" data-att-toggle="attGreenAvb">AVB State: ${labState.attGreenAvb ? "GREEN" : "ORANGE"}</button>
            <button type="button" class="mini-pill ${labState.attServerNonce ? "is-active" : ""}" data-att-toggle="attServerNonce">Server Nonce: ${labState.attServerNonce ? "ON" : "OFF"}</button>
          </div>
          <div class="sim-preset-row">
            <button type="button" class="mini-pill ${labState.tlsUserCa ? "is-active" : ""}" data-att-toggle="tlsUserCa">User Proxy CA Present: ${labState.tlsUserCa ? "YES" : "NO"}</button>
            <button type="button" class="mini-pill ${labState.tlsReleaseUserCaBug ? "is-active" : ""}" data-att-toggle="tlsReleaseUserCaBug">Release Trusts User CA: ${labState.tlsReleaseUserCaBug ? "BUG!" : "NO"}</button>
            <button type="button" class="mini-pill ${labState.tlsPinning ? "is-active" : ""}" data-att-toggle="tlsPinning">SPKI Pinning: ${labState.tlsPinning ? "ON" : "OFF"}</button>
          </div>
        </div>
        <div class="sim-visual-col">
          <div class="sim-callout ${attCls}" style="margin-bottom:6px;">
            <strong>ATTESTATION:</strong> ${esc(attVerdict)}
          </div>
          <div class="sim-fix-line" style="margin-bottom:6px; font-family: var(--font-mono, monospace); font-size: 0.74rem; word-break: break-word;">
            <strong>ASN.1 KeyDescription:</strong> ${esc(asn1Line)}
          </div>
          <div class="sim-callout ${tlsMitmBlocked ? "sim-status-ok" : "sim-status-crit"}">
            <strong>TLS HANDSHAKE:</strong> ${esc(tlsVerdict)}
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

    let bodyHtml = "";
    if (labState.activeSim === "selinux") bodyHtml = renderSelinuxLab();
    else if (labState.activeSim === "ipc") bodyHtml = renderIpcLab();
    else if (labState.activeSim === "mte") bodyHtml = renderMteLab();
    else bodyHtml = renderAttestLab();

    el.breakPanel.hidden = false;
    el.breakPanel.innerHTML = `
      <div class="break-lab-head">
        <div class="story-meta-left">
          <span class="story-badge break-badge">VOL.02 AUDIT LABS</span>
          <div class="break-sim-tabs" role="tablist" aria-label="Security Audit Simulators">
            <button type="button" class="mini-pill ${labState.activeSim === "selinux" ? "is-active" : ""}" data-sim-tab="selinux">1. SELinux AVC</button>
            <button type="button" class="mini-pill ${labState.activeSim === "ipc" ? "is-active" : ""}" data-sim-tab="ipc">2. IPC &amp; Intents</button>
            <button type="button" class="mini-pill ${labState.activeSim === "mte" ? "is-active" : ""}" data-sim-tab="mte">3. ARMv9 MTE/CFI</button>
            <button type="button" class="mini-pill ${labState.activeSim === "attest" ? "is-active" : ""}" data-sim-tab="attest">4. Attestation &amp; TLS</button>
          </div>
        </div>
        <button type="button" class="manga-btn manga-btn-sm" id="btn-break-close">Close Lab &times;</button>
      </div>
      <div class="break-lab-body">${bodyHtml}</div>
    `;
  }

  /* ========================================================================
     3. PRINTABLE & EXPORTABLE 1-PAGE SECURITY RESEARCHER CHEAT-SHEET
     ======================================================================== */
  const CHEATSHEET_MD = `# Android: Under the Hood (Vol. 02) — Security Researcher 1-Page Cheat-Sheet

## 1. The 5-Layer Android Security Model (Top -> Bottom)
- **Deck 05 · App Attack Surface**: Exported Activities/Services/Receivers/Providers, Intent Redirection, FLAG_IMMUTABLE PendingIntents, ContentProvider canonicalPath checks, WebView origin allowlists (WebViewAssetLoader + addWebMessageListener), APK Sig v2/v3.1/v4, Split APKs.
- **Deck 04 · Framework Access Control**: PermissionManager + AppOpsManager, Binder.getCallingUid() (never spoofable) vs clearCallingIdentity() traps, Keystore2 (Rust), NetworkSecurityConfig (API 24+ System CA default, SPKI pinning, Android 16 CT), Hardware Key Attestation & Play Integrity.
- **Deck 03 · Native Hardening & Sandboxes**: Memory-safe Rust (keystore2, UWB, Bluetooth, pvmfw -> memory CVEs <24%), Post-Stagefright split media.extractor/media.swcodec (APEX + IntSan + CFI), Bionic Scudo + ShadowCallStack + FORTIFY, isolatedProcess (u0_i*, 0 disk/net/perms), ro.debuggable=0.
- **Deck 02 · Kernel MAC & Hardening**: Enforcing SELinux + MCS categories (c100,c256) + CTS neverallow + allowxperm, seccomp-bpf (blocks io_uring/userfaultfd/bpf), GKI 2.0 (KCFI, KASLR, PAN/PXN, SLUB hardening, KFENCE), Vendor GPU ioctl research surface.
- **Deck 01 · Hardware Trust Silicon**: ARMv9 MTE (4-bit tags / 16B granules -> SEGV_MTESERR), PAC/BTI, TrustZone TEE (EL3 TF-A + TZASC), Discrete StrongBox HSM (Titan M2 + Weaver PIN backoff + RKP), pKVM/AVF (EL2), AVB 2.0 + dm-verity + FBE ICE, SMMU Baseband isolation.

## 2. 8-Step Verified Boot & Hardware Attestation Chain
1. Mask ROM PBL + OTP eFuses (OEM RoT + JTAG disable)
2. ARM TF-A (EL3) + TZASC + TrustZone TEE
3. pKVM Hypervisor (EL2) + pvmfw (Rust)
4. ABL + AVB 2.0 vbmeta + Rollback Index -> locks RoT into KeyMint
5. GKI Kernel + real-time dm-verity 4KB Merkle checking
6. init (PID 1) compiles CIL & locks SELinux Enforcing
7. StrongBox Weaver PIN + Synthetic Password -> unwraps FBE CE keys (BFU -> AFU)
8. KeyMint/StrongBox signs X.509 Attestation Chain (verified server-side with single-use nonce!)

## 3. High-Yield Android Security Audit Checklist
- Manifest: exported="true" without signature perm? debuggable="true"? allowBackup / dataExtractionRules? taskAffinity?
- IPC: Nested Intent forwarding? FLAG_MUTABLE + implicit PendingIntent? ContentProvider openFile() traversal?
- WebView: @JavascriptInterface on untrusted URLs? startsWith() host check bug? handler.proceed() on SSL error?
- Crypto & TLS: Keystore + BiometricPrompt CryptoObject? User CA in release network_security_config? Logcat/Clipboard leaks?
- Native (.so): Full RELRO, PIE, NX, Stack Canary, 16KB align? jlong raw pointer UAF? Enable MTE sync for fuzzing!

## 4. Top 12 Security Researcher ADB & Audit Commands
- adb shell getprop | grep -E "verifiedbootstate|flash.locked|debuggable|security_patch"
- adb shell getenforce && adb shell dmesg 2>/dev/null | grep "avc: denied" | tail -n 15
- adb shell ps -AZ | grep -E "untrusted_app|isolated_app|keystore|media"
- adb shell dumpsys package <pkg> | grep -E "exported=|apkSigningVersion|flags="
- adb shell pm get-app-links <pkg> && adb shell pm path <pkg>
- adb shell cmd appops get <pkg>
- adb shell dumpsys window windows | grep -E "Window #|SECURE"
- adb shell dumpsys biometric && adb shell pm list features | grep -E "strongbox|mte|virtualization"
- adb shell grep -o 'mte\\|paca\\|bti' /proc/cpuinfo | sort -u
- adb shell am compat enable NATIVE_MEMTAG_SYNC <pkg>
- adb shell ls -Z /dev/binder /dev/kgsl* /dev/mali* /dev/tee* 2>/dev/null
- apksigner verify --verbose --print-certs base.apk
`;

  function renderCheatsheetModal() {
    if (!el.cheatsheetBody) return;
    const summary = API.getProgressSummary();
    el.cheatsheetBody.innerHTML = `
      <div class="cs-print-header">
        <div>
          <div class="cs-kicker">ANDROID: UNDER THE HOOD · VOL. 02 SECURITY RESEARCH</div>
          <h3 class="cs-title">Android 14–16 Security Researcher 1-Page Cheat-Sheet</h3>
        </div>
        <div class="cs-progress-stamp">
          AUDITED: ${summary.discovered}/${summary.total} · QUIZZES: ${summary.quizCorrect}/${summary.quizTotal} · RANK: ${esc(summary.rank)}
        </div>
      </div>

      <div class="cs-grid">
        <section class="cs-card">
          <h4>1. 5-LAYER ANDROID DEFENSE-IN-DEPTH</h4>
          <ul class="cs-list">
            <li><strong>L5 App Surface:</strong> <code>exported</code> components, Intent Redirection, <code>FLAG_IMMUTABLE</code>, <code>canonicalPath</code>, <code>WebViewAssetLoader</code>, APK Sig v2/v3.1/v4.</li>
            <li><strong>L4 Framework Guards:</strong> Permissions + AppOps, <code>Binder.getCallingUid()</code>, Rust <code>keystore2</code>, <code>NetworkSecurityConfig</code> (System CA + SPKI pin), Key Attestation.</li>
            <li><strong>L3 Native &amp; ART:</strong> Memory-safe Rust (&lt;24% mem CVEs), split <code>media.swcodec</code> APEX, Scudo + CFI + SCS, <code>isolatedProcess</code> (<code>u0_i*</code>), <code>ro.debuggable=0</code>.</li>
            <li><strong>L2 Kernel MAC:</strong> Enforcing SELinux + MCS + CTS <code>neverallow</code> + <code>allowxperm</code>, <code>seccomp-bpf</code> (blocks <code>io_uring</code>/<code>userfaultfd</code>), GKI KCFI + PAN.</li>
            <li><strong>L1 Trust Silicon:</strong> ARMv9 MTE (16B tags) + PAC/BTI, TrustZone TEE, StrongBox HSM + Weaver PIN, pKVM (EL2), AVB 2.0 + FBE ICE, SMMU Baseband.</li>
          </ul>
        </section>

        <section class="cs-card">
          <h4>2. 8-STEP VERIFIED BOOT &amp; ATTESTATION</h4>
          <ol class="cs-list cs-ol">
            <li><strong>Mask ROM &amp; eFuses:</strong> Immutable OEM Root of Trust + JTAG disable.</li>
            <li><strong>TF-A (EL3) &amp; TEE:</strong> TZASC memory firewall + Secure World bringup.</li>
            <li><strong>pKVM (EL2):</strong> Stage-2 hypervisor isolation + Rust <code>pvmfw</code>.</li>
            <li><strong>ABL &amp; AVB 2.0:</strong> <code>vbmeta</code> + rollback index &rarr; locks RoT in KeyMint.</li>
            <li><strong>GKI <code>dm-verity</code>:</strong> Real-time 4KB SHA-256 Merkle block checks.</li>
            <li><strong><code>init</code> SELinux:</strong> Loads verified CIL &amp; locks Enforcing mode.</li>
            <li><strong>Weaver &amp; FBE:</strong> Hardware PIN backoff unwraps CE keys (BFU &rarr; AFU).</li>
            <li><strong>Key Attestation:</strong> StrongBox X.509 cert verified server-side + nonce!</li>
          </ol>
        </section>

        <section class="cs-card">
          <h4>3. HIGH-YIELD APP &amp; PLATFORM AUDIT CHECKS</h4>
          <table class="m-table cs-table">
            <thead><tr><th>Surface</th><th>What Researchers Audit First</th></tr></thead>
            <tbody>
              <tr><td><strong>Manifest/IPC</strong></td><td><code>exported="true"</code>, nested Intent redirect, <code>FLAG_MUTABLE</code>, <code>openFile()</code></td></tr>
              <tr><td><strong>WebView</strong></td><td><code>@JavascriptInterface</code>, <code>startsWith()</code> host bug, <code>onReceivedSslError</code></td></tr>
              <tr><td><strong>Crypto/TLS</strong></td><td><code>CryptoObject</code> auth, User CA in release, SPKI pin, Logcat/Clipboard</td></tr>
              <tr><td><strong>System/Kernel</strong></td><td><code>enforceCallingOrSelfPermission</code>, <code>allowxperm</code>, vendor GPU <code>ioctl</code></td></tr>
            </tbody>
          </table>
        </section>

        <section class="cs-card">
          <h4>4. EXPLOIT MITIGATION QUICK MATRIX</h4>
          <ul class="cs-list">
            <li><strong>Heap UAF / OOB:</strong> ARMv9 MTE (<code>SEGV_MTESERR</code>) + Scudo checksums.</li>
            <li><strong>Stack ROP / JOP:</strong> ARMv9 PAC/BTI + ShadowCallStack (<code>x18</code>).</li>
            <li><strong>Vtable Hijack:</strong> LLVM CFI jump-table checks (user + GKI KCFI).</li>
            <li><strong>Kernel Races:</strong> <code>seccomp-bpf</code> blocks <code>io_uring</code> &amp; <code>userfaultfd</code>.</li>
            <li><strong>Root / Offline PIN:</strong> SELinux MAC + StrongBox Weaver exponential backoff.</li>
            <li><strong>Best Fix:</strong> Memory-Safe Rust + <code>isolatedProcess</code> + Server Attestation.</li>
          </ul>
        </section>

        <section class="cs-card cs-card-wide">
          <h4>5. TOP 12 SECURITY RESEARCHER ADB &amp; AUDIT COMMANDS</h4>
          <div class="cs-cmd-grid">
            <code>adb shell getprop | grep -E "verifiedbootstate|flash.locked|debuggable"</code>
            <code>adb shell getenforce &amp;&amp; adb shell dmesg 2&gt;/dev/null | grep "avc: denied"</code>
            <code>adb shell ps -AZ | grep -E "untrusted_app|isolated_app|keystore"</code>
            <code>adb shell dumpsys package &lt;pkg&gt; | grep -E "exported=|apkSigningVersion"</code>
            <code>adb shell pm get-app-links &lt;pkg&gt; &amp;&amp; adb shell pm path &lt;pkg&gt;</code>
            <code>adb shell cmd appops get &lt;pkg&gt;</code>
            <code>adb shell dumpsys window windows | grep -E "Window #|SECURE"</code>
            <code>adb shell pm list features | grep -E "strongbox|mte|virtualization"</code>
            <code>adb shell grep -o 'mte\|paca\|bti' /proc/cpuinfo | sort -u</code>
            <code>adb shell am compat enable NATIVE_MEMTAG_SYNC &lt;pkg&gt;</code>
            <code>adb shell ls -Z /dev/binder /dev/kgsl* /dev/mali* 2&gt;/dev/null</code>
            <code>apksigner verify --verbose --print-certs base.apk</code>
          </div>
        </section>
      </div>
    `;
  }

  function updateProgressMeta() {
    if (!el.progressMeta) return;
    const s = API.getProgressSummary();
    el.progressMeta.textContent = `Vol. 02 Saved locally: ${s.discovered}/${s.total} audited · ${s.quizCorrect}/${s.quizTotal} quiz mastery · Rank: ${s.rank}`;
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
        labState.activeSim = "selinux";
        renderBreakLab();
        sync3DToActiveSim("AUDIT LAB!");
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
        sync3DToActiveSim("AUDIT LAB!");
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
      const seDom = e.target.closest("[data-se-domain]");
      if (seDom) {
        labState.seDomain = seDom.getAttribute("data-se-domain");
        renderBreakLab();
        API.triggerSfx("DOMAIN!");
        return;
      }
      const seAct = e.target.closest("[data-se-action]");
      if (seAct) {
        labState.seAction = seAct.getAttribute("data-se-action");
        renderBreakLab();
        const res = SELINUX_MATRIX[labState.seDomain][labState.seAction];
        API.triggerSfx(res.allowed ? "ALLOWED!" : "AVC DENY!");
        return;
      }
      const ipcSdk = e.target.closest("[data-ipc-sdk]");
      if (ipcSdk) {
        labState.ipcTargetSdk = Number(ipcSdk.getAttribute("data-ipc-sdk"));
        renderBreakLab();
        return;
      }
      const ipcTog = e.target.closest("[data-ipc-toggle]");
      if (ipcTog) {
        const key = ipcTog.getAttribute("data-ipc-toggle");
        labState[key] = !labState[key];
        renderBreakLab();
        return;
      }
      const mteBug = e.target.closest("[data-mte-bug]");
      if (mteBug) {
        labState.bugClass = mteBug.getAttribute("data-mte-bug");
        renderBreakLab();
        API.triggerSfx("TEST BUG!");
        return;
      }
      const mteTog = e.target.closest("[data-mte-toggle]");
      if (mteTog) {
        const key = mteTog.getAttribute("data-mte-toggle");
        labState[key] = !labState[key];
        renderBreakLab();
        return;
      }
      const attLvl = e.target.closest("[data-att-level]");
      if (attLvl) {
        labState.attKeyLevel = attLvl.getAttribute("data-att-level");
        renderBreakLab();
        return;
      }
      const attTog = e.target.closest("[data-att-toggle]");
      if (attTog) {
        const key = attTog.getAttribute("data-att-toggle");
        labState[key] = !labState[key];
        renderBreakLab();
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
        a.download = "android-under-the-hood-vol2-security-cheatsheet.md";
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
