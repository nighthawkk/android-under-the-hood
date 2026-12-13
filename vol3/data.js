/* ==========================================================================
   Android: Under the Hood — VOL. 03: Performance, Battery & Perfetto Atlas
   Verified Android 14/15/16 AOSP Performance, Startup, Rendering, EAS/uclamp,
   Power/Doze, ThermalHAL & Perfetto System Tracing Dataset
   100% Pure English · 48 Perf Modules · 5 Live Traces · 12 Mastery Quizzes
   ========================================================================== */

window.ANDROID_MANGA_DATA = {
  volumeConfig: {
    volumeKey: "vol3",
    storageKey: "android_uth_vol3_perf_v1",
    brandKickerManga: "VOL. 03 · ANDROID PERFORMANCE & PERFETTO ATLAS",
    brandKickerColor: "VOL. 03 · FULL-COLOR 3D PERFORMANCE & PERFETTO ATLAS",
    bootStripTitle: "COLD-START TO 120 HZ FIRST-FRAME PIPELINE (STEPS 1 -> 8):",
    phone: {
      netLabel: "120Hz",
      clock: "8.3ms",
      badge: "VOL 03",
      sub: "PERFETTO · EAS",
      stamp: "TRACE!!",
      torso: "PERF LAB",
      ctaTop: "TRACE!! PROFILE PHONE",
      ctaBottom: "EXPLODE PERF STACK!",
      rearCoil: "VAPOR CHAMBER",
      rearBadge: "THERMAL · PMIC + LTPO",
      diveLabel: "DIVE PERF"
    },
    hardware: {
      glassTitle: "01. 120 HZ LTPO OLED",
      glassFlex: "VSYNC + VRR",
      frameTitle: "02. VAPOR CHAMBER & SKIN",
      frameCenter: "THERMAL ENVELOPE",
      frameSub: "42C SKIN · NTC SENSORS",
      framePort: "USB-PD / CHARGE",
      pcbMangaTitle: "03. PERF SILICON PCB",
      pcbColorTitle: "03. EMERALD PERF PCB",
      batTitle: "04. PMIC & POWER RAILS",
      batPipe: "ODPM RAILS",
      batMain: "5000 mAh CELL",
      batSub: "mW TELEMETRY + DVFS",
      batBottom: "BATTERY & THERMAL RAIL",
      backCoil: "GRAPHITE SHEET",
      backSub: "HEAT SPREADER",
      backTitle: "05. SKIN THERMAL SHELL",
      chips: {
        "hw-soc": { title: "BIG.LITTLE SoC", sub: "EAS · DVFS · GPU" },
        "hw-ram": { title: "LPDDR5X + ZRAM", sub: "16KB · PSI · DMA" },
        "hw-storage": { title: "UFS 4.0 I/O", sub: "F2FS · READAHEAD" },
        "hw-modem": { title: "5G / WI-FI RF", sub: "RRC TAIL · DRX" },
        "hw-sensors": { title: "LOW-POWER HUB", sub: "BATCHING · CHRE" }
      }
    },
    deckLabels: {
      "layer-apps": {
        sideLabel: "05 PERF APP",
        shortLabel: "05. App Perf",
        title: "DECK 05 · APP STARTUP, COMPOSE & VITALS",
        badge: "TTID · 120HZ · PROFILE"
      },
      "layer-framework": {
        sideLabel: "04 RUNTIME",
        shortLabel: "04. Framework",
        title: "DECK 04 · CHOREOGRAPHER, DOZE & ADPF",
        badge: "VSYNC · DOZE · ADPF"
      },
      "layer-hal": {
        sideLabel: "03 ENGINE",
        shortLabel: "03. Render & ART",
        title: "DECK 03 · RENDERTHREAD, ART PGO & POWERHAL",
        badge: "SKIA · VULKAN · PGO"
      },
      "layer-kernel": {
        sideLabel: "02 KERNEL",
        shortLabel: "02. Kernel EAS",
        title: "DECK 02 · EAS, UCLAMP, ZRAM & PERFETTO",
        badge: "SCHED · PSI · FTRACE"
      },
      "layer-hw": {
        sideLabel: "01 SILICON",
        shortLabel: "01. Perf Silicon",
        title: "DECK 01 · DVFS, GPU, ODPM & THERMAL SILICON",
        badge: "OPP · TILES · mW"
      }
    },
    callouts: {
      device: [
        { anchor: "dev-screen", side: "left", topPct: 16, tag: "120 HZ LTPO", label: "8.33 ms VSync & VRR Frame Budget", partId: "dev-screen" },
        { anchor: "dev-camera", side: "right", topPct: 16, tag: "CAMERA ISP", label: "Zero-Copy DMA-BUF & Burst Pipeline", partId: "dev-camera" },
        { anchor: "dev-buttons", side: "right", topPct: 68, tag: "THERMAL & RAIL", label: "USB-PD Charge Heat & Skin Budget", partId: "dev-buttons" },
        { anchor: "dev-os", side: "left", topPct: 68, tag: "PERF BUDGET", label: "Tap to Crack Open Perf Silicon", partId: "dev-os" }
      ],
      hardware: [
        { anchor: "hw-glass", side: "left", topPct: 12, tag: "01 · DISPLAY", label: "1-120 Hz LTPO & Display Pipeline", partId: "hw-glass" },
        { anchor: "hw-frame", side: "right", topPct: 15, tag: "02 · THERMAL", label: "Vapor Chamber & Skin Temp Limit", partId: "hw-frame" },
        { anchor: "hw-soc", side: "left", topPct: 47, tag: "03 · SoC / GPU", label: "Prime/Big/LITTLE + Tiled GPU", partId: "hw-soc" },
        { anchor: "hw-ram", side: "right", topPct: 47, tag: "03 · RAM / I/O", label: "LPDDR5X 16 KB Pages + UFS 4.0", partId: "hw-ram" },
        { anchor: "hw-battery", side: "left", topPct: 76, tag: "04 · POWER", label: "ODPM Power Rails & PMIC", partId: "hw-battery" },
        { anchor: "hw-back", side: "right", topPct: 77, tag: "05 · HEAT", label: "Graphite Spreader & Thermal Cliff", partId: "hw-back" }
      ],
      stack: [
        { anchor: "layer-apps", side: "left", topPct: 11, tag: "05 · APP PERF", label: "TTID · Baseline Profiles · Jank", partId: "perf-app-startup" },
        { anchor: "layer-framework", side: "right", topPct: 16, tag: "04 · FRAMEWORK", label: "Choreographer · Doze · ADPF", partId: "perf-fw-choreo" },
        { anchor: "layer-hal", side: "left", topPct: 43, tag: "03 · ENGINE", label: "RenderThread · ART PGO · PowerHAL", partId: "perf-nat-render" },
        { anchor: "layer-kernel", side: "right", topPct: 51, tag: "02 · KERNEL", label: "EAS · uclamp · PSI · Perfetto", partId: "perf-kern-eas" },
        { anchor: "layer-hw", side: "left", topPct: 76, tag: "01 · SILICON", label: "DVFS · Thermal · ODPM Rails", partId: "perf-hw-thermal" }
      ]
    }
  },

  ranks: [
    { minRatio: 0, title: "TRACE ROOKIE" },
    { minRatio: 0.25, title: "JANK HUNTER" },
    { minRatio: 0.55, title: "PERFETTO PRO" },
    { minRatio: 0.85, title: "PRINCIPAL PERF" }
  ],

  modes: [
    {
      id: "device",
      chapterNum: "CH.00",
      tabLabel: "Perf Telemetry",
      tag: "VOL.03 · CH.00 TELEMETRY",
      title: "Ch.00 · Real-Time Performance & Power Envelope",
      pageFolio: "P.01",
      arcStamp: "VOL.03 · TELEMETRY",
      narrator: "Orbit the 120 Hz handset! Inspect the 8.33 ms frame budget, camera DMA-BUF pipeline, and thermal/battery envelope — or tap the screen to open the perf silicon!",
      ctaLabel: "TRACE! EXPLODE PERF SILICON ->",
      defaultPartId: "dev-os"
    },
    {
      id: "hardware",
      chapterNum: "CH.01",
      tabLabel: "Perf Silicon",
      tag: "VOL.03 · CH.01 SILICON & THERMAL",
      title: "Ch.01 · Big.LITTLE Silicon, Memory Bandwidth & Thermal Layers",
      pageFolio: "P.02",
      arcStamp: "VOL.03 · SILICON",
      narrator: "Peel each hardware slab to audit where milliseconds and milliwatts go — from 120 Hz LTPO OLED and vapor chambers down to LPDDR5X, UFS 4.0, and ODPM power rails!",
      ctaLabel: "DIVE INTO 5-DECK PERF TOWER ->",
      defaultPartId: "hw-soc"
    },
    {
      id: "stack",
      chapterNum: "CH.02",
      tabLabel: "Perf Stack",
      tag: "VOL.03 · CH.02 5 PERF DECKS",
      title: "Ch.02 · 5-Deck Performance, Battery & Perfetto Tower",
      pageFolio: "P.03",
      arcStamp: "VOL.03 · PERF TOWER",
      narrator: "Peel any deck to master all 26 Android 14-16 performance systems — from Baseline Profiles, RenderThread, and Doze down to EAS/uclamp, PSI, Perfetto, and the 8-step Cold-Start Chain!",
      ctaLabel: "RUN LIVE PERFETTO TRACES ->",
      defaultPartId: "perf-fw-choreo"
    },
    {
      id: "tracer",
      chapterNum: "CH.03",
      tabLabel: "Perfetto Tracer",
      tag: "VOL.03 · CH.03 LIVE TRACES",
      title: "Ch.03 · Live Full-Stack Performance & Power Traces",
      pageFolio: "P.04",
      arcStamp: "VOL.03 · PERFETTO",
      narrator: "Step through 5 real-world Perfetto traces across all 5 decks — watch cold start, 120 Hz frame pacing, ADPF CPU boosts, Doze wakelocks, and thermal throttling happen live!",
      ctaLabel: "BACK TO PERF TELEMETRY",
      defaultPartId: "perf-app-startup"
    }
  ],

  deviceParts: [
    {
      id: "dev-os",
      name: "The 3 Performance Budgets: Milliseconds, Megabytes & Milliwatts",
      badge: "VOL.03 · OVERVIEW",
      narrator: "Every mobile performance problem is a budget violation across frame latency (8.33 ms), RAM working set, or thermal/battery power (3-4 W sustained)!",
      cloud: "Welcome to Vol. 03: Android Performance & Perfetto! Unlike desktop servers with 100 W fans, an Android phone runs inside a sealed 4 W skin-temp envelope at 120 Hz — one extra allocation, wake lock, or uncompiled hot loop blows the budget!",
      internals: [
        "Frame Budget: At 120 Hz, UI Thread + RenderThread + GPU + SurfaceFlinger share an 8.33 ms VSync cadence (16.67 ms at 60 Hz).",
        "Startup Budget: Android Vitals flags Cold Start TTID >= 5,000 ms (best-in-class apps hit < 400 ms using Baseline Profiles & lazy init).",
        "Power & Thermal Budget: Sustained SoC power > ~4 W heats the phone skin past 42-45 C, triggering ThermalHAL & DVFS frequency cliffs."
      ],
      specs: [
        { k: "120 Hz VSync", v: "8.33 ms / frame" },
        { k: "Sustained Power", v: "~3.5 - 4.5 W skin cap" },
        { k: "Cold Start Goal", v: "< 400 ms TTID" },
        { k: "Primary Profiler", v: "Perfetto + Macrobenchmark" }
      ],
      flow: ["User Touch / Launch", "Choreographer VSync", "UI + RenderThread", "EAS / uclamp + GPU", "SurfaceFlinger -> LTPO OLED"],
      aospPaths: ["external/perfetto/", "frameworks/native/services/surfaceflinger/", "frameworks/base/core/java/android/view/Choreographer.java"],
      adbCommands: [
        { label: "Check refresh rate & display modes", cmd: "adb shell dumpsys display | grep -E 'mActiveSfDisplayMode|refreshRate'" },
        { label: "Inspect Android Vitals gfxinfo summary", cmd: "adb shell dumpsys gfxinfo <pkg>" }
      ],
      terms: [
        { t: "TTID / TTFD", d: "Time To Initial Display (first drawn frame) vs Time To Full Display (reportFullyDrawn() after async content loads)." },
        { t: "Perfetto", d: "Android's unified low-overhead system profiler capturing ftrace, atrace, FrameTimeline, CPU sched, heap, and ODPM power rails." }
      ],
      proTip: "Always profile release builds (`debuggable=false`, R8 enabled, Baseline Profile installed) — debug builds run 3-10x slower and completely distort flamegraphs!"
    },
    {
      id: "dev-screen",
      name: "120 Hz LTPO OLED, VRR & VSync Phase Offsets",
      badge: "TELEMETRY · DISPLAY",
      narrator: "Modern Android LTPO panels dynamically drop from 120 Hz down to 1-10 Hz when static — saving hundreds of milliwatts between scroll gestures!",
      cloud: "Every time you stop scrolling, SurfaceFlinger's RefreshRateSelector steps the panel down from 120 Hz to 10 Hz or 1 Hz — unless a rogue infinite animation keeps calling invalidate()!",
      internals: [
        "Android 15+ Adaptive Refresh Rate (ARR) lets SurfaceFlinger adjust VSync cadence inside a single display mode without tearing or mode-switch blackouts.",
        "App VSync and SurfaceFlinger VSync run on staggered phase offsets (DispSync / VSyncPredictor) so pipelined frames finish just before hardware scanout.",
        "Any redundant `View.invalidate()` or spinning progress bar offscreen pins the panel at 120 Hz and burns 150-300 mW continuously."
      ],
      specs: [
        { k: "VRR Range", v: "1 Hz - 120 Hz LTPO" },
        { k: "Android 15+", v: "Adaptive Refresh Rate (ARR)" },
        { k: "Idle Drain Penalty", v: "+150-300 mW if stuck at 120 Hz" },
        { k: "Frame API", v: "Surface.setFrameRate()" }
      ],
      flow: ["App setFrameRate()", "RefreshRateSelector", "VSyncPredictor Offset", "HWC Composition", "LTPO Panel Scanout"],
      aospPaths: ["frameworks/native/services/surfaceflinger/Scheduler/RefreshRateSelector.cpp"],
      adbCommands: [
        { label: "Watch active SurfaceFlinger frame rate votes", cmd: "adb shell dumpsys SurfaceFlinger --scheduler" }
      ],
      terms: [
        { t: "ARR (Adaptive Refresh Rate)", d: "Android 15 display feature allowing rapid refresh-rate changes without switching hardware display modes." }
      ],
      proTip: "Use `Surface.setFrameRate(fps, FRAME_RATE_COMPATIBILITY_DEFAULT)` for 24/30/60 fps video so the panel doesn't waste battery running at 120 Hz!"
    },
    {
      id: "dev-camera",
      name: "Camera ISP, Zero-Copy DMA-BUF & Burst Bandwidth",
      badge: "TELEMETRY · MEDIA",
      narrator: "A 4K60 HDR camera pipeline pushes >1.5 GB/s of pixels — copying a single frame on CPU would instantly drop frames and overheat the phone!",
      cloud: "Camera2 and the ISP pass HardwareBuffer DMA-BUF file descriptors directly into GPU/Video Encoder RAM — zero CPU pixel copies!",
      internals: [
        "Camera HAL allocates `AHardwareBuffer` (`DMA-BUF`) buffers in contiguous/IOMMU-mapped memory shared across ISP, GPU, MediaCodec, and SurfaceFlinger.",
        "Converting YUV_420_888 to RGB Bitmap on the CPU with `ByteArrayOutputStream` kills both latency and LPDDR5X bandwidth.",
        "Use `ImageReader` with `USAGE_GPU_SAMPLED_IMAGE` or Vulkan/GL `EGLImage` import for real-time ML & camera filters."
      ],
      specs: [
        { k: "4K60 10-bit Bandwidth", v: "> 1.5 GB/s raw YUV" },
        { k: "Zero-Copy Transport", v: "DMA-BUF / AHardwareBuffer" },
        { k: "Sync Primitive", v: "Linux sync_file fence FD" }
      ],
      flow: ["CMOS Sensor", "Hardware ISP", "DMA-BUF BufferQueue", "GPU / NPU / MediaCodec", "Zero-Copy Display"],
      aospPaths: ["hardware/interfaces/camera/device/aidl/", "frameworks/native/libs/ui/GraphicBuffer.cpp"],
      adbCommands: [
        { label: "Inspect active DMA-BUF memory allocations", cmd: "adb shell dmabuf_dump" }
      ],
      terms: [
        { t: "DMA-BUF Fence", d: "Kernel synchronization object letting GPU/ISP/Display chain work asynchronously without blocking CPU threads." }
      ],
      proTip: "Check `adb shell dmabuf_dump` when hunting graphics/camera memory spikes — leaked `HardwareBuffer` / `Image` objects never show up in Java heap dumps!"
    },
    {
      id: "dev-buttons",
      name: "Charging Heat, USB-PD & Thermal Headroom Envelope",
      badge: "TELEMETRY · THERMAL",
      narrator: "Fast charging (30-65 W) heats the battery right beside the SoC — cutting available CPU/GPU thermal headroom before your app even starts!",
      cloud: "Never benchmark performance while plugged into a fast charger! Battery charging heat pushes skin temperature toward 42 C and triggers early DVFS throttling!",
      internals: [
        "Battery internal resistance heats the chassis during fast USB-PD charging, shrinking the thermal budget shared with the SoC.",
        "Benchmarking on USB-C power without bypass charging or power-meter isolation produces noisy, thermally throttled runs.",
        "Use `adb shell dumpsys thermalservice` to verify skin temp is `THERMAL_STATUS_NONE` before every Perfetto benchmark."
      ],
      specs: [
        { k: "Skin Throttle Onset", v: "~39 - 42 C" },
        { k: "Critical Cliff", v: "~46 - 48 C" },
        { k: "API Forecast", v: "PowerManager.getThermalHeadroom()" }
      ],
      flow: ["USB-PD / SoC Heat", "NTC Skin Thermistors", "ThermalHAL", "ThermalManagerService", "CPU/GPU Clock Cap"],
      aospPaths: ["frameworks/base/services/core/java/com/android/server/power/ThermalManagerService.java"],
      adbCommands: [
        { label: "Read live skin temps & throttling status", cmd: "adb shell dumpsys thermalservice" }
      ],
      terms: [
        { t: "Thermal Headroom", d: "0.0-1.0+ forecast from `getThermalHeadroom(forecastSeconds)` estimating how close the phone is to severe throttling." }
      ],
      proTip: "In automated Macrobenchmark CI, lock clocks or cool devices between runs and assert `thermalStatus == 0` so regressions aren't masked by heat!"
    }
  ],

  hardwareSlabs: [
    { id: "hw-glass", label: "01. LTPO OLED" },
    { id: "hw-frame", label: "02. Vapor Chamber" },
    { id: "hw-pcb", label: "03. Perf Silicon PCB" },
    { id: "hw-battery", label: "04. PMIC & ODPM" },
    { id: "hw-back", label: "05. Skin Thermal Shell" }
  ],

  hardwareParts: [
    {
      id: "hw-glass",
      focusId: "hw-glass",
      name: "01 · 120 Hz LTPO OLED & Display Scanout Pipeline",
      badge: "SLAB 01 · DISPLAY",
      narrator: "The display panel is both the strictest deadline clock (8.33 ms VSync) and one of the top two battery consumers on any smartphone!",
      cloud: "OLED pixels draw power proportional to brightness and white/blue pixel area — dark themes save 30-55% display power at high nits, while LTPO cuts refresh power at idle!",
      internals: [
        "OLED self-emissive subpixels consume zero power for true black (`#000000`) and peak power for full-brightness white.",
        "Hardware Composer (HWC) overlays up to 4-8 layers directly in the Display Processing Unit (DPU), avoiding GPU composition.",
        "When an app uses complex clipping, blurs, or >HWC-layer limits, SurfaceFlinger falls back to GPU (`CLIENT`) composition — burning extra GPU + DDR bandwidth."
      ],
      specs: [
        { k: "Scanout Cadence", v: "8.33 ms (120 Hz) / 16.67 ms (60 Hz)" },
        { k: "Peak Display Draw", v: "1.5 - 3.0 W at 1500+ nits" },
        { k: "Composition Fast Path", v: "DPU / HWC DEVICE overlay" }
      ],
      flow: ["SurfaceFlinger Latch", "HWC ValidateDisplay", "DPU Overlay Blend", "MIPI-DSI Link", "LTPO Pixel Scanout"],
      aospPaths: ["hardware/interfaces/graphics/composer/aidl/"],
      adbCommands: [
        { label: "Check HWC vs GPU (CLIENT) composition layers", cmd: "adb shell dumpsys SurfaceFlinger | grep -E 'DEVICE|CLIENT|HWC'" }
      ],
      terms: [
        { t: "CLIENT Composition", d: "Slow fallback where SurfaceFlinger uses the GPU to flatten layers instead of the dedicated low-power DPU." }
      ],
      proTip: "If `dumpsys SurfaceFlinger` shows `CLIENT` layers during normal scrolling, simplify overlapping blurs/rounded-corner masks to restore zero-GPU `DEVICE` overlays!"
    },
    {
      id: "hw-frame",
      focusId: "hw-frame",
      name: "02 · Vapor Chamber, NTC Thermistors & Skin Temp Envelope",
      badge: "SLAB 02 · THERMAL",
      narrator: "Unlike laptops with fans, phones passively radiate heat through the chassis — skin temperature (~42 C comfort limit) caps sustained performance!",
      cloud: "The vapor chamber buys you ~60-120 seconds of burst Prime-core speed by spreading heat across the frame — after saturation, software MUST adapt or hit a thermal cliff!",
      internals: [
        "Copper vapor chambers move heat rapidly from the SoC die across the aluminum midframe to avoid hot spots.",
        "Multiple NTC thermistors (die, skin, battery, modem) feed Linux `thermal_zone` sensors and Android's `ThermalHAL`.",
        "Burst workloads (app startup, photo capture) thrive on short thermal inertia; sustained workloads (games, video calls) live or die by perf-per-watt."
      ],
      specs: [
        { k: "Burst SoC Power", v: "8 - 12 W (< 30 sec)" },
        { k: "Sustained Cap", v: "3.5 - 4.5 W" },
        { k: "User Comfort Limit", v: "41 - 43 C skin" }
      ],
      flow: ["SoC Die Heat", "Thermal Interface", "Vapor Chamber", "Midframe + NTC Sensors", "ThermalHAL Mitigation"],
      aospPaths: ["hardware/interfaces/thermal/aidl/"],
      adbCommands: [
        { label: "List all Linux thermal_zone temperatures", cmd: "adb shell 'for z in /sys/class/thermal/thermal_zone*; do echo $(cat $z/type 2>/dev/null): $(cat $z/temp 2>/dev/null); done' | head -n 20" }
      ],
      terms: [
        { t: "Thermal Inertia", d: "The temporary window before the vapor chamber and chassis heat up enough to trigger skin-temperature throttling." }
      ],
      proTip: "Measure both 'cold phone' burst speed AND '10-minute sustained' FPS — a code change that uses 20% less power often runs FASTER after minute 3!"
    },
    {
      id: "hw-pcb",
      focusId: "hw-pcb",
      name: "03 · High-Density Interconnect PCB & Bus Bandwidth",
      badge: "SLAB 03 · INTERCONNECT",
      narrator: "SoC, LPDDR5X, UFS 4.0, and Modem share the memory controller & NoC fabric — bandwidth contention stalls CPU caches silently!",
      cloud: "Even if CPU utilization looks like 40%, your app can still jank if camera + GPU + background GC saturate the DRAM memory bus!",
      internals: [
        "On-chip Network-on-Chip (NoC) arbitrates DDR bandwidth between CPU clusters, GPU, Display DPU, ISP, and NPU.",
        "LLC (System Level Cache) reduces expensive off-chip LPDDR5X traffic for GPU tiles and display framebuffers.",
        "Memory-bandwidth-bound loops show high IPC stalls (`cycles per instruction` > 2.5) in `simpleperf` hardware PMU counters."
      ],
      specs: [
        { k: "LPDDR5X Bandwidth", v: "60 - 75 GB/s peak" },
        { k: "System Cache (SLC)", v: "4 - 16 MB shared" },
        { k: "PMU Profiler", v: "simpleperf stat -e cache-misses" }
      ],
      flow: ["CPU / GPU / DPU / ISP", "On-Chip NoC Fabric", "System Level Cache", "LPDDR5X Controller", "DRAM Channels"],
      aospPaths: ["system/extras/simpleperf/"],
      adbCommands: [
        { label: "Sample CPU & cache misses with simpleperf", cmd: "adb shell simpleperf stat -e instructions,cpu-cycles,cache-misses -p <pid> --duration 5" }
      ],
      terms: [
        { t: "IPC (Instructions Per Cycle)", d: "Hardware counter ratio (`instructions / cpu-cycles`); low IPC indicates memory/cache stalls rather than pure ALU compute." }
      ],
      proTip: "Use `simpleperf` to check cache-miss rates on hot native loops — shrinking a struct from 96B to 64B (1 cache line) can beat micro-optimizing math!"
    },
    {
      id: "hw-soc",
      focusId: "hw-pcb",
      name: "Heterogeneous ARM SoC (Prime / Big / LITTLE) & Tiled Mobile GPU",
      badge: "PCB CHIP · COMPUTE",
      narrator: "Mobile SoCs pair tiny high-efficiency LITTLE cores with massive Prime cores and a Tile-Based Deferred Rendering (TBDR) GPU!",
      cloud: "Running a 1 ms background sync on a Prime core wastes 8x the energy of a LITTLE core — while running a 120 Hz UI thread on a LITTLE core causes frame drops! That balance is EAS's entire job!",
      internals: [
        "Typical 1+3+4 or 2+6 ARMv9 clusters have vastly different energy curves (`OPP` voltage/frequency tables) — frequency scales power roughly cubically (`P ~ C * V^2 * f`).",
        "Mobile GPUs (Adreno, Mali, Immortalis) use Tile-Based Rendering (small on-chip tile RAM) to avoid costly DRAM reads/writes.",
        "Offscreen `canvas.saveLayer()` breaks tile locality by forcing the GPU to flush tiles to DRAM and reload them!"
      ],
      specs: [
        { k: "CPU Topology", v: "Prime + Big + LITTLE clusters" },
        { k: "Power Scaling", v: "P ~ C * V^2 * f (superlinear!)" },
        { k: "GPU Architecture", v: "Tile-Based (Adreno / Mali)" }
      ],
      flow: ["Task Wakeup", "EAS Energy Model", "OPP Voltage/Freq Pick", "Cluster Execution", "Tiled GPU Render"],
      aospPaths: ["kernel/sched/fair.c", "kernel/sched/energy.h"],
      adbCommands: [
        { label: "Inspect per-CPU min/max/current frequencies", cmd: "adb shell 'for c in /sys/devices/system/cpu/cpu[0-9]*/cpufreq; do echo $c: $(cat $c/scaling_cur_freq 2>/dev/null) / $(cat $c/cpuinfo_max_freq 2>/dev/null); done'" }
      ],
      terms: [
        { t: "TBDR (Tile-Based Rendering)", d: "Mobile GPU architecture dividing the screen into small tiles kept in fast on-chip SRAM to save battery and DDR bandwidth." }
      ],
      proTip: "Two Big cores at mid-frequency often consume LESS energy than one Prime core pegged at max voltage (`V^2 * f`)!"
    },
    {
      id: "hw-ram",
      focusId: "hw-pcb",
      name: "LPDDR5X, 16 KB Page Size, ZRAM & PSI Memory Pressure",
      badge: "PCB CHIP · MEMORY",
      narrator: "Android 15/16's 16 KB memory page size cuts TLB misses and speeds up app launch by 3-30%, while ZRAM compresses idle pages instead of killing apps!",
      cloud: "Before lmkd kills your app, kswapd compresses cold anonymous pages into ZRAM — but if ZRAM fills up and thrashing spikes PSI (`some/full`), lmkd reaps cached processes!",
      internals: [
        "Android 15+ supports 16 KB kernel/ELF pages (4x fewer page-table entries than 4 KB), improving cold launch (~3.16% avg), camera start (~4.56%), and power (~4.56%).",
        "Native `.so` libraries must be 16 KB ELF-aligned (`-Wl,-z,max-page-size=16384`) for Android 15/16 Play compliance.",
        "PSS (Proportional Set Size) + RssAnon + SwapPss in `dumpsys meminfo` show your true memory footprint — never judge by virtual `VSS`!"
      ],
      specs: [
        { k: "Android 15/16 Pages", v: "16 KB ELF alignment" },
        { k: "Swap Backend", v: "ZRAM (LZ4 / ZSTD in RAM)" },
        { k: "True Footprint Metric", v: "PSS + SwapPss + DMA-BUF" }
      ],
      flow: ["Page Fault", "Page Cache / Anon Alloc", "ZRAM Compress (kswapd)", "Linux PSI Stall Metric", "lmkd Reap if Critical"],
      aospPaths: ["system/memory/lmkd/", "mm/zswap.c"],
      adbCommands: [
        { label: "Check kernel page size & app PSS breakdown", cmd: "adb shell getconf PAGESIZE && adb shell dumpsys meminfo <pkg>" }
      ],
      terms: [
        { t: "PSI (Pressure Stall Information)", d: "Linux kernel metric measuring % of time tasks stall waiting on RAM, CPU, or I/O (`/proc/pressure/memory`)." }
      ],
      proTip: "Watch `/proc/pressure/memory` (`some avg10`) in Perfetto — spikes mean your app is triggering kernel reclaim/page faults right during UI frames!"
    },
    {
      id: "hw-storage",
      focusId: "hw-pcb",
      name: "UFS 4.0 Flash, F2FS, Page Cache & Cold-Start I/O",
      badge: "PCB CHIP · STORAGE",
      narrator: "Cold starts are often I/O-bound: major page faults loading `.apk`, `.odex`, `.vdex`, and `.so` files from UFS flash block the main thread!",
      cloud: "Even with UFS 4.0 hitting 4 GB/s sequential reads, random 4 KB SQLite fsyncs on the main thread can still stall for 20-80 ms under writeback contention!",
      internals: [
        "Android uses F2FS or ext4 on `/data` with inline File-Based Encryption (FBE ICE) so flash reads stay wire-speed.",
        "Kernel `readahead` + `madvise(MADV_WILLNEED)` prefetch `.odex`/`.art` pages during app launch (`iorapd` / ART prefetch).",
        "SQLite `WAL` (Write-Ahead Logging) mode allows concurrent readers while writes append sequentially instead of random journal fsyncs."
      ],
      specs: [
        { k: "UFS 4.0 Seq Read", v: "Up to 4,200 MB/s" },
        { k: "SQLite Best Practice", v: "WAL mode + batched transactions" },
        { k: "Cold-Start Bottleneck", v: "Major page faults (`majflt`)" }
      ],
      flow: ["APK/ODEX mmap()", "Major Page Fault", "F2FS + FBE ICE", "UFS 4.0 Queue", "Page Cache Resident"],
      aospPaths: ["art/runtime/oat/oat_file.cc", "frameworks/base/core/java/android/database/sqlite/"],
      adbCommands: [
        { label: "Inspect page faults & I/O stats of a process", cmd: "adb shell cat /proc/<pid>/io" }
      ],
      terms: [
        { t: "Major Page Fault", d: "A memory access whose page isn't in Linux Page Cache yet, forcing a synchronous blocking read from UFS flash." }
      ],
      proTip: "Always test Cold Start after `echo 3 > /proc/sys/vm/drop_caches` (or Macrobenchmark `CompilationMode.Partial` + cold mode) so Page Cache doesn't hide real I/O latency!"
    },
    {
      id: "hw-modem",
      focusId: "hw-pcb",
      name: "5G/LTE Modem RRC Tail Energy & Wi-Fi Power Save",
      badge: "PCB CHIP · RADIO",
      narrator: "Sending a tiny 200-byte analytics ping every 30 seconds keeps the 5G modem in high-power RRC_CONNECTED tail state for 10-15 seconds each time!",
      cloud: "A single unbatched network ping can burn 100x more battery in modem RRC tail energy than transmitting the actual bytes — ALWAYS batch background requests with WorkManager!",
      internals: [
        "Cellular radios transition `RRC_IDLE` -> `RRC_CONNECTED` (high power ~400-800 mW) and linger in a tail timer for 5-15 s after the last packet.",
        "Trickling small telemetry pings every 15-30 s prevents the modem from ever entering low-power DRX/Idle sleep.",
        "HTTP/3 (QUIC) + connection coalescing + WorkManager network batching collapse dozens of wakeups into one clean radio burst."
      ],
      specs: [
        { k: "5G Active TX/RX", v: "500 - 1,200 mW" },
        { k: "RRC Tail Window", v: "5 - 15 seconds post-packet" },
        { k: "Fix Pattern", v: "WorkManager + batching + gzip/protobuf" }
      ],
      flow: ["App Socket Write", "Modem RRC Wakeup", "Packet Burst", "RRC Tail Timer", "Return to Idle Sleep"],
      aospPaths: ["frameworks/base/apex/jobscheduler/service/java/com/android/server/job/"],
      adbCommands: [
        { label: "Check mobile radio active time per app", cmd: "adb shell dumpsys batterystats --charged | grep -E 'Mobile radio active|Uid u0a' | head -n 25" }
      ],
      terms: [
        { t: "RRC Tail Energy", d: "Power wasted while the cellular modem stays in high-power connected state waiting to see if more packets arrive." }
      ],
      proTip: "Prefetch the next 1-2 feed pages while the radio is ALREADY awake instead of waking the modem again 12 seconds later!"
    },
    {
      id: "hw-sensors",
      focusId: "hw-pcb",
      name: "Context Hub (CHRE) & Low-Power Sensor Batching",
      badge: "PCB CHIP · SENSORS",
      narrator: "An always-on microcontroller (CHRE) handles step counting, raise-to-wake, and geofencing at < 2 mW while the main Application Processor sleeps!",
      cloud: "If your app requests raw 200 Hz accelerometer events with zero batching (`maxReportLatencyUs = 0`), you wake up the main CPU 200 times a second and destroy overnight battery!",
      internals: [
        "Context Hub Runtime Environment (CHRE) runs tiny nanoapps on an ultra-low-power DSP/MCU even while the big ARM CPU is suspended.",
        "Passing `maxReportLatencyUs > 0` to `SensorManager.registerListener()` buffers samples in hardware FIFO and delivers them in rare batches.",
        "Always unregister sensor listeners in `onPause()` / `onStop()` unless explicitly running a foreground workout service."
      ],
      specs: [
        { k: "CHRE Power Draw", v: "< 1 - 3 mW" },
        { k: "AP CPU Wake Penalty", v: "50 - 200 mW per wakeup" },
        { k: "Batch Parameter", v: "maxReportLatencyUs" }
      ],
      flow: ["MEMS Sensor", "Hardware FIFO / CHRE", "Batch Threshold Met", "Single AP Interrupt", "App Listener Callback"],
      aospPaths: ["system/chre/", "frameworks/native/services/sensorservice/"],
      adbCommands: [
        { label: "List active sensor listeners & sampling rates", cmd: "adb shell dumpsys sensorservice | grep -A15 'Active sensors'" }
      ],
      terms: [
        { t: "CHRE", d: "Context Hub Runtime Environment — low-power always-on sensor coprocessor offloading ambient detection from the main CPU." }
      ],
      proTip: "Run `adb shell dumpsys sensorservice` after closing your app — if your package still appears under Active sensors, you have a background battery leak!"
    },
    {
      id: "hw-battery",
      focusId: "hw-battery",
      name: "04 · PMIC, Fuel Gauge & On-Device Power Rails (ODPM)",
      badge: "SLAB 04 · POWER",
      narrator: "Pixel and flagship Android devices include hardware ODPM (On-Device Power Monitor) shunts measuring exact milliwatts per subsystem directly inside Perfetto!",
      cloud: "No more guessing which subsystem drained the battery — Perfetto's `android.power` data source plots real hardware mW rails for CPU Big/Mid/Little, GPU, Display, DDR, and Modem!",
      internals: [
        "PMIC (Power Management IC) regulates independent voltage rails for each CPU cluster, GPU, LPDDR5X, Display, and Modem.",
        "ODPM hardware coulomb counters expose real-time microwatt-second energy rails via `PowerStatsHAL` directly into Perfetto traces.",
        "Pair ODPM power tracks with CPU frequency & Display brightness tracks to attribute every milliwatt to exact app code."
      ],
      specs: [
        { k: "Hardware Telemetry", v: "ODPM via PowerStatsHAL" },
        { k: "Perfetto Source", v: "android.power (collect_power_rails)" },
        { k: "Granularity", v: "Per-rail mW at ~250 ms" }
      ],
      flow: ["Battery Cell", "PMIC Voltage Rails", "ODPM Shunt ADC", "PowerStatsHAL", "Perfetto Power Track"],
      aospPaths: ["hardware/interfaces/power/stats/aidl/"],
      adbCommands: [
        { label: "Dump hardware ODPM power rail energy counters", cmd: "adb shell dumpsys powerstats" }
      ],
      terms: [
        { t: "ODPM", d: "On-Device Power Monitor — hardware sense resistors measuring real energy draw per SoC/display/modem rail." }
      ],
      proTip: "Compare `energy_uws` deltas across two builds in Perfetto SQL (`counter` table) for rock-solid A/B battery regression testing!"
    },
    {
      id: "hw-back",
      focusId: "hw-back",
      name: "05 · Graphite Heat Spreader & Sustained Thermal Cliff",
      badge: "SLAB 05 · CHASSIS",
      narrator: "Once the rear graphite sheet and glass shell hit ~43 C, hardware protection overrides all software boosts — sustained efficiency always wins!",
      cloud: "A benchmark score from minute 1 means nothing if your app hits the thermal cliff at minute 4! Optimize watts, and FPS stays locked!",
      internals: [
        "Multi-layer synthetic graphite sheets spread heat laterally across the rear cover to delay local hot spots.",
        "Passive cooling obeys Newton's law of cooling — once heat in > heat out, `ThermalHAL` steps down CPU/GPU OPPs regardless of ADPF hints.",
        "Reducing overdraw, avoiding redundant polling, and adapting resolution/FPS gracefully keep sustained power under the cliff."
      ],
      specs: [
        { k: "Thermal Limit", v: "Passive convection only (~4 W)" },
        { k: "Mitigation Trigger", v: "THERMAL_STATUS_MODERATE+" },
        { k: "Best Strategy", v: "Adapt quality before SEVERE" }
      ],
      flow: ["Sustained Workload", "Chassis Saturation", "Skin Temp >= 42 C", "ThermalHAL Cap", "Graceful App Scaling"],
      aospPaths: ["hardware/interfaces/thermal/aidl/"],
      adbCommands: [
        { label: "Monitor live thermal status transitions", cmd: "adb shell dumpsys thermalservice | grep -E 'Thermal Status|Temperature'" }
      ],
      terms: [
        { t: "Thermal Cliff", d: "Sharp frame-rate collapse when skin temperature crosses SEVERE/CRITICAL and kernel caps CPU/GPU frequencies drastically." }
      ],
      proTip: "Test thermal adaptation cleanly using `adb shell cmd thermalservice override-status 3` (MODERATE) and `4` (SEVERE) without having to bake your test phone!"
    }
  ],

  stackDecks: [
    {
      id: "layer-apps",
      modules: [
        {
          id: "perf-app-startup",
          iconKey: "perf-clock",
          shortLabel: "Cold Start TTID",
          name: "App Startup (Cold / Warm / Hot), TTID & TTFD",
          badge: "DECK 05 · STARTUP",
          narrator: "Cold start is the first impression of every Android app — every millisecond spent in ContentProviders or Application.onCreate() directly delays frame 1!",
          cloud: "Android launches every manifest `<provider>` synchronously BEFORE `Application.onCreate()`! Audit your merged manifest and move heavy SDKs to lazy Jetpack App Startup!",
          internals: [
            "Cold Start = Zygote fork -> `bindApplication` -> `installContentProviders` -> `Application.onCreate` -> `Activity.onCreate` -> first Choreographer `doFrame` (TTID).",
            "Call `Activity.reportFullyDrawn()` once primary async data renders so Perfetto and Play Vitals track TTFD accurately.",
            "Eliminating synchronous disk I/O, reflection, and eager DI graphs during startup routinely cuts TTID by 40-60%."
          ],
          specs: [
            { k: "Cold vs Warm", v: "New process vs existing process" },
            { k: "TTID Signal", v: "Displayed com.pkg/.Act: +XXXms" },
            { k: "TTFD API", v: "reportFullyDrawn()" }
          ],
          flow: ["Launcher Tap", "Zygote Fork", "ContentProviders", "App + Activity onCreate", "First Draw (TTID)"],
          aospPaths: ["frameworks/base/core/java/android/app/ActivityThread.java"],
          adbCommands: [
            { label: "Measure cold-start TTID cleanly", cmd: "adb shell am start-activity -W -S <pkg>/<activity>" }
          ],
          terms: [
            { t: "bindApplication", d: "First main-thread message in a new app process that loads APK, instantiates ContentProviders, and invokes Application.onCreate()." }
          ],
          proTip: "Inspect `bindApplication` in Perfetto — if `installProvider` takes > 30 ms, find the culprit SDK and replace its auto-init with lazy Jetpack App Startup!"
        },
        {
          id: "perf-app-compose",
          iconKey: "perf-flame",
          shortLabel: "Compose & Views",
          name: "Jetpack Compose Recomposition & View Hierarchy Flattening",
          badge: "DECK 05 · UI PERF",
          narrator: "Unstable lambdas or mutable lists trigger full-screen Compose recompositions on every scroll pixel — blowing your 8.33 ms budget!",
          cloud: "Enable Strong Skipping Mode (Kotlin 2.0+), pass `@Immutable` / `ImmutableList` models, and defer state reads to the Layout/Draw phase (`Modifier.offset { ... }`)!",
          internals: [
            "Compose runs 3 phases per frame: Composition -> Layout -> Drawing. Reading scroll state inside `Modifier.offset { IntOffset(...) }` skips Composition completely!",
            "Unstable classes (e.g., `kotlin.collections.List` from another module) prevent Compose from skipping unchanged composables.",
            "In classic Views, avoid deep nested `LinearLayout` with `layout_weight` (double measure passes) and use `RecyclerView` prefetch + `DiffUtil`."
          ],
          specs: [
            { k: "Compose Phases", v: "Compose -> Layout -> Draw" },
            { k: "Compiler Report", v: "composeCompilerMetrics=true" },
            { k: "Defer State Reads", v: "Lambda Modifiers (offset/drawBehind)" }
          ],
          flow: ["State Change", "Smart Recomposition", "Single-Pass Measure", "DisplayList Record", "RenderThread Sync"],
          aospPaths: ["frameworks/base/core/java/android/view/ViewRootImpl.java"],
          adbCommands: [
            { label: "Enable GPU profiling bars on device", cmd: "adb shell setprop debug.hwui.profile visual_bars" }
          ],
          terms: [
            { t: "Strong Skipping Mode", d: "Compose compiler optimization allowing composables with unstable parameters to skip if instance references (`===`) are unchanged." }
          ],
          proTip: "Never read `lazyListState.firstVisibleItemScrollOffset` directly inside a top-level Composable — wrap it in `derivedStateOf` or a draw/layout lambda!"
        },
        {
          id: "perf-app-vitals",
          iconKey: "perf-trace",
          shortLabel: "Android Vitals",
          name: "Android Vitals, Frozen Frames, ANRs & Macrobenchmark",
          badge: "DECK 05 · VITALS",
          narrator: "Play Store ranks and demotes apps directly on Android Vitals — track Slow Frames (>16 ms), Frozen Frames (>700 ms), Excessive Wakeups, and ANR rate!",
          cloud: "Don't wait for Play Console alerts after shipping! Gate every PR with Jetpack Macrobenchmark (`StartupTimingMetric`, `FrameTimingMetric`) on real devices!",
          internals: [
            "Play Vitals Core Bad Behavior thresholds: User-perceived Crash Rate >= 1.09%, User-perceived ANR Rate >= 0.47%.",
            "Android 11+ `ApplicationExitInfo` API lets your app query the exact reason (`REASON_ANR`, `REASON_LOW_MEMORY`) & trace of its previous death on next launch!",
            "Jetpack `JankStats` records per-frame jank states (`uiState`) in production so you know WHICH screen caused slow frames."
          ],
          specs: [
            { k: "Slow Frame", v: "> 16.67 ms (or > 8.33 ms @ 120Hz)" },
            { k: "Frozen Frame", v: "> 700 ms single frame" },
            { k: "Post-Mortem API", v: "ActivityManager.getHistoricalProcessExitReasons()" }
          ],
          flow: ["Production Device", "JankStats / ExitInfo", "Play Vitals Telemetry", "Macrobenchmark Repro", "Perfetto Root Cause"],
          aospPaths: ["frameworks/base/core/java/android/app/ApplicationExitInfo.java"],
          adbCommands: [
            { label: "Inspect historical process exit reasons", cmd: "adb shell dumpsys activity exit-info <pkg>" }
          ],
          terms: [
            { t: "Frozen Frame", d: "A UI frame taking longer than 700 ms to render, making the app feel completely locked up during interaction." }
          ],
          proTip: "Log `ApplicationExitInfo` on startup in production — it catches silent `LMKD` kills and ANRs that normal crash reporters never see!"
        },
        {
          id: "perf-app-memory",
          iconKey: "perf-cpu",
          shortLabel: "Heap & Bitmaps",
          name: "ART Heap Hygiene, Allocation Churn & LeakCanary / Perfetto Heapprofd",
          badge: "DECK 05 · MEMORY",
          narrator: "Even without memory leaks, allocating megabytes per second inside scroll listeners triggers frequent ART GC pauses and blows frame budgets!",
          cloud: "Use `heapprofd` in Perfetto to catch native C++/Bitmap/JNI leaks too — Java heap profilers only see half the story!",
          internals: [
            "Decoded `ARGB_8888` Bitmaps take `width * height * 4` bytes (a 4000x3000 photo = 48 MB!) — always downsample via `inSampleSize` or Coil/Glide target sizing.",
            "Hardware Bitmaps (`Bitmap.Config.HARDWARE`) store pixels purely in GPU/DMA memory, halving RAM overhead for immutable UI images.",
            "Avoid leaking `Activity`, `Fragment` views (clear ViewBinding in `onDestroyView`), or non-static inner `Handler` callbacks."
          ],
          specs: [
            { k: "4K ARGB_8888 Cost", v: "~48 MB raw RAM" },
            { k: "Native Profiler", v: "Perfetto heapprofd" },
            { k: "Java Heap Dump", v: "adb shell am dumpheap" }
          ],
          flow: ["Object / Bitmap Alloc", "ART TLAB / Native Heap", "GC / LMKD Pressure", "heapprofd / hprof Capture", "Leak / Churn Fix"],
          aospPaths: ["external/perfetto/src/profiling/memory/"],
          adbCommands: [
            { label: "Capture live Java heap dump (.hprof)", cmd: "adb shell am dumpheap <pkg> /data/local/tmp/app.hprof" }
          ],
          terms: [
            { t: "heapprofd", d: "Perfetto's low-overhead native call-stack profiler attributing every `malloc`/`new`/JNI allocation to exact C++/Rust lines." }
          ],
          proTip: "Watch `Total PSS` AND `Graphics` / `GL mtrack` in `dumpsys meminfo` — uncompressed Bitmaps and leaked GL textures hide in Graphics, not Java Heap!"
        },
        {
          id: "perf-app-r8",
          iconKey: "perf-flame",
          shortLabel: "R8 Full Mode",
          name: "R8 Full Mode Shrinking, Inlining & Startup DEX Layout",
          badge: "DECK 05 · BUILD PERF",
          narrator: "R8 Full Mode strips dead code, devirtualizes interfaces, inlines tiny getters, and packs startup classes into `classes.dex` for faster cold starts!",
          cloud: "Enabling R8 Full Mode + Startup Profile DEX layout cuts APK size by 30-50% AND reduces cold-start major page faults by packing hot classes contiguously!",
          internals: [
            "R8 shrinks unused classes/methods, optimizes control flow, merges single-implementation interfaces, and obfuscates names.",
            "DEX Startup Layout (AGP 8.2+ + Startup Profiles) groups all cold-start classes into the primary `classes.dex` so Linux reads fewer disk blocks.",
            "Overly broad `-keep class com.myapp.** { *; }` rules cripple R8 inlining — keep only exact reflection/JNI entry points."
          ],
          specs: [
            { k: "Startup Gain", v: "~10-25% faster TTID" },
            { k: "APK Reduction", v: "30 - 50% smaller DEX" },
            { k: "Key Feature", v: "DEX Startup Layout Optimization" }
          ],
          flow: ["Kotlin/Java Bytecode", "R8 Full Mode + Keep Rules", "Startup Profile DEX Pack", "Compact APK", "Fewer Cold Page Faults"],
          aospPaths: ["prebuilts/r8/"],
          adbCommands: [
            { label: "Inspect compiled oat/dex file sizes on device", cmd: "adb shell pm path <pkg>" }
          ],
          terms: [
            { t: "DEX Startup Layout", d: "R8 optimization placing all classes listed in `startup-prof.txt` into primary `classes.dex` to minimize cold-start I/O." }
          ],
          proTip: "Audit `mapping.txt` and `usage.txt` after enabling R8 Full Mode — removing one wild `-keep` rule can shave 100+ ms off cold start!"
        }
      ]
    },
    {
      id: "layer-framework",
      modules: [
        {
          id: "perf-fw-choreo",
          iconKey: "perf-clock",
          shortLabel: "Choreographer",
          name: "Choreographer VSync Pipeline & FrameTimeline",
          badge: "DECK 04 · VSYNC",
          narrator: "Choreographer is the metronome of every Android UI thread — driving Input -> Animation -> Traversal (Measure/Layout/Draw) on every VSync pulse!",
          cloud: "If your `Choreographer#doFrame` slice runs longer than 8.33 ms, FrameTimeline marks it RED (`App Deadline Missed`) and SurfaceFlinger repeats the previous frame!",
          internals: [
            "On every VSync signal from `SurfaceFlinger`, Choreographer executes 4 ordered callback queues: `CALLBACK_INPUT`, `CALLBACK_ANIMATION`, `CALLBACK_TRAVERSAL`, `CALLBACK_COMMIT`.",
            "Android 12+ `FrameTimeline` tracks every frame by unique `vsyncId` from App UI thread -> RenderThread -> GPU -> SurfaceFlinger -> Display!",
            "FrameTimeline classifies exact jank ownership: `App Deadline Missed`, `SurfaceFlinger CPU/GPU`, or `BufferStuffing`."
          ],
          specs: [
            { k: "VSync Callbacks", v: "Input -> Anim -> Traversal -> Commit" },
            { k: "Tracking ID", v: "vsyncId (Perfetto FrameTimeline)" },
            { k: "Jank Classification", v: "Expected vs Actual Timeline" }
          ],
          flow: ["VSync Pulse", "CALLBACK_INPUT", "CALLBACK_ANIMATION", "Measure / Layout / Draw", "Sync to RenderThread"],
          aospPaths: ["frameworks/base/core/java/android/view/Choreographer.java"],
          adbCommands: [
            { label: "Dump per-frame timing percentiles (p50/p90/p95/p99)", cmd: "adb shell dumpsys gfxinfo <pkg> framestats" }
          ],
          terms: [
            { t: "FrameTimeline", d: "Perfetto track pair ('Expected Timeline' vs 'Actual Timeline') linking each app frame token directly to its SurfaceFlinger display frame." }
          ],
          proTip: "In Perfetto, click any red frame in `Actual Timeline` and press `m` — it highlights the exact `Choreographer#doFrame` + `RenderThread` slices that missed!"
        },
        {
          id: "perf-fw-doze",
          iconKey: "perf-battery",
          shortLabel: "Doze & Standby",
          name: "Doze Mode, App Standby Buckets & WakeLock Enforcement",
          badge: "DECK 04 · BATTERY",
          narrator: "Doze suspends network, alarms, and background jobs when the screen is off and stationary — opening brief maintenance windows to batch everyone's work together!",
          cloud: "Apps are sorted into 5 App Standby Buckets (`ACTIVE`, `WORKING_SET`, `FREQUENT`, `RARE`, `RESTRICTED`) based on user engagement — leaked WakeLocks get throttled hard!",
          internals: [
            "Light Doze activates minutes after screen-off; Deep Doze activates when stationary and defers standard `AlarmManager`, `JobScheduler`, and network access.",
            "Android 15/16 enforces stricter Foreground Service timeouts (`dataSync` 6-hour cap) and faster Doze entry to cut standby battery drain.",
            "Never acquire untimed `PARTIAL_WAKE_LOCK`s — use `WorkManager` constraints (`NetworkType.CONNECTED`, `requiresBatteryNotLow`) so `JobScheduler` batches radio wakeups."
          ],
          specs: [
            { k: "Standby Buckets", v: "Active -> Restricted (5 tiers)" },
            { k: "Doze Stages", v: "Light Doze -> Deep Doze" },
            { k: "Preferred Scheduler", v: "WorkManager / JobScheduler" }
          ],
          flow: ["Screen Off + Stationary", "DeviceIdleController", "Defer Jobs & Network", "Periodic Maintenance Window", "Batched Wakeup"],
          aospPaths: ["frameworks/base/apex/jobscheduler/service/java/com/android/server/DeviceIdleController.java"],
          adbCommands: [
            { label: "Force Deep Doze for battery testing", cmd: "adb shell dumpsys deviceidle force-idle" },
            { label: "Check an app's App Standby Bucket", cmd: "adb shell am get-standby-bucket <pkg>" }
          ],
          terms: [
            { t: "App Standby Bucket", d: "Dynamic quota tier limiting how often an app can run background jobs, alarms, and FCM high-priority messages." }
          ],
          proTip: "Test your app's background resilience with `adb shell dumpsys deviceidle force-idle` and `adb shell am set-standby-bucket <pkg> rare`!"
        },
        {
          id: "perf-fw-adpf",
          iconKey: "perf-cpu",
          shortLabel: "ADPF Hints",
          name: "Android Dynamic Performance Framework (ADPF) & Thermal API",
          badge: "DECK 04 · ADPF",
          narrator: "ADPF creates a direct feedback loop between your app's render threads and the kernel's `uclamp` CPU scheduler + ThermalHAL!",
          cloud: "Instead of waiting for Linux schedutil to react AFTER you drop 5 frames, `PerformanceHintSession` tells PowerHAL your exact target frame time (8.33 ms) and actual duration every frame!",
          internals: [
            "`PerformanceHintManager.createHintSession(tids, targetDurationNanos)` links UI/Render/Game threads straight to PowerHAL's PID controller.",
            "Calling `reportActualWorkDuration(actualNs)` raises `uclamp_min` smoothly when frames approach the deadline and lowers clocks when ahead of budget (saving battery!).",
            "Paired with `PowerManager.getThermalHeadroom()`, ADPF lets apps stay cool AND locked at 60/120 fps."
          ],
          specs: [
            { k: "API Level", v: "Android 12+ (Expanded 14-16)" },
            { k: "Kernel Lever", v: "PowerHAL -> task uclamp_min" },
            { k: "Companion API", v: "getThermalHeadroom(sec)" }
          ],
          flow: ["App Frame Work Time", "PerformanceHintSession", "HintManagerService", "PowerHAL PID Loop", "Kernel uclamp Boost"],
          aospPaths: ["frameworks/base/services/core/java/com/android/server/power/hint/HintManagerService.java"],
          adbCommands: [
            { label: "Inspect active ADPF PerformanceHint sessions", cmd: "adb shell dumpsys hint_manager" }
          ],
          terms: [
            { t: "uclamp_min", d: "Linux scheduler utilization clamp guaranteeing a task receives at least a minimum CPU capacity (nudging it onto Big/Prime cores)." }
          ],
          proTip: "Report ACTUAL CPU work duration (excluding sleep/wait-for-VSync time!) to `PerformanceHintSession` — including VSync sleep tricks PowerHAL into maxing out clocks!"
        },
        {
          id: "perf-fw-freezer",
          iconKey: "perf-battery",
          shortLabel: "Cached Freezer",
          name: "Cached Apps Freezer (cgroup v2) & Zero-CPU Background",
          badge: "DECK 04 · FREEZER",
          narrator: "Android 14-16 freezes cached background apps in Linux `cgroup.freeze` within seconds — cutting background CPU usage to literally 0.0% while preserving fast warm starts!",
          cloud: "Frozen processes stay in RAM (so returning to them is instant!), but their threads cannot run a single CPU instruction until thawed by an incoming Binder call or Activity launch!",
          internals: [
            "`CachedAppOptimizer` writes `1` to `/sys/fs/cgroup/uid_<uId>/pid_<pid>/cgroup.freeze` shortly after an app moves to cached state.",
            "Sending unnecessary async Binder broadcasts to frozen apps causes `BufferOverflow` or kills the frozen process if its async Binder buffer fills up!",
            "Freezing slashes idle background CPU wakeups by > 50% compared to legacy pre-freezer Android."
          ],
          specs: [
            { k: "Kernel Mechanism", v: "cgroup v2 freezer (`cgroup.freeze`)" },
            { k: "Background CPU", v: "0% while frozen in RAM" },
            { k: "Thaw Latency", v: "< 1 ms on Activity resume" }
          ],
          flow: ["App Goes Background", "OomAdjuster -> CACHED", "CachedAppOptimizer", "cgroup.freeze = 1", "0% CPU Until Thawed"],
          aospPaths: ["frameworks/base/services/core/java/com/android/server/am/CachedAppOptimizer.java"],
          adbCommands: [
            { label: "Check which processes are currently frozen", cmd: "adb shell dumpsys activity processes | grep -E 'frozen=|Proc #'" }
          ],
          terms: [
            { t: "CachedAppOptimizer", d: "system_server component coordinating cgroup freezing and ZRAM compaction for background apps." }
          ],
          proTip: "Avoid registering sticky/frequent system broadcasts in background processes — receiving async Binder calls while frozen can crash your cached process!"
        },
        {
          id: "perf-fw-binder",
          iconKey: "perf-trace",
          shortLabel: "Binder Contention",
          name: "Binder Lock Contention, Sync IPC & Main-Thread Stalls",
          badge: "DECK 04 · IPC PERF",
          narrator: "A seemingly innocent getter like `PackageManager.getPackageInfo()` or `Display.getRealMetrics()` makes a synchronous Binder IPC into `system_server`!",
          cloud: "If `system_server`'s global lock is contended, one synchronous Binder call on your UI thread stalls your entire frame for 30-150 ms — cache IPC results or call off-main!",
          internals: [
            "Every synchronous Binder transaction puts the calling thread to `Sleep (Uninterruptible/Binder)` until `system_server` or a HAL replies.",
            "Android 14+ caches common IPCs via `PropertyInvalidatedCache` (PIC) in-process so repeated queries hit RAM instead of crossing Binder.",
            "In Perfetto, Binder slices show a connecting arrow directly from your UI thread's `binder transaction` to the exact `system_server` thread holding the lock!"
          ],
          specs: [
            { k: "Fast Uncontended IPC", v: "~50 - 200 us" },
            { k: "Contended Lock Stall", v: "10 - 200+ ms!" },
            { k: "AOSP Optimization", v: "PropertyInvalidatedCache" }
          ],
          flow: ["UI Thread API Call", "Binder ioctl(WRITE_READ)", "system_server Thread Pool", "Lock Contention Check", "Binder Reply -> UI Wake"],
          aospPaths: ["frameworks/base/core/java/android/app/PropertyInvalidatedCache.java"],
          adbCommands: [
            { label: "Inspect top Binder callers and latency", cmd: "adb shell dumpsys binder_calls_stats" }
          ],
          terms: [
            { t: "PropertyInvalidatedCache", d: "Framework caching layer using shared system properties as version nonces to avoid redundant Binder IPC calls." }
          ],
          proTip: "Click any long `binder transaction` slice in Perfetto and press `f` — Perfetto draws the flow arrow straight to the blocking `system_server` thread!"
        },
        {
          id: "perf-fw-work",
          iconKey: "perf-battery",
          shortLabel: "WorkManager",
          name: "JobScheduler, WorkManager Constraints & Battery Batching",
          badge: "DECK 04 · JOBS",
          narrator: "JobScheduler coordinates every app's background syncs so the CPU and 5G radio wake up ONCE together instead of 40 separate times!",
          cloud: "Always specify constraints (`UNMETERED`, `CHARGING`, `BATTERY_NOT_LOW`) on WorkManager jobs — unconstrained periodic jobs burn standby battery and get throttled by App Standby!",
          internals: [
            "`JobSchedulerService` evaluates connectivity, charging, idle, thermal, and App Standby Bucket quotas before dispatching each job.",
            "Android 14+ `User-Initiated Data Transfer` (UIDT) jobs replace long-running `dataSync` foreground services for large downloads/uploads.",
            "Exponential backoff (`BackoffPolicy.EXPONENTIAL`) prevents failing network retries from spinning in a battery-killing tight loop."
          ],
          specs: [
            { k: "Min Periodic Interval", v: "15 minutes" },
            { k: "Large Transfers", v: "User-Initiated Data Transfer (UIDT)" },
            { k: "Quota Guard", v: "Thermal + Standby Bucket aware" }
          ],
          flow: ["WorkManager Enqueue", "JobScheduler Quota Check", "Constraint Match (Wi-Fi/Idle)", "Coalesced Wakeup", "Work Execution"],
          aospPaths: ["frameworks/base/apex/jobscheduler/service/java/com/android/server/job/JobSchedulerService.java"],
          adbCommands: [
            { label: "Dump pending & active JobScheduler jobs", cmd: "adb shell dumpsys jobscheduler | grep -A8 <pkg>" }
          ],
          terms: [
            { t: "Job Coalescing", d: "Aligning multiple apps' background jobs into one shared wakeup window to minimize CPU and modem tail energy." }
          ],
          proTip: "Run `adb shell dumpsys jobscheduler` to verify your app isn't rescheduling jobs in an endless crash/retry loop!"
        }
      ]
    },
    {
      id: "layer-hal",
      modules: [
        {
          id: "perf-nat-render",
          iconKey: "perf-flame",
          shortLabel: "RenderThread",
          name: "HWUI RenderThread, Skia Graphite & Vulkan GPU Pipeline",
          badge: "DECK 03 · RENDER",
          narrator: "After your UI thread records a lightweight `RenderNode` DisplayList, `RenderThread` translates it via Skia into Vulkan/OpenGL commands and submits to the GPU!",
          cloud: "Watch out for `saveLayer()`, runtime shader compilation stalls, and 4x overdraw — they turn a 1 ms RenderThread pass into a 14 ms GPU bottleneck!",
          internals: [
            "`RenderThread` decouples GPU command submission from the main UI thread so `RenderNode` animations (alpha, translation, ripple) keep running at 120 fps even if UI stalls briefly.",
            "Android 14-16 increasingly uses Skia's Vulkan backend (and Graphite) for lower driver CPU overhead and pre-compiled pipeline states.",
            "Excessive `canvas.saveLayer()` forces tiled mobile GPUs to flush to DRAM offscreen FBOs — huge frame-time and battery killer."
          ],
          specs: [
            { k: "UI -> Render Hand-off", v: "syncFrameState (RenderNode tree)" },
            { k: "2D Engine", v: "Skia (Vulkan / OpenGL ES)" },
            { k: "Top Bottlenecks", v: "saveLayer, shader compile, overdraw" }
          ],
          flow: ["UI Record DisplayList", "syncFrameState Lock", "Skia Vulkan Commands", "GPU Queue Submit", "SwapBuffers -> SurfaceFlinger"],
          aospPaths: ["frameworks/base/libs/hwui/renderthread/CanvasContext.cpp"],
          adbCommands: [
            { label: "Visualize GPU overdraw heat map on screen", cmd: "adb shell setprop debug.hwui.overdraw show" }
          ],
          terms: [
            { t: "DisplayList (RenderNode)", d: "Recorded drawing command tree built on the UI thread and replayed asynchronously on RenderThread." }
          ],
          proTip: "If `DrawFrame` on `RenderThread` is long while `Choreographer#doFrame` is short, look for shader compilation, large uncached bitmap uploads, or `saveLayer()`!"
        },
        {
          id: "perf-nat-pgo",
          iconKey: "perf-clock",
          shortLabel: "ART PGO & Profiles",
          name: "ART Tiered Compilation, Baseline Profiles & Cloud Profiles",
          badge: "DECK 03 · ART PGO",
          narrator: "ART combines Interpreter + Profile-Guided JIT + `dex2oat` AOT so only hot methods become machine code — and Baseline Profiles deliver that AOT speed on DAY ONE!",
          cloud: "Without a Baseline Profile, your app installs in `status=verify` (zero AOT!) and stutters through JIT compilation during a new user's very first launch and scroll!",
          internals: [
            "ART starts fast via `verify` + Interpreter, records hot methods into `.prof` files, JIT-compiles them in memory, and compiles `speed-profile` AOT during idle charging.",
            "Bundling `baseline-prof.txt` (generated via Jetpack Macrobenchmark) lets Google Play ship an AOT-precompiled profile at install time (`status=speed-profile`)!",
            "Typical gains from Baseline Profiles: 20-35% faster cold startup and dramatically smoother first-launch Compose scrolling."
          ],
          specs: [
            { k: "Install Without Profile", v: "status=verify (0% AOT!)" },
            { k: "Install With Profile", v: "status=speed-profile (~30% hot AOT)" },
            { k: "Typical TTID Gain", v: "20 - 35% faster" }
          ],
          flow: ["Macrobenchmark Capture", "baseline-prof.txt in AAB", "Play Store Cloud Profile", "dex2oat at Install", "Zero-JIT Hot Launch"],
          aospPaths: ["art/dex2oat/", "frameworks/base/services/art/"],
          adbCommands: [
            { label: "Verify ART dexopt compilation filter", cmd: "adb shell dumpsys package dexopt | grep -A4 <pkg>" },
            { label: "Force speed-profile compilation locally", cmd: "adb shell cmd package compile -m speed-profile -f <pkg>" }
          ],
          terms: [
            { t: "Baseline Profile", d: "Developer-supplied list of hot startup/scrolling classes & methods compiled AOT at install time via `dex2oat`." }
          ],
          proTip: "Run `adb shell dumpsys package dexopt | grep -A4 <pkg>` on your release APK — if you see `[status=verify]`, your Baseline Profile isn't packaged properly!"
        },
        {
          id: "perf-nat-gc",
          iconKey: "perf-cpu",
          shortLabel: "ART CMC GC",
          name: "ART Concurrent Mark-Compact (CMC) GC & Userfaultfd",
          badge: "DECK 03 · ART GC",
          narrator: "Android 14-16's Concurrent Mark-Compact (CMC) GC compacts heap memory in the background using Linux `userfaultfd` — slashing RSS memory and GC pause jitter!",
          cloud: "CMC GC uses virtual memory remapping to compact objects without long stop-the-world pauses — cutting memory fragmentation by ~10% and reducing `lmkd` kills!",
          internals: [
            "Legacy Concurrent Copying (CC) GC had higher virtual/physical overhead during compaction; CMC uses `userfaultfd` page faults to move live pages smoothly.",
            "Young-generation (generational) collections handle short-lived objects quickly, but heavy per-frame allocations still trigger frequent minor GCs.",
            "Inspect `AllocSpace` and `GC` tracks in Perfetto to correlate allocation spikes with frame drops."
          ],
          specs: [
            { k: "Android 14-16 GC", v: "Concurrent Mark-Compact (CMC)" },
            { k: "Kernel Mechanism", v: "userfaultfd (system-privileged)" },
            { k: "Memory Savings", v: "~10% lower heap PSS" }
          ],
          flow: ["Object Allocation", "Generational Mark", "userfaultfd Page Compaction", "Live Object Relocation", "madvise(DONTNEED) Free"],
          aospPaths: ["art/runtime/gc/collector/mark_compact.cc"],
          adbCommands: [
            { label: "Watch ART GC pause logs in real time", cmd: "adb logcat -s art:I | grep -i GC" }
          ],
          terms: [
            { t: "CMC GC", d: "ART's Concurrent Mark-Compact garbage collector leveraging `userfaultfd` to compact heap memory with minimal stop-the-world pauses." }
          ],
          proTip: "Keep inner-loop allocations zero! Even a 1 ms generational GC flip steals 12% of an 8.33 ms 120 Hz frame budget."
        },
        {
          id: "perf-nat-sf",
          iconKey: "perf-flame",
          shortLabel: "SurfaceFlinger",
          name: "SurfaceFlinger, BufferQueue & Triple-Buffering (BufferStuffing)",
          badge: "DECK 03 · COMPOSITOR",
          narrator: "SurfaceFlinger latches the latest completed frame buffer from each app's BufferQueue and hands layers to Hardware Composer (HWC) every VSync!",
          cloud: "Watch out for `BufferStuffing`! When an app queues frames faster than HWC scans them out after a slow frame, every touch gets stuck with +16-25 ms of extra input latency!",
          internals: [
            "Each app Window owns a `BufferQueue` (typically 3 buffers for triple buffering) shared via zero-copy `GraphicBuffer` FDs.",
            "`BufferStuffing` occurs when the queue stays filled with 2 pending frames — frames look smooth, yet touch-to-photon latency increases by 1-2 VSyncs!",
            "SurfaceFlinger's `Transaction` atomic commits synchronize multiple Surfaces (e.g., PiP, IME keyboard, split screen) cleanly on one VSync."
          ],
          specs: [
            { k: "Buffer Depth", v: "2-3 GraphicBuffers (BufferQueue)" },
            { k: "Latency Killer", v: "BufferStuffing (+1-2 VSyncs)" },
            { k: "IPC Transport", v: "BLASTBufferQueue + Sync Fence" }
          ],
          flow: ["App dequeueBuffer()", "GPU Render + Fence", "BLAST queueBuffer()", "SurfaceFlinger Latch", "HWC Composite"],
          aospPaths: ["frameworks/native/services/surfaceflinger/SurfaceFlinger.cpp"],
          adbCommands: [
            { label: "Inspect SurfaceFlinger latency & active layers", cmd: "adb shell dumpsys SurfaceFlinger --latency" }
          ],
          terms: [
            { t: "BufferStuffing", d: "Condition where an app continuously fills extra BufferQueue slots ahead of display scanout, increasing touch-to-screen latency." }
          ],
          proTip: "Look for `BufferStuffing` tags in Perfetto FrameTimeline — fixing one initial jank spike often clears 20 consecutive stuffed frames right after it!"
        },
        {
          id: "perf-nat-powerhal",
          iconKey: "perf-cpu",
          shortLabel: "PowerHAL Boosts",
          name: "Stable AIDL PowerHAL, Interaction Boosts & PID Tuning",
          badge: "DECK 03 · POWER HAL",
          narrator: "PowerHAL translates high-level Android hints (`INTERACTION`, `LAUNCH`, `ADPF_SESSION`) into vendor SoC `uclamp` and frequency boosts!",
          cloud: "When you swipe to scroll, Android fires `PowerHint.INTERACTION` to PowerHAL for ~80 ms so the Big cores ramp BEFORE your first UI frame even starts drawing!",
          internals: [
            "PowerHAL receives `LAUNCH` hints during cold start (boosting CPU/UFS/DDR clocks briefly) and `INTERACTION` hints on touch gestures.",
            "For ADPF sessions, PowerHAL runs a real-time PID control loop adjusting per-task `uclamp_min` based on `actualDuration - targetDuration`.",
            "Well-tuned PowerHAL profiles save huge battery by dropping clocks back down the moment frames finish ahead of deadline."
          ],
          specs: [
            { k: "HAL Interface", v: "android.hardware.power.IPower" },
            { k: "Key Modes", v: "LAUNCH, INTERACTION, LOW_POWER" },
            { k: "ADPF Engine", v: "Per-session PID -> uclamp" }
          ],
          flow: ["Touch / Launch / ADPF", "PowerManagerService", "Stable AIDL PowerHAL", "PID Controller", "sysfs / uclamp Boost"],
          aospPaths: ["hardware/interfaces/power/aidl/"],
          adbCommands: [
            { label: "Check PowerHAL service & active power modes", cmd: "adb shell dumpsys power | grep -E 'mLowPowerMode|PowerHAL|Hal'" }
          ],
          terms: [
            { t: "LAUNCH Boost", d: "Short high-performance CPU/DDR boost triggered by ActivityManager during app cold start to slash TTID." }
          ],
          proTip: "In Perfetto, look at the `PowerHAL` / `uclamp` tracks during cold start — if LAUNCH boost expires before TTID finishes, your app drops onto slow clocks mid-startup!"
        },
        {
          id: "perf-nat-codec",
          iconKey: "perf-battery",
          shortLabel: "HW MediaCodec",
          name: "Hardware Video Decode (AV1/HEVC) & Audio Offload",
          badge: "DECK 03 · MEDIA PERF",
          narrator: "Dedicated silicon video decoders (`c2.qti`/`c2.exynos`) play 4K60 video at ~150 mW, while software fallback (`c2.android`) burns 2,000+ mW and drops frames!",
          cloud: "Always prefer hardware `MediaCodec` (`isHardwareAccelerated`) and compressed Audio Offload — software codecs drain battery 10x faster and heat up the SoC!",
          internals: [
            "Codec2 HAL routes H.264/HEVC/VP9/AV1 directly to fixed-function video silicon, outputting zero-copy `Surface` DMA-BUFs straight to SurfaceFlinger.",
            "Audio Offload (`AudioTrack.setOffloadedPlayback`) lets the Audio DSP decode MP3/AAC/Opus in big 10-second chunks while the main ARM CPU sleeps!",
            "Avoid calling `MediaCodec.getOutputImage()` into CPU RAM during normal video playback — render directly to a `Surface`."
          ],
          specs: [
            { k: "HW vs SW Video", v: "~150 mW vs 2,000+ mW" },
            { k: "Audio Offload", v: "Audio DSP plays while AP sleeps" },
            { k: "Zero-Copy Output", v: "MediaCodec -> Surface" }
          ],
          flow: ["Compressed Bitstream", "MediaCodec (Codec2)", "Hardware Video/Audio DSP", "DMA-BUF Surface", "Low-Power Playback"],
          aospPaths: ["frameworks/av/media/codec2/"],
          adbCommands: [
            { label: "List hardware vs software MediaCodecs", cmd: "adb shell dumpsys media.player | grep -E 'c2\\.|OMX\\.' | head -n 25" }
          ],
          terms: [
            { t: "Audio Offload", d: "Hardware playback path transferring large compressed audio buffers to a low-power DSP so the main CPU can enter deep sleep." }
          ],
          proTip: "Check `MediaCodecInfo.isHardwareAccelerated()` and verify active codec names start with vendor prefixes (not `c2.android.*`) when debugging hot video playback!"
        }
      ]
    },
    {
      id: "layer-kernel",
      modules: [
        {
          id: "perf-kern-eas",
          iconKey: "perf-cpu",
          shortLabel: "EAS & uclamp",
          name: "Energy-Aware Scheduling (EAS), schedutil & uclamp",
          badge: "DECK 02 · SCHEDULER",
          narrator: "Linux EAS places every runnable thread on the exact CPU core (LITTLE, Big, or Prime) that minimizes total Joules while meeting its `uclamp` latency requirement!",
          cloud: "EAS computes `PELT` utilization for every thread and consults the SoC Energy Model — `top-app` UI threads get a `uclamp_min` floor so they never starve on LITTLE cores!",
          internals: [
            "EAS (`kernel/sched/fair.c`) evaluates energy delta across CPU clusters (`LITTLE` / `Mid` / `Big` / `Prime`) before placing a waking task.",
            "`schedutil` reads real-time PELT + `uclamp` demand directly from the scheduler to scale CPU frequency (OPP) with minimal lag.",
            "Cgroup task profiles (`top-app`, `foreground`, `background`) set `uclamp_min` (latency floor) and `uclamp_max` (power cap for background tasks!)."
          ],
          specs: [
            { k: "Utilization Tracker", v: "PELT (Per-Entity Load Tracking)" },
            { k: "Governor", v: "schedutil (scheduler-driven DVFS)" },
            { k: "Task Clamps", v: "uclamp_min (boost) / uclamp_max (cap)" }
          ],
          flow: ["Task Wakeup", "PELT + uclamp Read", "EAS Energy Model Pick", "schedutil OPP Scale", "Core Dispatch"],
          aospPaths: ["kernel/sched/fair.c", "kernel/sched/cpufreq_schedutil.c"],
          adbCommands: [
            { label: "Inspect cgroup task profiles & uclamp settings", cmd: "adb shell cat /etc/task_profiles.json | head -n 40" }
          ],
          terms: [
            { t: "PELT", d: "Per-Entity Load Tracking — decaying geometric average estimating each thread's recent CPU utilization." }
          ],
          proTip: "In Perfetto CPU tracks, if your UI thread shows `Runnable` (waiting for CPU) for > 2 ms, check whether it's stuck in `background` cgroup or competing with heavy worker threads!"
        },
        {
          id: "perf-kern-perfetto",
          iconKey: "perf-trace",
          shortLabel: "Perfetto & ftrace",
          name: "Perfetto Daemon (`traced`), ftrace Ring Buffers & PerfettoSQL",
          badge: "DECK 02 · PROFILING",
          narrator: "Perfetto is Android's gold-standard system tracer — capturing kernel `sched_switch`, Binder IPC, FrameTimeline, ART, and power rails into lock-free shared-memory ring buffers!",
          cloud: "Stop guessing with `Log.d` timestamps! One 10-second Perfetto trace + a 5-line PerfettoSQL query pinpoints the exact microsecond of any jank, ANR, or battery spike!",
          internals: [
            "`traced` manages shared-memory SMB buffers; `traced_probes` ingests Linux `ftrace` (`sched`, `power`, `irq`, `disk`) and `/proc` stats at ~1-2% overhead.",
            "Apps emit custom trace sections via `Trace.beginSection()` / `androidx.tracing` (`atrace` markers) that line up to the microsecond with kernel scheduling!",
            "Perfetto UI (`ui.perfetto.dev`) and `trace_processor` run full SQLite/PerfettoSQL analytics over `slice`, `sched`, and `android_frame_timeline` tables."
          ],
          specs: [
            { k: "Daemons", v: "traced + traced_probes" },
            { k: "Tracing Overhead", v: "~1 - 3% CPU" },
            { k: "Query Engine", v: "PerfettoSQL (trace_processor)" }
          ],
          flow: ["ftrace + atrace + heapprofd", "Lock-Free SMB Ring", "traced Service", ".perfetto-trace Protobuf", "Perfetto UI & SQL"],
          aospPaths: ["external/perfetto/src/traced/"],
          adbCommands: [
            { label: "Record a 10s Perfetto trace via adb", cmd: "adb shell perfetto -o /data/misc/perfetto-traces/trace.pftrace -t 10s sched freq idle am wm gfx view binder_driver hal" }
          ],
          terms: [
            { t: "sched_switch", d: "Kernel ftrace event logged every time a CPU core switches threads — lets Perfetto show Running vs Runnable vs Sleeping down to microseconds!" }
          ],
          proTip: "Add `Trace.beginSection(\"MyFeature\")` around critical startup & scroll blocks — custom slices turn raw kernel traces into instant readable flamegraphs!"
        },
        {
          id: "perf-kern-psi",
          iconKey: "perf-flame",
          shortLabel: "PSI & ZRAM",
          name: "Linux PSI Memory Pressure, kswapd, ZRAM & LMKD",
          badge: "DECK 02 · MEMORY",
          narrator: "When RAM gets tight, `kswapd` compresses cold pages into ZRAM — if stalls spike `/proc/pressure/memory` (PSI), `lmkd` kills cached apps before your foreground UI freezes!",
          cloud: "Direct reclaim stalls (`alloc_pages` -> `mm_vmscan_direct_reclaim_begin`) freeze your UI thread right inside `malloc()` — watch Perfetto's `mm_event` & PSI tracks!",
          internals: [
            "Linux PSI tracks exact time tasks stall waiting on memory (`some` = >=1 task stalled, `full` = all tasks stalled).",
            "`lmkd` monitors PSI triggers via kernel `poll()` instead of slow legacy polling, reacting in milliseconds to stop memory thrashing.",
            "ZRAM (LZ4/ZSTD compressed RAM block device) typically achieves 2.5-3.5x compression ratio, letting 8 GB phones hold 12+ apps warmly."
          ],
          specs: [
            { k: "PSI File", v: "/proc/pressure/memory" },
            { k: "ZRAM Ratio", v: "~2.5x - 3.5x (LZ4 / ZSTD)" },
            { k: "UI Freeze Signal", v: "mm_vmscan_direct_reclaim_begin" }
          ],
          flow: ["Low Free RAM", "kswapd -> ZRAM Compress", "PSI Threshold Trigger", "lmkd Poll Wake", "Reap Highest oom_score_adj"],
          aospPaths: ["system/memory/lmkd/lmkd.cpp"],
          adbCommands: [
            { label: "Read live CPU, Memory & I/O PSI pressure", cmd: "adb shell cat /proc/pressure/memory /proc/pressure/cpu /proc/pressure/io" }
          ],
          terms: [
            { t: "Direct Reclaim", d: "Synchronous kernel memory reclamation blocking the allocating thread itself when `kswapd` falls behind — major cause of random jank!" }
          ],
          proTip: "If an app janks randomly ONLY after opening 8 other apps, check Perfetto for `mm_vmscan_direct_reclaim` — shrinking your app's RSS directly prevents it!"
        },
        {
          id: "perf-kern-io",
          iconKey: "perf-clock",
          shortLabel: "Block I/O & F2FS",
          name: "blk-mq I/O Scheduler, F2FS & Page Cache Read-Ahead",
          badge: "DECK 02 · I/O",
          narrator: "Android's `F2FS` log-structured filesystem turns random flash writes into fast sequential appends, while `blk-mq` prioritizes foreground UI reads over background writes!",
          cloud: "Calling `SharedPreferences.commit()` or unbatched SQLite inserts on the main thread forces synchronous `fsync()` stalls through F2FS — ALWAYS use `apply()`, DataStore, or background WAL!",
          internals: [
            "F2FS (Flash-Friendly File System) aligns writes to flash erase blocks, drastically cutting write amplification and tail latency on UFS.",
            "Linux `blk-mq` + `bfq`/`kyber` queues ensure background OTA/dexopt writes don't starve foreground app cold-start reads.",
            "StrictMode (`detectDiskReads()`, `detectDiskWrites()`) in debug builds catches sneaky main-thread disk I/O before it ever reaches users."
          ],
          specs: [
            { k: "Data Filesystem", v: "F2FS (log-structured flash FS)" },
            { k: "Main-Thread Guard", v: "StrictMode.ThreadPolicy" },
            { k: "Storage Mode", v: "SQLite WAL + Jetpack DataStore" }
          ],
          flow: ["App VFS Read/Write", "Page Cache Lookup", "F2FS Segment Alloc", "blk-mq Queue", "UFS 4.0 DMA Transfer"],
          aospPaths: ["fs/f2fs/", "block/blk-mq.c"],
          adbCommands: [
            { label: "Check /data filesystem type & mount options", cmd: "adb shell mount | grep ' /data '" }
          ],
          terms: [
            { t: "fsync() Stall", d: "Blocking syscall forcing dirty kernel buffers down to physical flash before returning — can stall 10-100+ ms under I/O load." }
          ],
          proTip: "Enable `StrictMode` in debug builds! Even a 2 ms `SharedPreferences` read on disk can become a 150 ms ANR when F2FS is running background garbage collection!"
        },
        {
          id: "perf-kern-suspend",
          iconKey: "perf-battery",
          shortLabel: "Suspend & Wakeups",
          name: "Kernel Autosleep, Wakeup Sources & Suspend-to-RAM",
          badge: "DECK 02 · SUSPEND",
          narrator: "True overnight battery life (< 0.4%/hour drain) happens ONLY when the Linux kernel suspends the entire AP SoC into Suspend-to-RAM (`mem`)!",
          cloud: "A single held kernel `wakeup_source` (from a leaked `WakeLock`, noisy modem IRQ, or rogue USB peripheral) blocks Suspend-to-RAM and drains 3-6%/hour all night!",
          internals: [
            "`PowerManagerService` holds kernel wakelocks (`/sys/power/wake_lock`); when active wakeup sources drop to 0, Linux autosleep enters Suspend-to-RAM.",
            "During Suspend-to-RAM, CPU cores power-gate completely (DRAM enters self-refresh) drawing only ~10-20 mW total.",
            "`dumpsys batterystats` + `/sys/kernel/debug/wakeup_sources` expose the exact kernel driver or app WakeLock blocking sleep."
          ],
          specs: [
            { k: "Deep Sleep Draw", v: "~10 - 25 mW (Suspend-to-RAM)" },
            { k: "Awake Idle Draw", v: "150 - 400 mW (10x worse!)" },
            { k: "Kernel Blocker", v: "Active wakeup_source / WakeLock" }
          ],
          flow: ["Last WakeLock Released", "Kernel Autosleep Trigger", "Freeze Tasks + Drivers", "CPU Power-Gate (S3/mem)", "RTC / Modem IRQ Resume"],
          aospPaths: ["kernel/power/autosleep.c", "kernel/power/wakelock.c"],
          adbCommands: [
            { label: "Check active kernel & framework WakeLocks", cmd: "adb shell dumpsys power | grep -A12 'Wake Locks'" }
          ],
          terms: [
            { t: "Suspend-to-RAM", d: "Deepest mobile idle state where CPU cores power down completely and only LPDDR self-refresh + baseband/RTC stay powered." }
          ],
          proTip: "In `dumpsys batterystats`, always check `Screen off discharge rate` and `Kernel only uptime` — high awake time with screen off always points to a WakeLock or IRQ storm!"
        }
      ],
      bootSteps: [
        {
          id: "boot-1",
          shortLabel: "1. Tap & Launch Hint",
          name: "Step 1 · Launcher Tap & PowerHAL LAUNCH Boost",
          badge: "START CHAIN · 1/8",
          narrator: "Millisecond 0! The moment your finger lifts off the app icon, Launcher sends `startActivity` via Binder and PowerHAL fires a `LAUNCH` CPU/DDR boost!",
          cloud: "Step 1 — GO!! `ActivityTaskManagerService` immediately draws a SplashScreen starting window in `SystemUI` while firing `PowerHint.LAUNCH` so cores ramp before the process even exists!",
          internals: [
            "Touch event travels through `InputReader` -> `InputDispatcher` -> Launcher `startActivity()`.",
            "Android 12+ `SplashScreen` renders an instant starting window on the next VSync so users see feedback in < 16 ms.",
            "Simultaneously, `PowerHAL` boosts `uclamp_min` & DDR clocks for the cold-start window."
          ],
          specs: [{ k: "Elapsed", v: "0 - 15 ms" }, { k: "Boost", v: "PowerHint.LAUNCH" }],
          flow: ["Touch Up", "startActivity IPC", "SplashScreen Shown", "PowerHAL LAUNCH Boost"],
          aospPaths: ["frameworks/base/services/core/java/com/android/server/wm/ActivityStarter.java"],
          adbCommands: [{ label: "Measure launch breakdown", cmd: "adb shell am start-activity -W -S <pkg>/<activity>" }],
          terms: [{ t: "Starting Window", d: "Lightweight splash preview rendered by SystemUI before the app's own process finishes initializing." }],
          proTip: "Don't add a custom `SplashActivity` with a `Handler.postDelayed(2000)` — Android's native `SplashScreen` API removes artificial launch delays!"
        },
        {
          id: "boot-2",
          shortLabel: "2. Zygote COW Fork",
          name: "Step 2 · Zygote `fork()` & Copy-on-Write Preloaded Classes",
          badge: "START CHAIN · 2/8",
          narrator: "Instead of booting a fresh ART VM from scratch (seconds!), `zygote64` forks a pre-warmed process with framework classes & resources already in RAM!",
          cloud: "Step 2 — FORK!! Thanks to Linux Copy-on-Write (`COW`) and `USAP` (Unspecialized App Process) pools, spawning your new app process takes only ~15-30 ms!",
          internals: [
            "`zygote64` keeps core Android framework classes, ICU tables, and Drawables preloaded and shared read-only across all apps.",
            "USAP pools keep pre-forked blank processes ready on standby so `fork()` latency is amortized ahead of the tap!"
          ],
          specs: [{ k: "Elapsed", v: "15 - 45 ms" }, { k: "Fast Pool", v: "USAP (Unspecialized App Process)" }],
          flow: ["AMS Process.start()", "Zygote Socket / USAP", "Linux COW Fork", "SELinux + UID Specialize"],
          aospPaths: ["frameworks/base/core/java/com/android/internal/os/Zygote.java"],
          adbCommands: [{ label: "Check USAP pool status", cmd: "adb shell getprop persist.device_config.runtime_native.usap_pool_enabled" }],
          terms: [{ t: "USAP Pool", d: "Pool of pre-forked Zygote child processes specialized on demand to shave 10-20 ms off cold starts." }],
          proTip: "In Perfetto, look for `Start proc` -> `bindApplication` gap — huge gaps usually indicate heavy CPU contention or ZRAM pressure!"
        },
        {
          id: "boot-3",
          shortLabel: "3. APK & ART Profile",
          name: "Step 3 · APK/ODEX `mmap()` & Baseline Profile AOT Code",
          badge: "START CHAIN · 3/8",
          narrator: "ART maps your APK, `classes.dex`, and precompiled `base.odex` (`speed-profile`) into memory — Baseline Profiles decide whether this takes 20 ms or 250 ms!",
          cloud: "Step 3 — LOAD!! If your app has a Baseline Profile (`speed-profile`) + R8 DEX Startup Layout, hot classes execute natively with minimal major page faults!",
          internals: [
            "`LoadedApk` opens `ClassLoader` (`PathClassLoader`) and maps `.odex`/`.vdex`/`.art` app image into memory.",
            "Without a Baseline Profile, ART runs interpreted + JIT compilation right on the critical path of frame 1."
          ],
          specs: [{ k: "Elapsed", v: "45 - 110 ms" }, { k: "Best Filter", v: "speed-profile + App Image (.art)" }],
          flow: ["LoadedApk Init", "mmap base.odex/.art", "Minor/Major Page Faults", "Pre-Compiled Hot Code"],
          aospPaths: ["art/runtime/class_linker.cc"],
          adbCommands: [{ label: "Check app dexopt status", cmd: "adb shell dumpsys package dexopt | grep -A4 <pkg>" }],
          terms: [{ t: "App Image (.art)", d: "Pre-initialized heap snapshot of hot startup classes mapped straight into memory by ART." }],
          proTip: "Verify your release build ships `assets/dexopt/baseline.prof` inside the APK/AAB!"
        },
        {
          id: "boot-4",
          shortLabel: "4. Providers & App.onCreate",
          name: "Step 4 · `bindApplication`, ContentProviders & `Application.onCreate`",
          badge: "START CHAIN · 4/8",
          narrator: "This is the #1 developer-caused cold-start bottleneck! Every manifest `<provider>` and eager SDK inside `Application.onCreate()` blocks frame 1!",
          cloud: "Step 4 — AUDIT THIS!! Keep `bindApplication` under 40 ms! Defer analytics, crash SDK extras, DI modules, and database migrations off the main startup path!",
          internals: [
            "`ActivityThread.handleBindApplication()` installs every ContentProvider sequentially on the main thread before calling `Application.onCreate()`.",
            "Use Jetpack App Startup (`InitializationProvider`) to consolidate or lazily initialize SDKs only when actually used."
          ],
          specs: [{ k: "Budget Target", v: "< 40 - 60 ms" }, { k: "Top Culprit", v: "Eager SDK ContentProviders" }],
          flow: ["handleBindApplication", "installContentProviders", "Application.onCreate", "Lazy Init Deferral"],
          aospPaths: ["frameworks/base/core/java/android/app/ActivityThread.java"],
          adbCommands: [{ label: "Inspect merged manifest providers", cmd: "adb shell dumpsys package <pkg> | grep -A2 'ContentProvider Authorities'" }],
          terms: [{ t: "Jetpack App Startup", d: "Library consolidating multiple startup ContentProviders into one controllable, lazy-capable initialization graph." }],
          proTip: "Check the `bindApplication` slice width in Perfetto — if it's > 25% of TTID, inspect every `ContentProvider` child slice inside it!"
        },
        {
          id: "boot-5",
          shortLabel: "5. Activity & Inflate",
          name: "Step 5 · `Activity.onCreate`, Theme & Layout/Compose Inflation",
          badge: "START CHAIN · 5/8",
          narrator: "Now `Activity.onCreate()` builds your root view tree or initial Compose tree — keep the first frame lean and skeleton-ready!",
          cloud: "Step 5 — INFLATE!! Deep XML hierarchies and heavyweight initial Compose subtrees burn 80-200 ms of main-thread CPU before a single pixel can be drawn!",
          internals: [
            "`LayoutInflater` parses binary XML + invokes reflection constructors; Compose runs initial Composition across visible nodes.",
            "Use `ViewStub` or lazy conditional composition for tabs, bottom sheets, and offscreen widgets."
          ],
          specs: [{ k: "Budget Target", v: "< 80 - 120 ms" }, { k: "Optimization", v: "Flat hierarchy + ViewStub / Lazy" }],
          flow: ["Activity.onCreate", "setContent / setContentView", "Initial Composition / Inflate", "onStart -> onResume"],
          aospPaths: ["frameworks/base/core/java/android/view/LayoutInflater.java"],
          adbCommands: [{ label: "Inspect Activity launch events", cmd: "adb logcat -b events -d | grep wm_activity_launch_time" }],
          terms: [{ t: "Inflation", d: "Instantiating View objects from compiled binary XML layouts on the main UI thread." }],
          proTip: "Measure `activityStart` + `inflation` in Perfetto — deferring non-visible tab UI until `Choreographer` frame 2 cuts TTID dramatically!"
        },
        {
          id: "boot-6",
          shortLabel: "6. Measure & Record",
          name: "Step 6 · First `Choreographer#doFrame` (Measure, Layout & Record)",
          badge: "START CHAIN · 6/8",
          narrator: "On the next VSync, `ViewRootImpl.performTraversals()` measures, lays out, and records your UI into a `RenderNode` DisplayList!",
          cloud: "Step 6 — TRAVERSE!! Avoid double-measure layouts and synchronous image decoding here — record the DisplayList cleanly and hand it off to `RenderThread`!",
          internals: [
            "First traversal sets up the `Surface` via WindowManager, runs `performMeasure()`, `performLayout()`, and `performDraw()`.",
            "UI thread records drawing ops into Skia `DisplayList` and hands off via `syncFrameState`."
          ],
          specs: [{ k: "VSync Target", v: "< 8.33 ms (120 Hz)" }, { k: "Output", v: "RenderNode DisplayList" }],
          flow: ["VSync Wake", "performMeasure()", "performLayout()", "Record DisplayList", "syncFrameState"],
          aospPaths: ["frameworks/base/core/java/android/view/ViewRootImpl.java"],
          adbCommands: [{ label: "Dump gfxinfo frame stages", cmd: "adb shell dumpsys gfxinfo <pkg> framestats" }],
          terms: [{ t: "performTraversals", d: "ViewRootImpl method orchestrating Measure, Layout, and Draw on the UI thread." }],
          proTip: "Keep custom `onMeasure`/`onDraw` allocation-free so the very first frame hits the VSync deadline cleanly!"
        },
        {
          id: "boot-7",
          shortLabel: "7. RenderThread & GPU",
          name: "Step 7 · RenderThread Skia/Vulkan Rasterization & Shader Cache",
          badge: "START CHAIN · 7/8",
          narrator: "`RenderThread` converts your DisplayList into Vulkan/GL GPU draw calls and submits to the mobile tiled GPU!",
          cloud: "Step 7 — RASTERIZE!! First-launch shader compilation can stall 20-60 ms unless Skia hits the persistent disk shader cache (`RenderEngine`/HWUI cache)!",
          internals: [
            "RenderThread uploads newly needed textures/glyph atlases and dispatches Vulkan/GL command buffers to the GPU.",
            "GPU renders tiles into the dequeued `GraphicBuffer` and signals the release `sync_file` fence."
          ],
          specs: [{ k: "Pipeline", v: "HWUI -> Skia -> Vulkan/GL" }, { k: "Sync", v: "GPU Fence -> BLASTBufferQueue" }],
          flow: ["RenderThread DrawFrame", "Skia Vulkan Command Buffer", "Tiled GPU Raster", "GPU Fence Signal"],
          aospPaths: ["frameworks/base/libs/hwui/renderthread/DrawFrameTask.cpp"],
          adbCommands: [{ label: "Check HWUI pipeline backend", cmd: "adb shell getprop debug.hwui.renderer" }],
          terms: [{ t: "Shader Pipeline Cache", d: "On-disk compiled GPU shader binary cache avoiding expensive runtime shader compilation on subsequent launches." }],
          proTip: "Avoid custom runtime AGSL/GLSL shaders on the splash/first frame if you want sub-300 ms TTID!"
        },
        {
          id: "boot-8",
          shortLabel: "8. TTID Scanout (120Hz)",
          name: "Step 8 · SurfaceFlinger Latch, LTPO Scanout & `TTID` / `TTFD` Complete!",
          badge: "START CHAIN · 8/8",
          narrator: "SurfaceFlinger latches your completed GraphicBuffer, Hardware Composer blends it directly onto the 120 Hz LTPO OLED, and `Displayed` (TTID) is logged!",
          cloud: "Step 8 — FRAME 1 LIVE!! Call `reportFullyDrawn()` once your primary async data renders so Perfetto and Play Vitals record both TTID and TTFD cleanly!",
          internals: [
            "SurfaceFlinger dismisses the SplashScreen starting window and displays your app's real frame on hardware scanout.",
            "`ActivityTaskManager` logs `Displayed com.pkg/.Act: +XXXms` (TTID) and tracks `Fully drawn` (TTFD) when `reportFullyDrawn()` fires."
          ],
          specs: [{ k: "Cold Start Target", v: "< 400 ms TTID" }, { k: "TTFD Signal", v: "Activity.reportFullyDrawn()" }],
          flow: ["SurfaceFlinger Latch", "HWC Overlay Scanout", "TTID Logged", "Async Data -> reportFullyDrawn()"],
          aospPaths: ["frameworks/base/services/core/java/com/android/server/wm/ActivityMetricsLogger.java"],
          adbCommands: [{ label: "Read launch timing logs", cmd: "adb logcat -d | grep -E 'Displayed|Fully drawn'" }],
          terms: [{ t: "TTID vs TTFD", d: "TTID marks the first visible app frame; TTFD marks when the user can actually see and interact with real content." }],
          proTip: "Always track BOTH TTID and TTFD in Macrobenchmark — showing an empty spinner in 200 ms and real data in 2,500 ms isn't truly fast!"
        }
      ]
    },
    {
      id: "layer-hw",
      modules: [
        {
          id: "perf-hw-thermal",
          iconKey: "perf-therm",
          shortLabel: "Thermal & DVFS",
          name: "DVFS Operating Performance Points (OPPs) & Thermal Mitigation",
          badge: "DECK 01 · THERMAL",
          narrator: "Every CPU/GPU clock step (OPP) trades nonlinear voltage (`V^2 * f`) for speed — and when skin temp hits 42 C, ThermalHAL clamps max OPPs immediately!",
          cloud: "A 20% clock drop often saves 45% power! Use `PowerManager.getThermalHeadroom()` to scale gracefully BEFORE hitting `THERMAL_STATUS_SEVERE`!",
          internals: [
            "Dynamic Voltage and Frequency Scaling (DVFS) steps cores through discrete voltage/frequency OPPs driven by `schedutil` and `PowerHAL`.",
            "Thermal mitigation ladders: `NONE` (0) -> `LIGHT` (1) -> `MODERATE` (2) -> `SEVERE` (3) -> `CRITICAL` (4) -> `EMERGENCY` (5) -> `SHUTDOWN` (6).",
            "Apps using `addThermalStatusListener()` keep steady 45-60 fps by dialing back post-processing effects at `MODERATE`/`SEVERE`."
          ],
          specs: [
            { k: "Power Law", v: "P ~ C * V^2 * f" },
            { k: "Thermal Ladder", v: "NONE (0) -> SHUTDOWN (6)" },
            { k: "Test Override", v: "cmd thermalservice override-status" }
          ],
          flow: ["DVFS OPP Ramp", "Die + Skin Heating", "NTC Sensor Alert", "ThermalHAL Cap", "App Quality Adaptation"],
          aospPaths: ["hardware/interfaces/thermal/aidl/", "drivers/thermal/"],
          adbCommands: [
            { label: "Simulate SEVERE thermal status in testing", cmd: "adb shell cmd thermalservice override-status 3" },
            { label: "Reset thermal override", cmd: "adb shell cmd thermalservice reset" }
          ],
          terms: [
            { t: "OPP (Operating Performance Point)", d: "A hardware-validated (frequency, voltage) pair that a CPU/GPU/DDR rail can run at." }
          ],
          proTip: "Always test `override-status 3` and `reset` during QA — verifying graceful degradation takes 60 seconds and prevents 1-star 'phone gets hot and lags' reviews!"
        },
        {
          id: "perf-hw-gpu",
          iconKey: "perf-flame",
          shortLabel: "Tiled Mobile GPU",
          name: "Mobile GPU Tiles, Bandwidth & Vulkan Pipeline States",
          badge: "DECK 01 · GPU",
          narrator: "Mobile GPUs keep each screen tile (e.g., 32x32 px) inside fast on-chip SRAM — keeping bandwidth low UNLESS overdraw or `saveLayer()` forces DRAM flushes!",
          cloud: "On mobile, GPU memory bandwidth kills battery faster than ALU shader math! Minimize alpha overdraw, compress textures (ASTC), and avoid per-frame `saveLayer()`!",
          internals: [
            "Adreno and Mali GPUs bin geometry per tile, rasterize inside on-chip tile memory, and write the final tile to DRAM only once.",
            "ASTC compressed textures cut GPU texture bandwidth and RAM by 4-8x compared to uncompressed RGBA8888.",
            "Perfetto GPU counters (`gpu.counters`, `gpu_render_stage`) expose exact vertex/fragment/binning/blitting bottlenecks."
          ],
          specs: [
            { k: "Tile Architecture", v: "On-chip SRAM tile binning" },
            { k: "Texture Format", v: "ASTC (4-8x smaller RAM/BW)" },
            { k: "Perfetto Track", v: "gpu_render_stage + gpu.counters" }
          ],
          flow: ["Vulkan Command Buffer", "Tile Geometry Binning", "On-Chip Tile Raster", "Single DRAM Resolve", "Scanout"],
          aospPaths: ["frameworks/native/services/gpuservice/"],
          adbCommands: [
            { label: "Inspect GPU driver & Vulkan version", cmd: "adb shell dumpsys gpu" }
          ],
          terms: [
            { t: "Overdraw", d: "Drawing multiple overlapping opaque/translucent pixels onto the same screen coordinate in a single frame." }
          ],
          proTip: "Remove redundant solid `android:background` attributes on nested containers — painting the whole screen 4 times wastes 75% of your GPU fill rate!"
        },
        {
          id: "perf-hw-odpm",
          iconKey: "perf-battery",
          shortLabel: "ODPM Rails",
          name: "Hardware ODPM Power Rails & Perfetto Energy Attribution",
          badge: "DECK 01 · POWER",
          narrator: "Hardware ODPM shunts let performance engineers measure exact milliwatt savings of every optimization directly in Perfetto!",
          cloud: "Instead of running a 6-hour battery drain test, record a 60-second Perfetto trace with `collect_power_rails: true` and compare exact `mJ` per rail!",
          internals: [
            "ODPM hardware measures separate energy accumulators for `S2M_VDD_CPUCL2` (Prime), `CPUCL1` (Mid), `CPUCL0` (Little), `GPU`, `DDR`, `DISPLAY`, and `MODEM`.",
            "Perfetto's `android.power` plugin polls `PowerStatsHAL` cleanly with negligible overhead.",
            "Correlating rail spikes with CPU/GPU/Network slices proves whether an optimization actually saves battery."
          ],
          specs: [
            { k: "Measured Rails", v: "CPU Clusters, GPU, DDR, Display, RF" },
            { k: "Perfetto Plugin", v: "android.power" },
            { k: "Unit", v: "Micro-watt-seconds (uWs) / mW" }
          ],
          flow: ["PMIC Rail Current", "ODPM Shunt ADC", "PowerStatsHAL", "Perfetto Trace", "Per-Rail mW Delta"],
          aospPaths: ["hardware/interfaces/power/stats/aidl/"],
          adbCommands: [
            { label: "List available ODPM energy meters", cmd: "adb shell dumpsys powerstats | head -n 40" }
          ],
          terms: [
            { t: "PowerStatsHAL", d: "Stable AIDL HAL exposing hardware energy rail counters and low-power residency stats." }
          ],
          proTip: "Always lock screen brightness to a fixed value (e.g. 50%) and disable auto-brightness before comparing ODPM power traces!"
        },
        {
          id: "perf-hw-ddr",
          iconKey: "perf-cpu",
          shortLabel: "DDR & Cache",
          name: "LPDDR5X Frequency Scaling, SLC Cache & 16 KB TLB Efficiency",
          badge: "DECK 01 · BANDWIDTH",
          narrator: "LPDDR5X scales frequency dynamically (`devfreq`) just like CPU cores — high cache-miss rates force DDR into power-hungry top frequencies!",
          cloud: "Android 15/16's 16 KB page size increases TLB reach by 4x, reducing page-table walks and saving ~4.5% system power during app launches!",
          internals: [
            "Hardware TLB (Translation Lookaside Buffer) caches virtual-to-physical page translations; 16 KB pages cover 4x more RAM per TLB entry.",
            "Memory-intensive loops with poor spatial locality thrash L2/L3/SLC caches and wake LPDDR5X out of low-power states.",
            "Keep hot data structures compact and contiguous (e.g., primitive arrays / `SparseArray` / `IntArray`) instead of boxed `HashMap<Int, Object>`."
          ],
          specs: [
            { k: "TLB Reach Gain", v: "4x with 16 KB pages" },
            { k: "DRAM Governor", v: "Linux devfreq" },
            { k: "Kotlin Tip", v: "Primitive arrays / SparseArray" }
          ],
          flow: ["CPU Load/Store", "TLB + L1/L2/SLC Cache", "Cache Miss -> devfreq", "LPDDR5X Burst", "Data Return"],
          aospPaths: ["drivers/devfreq/"],
          adbCommands: [
            { label: "Check kernel page size (4096 vs 16384)", cmd: "adb shell getconf PAGESIZE" }
          ],
          terms: [
            { t: "TLB (Translation Lookaside Buffer)", d: "Fast CPU hardware cache translating virtual addresses to physical DRAM frames; TLB misses cost dozens of cycles." }
          ],
          proTip: "In hot RecyclerView/Compose scroll code, avoid `Map<Int, Boolean>` boxing — AndroidX `MutableIntObjectMap` cuts allocations and cache misses simultaneously!"
        }
      ]
    }
  ],

  traces: [
    {
      id: "trace-cold-start",
      title: "1. Cold Start TTID Audit",
      budget: "< 400 ms TTID",
      summary: "Trace a real Android cold start from launcher tap through Zygote fork, Baseline Profile AOT loading, bindApplication ContentProvider audit, RenderThread, and LTPO scanout!",
      adbCmd: "adb shell am start-activity -W -S com.example.app/.MainActivity",
      steps: [
        { deckId: "layer-apps", moduleId: "perf-app-startup", layerName: "05 · App Startup", actor: "Launcher + SplashScreen", sfx: "TAP!!", cloudText: "0 ms: User taps icon! SystemUI shows native SplashScreen immediately while ActivityTaskManager launches the app.", techNote: "Avoid blocking SplashActivity delays; native SplashScreen paints in < 16 ms.", aospPath: "frameworks/base/services/core/java/com/android/server/wm/ActivityStarter.java" },
        { deckId: "layer-hal", moduleId: "perf-nat-powerhal", layerName: "03 · PowerHAL", actor: "PowerHAL LAUNCH Boost", sfx: "BOOST!!", cloudText: "8 ms: PowerHAL raises CPU uclamp_min and LPDDR5X clocks for the startup window!", techNote: "LAUNCH boost accelerates Zygote specialization and class loading.", aospPath: "hardware/interfaces/power/aidl/" },
        { deckId: "layer-hal", moduleId: "perf-nat-pgo", layerName: "03 · ART PGO", actor: "ART + Baseline Profile", sfx: "AOT!!", cloudText: "55 ms: ART maps speed-profile base.odex & .art app image — zero slow JIT on hot startup classes!", techNote: "R8 DEX Startup Layout packs hot classes contiguously to slash major page faults.", aospPath: "art/runtime/oat/oat_file.cc" },
        { deckId: "layer-apps", moduleId: "perf-app-startup", layerName: "05 · App Startup", actor: "bindApplication & Lazy Init", sfx: "LAZY!!", cloudText: "115 ms: Heavy SDK ContentProviders deferred via Jetpack App Startup — bindApplication finishes in 28 ms!", techNote: "Every removed eager ContentProvider directly cuts TTID.", aospPath: "frameworks/base/core/java/android/app/ActivityThread.java" },
        { deckId: "layer-framework", moduleId: "perf-fw-choreo", layerName: "04 · Choreographer", actor: "First doFrame + RenderThread", sfx: "DRAW!!", cloudText: "240 ms: Flat Compose/View tree records DisplayList and hands off to RenderThread -> Vulkan GPU!", techNote: "FrameTimeline logs frame 1 vsyncId cleanly.", aospPath: "frameworks/base/core/java/android/view/Choreographer.java" },
        { deckId: "layer-hal", moduleId: "perf-nat-sf", layerName: "03 · SurfaceFlinger", actor: "HWC Overlay & TTID Logged", sfx: "TTID 295ms!!", cloudText: "295 ms: SurfaceFlinger latches frame 1 onto 120 Hz LTPO OLED — TTID complete! reportFullyDrawn() tracks TTFD.", techNote: "Under 400 ms feels instantaneous to users.", aospPath: "frameworks/native/services/surfaceflinger/SurfaceFlinger.cpp" }
      ]
    },
    {
      id: "trace-120hz-jank",
      title: "2. 120 Hz Jank & FrameTimeline",
      budget: "8.33 ms / frame",
      summary: "Watch how Perfetto FrameTimeline diagnoses a 120 Hz scroll drop caused by Compose recomposition + saveLayer() GPU flush, and how fixing both locks 120 fps!",
      adbCmd: "adb shell dumpsys gfxinfo <pkg> framestats",
      steps: [
        { deckId: "layer-framework", moduleId: "perf-fw-choreo", layerName: "04 · Choreographer", actor: "120 Hz VSync Pulse", sfx: "VSYNC!!", cloudText: "0.0 ms: VSync fires! UI thread has ~4 ms and RenderThread/GPU has ~4 ms to hit the 8.33 ms scanout deadline.", techNote: "Each frame gets a unique vsyncId across App and SurfaceFlinger.", aospPath: "frameworks/base/core/java/android/view/Choreographer.java" },
        { deckId: "layer-apps", moduleId: "perf-app-compose", layerName: "05 · Compose / Views", actor: "Defer Scroll State Read", sfx: "SKIP!!", cloudText: "1.8 ms: Using Modifier.offset { ... } + @Immutable models skips Composition — only Layout/Draw runs!", techNote: "Avoids 5 ms of redundant Compose recomposition.", aospPath: "frameworks/base/core/java/android/view/ViewRootImpl.java" },
        { deckId: "layer-hal", moduleId: "perf-nat-gc", layerName: "03 · ART CMC GC", actor: "Zero-Alloc Draw Pass", sfx: "CLEAN!!", cloudText: "2.6 ms: Pre-allocated Paint & primitive maps keep allocations near zero — no GC pause jitter!", techNote: "CMC GC stays quiet during the scroll gesture.", aospPath: "art/runtime/gc/collector/mark_compact.cc" },
        { deckId: "layer-hal", moduleId: "perf-nat-render", layerName: "03 · RenderThread", actor: "Skia Vulkan (No saveLayer)", sfx: "TILE!!", cloudText: "4.2 ms: Removing per-item canvas.saveLayer() keeps rendering inside on-chip GPU tile SRAM!", techNote: "GPU completion drops from 14.2 ms down to 2.9 ms.", aospPath: "frameworks/base/libs/hwui/renderthread/CanvasContext.cpp" },
        { deckId: "layer-hw", moduleId: "perf-hw-gpu", layerName: "01 · Tiled GPU", actor: "Single-Pass Tile Resolve", sfx: "6.4ms!!", cloudText: "6.4 ms: Tiled GPU signals sync_file fence with 1.9 ms of headroom left — zero BufferStuffing!", techNote: "FrameTimeline turns solid GREEN!", aospPath: "frameworks/native/services/surfaceflinger/SurfaceFlinger.cpp" }
      ]
    },
    {
      id: "trace-adpf-eas",
      title: "3. ADPF + EAS uclamp Boost",
      budget: "Steady FPS / Low W",
      summary: "Follow an ADPF PerformanceHintSession reporting frame duration to PowerHAL -> Linux EAS/uclamp so render threads run on Big cores without wasting Prime-core power!",
      adbCmd: "adb shell dumpsys hint_manager",
      steps: [
        { deckId: "layer-framework", moduleId: "perf-fw-adpf", layerName: "04 · ADPF API", actor: "reportActualWorkDuration()", sfx: "HINT!!", cloudText: "App render thread finishes in 7.9 ms (close to 8.33 ms target) and reports actual CPU duration to PerformanceHintSession!", techNote: "Excludes VSync sleep time so PowerHAL sees true CPU demand.", aospPath: "frameworks/base/services/core/java/com/android/server/power/hint/HintManagerService.java" },
        { deckId: "layer-hal", moduleId: "perf-nat-powerhal", layerName: "03 · PowerHAL", actor: "ADPF PID Controller", sfx: "PID!!", cloudText: "PowerHAL's PID loop calculates a precise +15% uclamp_min increase — no wasteful max-clock spike!", techNote: "Reacts within 1 frame instead of waiting for PELT decay.", aospPath: "hardware/interfaces/power/aidl/" },
        { deckId: "layer-kernel", moduleId: "perf-kern-eas", layerName: "02 · Kernel EAS", actor: "EAS Energy Model + uclamp", sfx: "MIGRATE!!", cloudText: "Linux EAS migrates the render thread off a saturated LITTLE core onto an efficient mid-OPP Big core!", techNote: "schedutil raises only the target cluster's OPP.", aospPath: "kernel/sched/fair.c" },
        { deckId: "layer-hw", moduleId: "perf-hw-odpm", layerName: "01 · ODPM Rails", actor: "Balanced Perf-Per-Watt", sfx: "LOCKED!!", cloudText: "Next frame drops to 5.4 ms while ODPM power rails stay 30% cooler than brute-force max clocks!", techNote: "PowerHAL gradually relaxes uclamp once frames stay comfortably under budget.", aospPath: "hardware/interfaces/power/stats/aidl/" }
      ]
    },
    {
      id: "trace-doze-battery",
      title: "4. Doze, Freezer & Deep Sleep",
      budget: "< 0.4% / hr idle",
      summary: "Trace how Android freezes background apps, batches WorkManager jobs, releases WakeLocks, and drops the SoC into < 20 mW Suspend-to-RAM overnight!",
      adbCmd: "adb shell dumpsys deviceidle force-idle && adb shell dumpsys power | grep -A8 'Wake Locks'",
      steps: [
        { deckId: "layer-framework", moduleId: "perf-fw-freezer", layerName: "04 · Cached Freezer", actor: "cgroup.freeze = 1", sfx: "FREEZE!!", cloudText: "Seconds after leaving the app, CachedAppOptimizer freezes background threads in cgroup v2 — 0.0% background CPU!", techNote: "Process remains warm in RAM for instant resume.", aospPath: "frameworks/base/services/core/java/com/android/server/am/CachedAppOptimizer.java" },
        { deckId: "layer-framework", moduleId: "perf-fw-work", layerName: "04 · WorkManager", actor: "JobScheduler Coalescing", sfx: "BATCH!!", cloudText: "Background sync waits for a Wi-Fi + Doze Maintenance Window instead of waking the 5G modem every 5 minutes!", techNote: "Eliminates repeated 10-15 s cellular RRC tail drains.", aospPath: "frameworks/base/apex/jobscheduler/service/java/com/android/server/job/JobSchedulerService.java" },
        { deckId: "layer-framework", moduleId: "perf-fw-doze", layerName: "04 · Doze Mode", actor: "Zero Leaked WakeLocks", sfx: "RELEASE!!", cloudText: "All timed WakeLocks release cleanly in finally blocks — zero stray PARTIAL_WAKE_LOCKs holding the AP awake!", techNote: "Verified cleanly via dumpsys power & batterystats.", aospPath: "frameworks/base/apex/jobscheduler/service/java/com/android/server/DeviceIdleController.java" },
        { deckId: "layer-kernel", moduleId: "perf-kern-suspend", layerName: "02 · Kernel Suspend", actor: "Linux Autosleep -> S3", sfx: "SLEEP!!", cloudText: "Active wakeup_sources hit 0 -> Linux enters Suspend-to-RAM (~15 mW total draw) until the next scheduled window!", techNote: "Overnight drain stays under 0.4%/hr.", aospPath: "kernel/power/autosleep.c" },
        { deckId: "layer-hw", moduleId: "perf-hw-odpm", layerName: "01 · ODPM Rails", actor: "Flat ~15 mW Baseline", sfx: "SAVED!!", cloudText: "Hardware ODPM rails confirm CPU, GPU, and Display at ~0 mW while CHRE handles ambient sensors at < 2 mW!", techNote: "Verified in Perfetto android.power track.", aospPath: "hardware/interfaces/power/stats/aidl/" }
      ]
    },
    {
      id: "trace-thermal-cliff",
      title: "5. Thermal Headroom & Scaling",
      budget: "< 42 C Skin Cap",
      summary: "Watch what happens during a 10-minute heavy GPU/camera workload — and how responding to getThermalHeadroom() avoids the dreaded 18 fps Thermal Cliff!",
      adbCmd: "adb shell cmd thermalservice override-status 3",
      steps: [
        { deckId: "layer-hw", moduleId: "perf-hw-gpu", layerName: "01 · Tiled GPU", actor: "Sustained 7 W Burst", sfx: "HEAT!!", cloudText: "Minutes 0-2: Burst 120 fps + 4K shaders push 7 W through the SoC while the copper vapor chamber absorbs heat.", techNote: "Thermal inertia masks power inefficiency briefly.", aospPath: "frameworks/native/services/gpuservice/" },
        { deckId: "layer-hw", moduleId: "perf-hw-thermal", layerName: "01 · Thermal Silicon", actor: "NTC Skin Sensor >= 40 C", sfx: "WARM!!", cloudText: "Minute 3: Skin NTC thermistor crosses 40 C — ThermalHAL raises status to THERMAL_STATUS_MODERATE!", techNote: "getThermalHeadroom(10) rises past 0.85.", aospPath: "hardware/interfaces/thermal/aidl/" },
        { deckId: "layer-framework", moduleId: "perf-fw-adpf", layerName: "04 · Thermal API", actor: "App Scales Gracefully", sfx: "ADAPT!!", cloudText: "App's ThermalStatusListener smoothly steps target FPS from 120 -> 60 and disables extra blur shaders!", techNote: "Total SoC power drops from 7 W to 3.4 W.", aospPath: "frameworks/base/services/core/java/com/android/server/power/ThermalManagerService.java" },
        { deckId: "layer-kernel", moduleId: "perf-kern-eas", layerName: "02 · Kernel EAS", actor: "Cool Steady DVFS OPP", sfx: "STEADY 60!!", cloudText: "Minutes 4-15: Skin temp stabilizes at 40.5 C — user enjoys rock-solid 60 fps instead of a 18 fps thermal collapse!", techNote: "Perf-per-watt beats peak benchmark bursts every time.", aospPath: "kernel/sched/fair.c" }
      ]
    }
  ],

  quizzes: {
    device: [
      {
        q: "What is the total per-frame VSync time budget on a 120 Hz Android display?",
        opts: ["16.67 ms", "8.33 ms", "4.00 ms", "33.33 ms"],
        ans: 1,
        why: "1000 ms / 120 Hz = 8.33 ms shared across UI Thread, RenderThread, GPU, and SurfaceFlinger."
      },
      {
        q: "Why does Android's Camera2 pipeline pass `AHardwareBuffer` (`DMA-BUF`) descriptors between ISP, GPU, and MediaCodec?",
        opts: ["To encrypt frames in Java", "Zero-copy pixel sharing without saturating CPU or LPDDR5X bandwidth", "To force software rasterization", "To disable Hardware Composer"],
        ans: 1,
        why: "A 4K60 stream exceeds 1.5 GB/s — DMA-BUF zero-copy sharing avoids CPU pixel copies and keeps frames on budget."
      },
      {
        q: "Why should you avoid running performance benchmarks while connected to a fast USB-PD charger?",
        opts: ["ADB disables Perfetto on USB-PD", "Charging heat shrinks the phone's skin thermal headroom and triggers early DVFS throttling", "Fast charging locks the display to 30 Hz", "ART disables Baseline Profiles while charging"],
        ans: 1,
        why: "Battery charging heat warms the chassis right beside the SoC, causing noisy, thermally throttled measurements."
      }
    ],
    hardware: [
      {
        q: "Why does `canvas.saveLayer()` hurt frame time and battery so badly on mobile Adreno/Mali GPUs?",
        opts: ["It disables Kotlin coroutines", "It breaks Tile-Based Rendering by forcing offscreen GPU FBO flushes to DRAM every frame", "It turns off 16 KB memory pages", "It switches the display to 1 Hz LTPO"],
        ans: 1,
        why: "Mobile GPUs rely on on-chip tile SRAM; `saveLayer()` forces extra render-target switches and costly DRAM reads/writes."
      },
      {
        q: "How does Android 15/16's 16 KB memory page size improve app launch speed and power?",
        opts: ["It compresses APKs 4x smaller", "It quadruples hardware TLB reach, cutting page-table misses and kernel overhead", "It doubles CPU clock frequency", "It disables ZRAM completely"],
        ans: 1,
        why: "Each 16 KB TLB entry maps 4x more memory than a 4 KB page, cutting TLB misses during cold start and heavy workloads."
      },
      {
        q: "What makes unbatched 200-byte telemetry pings every 30 seconds a major cellular battery killer?",
        opts: ["DNS uses 4 GB of RAM", "Each ping keeps the 5G/LTE modem in high-power RRC_CONNECTED tail state for 5-15 seconds", "TCP headers cannot be encrypted", "It forces screen brightness to 100%"],
        ans: 1,
        why: "Cellular RRC tail energy often burns 100x more milliwatts than transmitting the small payload itself — batch with WorkManager!"
      }
    ],
    stack: [
      {
        q: "When `adb shell dumpsys package dexopt` shows `[status=verify]` right after install, what does it mean for first-launch performance?",
        opts: ["100% of methods are AOT-compiled", "Zero methods were AOT-compiled at install — ART must interpret & JIT hot startup/scroll code live", "The app is running in 16 KB mode", "R8 Full Mode was disabled"],
        ans: 1,
        why: "`status=verify` means no Baseline/Cloud Profile was compiled AOT (`speed-profile`) at install time, causing slower cold start and first-scroll JIT jank."
      },
      {
        q: "What does `ADPF` (`PerformanceHintSession.reportActualWorkDuration()`) control under the hood?",
        opts: ["Screen brightness", "PowerHAL's PID loop adjusting kernel `uclamp_min` & CPU cluster placement", "App Standby Bucket assignment", "F2FS flash garbage collection"],
        ans: 1,
        why: "ADPF feeds real frame CPU durations directly into PowerHAL -> Linux `uclamp`, boosting Big/Prime placement only when needed."
      },
      {
        q: "How does Android's Cached Apps Freezer save battery without forcing slow cold starts?",
        opts: ["It uninstalls unused APKs", "It pauses background threads in cgroup v2 (`cgroup.freeze=1`) for 0% CPU while keeping the process warm in RAM", "It disables Binder IPC globally", "It forces Suspend-to-Disk"],
        ans: 1,
        why: "Frozen apps burn 0% CPU in background yet thaw in < 1 ms when the user returns to them."
      }
    ],
    tracer: [
      {
        q: "What does `BufferStuffing` in Perfetto FrameTimeline indicate?",
        opts: ["The APK is larger than 100 MB", "An app queued extra frames into BufferQueue ahead of scanout, adding 1-2 VSyncs of touch-to-screen latency", "ZRAM is 100% full", "A WakeLock was leaked"],
        ans: 1,
        why: "BufferStuffing adds hidden touch latency even when frame rates look steady — usually triggered right after a jank spike."
      },
      {
        q: "Which kernel state achieves < 0.4%/hour overnight idle battery drain?",
        opts: ["Running all apps on LITTLE cores at 600 MHz", "Suspend-to-RAM (`mem`) with zero active WakeLocks/wakeup_sources", "Keeping 120 Hz LTPO at 60 Hz", "Enabling StrictMode in release"],
        ans: 1,
        why: "Only Suspend-to-RAM power-gates CPU cores completely (~15 mW); a single leaked WakeLock blocks autosleep and drains 10x faster."
      },
      {
        q: "How can you safely test your app's `ThermalStatusListener` reaction to severe overheating without physically heating the phone?",
        opts: ["Run an infinite while(true) loop on 8 threads", "Use `adb shell cmd thermalservice override-status 3` (and `reset` afterward)", "Disable ODPM power rails", "Turn off Hardware Composer"],
        ans: 1,
        why: "`cmd thermalservice override-status` cleanly injects simulated thermal states so QA can verify graceful FPS/quality adaptation."
      }
    ]
  }
};
