/* ==========================================================================
   Android Unboxed: Manga 3D — Verified Android 14/15/16 AOSP Internals Dataset
   100% Pure English · 48 Discoverable Components · 5 Full-Stack Traces · 12 Quizzes
   ========================================================================== */

window.ANDROID_MANGA_DATA = {
  ranks: [
    { minRatio: 0, title: "NOVICE" },
    { minRatio: 0.25, title: "TINKERER" },
    { minRatio: 0.55, title: "KERNEL ACE" },
    { minRatio: 0.85, title: "ARCHITECT" }
  ],

  modes: [
    {
      id: "device",
      index: 0,
      chNum: "CH.00",
      arcStamp: "ARC 00 · EXTERIOR",
      pageFolio: "P.01",
      shortName: "3D Phone",
      title: "Ch.00 · 3D Android Device",
      tag: "CH.00 · EXTERIOR",
      narrator: "Spin the inked 3D handset! Inspect its hardware callouts, or tap the glowing display to explode the silicon stack!",
      ctaLabel: "BOOM! EXPLODE HARDWARE ->",
      defaultPartId: "dev-os"
    },
    {
      id: "hardware",
      index: 1,
      chNum: "CH.01",
      arcStamp: "ARC 01 · SILICON",
      pageFolio: "P.02",
      shortName: "Hardware 3D",
      title: "Ch.01 · 3D Silicon Teardown",
      tag: "CH.01 · 5 SILICON SLABS",
      narrator: "Orbit all 5 exploded hardware slabs! Peel to Slab 03 to inspect the sumi-ink PCB and 5 raised 3D silicon chips.",
      ctaLabel: "SLASH! DIVE TO OS TOWER ->",
      defaultPartId: "hw-soc"
    },
    {
      id: "stack",
      index: 2,
      chNum: "CH.02",
      arcStamp: "ARC 02 · OS TOWER",
      pageFolio: "P.03",
      shortName: "OS Tower 3D",
      title: "Ch.02 · 3D Architecture Tower",
      tag: "CH.02 · 5 ARCHITECTURE DECKS",
      narrator: "Click any 3D deck (or Peel Deck pill) to lift upper layers away and inspect all 26 Android internals modules plus the 8-step Verified Boot chain!",
      ctaLabel: "FLASH! LAUNCH SIGNAL TRACER ->",
      defaultPartId: "fw-ams"
    },
    {
      id: "tracer",
      index: 3,
      chNum: "CH.03",
      arcStamp: "ARC 03 · SIGNAL TRACER",
      pageFolio: "P.04",
      shortName: "3D Tracer",
      title: "Ch.03 · Live Signal Tracer",
      tag: "CH.03 · FULL-STACK PATHWAYS",
      narrator: "Watch a cold app launch, 120Hz frame, photo snap, volume click, or Doze push wakeup race across all 5 architecture decks!",
      ctaLabel: "CLACK! REASSEMBLE PHONE",
      defaultPartId: "app-manifest"
    }
  ],

  /* ========================================================================
     CH.00: EXTERIOR PHONE PARTS (4 DISCOVERABLE ITEMS)
     ======================================================================== */
  deviceParts: [
    {
      id: "dev-screen",
      name: "OLED Display & Capacitive Touch Glass",
      shortLabel: "Display & Touch",
      badge: "CH.00 · FRONT I/O",
      narrator: "Your fingertip disturbs a 240Hz-480Hz electric field laminated above a 1-120Hz LTPO OLED canvas!",
      cloud: "Spin me sideways! Underneath this reinforced cover glass sits a transparent **capacitive touch grid** scanning your finger hundreds of times a second, fused directly onto self-lit **OLED** pixels that drop down to 1Hz while reading!",
      internals: "Modern flagship displays pair an **LTPO (Low-Temperature Polycrystalline Oxide)** AMOLED backplane with a high-rate mutual-capacitance Touch IC. The Touch IC asserts a hardware **IRQ GPIO** on contact and streams Type-B multi-touch coordinates (`ABS_MT_SLOT`, `ABS_MT_POSITION_X/Y`) over **SPI** (10-25 MHz) or Fast-Mode+ **I2C** into Linux `evdev`. On the output side, the SoC DPU drives pixels over **MIPI DSI-2** Command Mode synced to the panel's **TE (Tearing Effect)** pin, while Android 15+ **Adaptive Refresh Rate (ARR)** switches between 120Hz (8.33ms) and 1Hz without modeset jank via **HWC3**.",
      specs: [
        "Refresh: 1-120Hz LTPO VRR (8.33ms budget at 120Hz)",
        "Touch Scan: 120-480Hz SPI/I2C decoupled from VSync",
        "Bus: MIPI DSI-2 Command Mode + hardware TE sync pin",
        "Android 15/16: Adaptive Refresh Rate (ARR) within one display mode"
      ],
      flow: ["Finger Touch", "Touch IC IRQ", "SPI -> evdev", "InputFlinger", "MIPI DSI OLED"],
      aospPaths: [
        "drivers/gpu/drm/drm_mipi_dsi.c",
        "drivers/input/evdev.c",
        "frameworks/native/services/surfaceflinger/Scheduler/RefreshRateSelector.cpp",
        "frameworks/native/services/inputflinger/reader/mapper/TouchInputMapper.cpp"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys display | grep -E \"mActiveMode|RenderFrameRate\"", note: "Inspect active display mode and current ARR refresh rate" },
        { cmd: "adb shell dumpsys SurfaceFlinger --vsync", note: "Check hardware VSync period, VSyncPredictor PLL, and refresh policy" },
        { cmd: "adb shell getevent -lt /dev/input/event*", note: "Stream live timestamped multi-touch EV_ABS kernel events" }
      ],
      terms: ["LTPO AMOLED", "MIPI DSI-2", "Touch IC IRQ", "ARR (1-120Hz)", "evdev", "TE Pin"],
      proTip: "Running an invisible `ValueAnimator` or stray `invalidate()` loop pins SurfaceFlinger's `RefreshRateSelector` at 120Hz instead of letting LTPO drop to 1-10Hz—silently burning 15-25% extra display power."
    },
    {
      id: "dev-camera",
      name: "Triple Camera Visor & Contactless NFC",
      shortLabel: "Cameras & NFC",
      badge: "CH.00 · REAR OPTICS",
      narrator: "Orbit 180 degrees to inspect the multi-lens optical visor and 13.56MHz contactless coil!",
      cloud: "Flip me around! Three stacked optical lenses funnel photons onto raw **CMOS sensors** at over 20 Gbps, while a thin **NFC loop antenna** handles tap-to-pay and transit gates—even when the battery is dead!",
      internals: "Physical wide, ultrawide, and telephoto CMOS sensors stream 12-bit RAW Bayer bursts over high-speed **MIPI CSI-2** lanes (D-PHY or C-PHY, >20 Gbps) straight into SoC **ISP** DMA buffers (`DMA-BUF`), while autofocus VCM, OIS, and exposure registers program over **CCI (I2C)**. Alongside the optics, the 13.56 MHz NFC loop connects to an **NFC Controller (NFCC)** speaking **NCI** over I2C/SPI; Host Card Emulation (**HCE**) routes APDUs through `NfcService`, whereas transit cards and digital car keys route off-host via **SWP** directly to an **Embedded Secure Element (eSE)**.",
      specs: [
        "Optics Bus: MIPI CSI-2 (>20 Gbps RAW Bayer) + CCI I2C control",
        "Multi-Cam: Logical camera abstracts physical wide/ultra/tele lenses",
        "NFC RF: 13.56 MHz NCI controller with HCE + Off-Host eSE",
        "Zero-Battery Tap: RF field harvesting powers eSE transit applets"
      ],
      flow: ["Photons -> CMOS", "MIPI CSI-2", "SoC ISP + NPU", "Camera AIDL HAL", "Camera2 / CameraX"],
      aospPaths: [
        "hardware/interfaces/camera/provider/aidl/",
        "frameworks/av/services/camera/libcameraservice/",
        "packages/modules/Nfc/",
        "hardware/interfaces/secure_element/aidl/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys media.camera", note: "List logical/physical camera IDs, active streams, and HAL version" },
        { cmd: "adb shell dumpsys nfc", note: "Inspect NCI controller state, AID routing table, and HCE vs eSE routes" },
        { cmd: "adb shell dumpsys secure_element", note: "Show available eSE1 / SIM1 hardware secure element terminals" }
      ],
      terms: ["MIPI CSI-2", "CMOS Bayer", "SoC ISP", "Logical Camera", "NFC NCI", "eSE / HCE"],
      proTip: "Smoothly pinching zoom across a logical multi-camera triggers physical lens swaps inside Camera HAL3/ISP; read `CaptureResult.LOGICAL_MULTI_CAMERA_ACTIVE_PHYSICAL_ID` to handle FOV and OIS shifts cleanly."
    },
    {
      id: "dev-buttons",
      name: "Side GPIO Keys & USB-C (PD 3.1 / ADB)",
      shortLabel: "Buttons & USB-C",
      badge: "CH.00 · CHASSIS I/O",
      narrator: "Tactile metal keys wire straight into PMIC GPIO interrupts while USB-C negotiates power and ADB!",
      cloud: "Check my inked rails! Pressing Volume or Power closes a real switch on a **GPIO** pin, and my bottom **USB-C** port simultaneously negotiates **USB-PD PPS** fast charging and streams **ADB** debugging!",
      internals: "Hardware side keys wire into PMIC/TLMM **GPIO** pins with 10-30 ms debounce handled by Linux `gpio-keys` (`KEY_POWER`, `KEY_VOLUMEUP`, `KEY_VOLUMEDOWN`). At the base, CC1/CC2 pins run **USB-PD 3.1 / PPS** (20 mV / 50 mA direct-charge steps) through the kernel **TCPC** driver (`typec_tcpm`), while Android configures a **ConfigFS USB Gadget** (`/config/usb_gadget/g1`) exposing **FunctionFS (`ffs.adb`)** endpoints (`ep0`-`ep2`) so `adbd` multiplexes shell, JDWP, and sync streams up to USB 3.2 Gen 2 (10 Gbps).",
      specs: [
        "Keys: Edge-triggered PMIC-GPIO with 10-30ms hardware debounce",
        "Charging: USB-PD 3.0/3.1 + PPS (20mV / 50mA direct-charge steps)",
        "ADB Transport: ConfigFS USB Gadget + FunctionFS (`ffs.adb`)",
        "Data Speed: USB 2.0 (480 Mbps) up to USB 3.2 Gen 2 (10 Gbps)"
      ],
      flow: ["Dome Switch / Cable", "GPIO IRQ / TCPC", "gpio-keys / f_fs", "InputDispatcher / adbd", "AudioService / Shell"],
      aospPaths: [
        "drivers/input/keyboard/gpio_keys.c",
        "drivers/usb/typec/tcpm/tcpm.c",
        "packages/modules/adb/daemon/usb_ffs.cpp",
        "hardware/interfaces/usb/aidl/android/hardware/usb/IUsb.aidl"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys usb", note: "Inspect USB data/power roles, ConfigFS gadget functions, and port state" },
        { cmd: "adb shell cat /sys/class/power_supply/usb/voltage_now /sys/class/power_supply/usb/current_now", note: "Read live negotiated USB-PD voltage (uV) and current (uA)" },
        { cmd: "adb shell cat /sys/class/udc/*/current_speed", note: "Check if your ADB cable is bottlenecked at high-speed (USB 2.0) vs super-speed" }
      ],
      terms: ["PMIC GPIO", "gpio-keys", "USB-PD PPS", "ConfigFS", "FunctionFS", "adbd"],
      proTip: "Many phone charging cables only wire USB 2.0 data lines (480 Mbps), bottlenecking `adb install` and Perfetto pulls—verify `super-speed` in `/sys/class/udc/*/current_speed`."
    },
    {
      id: "dev-os",
      name: "Android 5-Layer OS Architecture",
      shortLabel: "Android Inside",
      badge: "CH.00 · SYSTEM OVERVIEW",
      narrator: "One slab of glass outside — five strictly isolated architectural tiers humming inside!",
      cloud: "Tap my screen to shatter me into **5 silicon slabs**, then descend the **5-deck Android OS tower**: Physical Silicon, GKI Linux Kernel, Stable AIDL HAL & ART, `system_server` Framework, and sandboxed User Apps!",
      internals: "Modern Android (14/15/16) enforces strict privilege and update boundaries across five layers: **Deck 01** bare-metal ARMv9 silicon (TrustZone, StrongBox, pKVM EL2); **Deck 02** Google-signed **GKI 2.0** Linux Kernel with **Binder IPC**, **EAS + uclamp**, **SELinux Enforcing**, and **seccomp-bpf**; **Deck 03** **Project Treble** Stable AIDL HALs, **Mainline APEX** modules, **SurfaceFlinger/HWC3**, native C/C++ (Skia/Vulkan/ANGLE/Bionic), and **ART** with CMC GC; **Deck 04** `system_server` (ATMS/AMS/WMS/PMS/ADPF); and **Deck 05** UID-isolated APKs.",
      specs: [
        "Isolation: 5 distinct layers across EL3/EL2/EL1/EL0 privilege rings",
        "Modularity: GKI 2.0 Kernel + Stable AIDL HALs + Mainline APEX (.capex)",
        "IPC Fabric: Single-copy `/dev/binder` with kernel-verified UID/PID",
        "Performance: ADPF + uclamp + 16 KB page-size readiness (Android 15/16)"
      ],
      flow: ["L5 User App (UID)", "L4 system_server", "L3 HAL & ART", "L2 GKI Kernel", "L1 ARMv9 Silicon"],
      aospPaths: [
        "frameworks/base/services/java/com/android/server/SystemServer.java",
        "hardware/interfaces/",
        "art/runtime/",
        "drivers/android/binder.c"
      ],
      adbCommands: [
        { cmd: "adb shell getprop ro.build.version.release && adb shell uname -r", note: "Show Android OS release and GKI Linux kernel version" },
        { cmd: "adb shell service list | wc -l", note: "Count all active Binder services registered in servicemanager" },
        { cmd: "adb shell pm list packages --apex-only | wc -l", note: "Count installed Project Mainline and Vendor APEX modules" }
      ],
      terms: ["5-Layer Stack", "GKI 2.0", "Project Treble", "Mainline APEX", "Binder IPC", "App Sandbox"],
      proTip: "Always think in privilege boundaries: your Kotlin app runs unprivileged in `untrusted_app` (EL0) and crosses `/dev/binder` into `system_server` or AIDL HALs for every hardware resource."
    }
  ],

  /* ========================================================================
     CH.01: 3D EXPLODED HARDWARE TEARDOWN SLABS & 10 DISCOVERABLE HARDWARE PARTS
     ======================================================================== */
  hardwareSlabs: [
    { id: "hw-glass", label: "01. Glass", fullLabel: "OLED Glass", z: 200 },
    { id: "hw-frame", label: "02. Frame", fullLabel: "Mid-Frame", z: 100 },
    { id: "hw-pcb", label: "03. PCB & Chips", fullLabel: "Motherboard", z: 0 },
    { id: "hw-battery", label: "04. Battery", fullLabel: "Battery & PMIC", z: -100 },
    { id: "hw-back", label: "05. Backplate", fullLabel: "Back & Cameras", z: -200 }
  ],

  hardwareParts: [
    {
      id: "hw-glass",
      slabId: "hw-glass",
      name: "OLED Glass & Capacitive Digitizer",
      shortLabel: "OLED Glass Slab",
      badge: "SLAB 01 · FRONT LAYER",
      narrator: "Ultra-thin cover glass bonded to a 1-120Hz LTPO AMOLED matrix and SPI touch digitizer.",
      cloud: "I'm **Slab 01** right up front! My glass sandwich combines a transparent **mutual-capacitance touch mesh** with self-emitting **LTPO OLED** subpixels controlled by a flexible **DDIC** ribbon!",
      internals: "An **LTPO backplane** pairs fast LTPS driving TFTs with ultra-low-leakage IGZO switching TFTs so pixel capacitors hold voltage down to **1Hz** without flicker. The **DDIC** receives partial dirty-rect frame updates over **MIPI DSI-2 Command Mode** synchronized via a hardware **TE** GPIO line. Independently, the Touch IC samples the 2D grid at **120-480Hz** over **SPI** (10-25 MHz) or Fast-Mode+ **I2C**, firing an IRQ so Linux `evdev` queues Type-B multi-touch events (`ABS_MT_TRACKING_ID`) for `InputReader`.",
      specs: [
        "Backplane: LTPS + IGZO oxide TFTs enabling 1Hz-120Hz VRR",
        "Display Bus: MIPI DSI-2 (D-PHY/C-PHY) Command Mode + internal GRAM",
        "Touch Bus: 10-25 MHz SPI (or 1 MHz I2C) at 240-480Hz scan rate",
        "Power Win: ~15-25% lower display power via low-Hz static hold"
      ],
      flow: ["DPU Scanout", "MIPI DSI-2", "DDIC GRAM", "LTPO TFT Array", "RGB Subpixels"],
      aospPaths: [
        "drivers/gpu/drm/panel/",
        "drivers/input/touchscreen/",
        "frameworks/base/services/core/java/com/android/server/display/mode/DisplayModeDirector.java",
        "frameworks/native/services/surfaceflinger/Scheduler/RefreshRateSelector.cpp"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys display | grep -E \"mActiveMode|supportedModes\"", note: "Inspect supported display refresh modes and active VRR rate" },
        { cmd: "adb shell getevent -pl /dev/input/event*", note: "Print touch controller input capabilities and axis resolutions" }
      ],
      terms: ["LTPO", "IGZO TFT", "DDIC", "MIPI DSI-2", "Touch IC", "VRR / ARR"],
      proTip: "Because touch ICs sample asynchronously (e.g. 240Hz) against 120Hz VSync, `InputDispatcher` resamples touch positions to `vsyncTime - 5ms`—use `MotionEvent.getHistoricalX/Y` in drawing apps to avoid jagged strokes."
    },
    {
      id: "hw-frame",
      slabId: "hw-frame",
      name: "CNC Aluminum Mid-Frame & Side I/O",
      shortLabel: "Mid-Frame Chassis",
      badge: "SLAB 02 · STRUCTURAL",
      narrator: "Precision-milled metal chassis serving as structural spine, RF ground plane, and heat spreader.",
      cloud: "I'm **Slab 02**! I bolt the phone rigid, carve polymer **RF antenna slots** so 5G waves sneak through metal, spread SoC heat into a vapor chamber, and house **GPIO** keys plus the **USB-C** port!",
      internals: "CNC-milled 6000/7000-series aluminum or Grade-5 titanium forms the mechanical backbone, RF ground reference (segmented by dielectric bands for Sub-6 and mmWave antennas), and thermal bridge bonded to graphite sheets and copper vapor chambers. Side dome switches route via flex ribbons into debounced PMIC/TLMM **GPIO** pins (`gpio-keys`), while the bottom Type-C receptacle wires CC1/CC2 lines to the **TCPC** (`typec_tcpm`) for USB-PD 3.1/PPS negotiation and moisture/contaminant impedance checks (`IUsb` HAL).",
      specs: [
        "Structure: CNC 6000/7000 Aluminum or Grade-5 Titanium midframe",
        "Thermal Path: SoC TIM -> copper vapor chamber -> midframe",
        "Side I/O: Hardware-debounced (10-30ms) PMIC-GPIO key flex",
        "USB Safety: IUsb HAL CC-pin moisture detection (`CONTAMINANT_DETECTED`)"
      ],
      flow: ["Side Switch / USB-C", "Flex Ribbon", "PMIC GPIO / TCPC", "IUsb AIDL HAL", "System Power/Input"],
      aospPaths: [
        "drivers/input/keyboard/gpio_keys.c",
        "drivers/usb/typec/tcpm/tcpm.c",
        "hardware/interfaces/usb/aidl/android/hardware/usb/IUsb.aidl",
        "system/core/rootdir/init.usb.configfs.rc"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys usb", note: "Inspect USB Type-C port status, contaminant detection, and active gadget" },
        { cmd: "adb shell ls -l /sys/class/typec/port0/", note: "View kernel TCPC Type-C port attributes and power/data roles" }
      ],
      terms: ["CNC Midframe", "RF Slots", "Vapor Chamber", "PMIC-GPIO", "TCPC", "IUsb HAL"],
      proTip: "Field ADB disconnects often stem from `IUsb` HAL disabling Type-C power/data on liquid impedance (`CONTAMINANT_DETECTED`), which is logged straight inside `dumpsys usb`."
    },
    {
      id: "hw-pcb",
      slabId: "hw-pcb",
      name: "HDI Sumi PCB Motherboard (Logic Board)",
      shortLabel: "PCB Motherboard",
      badge: "SLAB 03 · HEART OF SILICON",
      narrator: "10+ stacked copper layers routing multi-GHz impedance-matched buses between every chip!",
      cloud: "Welcome to **Slab 03** — the main logic board! Five raised 3D silicon chips sit soldered onto my etched copper traces. Click any raised chip directly to zoom into its micro-architecture!",
      internals: "Modern smartphones use **10-to-14-layer Any-Layer HDI (High-Density Interconnect)** or stacked dual-board PCBs with laser micro-vias. They route differential **MIPI DSI/CSI**, **PCIe** to the 5G/Wi-Fi modems, **UFS M-PHY** lanes (23.2 Gbps/lane), **SPMI** power-control buses to PMICs, and tight **PoP (Package-on-Package)** interconnects directly beneath the SoC and LPDDR5X DRAM while isolating noisy RF front-ends under soldered EMI shields.",
      specs: [
        "Stackup: 10-14 layer Any-Layer HDI PCB with laser micro-vias",
        "High-Speed Buses: PCIe, MIPI DSI/CSI, UFS M-PHY, SPMI, I3C/SPI",
        "Packaging: Package-on-Package (PoP) LPDDR5X stacked over SoC",
        "Shielding: Grounded metal EMI cans isolating RF and power rails"
      ],
      flow: ["SoC Die", "PoP / HDI Traces", "LPDDR5X & UFS 4.0", "PCIe Modem & PMIC", "Flex Connectors"],
      aospPaths: [
        "arch/arm64/boot/dts/",
        "drivers/of/",
        "drivers/spmi/",
        "drivers/pci/"
      ],
      adbCommands: [
        { cmd: "adb shell ls /sys/bus/platform/devices | head -n 30", note: "List SoC platform hardware devices discovered from Device Tree" },
        { cmd: "adb shell cat /proc/iomem | head -n 25", note: "Inspect physical memory-mapped I/O ranges on the motherboard bus" }
      ],
      terms: ["HDI PCB", "Package-on-Package", "Device Tree (DTB)", "SPMI", "PCIe", "EMI Shield"],
      proTip: "The hardware topology of this PCB is described to the GKI Linux Kernel by the **Device Tree Blob (`DTB`/`DTBO`)** packaged in `vendor_boot.img`—no hardcoded board C files inside GKI!"
    },
    {
      id: "hw-soc",
      slabId: "hw-pcb",
      name: "ARMv9 SoC, TrustZone TEE, StrongBox & pKVM",
      shortLabel: "SoC Silicon Brain",
      badge: "PCB CHIP · COMPUTE & SECURITY",
      narrator: "A metropolis of ARMv9 cores, GPU, NPU, ISP, TrustZone TEE, StrongBox, and EL2 pKVM!",
      cloud: "I'm the boss chip on the PCB! Inside one fingernail of silicon I pack **ARMv9** Prime/Perf/Eff CPU cores, a tile-based **GPU**, **NPU**, **ISP**, plus hardware vaults (**TrustZone TEE**, **StrongBox**, and **pKVM**) that even a hacked OS cannot crack!",
      internals: "Modern 64-bit-only **ARMv9-A DynamIQ** SoCs combine heterogeneous clusters (Prime Cortex-X + Performance Cortex-A7xx + Efficiency Cortex-A5xx) with hardware security: **PAC/BTI** against ROP/JOP and **MTE** (4-bit memory tags per 16-byte granule catching UAFs in silicon). **ARM TrustZone** splits the bus via the NS bit and **EL3** into Normal World (Android) and Secure World (TEE running **KeyMint** and Widevine L1). Dedicated tamper-resistant **StrongBox** silicon (e.g., Titan M2 / Knox Vault) backs `IKeyMintDevice` with **Remote Key Provisioning (RKP)** attestation. At **ARM EL2**, **pKVM (Android Virtualization Framework / AVF)** deprivileges the host kernel using Stage-2 page tables so isolated **Microdroid** pVMs (`pvmfw` + DICE) stay unreadable even to a compromised kernel.",
      specs: [
        "CPU: 64-bit ARMv9 DynamIQ + SVE2, PAC/BTI, hardware MTE",
        "Accelerators: Tile-based GPU + INT8/FP16 NPU + Multi-frame ISP",
        "Key Storage: TrustZone TEE + discrete StrongBox KeyMint & RKP",
        "Hypervisor: ARM EL2 pKVM / AVF running isolated Microdroid pVMs"
      ],
      flow: ["ARMv9 EL0/EL1", "EL2 pKVM (AVF)", "EL3 / TrustZone TEE", "StrongBox KeyMint", "GPU / NPU / ISP"],
      aospPaths: [
        "arch/arm64/kvm/hyp/nvhe/",
        "packages/modules/Virtualization/",
        "system/security/keystore2/",
        "hardware/interfaces/security/keymint/aidl/android/hardware/security/keymint/IKeyMintDevice.aidl"
      ],
      adbCommands: [
        { cmd: "adb shell cat /proc/cpuinfo | grep -E \"processor|Features\" | head -n 10", note: "Check CPU cores and ARMv9 hardware flags (mte, paca, bti, sve2)" },
        { cmd: "adb shell getprop ro.boot.hypervisor.protected_vm.supported", note: "Verify whether ARM EL2 pKVM / AVF Protected VMs are enabled" },
        { cmd: "adb shell pm list features | grep -E \"strongbox|keystore|mte\"", note: "Confirm StrongBox hardware security module and KeyMint features" }
      ],
      terms: ["ARMv9 DynamIQ", "MTE / PAC", "TrustZone TEE", "StrongBox / KeyMint", "RKP", "pKVM / Microdroid"],
      proTip: "StrongBox silicon sits behind a slow SPI/I2C bus and supports limited algorithms—use StrongBox to wrap a fast symmetric DEK or sign attestation challenges rather than bulk-encrypting payloads."
    },
    {
      id: "hw-ram",
      slabId: "hw-pcb",
      name: "LPDDR5X RAM, zRAM & 16 KB Page Sizes",
      shortLabel: "LPDDR5X RAM",
      badge: "PCB CHIP · VOLATILE MEMORY",
      narrator: "Multi-channel 9600 MT/s workbench stretched by zRAM compression and 16 KB MMU pages!",
      cloud: "Think of me as the CPU's high-speed workbench! Active apps run inside my **LPDDR5X** memory in nanoseconds, **zRAM** compresses sleepy pages in RAM, and Android 15/16's **16 KB pages** shrink page tables by 4x!",
      internals: "Multi-channel **LPDDR5X** (0.5V VDDQ, up to 8533-9600 MT/s, ~68-77 GB/s) enters self-refresh during suspend. Because raw flash swap destroys NAND, Android runs **`/dev/block/zram0`** (50-75% of RAM) with fast **LZ4** compression (~2.5-3.2:1). On Android 14-16, the **`mmd`** (Memory Management Daemon) tracks idle zRAM pages, recompresses cold pages in-place to **ZSTD**, and performs budgeted writeback to `/data`, aided by kernel **MGLRU**. Starting in **Android 15/16**, **16 KB page sizes (`CONFIG_ARM64_16K_PAGES`)** quadruple TLB reach and require **16 KB (`0x4000`) ELF `PT_LOAD` alignment**, delivering ~3.16% faster app launch (up to 30%), 4.56% lower launch power, and 8% faster boot.",
      specs: [
        "Bandwidth: LPDDR5X up to 9600 MT/s (~68-77 GB/s across 4x16-bit)",
        "zRAM + mmd: LZ4 hot swap -> async ZSTD recompression + writeback",
        "16 KB Pages: 4x TLB reach, +3.16% app launch, +8% boot speed",
        "ABI Rule: Native `.so` binaries require 16 KB (`0x4000`) ELF alignment"
      ],
      flow: ["App Allocation", "LPDDR5X + MGLRU", "zRAM (LZ4)", "mmd (ZSTD Recomp)", "Budgeted Writeback"],
      aospPaths: [
        "drivers/block/zram/zram_drv.c",
        "mm/vmscan.c",
        "system/memory/mmd/",
        "bionic/libc/include/sys/user.h"
      ],
      adbCommands: [
        { cmd: "adb shell getconf PAGE_SIZE", note: "Check whether the device kernel runs 4096 (4 KB) or 16384 (16 KB) pages" },
        { cmd: "adb shell cat /sys/block/zram0/mm_stat", note: "Inspect zRAM original size, compressed size, and compression ratio" },
        { cmd: "adb shell dumpsys meminfo", note: "View system-wide PSS/RSS memory usage across all running processes" }
      ],
      terms: ["LPDDR5X", "zRAM (LZ4/ZSTD)", "mmd Daemon", "MGLRU", "16 KB Pages", "ELF 0x4000"],
      proTip: "Hardcoding `#define PAGE_SIZE 4096` or shipping 4 KB-aligned `.so` libraries causes deterministic `SIGSEGV` crashes on 16 KB Android 15/16 devices—always query `sysconf(_SC_PAGESIZE)` and build with NDK r28+ / AGP 8.5.1+."
    },
    {
      id: "hw-storage",
      slabId: "hw-pcb",
      name: "UFS 4.0 Flash, Virtual A/B, dm-verity & FBE",
      shortLabel: "UFS 4.0 Storage",
      badge: "PCB CHIP · PERSISTENT STORAGE",
      narrator: "4.2 GB/s flash guarded by Virtual A/B COW snapshots, dm-verity Merkle trees, and inline FBE!",
      cloud: "Even at 0% battery I keep your OS and photos locked tight! Read-only `/system` uses **EROFS** + **dm-verity** tamper checks, **Virtual A/B** installs updates seamlessly, and **FBE** encrypts every file at line speed!",
      internals: "**UFS 4.0** (MIPI M-PHY v5.0, 2 lanes x 23.2 Gbps = **4.2 GB/s read, 2.8 GB/s write**) pairs **Multi-Circular Queues (MCQ)** with Linux `blk-mq`. Read-only dynamic partitions inside `super` run compressed **EROFS** protected by **`dm-verity`** (4 KB SHA-256 Merkle tree + Reed-Solomon FEC). **Virtual A/B OTA** eliminates duplicated dynamic partitions by writing compressed LZ4/ZSTD+XOR **COW snapshots** onto `/data` via **`dm-user`** and **`snapuserd`** (cutting snapshot size ~45-55%), merging after `BootCompleted` or rolling back automatically on boot failure. `/data` runs **F2FS** with **FBE (`fscrypt`)** via UFS **Inline Crypto Engine (ICE)**: **DE (`/data/user_de/0`)** unlocks at boot for Direct Boot, while **CE (`/data/user/0`)** stays locked until user PIN/biometric unlock.",
      specs: [
        "UFS 4.0: 4.2 GB/s seq read, 2.8 GB/s write, hardware MCQ + ICE",
        "Virtual A/B: Compressed XOR COW snapshots via `dm-user` + `snapuserd`",
        "Integrity: `dm-verity` 4 KB SHA-256 Merkle tree + FEC on EROFS",
        "FBE Direct Boot: AES-256-XTS split into DE (boot) & CE (unlocked)"
      ],
      flow: ["UFS 4.0 ICE", "dm-verity / fscrypt", "dm-user + snapuserd", "EROFS / F2FS", "DE & CE Storage"],
      aospPaths: [
        "drivers/ufs/core/",
        "drivers/md/dm-verity-target.c",
        "system/core/fs_mgr/libsnapshot/snapuserd/",
        "system/vold/FsCrypt.cpp"
      ],
      adbCommands: [
        { cmd: "adb shell snapshotctl status", note: "Inspect Virtual A/B COW snapshot and background merge state" },
        { cmd: "adb shell dmctl table", note: "View active dm-verity, dm-linear, and dm-default-key mappings" },
        { cmd: "adb shell getprop ro.crypto.state && adb shell getprop ro.crypto.type", note: "Verify File-Based Encryption (encrypted / file) status" }
      ],
      terms: ["UFS 4.0 MCQ", "Virtual A/B COW", "snapuserd", "dm-verity", "FBE (DE/CE)", "EROFS / F2FS"],
      proTip: "Marking a receiver or service `android:directBootAware=\"true\"` and touching default Credential Encrypted (`CE`) storage before first unlock throws `IllegalStateException`—explicitly use `createDeviceProtectedStorageContext()`."
    },
    {
      id: "hw-modem",
      slabId: "hw-pcb",
      name: "5G NR / Wi-Fi 7 / BLE Baseband & Radio HAL",
      shortLabel: "5G / Wi-Fi Modem",
      badge: "PCB CHIP · WIRELESS",
      narrator: "An isolated real-time baseband processor bridged to Linux via IOMMU-protected PCIe & Radio AIDL!",
      cloud: "I run my own real-time radio OS so 5G towers, VoNR calls, and Bluetooth LE Audio never stutter your UI! **IOMMU** walls off my DMA, and Android talks to me through modular **Radio AIDL HALs**!",
      internals: "The Cellular Baseband Processor (CP) runs an independent RTOS handling 3GPP 5G NR (Sub-6/mmWave), LTE, VoNR, and eSIM **MEP (Multiple Enabled Profiles)**, attached to the AP over **PCIe (MHI/WWAN)** or shared-memory IPC and strictly isolated via **IOMMU/SMMU** so a compromised baseband cannot DMA into AP kernel RAM. High-speed IP packets bypass Java completely via hardware **IPA (IP Accelerator)** directly into kernel `rmnet_data*`/`wwan0` interfaces. Control flows through modular **Stable AIDL Radio HALs** (`IRadioData`, `IRadioNetwork`, `IRadioVoice`, `IRadioSim`). Companion Wi-Fi 6E/7 (`cfg80211`/`IWifi`) and Bluetooth (**LE Audio / LC3**) live in Mainline APEX modules.",
      specs: [
        "Isolation: Dedicated Baseband RTOS behind hardware IOMMU/SMMU",
        "Data Plane: Hardware IPA offload -> kernel `rmnet_data*` / `wwan0`",
        "Control Plane: Modular Stable AIDL (`IRadioData`, `IRadioNetwork`)",
        "Wireless: 5G NR + eSIM MEP + Wi-Fi 6E/7 + Bluetooth LE Audio (LC3)"
      ],
      flow: ["5G Antenna", "Baseband RTOS", "PCIe + IOMMU", "IPA / Radio AIDL HAL", "ConnectivityService"],
      aospPaths: [
        "hardware/interfaces/radio/aidl/android/hardware/radio/",
        "frameworks/opt/telephony/src/java/com/android/internal/telephony/RIL.java",
        "packages/modules/Connectivity/",
        "packages/modules/Bluetooth/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys connectivity | head -n 60", note: "Inspect active NetworkCapabilities, transports, and LinkProperties" },
        { cmd: "adb logcat -b radio -d | tail -n 40", note: "Read recent RIL / Radio AIDL HAL requests and unsolicited events" },
        { cmd: "adb shell dumpsys telephony.registry | head -n 40", note: "Check live 5G NR/LTE service state and signal strength" }
      ],
      terms: ["Baseband RTOS", "IOMMU / SMMU", "Radio AIDL HAL", "IPA Offload", "eSIM MEP", "LE Audio LC3"],
      proTip: "Every unbatched 1 KB background ping wakes the 5G/LTE modem into high-power RRC_CONNECTED plus a 5-15s radio tail—batch syncs with `WorkManager` and migrate from `getActiveNetworkInfo()` to `NetworkCallback`."
    },
    {
      id: "hw-sensors",
      slabId: "hw-pcb",
      name: "Always-On Sensor Hub (CHRE) & Camera Link",
      shortLabel: "Sensor Hub (CHRE)",
      badge: "PCB CHIP · ALWAYS-ON SENSING",
      narrator: "A microwatt always-on MCU running CHRE nanoapps and FIFO batching while the main SoC sleeps!",
      cloud: "Tilt your phone or count steps all day while the giant CPU snoozes! My ultra-low-power **Sensor Hub** batches IMU readings in hardware FIFOs and executes tiny **CHRE nanoapps** at sub-milliwatt draw!",
      internals: "An always-on microcontroller/DSP (e.g., Cortex-M / Hexagon SLPI / AoC) connects directly over **I3C/I2C/SPI** to MEMS accelerometers, gyroscopes, magnetometers, barometers, ALS, and PDM mics. It implements hardware **FIFO sensor batching** for `ISensors` AIDL HAL so the AP stays in deep sleep, and hosts **CHRE (Context Hub Runtime Environment)**—a C/C++ sandbox running system **nanoapps** (Lift-to-Wake, Step Detector, Now Playing, Quick Tap, Geofencing) communicating via `IContextHub` AIDL HAL. High-rate imaging shares the sensing tier via **MIPI CSI-2** into the ISP.",
      specs: [
        "Power: Sub-milliwatt always-on MCU/DSP while main AP sleeps",
        "Bus: I3C / I2C / SPI to IMU, barometer, ALS, and PDM mics",
        "CHRE: Sandboxed C/C++ nanoapps via `IContextHub` AIDL HAL",
        "Batching: Hardware FIFO delays AP wakeups via `maxReportLatencyUs`"
      ],
      flow: ["MEMS IMU / Mic", "I3C / SPI Bus", "Sensor Hub FIFO + CHRE", "ISensors / IContextHub HAL", "SensorService"],
      aospPaths: [
        "system/chre/",
        "hardware/interfaces/contexthub/aidl/",
        "hardware/interfaces/sensors/aidl/",
        "drivers/media/v4l2-core/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys sensorservice | head -n 60", note: "Inspect active sensor listeners, hardware FIFOs, and batching latencies" },
        { cmd: "adb shell dumpsys contexthub", note: "List loaded CHRE nanoapps, memory footprints, and AP wakeup counts" }
      ],
      terms: ["CHRE", "Nanoapps", "FIFO Batching", "I3C Bus", "ISensors HAL", "MEMS IMU"],
      proTip: "Calling `SensorManager.registerListener()` with `maxReportLatencyUs = 0` defeats Sensor Hub FIFO batching and wakes the main CPU continuously—pass a non-zero batch latency whenever real-time UI isn't active."
    },
    {
      id: "hw-battery",
      slabId: "hw-battery",
      name: "Li-Ion Battery, PMIC & Thermal HAL / ADPF",
      shortLabel: "Battery & PMIC",
      badge: "SLAB 04 · POWER & THERMALS",
      narrator: "Li-Ion energy stepped cleanly by SPMI-controlled PMIC rails under Thermal HAL & ADPF guard!",
      cloud: "I'm **Slab 04**! My lithium cell feeds programmable **PMIC** voltage rails for CPU, GPU, and RAM, while skin thermistors warn **Thermal HAL** and **ADPF** before heat forces brutal throttling!",
      internals: "Single/dual-cell Li-Ion batteries (3.85-3.92V nominal, ~4.5V max) pair with a **Fuel Gauge IC** (coulomb counting) and **SPMI**-controlled **PMICs** supplying buck SMPS/LDO rails for fast **DVFS** scaling. Skin/battery NTC thermistors and on-die `tsens` sensors feed `/sys/class/thermal/thermal_zone*` -> **`IThermal` AIDL HAL** (`NONE` through `SEVERE`/`SHUTDOWN`). **ADPF (Android Dynamic Performance Framework)** lets games query `getThermalHeadroom(forecastSeconds)` (`>=0.85` approaching light, `1.0` = `SEVERE`) and open **`PerformanceHintManager`** sessions that translate frame durations directly into per-thread **`uclamp_min`/`uclamp_max`** boosts via Power HAL.",
      specs: [
        "Battery: 3.85-3.92V nominal Li-Ion + Fuel Gauge coulomb counter",
        "PMIC Bus: SPMI controlling multi-rail SMPS/LDO DVFS voltages",
        "Thermal HAL: Skin + die sensors mapping NONE -> SEVERE -> SHUTDOWN",
        "ADPF: Thermal Headroom forecast + Performance Hint -> `uclamp`"
      ],
      flow: ["Li-Ion & Thermistors", "PMIC (SPMI)", "IThermal / IPower HAL", "ADPF Hint Session", "uclamp & DVFS"],
      aospPaths: [
        "hardware/interfaces/thermal/aidl/",
        "hardware/interfaces/power/aidl/",
        "frameworks/base/services/core/java/com/android/server/power/ThermalManagerService.java",
        "frameworks/base/services/core/java/com/android/server/power/hint/HintManagerService.java"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys thermalservice", note: "Inspect skin temperature sensors, cooling devices, and thermal status" },
        { cmd: "adb shell dumpsys battery", note: "Check battery level, voltage (mV), temperature, and charge counter (uAh)" },
        { cmd: "adb shell cmd thermalservice override-status 3", note: "Simulate THERMAL_STATUS_SEVERE to test ADPF scaling (undo with reset)" }
      ],
      terms: ["PMIC / SPMI", "Fuel Gauge", "DVFS", "IThermal HAL", "ADPF", "Thermal Headroom"],
      proTip: "Calling `PowerManager.getThermalHeadroom()` more than once every 10 seconds returns `Float.NaN`—cache the forecast and proactively scale GPU effects once headroom crosses `0.85`."
    },
    {
      id: "hw-back",
      slabId: "hw-back",
      name: "Rear Glass, Qi2 Wireless Coil & NFC Antenna",
      shortLabel: "Backplate & Qi/NFC",
      badge: "SLAB 05 · REAR INDUCTION",
      narrator: "Glass shell housing dual copper induction coils for Qi2 wireless power and 13.56MHz NFC!",
      cloud: "I'm **Slab 05** sealing the rear! My spiral copper coil harvests magnetic power from **Qi2** chargers (or shares power in reverse!), while my outer **NFC** loop links straight to the **eSE** secure element!",
      internals: "Behind dielectric glass (metal would block magnetic flux via eddy currents), a multi-turn copper/ferrite coil couples at **100-205 kHz** (**Qi 1.3** BPP 5W / EPP 15W and magnetically aligned **Qi2 MPP 15W**) to a **Wireless Power Receiver IC (WPRX)** over I2C, communicating power packets via load modulation and driving reverse wireless share as a TX inverter. Concentrically sits the **13.56 MHz NFC loop** wired to the NFCC (NCI), supporting Reader/Writer, app **HCE**, and off-host **SWP** routing to the **eSE** accessed via **OMAPI (`SEService`)**.",
      specs: [
        "Qi / Qi2: 100-205 kHz inductive coupling (Qi2 MPP 15W + reverse TX)",
        "WPRX Control: I2C receiver IC + load-modulation feedback to pad",
        "NFC Loop: 13.56 MHz antenna routed to NFCC via NCI + SWP to eSE",
        "eSE Access: Privileged OMAPI (`android.se.omapi.SEService`)"
      ],
      flow: ["Qi2 Pad / NFC Reader", "Rear Copper Coils", "WPRX / NFCC (I2C)", "PMIC / NfcService", "Battery / eSE / HCE"],
      aospPaths: [
        "packages/modules/Nfc/",
        "hardware/interfaces/nfc/aidl/",
        "packages/apps/SecureElement/",
        "drivers/power/supply/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys nfc | grep -A 20 \"Routing\"", note: "Inspect NFCC hardware AID routing table (HCE vs eSE destinations)" },
        { cmd: "adb shell dumpsys battery | grep -E \"Wireless|powered\"", note: "Check active Qi wireless charging state and negotiated status" }
      ],
      terms: ["Qi2 MPP", "WPRX IC", "Load Modulation", "13.56 MHz NFC", "HCE", "OMAPI / eSE"],
      proTip: "NFCC hardware routing tables only hold ~512 B-2 KB of SRAM—registering bloated HCE AID lists overflows routing and causes silent tap-to-pay failures, and RF field drops happen in under 100 ms so keep `onDeactivated()` fast."
    }
  ],

  /* ========================================================================
     CH.02: 3D ARCHITECTURE TOWER (5 DECKS · 26 MODULES + 8 BOOT STEPS)
     ======================================================================== */
  stackDecks: [
    {
      id: "layer-apps",
      layerIndex: 0,
      tierCode: "L5",
      shortName: "05. Apps",
      title: "Deck 05: User Apps & Packaging",
      tag: "DECK 05 · SANDBOXED APPS",
      z: 220,
      modules: [
        {
          id: "app-manifest",
          name: "AndroidManifest.xml, APK vs AAB & FGS Types",
          shortLabel: "Manifest & AAB",
          badge: "DECK 05 · APP PASSPORT",
          narrator: "Binary XML passport enforcing `exported`, `<queries>`, and Android 14/15 FGS budgets!",
          cloud: "Papers please! Before a single line of Kotlin runs, `PackageManager` reads my Binary XML passport to inspect your **package ID**, **AAB split targets**, **`android:exported`** doors, **`<queries>`**, and strict **Foreground Service types**!",
          internals: "Published as an **Android App Bundle (`.aab`)** using Protocol Buffers (`resources.pb`), Google Play / `bundletool` compiles device-specific Split APKs (base + ABI + DPI + locale, cutting size 15-35%) where `AndroidManifest.xml` is compiled into compact **Binary XML (AXML)**. Modern Android strictly enforces: explicit **`android:exported`** on any component with an `<intent-filter>` (API 31+), **`<queries>`** package visibility declarations (API 30+), mandatory **`android:foregroundServiceType`** (`dataSync`, `mediaProcessing`, `shortService`, etc.) with matching permissions, and **Android 15 FGS caps** (6 hours per 24h window for `dataSync`/`mediaProcessing`, 3 minutes for `shortService`, and blocking most FGS launches from `BOOT_COMPLETED`).",
          specs: [
            "Format: AAB (Protobuf) -> Split APKs (Binary XML + 4B/16KB zipalign)",
            "Security: Mandatory `android:exported` (API 31+) & `<queries>` (API 30+)",
            "FGS Caps (API 35): `dataSync`/`mediaProcessing` 6h/24h; `shortService` 3m",
            "16 KB Ready: Uncompressed `.so` libs require `zipalign -P 16`"
          ],
          flow: ["App Bundle (.aab)", "Play Split APKs", "AXML Parse (PMS)", "Exported & FGS Gate", "Component Launch"],
          aospPaths: [
            "frameworks/base/core/java/android/content/pm/parsing/ApkLiteParseUtils.java",
            "frameworks/base/services/core/java/com/android/server/pm/AppsFilterImpl.java",
            "frameworks/base/services/core/java/com/android/server/am/ActiveServices.java"
          ],
          adbCommands: [
            { cmd: "adb shell pm path <package_name>", note: "List base.apk and all installed ABI/DPI/locale Split APKs" },
            { cmd: "adb shell dumpsys activity services <package_name>", note: "Inspect active Foreground Service types and remaining timeout budgets" },
            { cmd: "apkanalyzer manifest print app-release.apk", note: "Decode compiled Binary XML AndroidManifest.xml back to readable XML" }
          ],
          terms: ["Binary XML", "AAB Split APKs", "android:exported", "<queries>", "foregroundServiceType", "Service.onTimeout"],
          proTip: "On Android 15+, failing to call `stopSelf()` within seconds after `Service.onTimeout(startId, fgsType)` fires at the 6-hour `dataSync`/`mediaProcessing` cap crashes your app with an ANR / `RemoteServiceException`."
        },
        {
          id: "app-dex",
          name: "classes.dex, R8 & Startup/Baseline Profiles",
          shortLabel: "classes.dex & R8",
          badge: "DECK 05 · BYTECODE & R8",
          narrator: "Register-based bytecode shrunk by R8 and layout-optimized by Startup Profiles!",
          cloud: "Kotlin and Java compile into compact register-based **`classes.dex`** files! **R8** strips dead code, merges classes, and uses **Startup Profiles** to pack every launch class into primary `classes.dex` for blazing cold starts!",
          internals: "Android's register-based **DEX** format caps each file at **65,536 (64K)** method/field/type references (`classes2.dex+` via native Multidex). While **D8** handles fast debug compilation and API desugaring, release **R8** performs whole-program tree-shaking, devirtualization, class merging, obfuscation (`mapping.txt`), and **DEX Layout Optimization**. Consuming **`startup-prof.txt`** at build time, R8 packs cold-launch classes tightly into primary `classes.dex` (`\"startup\": true` in `r8.json`) to cut flash page faults. Separately, **`baseline.prof`** ships inside the AAB so Play delivers a `.dm` sidecar letting ART AOT-compile hot paths (`speed-profile`) right at install time (~30% faster first launch).",
          specs: [
            "DEX Limit: 65,536 (64K) method/field/type refs per `.dex` file",
            "R8 Release: Shrinking + inlining + class merging + obfuscation",
            "Startup Profile: Build-time R8 DEX layout packs launch code in `classes.dex`",
            "Baseline Profile: Install-time ART `speed-profile` AOT (~30% faster launch)"
          ],
          flow: ["Kotlin / Java", "R8 Shrink & Merge", "Startup DEX Layout", "classes.dex + .dm", "ART speed-profile"],
          aospPaths: [
            "art/dex2oat/",
            "art/libdexfile/",
            "frameworks/base/core/java/dalvik/system/BaseDexClassLoader.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys package dexopt | grep -A 6 \"<package_name>\"", note: "Verify status=speed-profile [reason=install-dm] AOT compilation" },
            { cmd: "apkanalyzer dex packages app-release.apk", note: "Break down DEX method counts by package inside an APK" },
            { cmd: "adb shell cmd package compile -m speed-profile -f <package_name>", note: "Force profile-guided AOT compilation on-device" }
          ],
          terms: ["classes.dex", "64K MultiDex", "R8 Optimizer", "Startup Profile", "Baseline Profile", "DEX Layout"],
          proTip: "Shipping with `isMinifyEnabled = false` or broad `-keep class com.myapp.** { *; }` rules defeats R8 class merging and overflows Startup Profile code out of primary `classes.dex`, inflating cold-start TTID by 20-40%."
        },
        {
          id: "app-res",
          name: "res/, assets/ & AAPT2 resources.arsc",
          shortLabel: "res/ & assets/",
          badge: "DECK 05 · RESOURCES",
          narrator: "AAPT2 compiles UI assets into memory-mapped `resources.arsc` with 32-bit `0xPPTTEEEE` IDs!",
          cloud: "Dark mode, RTL Arabic, foldable tablets, or `xxxhdpi` screens—all swapped automatically! **AAPT2** compiles `res/` into a fast **`resources.arsc`** table while **`assets/`** keeps ML models and fonts raw!",
          internals: "**AAPT2** runs two stages: `compile` converts XML/PNG/WebP into binary `.flat` intermediates, and `link` merges libraries, compiles XML to Binary XML, emits `R` IDs, and builds **`resources.arsc`** (which must be **uncompressed and 4-byte aligned** since API 30 so **`AssetManager2`** can `mmap()` it directly from flash with zero heap decompression). Every ID encodes **`0xPPTTEEEE`** (`PP` = Package `0x7f` app / `0x01` framework, `TT` = Type, `EEEE` = Entry) resolved by strict qualifier precedence (Locale -> `ldrtl` -> `sw600dp` -> `night` -> density -> API). Unlike `res/raw/`, **`assets/`** preserves nested folders with no `R` IDs and streams via `AssetManager.open()`.",
          specs: [
            "ID Bit Layout: 32-bit `0xPPTTEEEE` (Package / Type / Entry)",
            "Zero-Copy mmap: `resources.arsc` MUST be uncompressed & 4B aligned",
            "Pipeline: `aapt2 compile` (.flat) -> `aapt2 link` (`resources.arsc`)",
            "assets/: Raw nested files (LiteRT/ONNX models, fonts, WebView bundles)"
          ],
          flow: ["res/ XML & Drawables", "aapt2 compile (.flat)", "aapt2 link", "mmap resources.arsc", "AssetManager2"],
          aospPaths: [
            "frameworks/base/tools/aapt2/",
            "frameworks/base/libs/androidfw/AssetManager2.cpp",
            "frameworks/base/core/java/android/content/res/AssetManager.java"
          ],
          adbCommands: [
            { cmd: "aapt2 dump resources app-release.apk | head -n 60", note: "Inspect compiled 0x7f resource IDs and qualifier entries" },
            { cmd: "aapt2 dump configurations app-release.apk", note: "List every locale, density, night, and swdp configuration in the APK" }
          ],
          terms: ["AAPT2", "resources.arsc", "0xPPTTEEEE", "AssetManager2", "Qualifiers", "assets/"],
          proTip: "Compressing `resources.arsc` in an APK breaks direct `mmap()` sharing and triggers install rejection on API 30+ (`INSTALL_FAILED_INVALID_APK`)—let AGP and `zipalign` keep it stored uncompressed."
        },
        {
          id: "app-components",
          name: "The 4 App Components & ANR Budgets",
          shortLabel: "4 Components",
          badge: "DECK 05 · ENTRY DOORS",
          narrator: "No single `main()` — four OS-driven entry doors each guarded by strict ANR timers!",
          cloud: "Knock on any of my four doors! **Activity** hosts UI screens, **Service** runs ongoing work, **BroadcastReceiver** hears OS events, and **ContentProvider** shares data—each triggered over Binder by `system_server`!",
          internals: "Android orchestrates four lifecycle-bound components over Binder: (1) **Activity** (ATMS/WMS managed; keep `onSaveInstanceState` Bundles `< 50 KB` to avoid `TransactionTooLargeException` on Binder's 1 MB shared buffer); (2) **Service** (`startForegroundService()` must call `startForeground()` within **5s**; Execute Service ANR is **20s** FG / **200s** BG; background FGS starts are blocked since API 31 unless exempted); (3) **BroadcastReceiver** (`onReceive()` runs on Main Thread with **10s** FG / **60s** BG ANR limits); and (4) **ContentProvider** (10s publish timeout; critically, `ActivityThread.handleBindApplication()` executes **every declared `ContentProvider.onCreate()` BEFORE `Application.onCreate()`**).",
          specs: [
            "Activity: Single-Activity Compose norm; `onSaveInstanceState` < 50 KB",
            "Service ANR: 5s `startForeground()`, 20s FG / 200s BG execution",
            "Broadcast ANR: 10s Foreground queue / 60s Background queue",
            "Startup Trap: All `<provider>` `onCreate()` run BEFORE `Application.onCreate()`"
          ],
          flow: ["Binder IPC (AMS/ATMS)", "ActivityThread", "ContentProvider.onCreate", "Application.onCreate", "Component Callback"],
          aospPaths: [
            "frameworks/base/core/java/android/app/ActivityThread.java",
            "frameworks/base/services/core/java/com/android/server/am/ActiveServices.java",
            "frameworks/base/services/core/java/com/android/server/am/ContentProviderHelper.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys activity activities | grep -E \"Task|ActivityRecord\"", note: "Inspect live ATMS Activity back stacks and task hierarchy" },
            { cmd: "adb shell dumpsys activity providers <package_name>", note: "List every ContentProvider auto-instantiated on app cold launch" }
          ],
          terms: ["Activity", "Service (20s ANR)", "BroadcastReceiver (10s)", "ContentProvider", "App Startup", "ActivityThread"],
          proTip: "SDKs (Firebase, Analytics, Ads) that register separate `<provider>` tags add synchronous main-thread delay to EVERY cold launch—consolidate them using `androidx.startup.InitializationProvider` and defer off-thread."
        },
        {
          id: "app-sandbox",
          name: "App Sandbox, AppOps & Scoped Storage",
          shortLabel: "App Sandbox",
          badge: "DECK 05 · ISOLATION",
          narrator: "Unique Linux UID (`u0_a*`), SELinux MCS sandbox, AppOps auditing, and Photo Picker!",
          cloud: "Every installed app gets a locked private apartment (`/data/user/0/<pkg>`) with its own Linux UID (`u0_a245`) and **SELinux** badge! Need photos? Use the **System Photo Picker** with zero storage permissions!",
          internals: "Android enforces defense-in-depth across four layers: (1) **Linux UID/GID DAC**: `uid = userId * 100000 + appId` (`u0_a*` for apps, `u0_i*` `99000..99999` for `isolatedProcess` WebView renderers) with `0700` private dirs; (2) **SELinux Enforcing MAC**: `u:r:untrusted_app:s0:c*,c*` with unique **MCS categories** so even `chmod 777` fails cross-app, plus **`seccomp-bpf`** blocking dangerous syscalls (`io_uring`); (3) **`AppOpsService`**: audits sensitive runtime ops (`OP_CAMERA`, `OP_RECORD_AUDIO`, `OP_READ_CLIPBOARD`), lights green status indicators, and feeds the **Privacy Dashboard**; and (4) **Scoped Storage**: enforced by Mainline `MediaProvider`'s **FUSE** daemon, paired with the permissionless **System Photo Picker** and Android 14+ **Selected Photos Access** (`READ_MEDIA_VISUAL_USER_SELECTED`).",
          specs: [
            "Linux UID Formula: `userId * 100000 + appId` (`u0_a*`; isolated `u0_i*`)",
            "SELinux MCS: `u:r:untrusted_app:s0:c*,c*` + `seccomp-bpf` filter",
            "AppOps: Real-time camera/mic dots + 24h/7d Privacy Dashboard",
            "Storage: MediaProvider FUSE + zero-permission System Photo Picker"
          ],
          flow: ["Linux UID DAC", "SELinux MCS MAC", "seccomp-bpf", "AppOps Audit", "MediaProvider FUSE"],
          aospPaths: [
            "system/sepolicy/private/seapp_contexts",
            "system/sepolicy/private/untrusted_app.te",
            "frameworks/base/services/core/java/com/android/server/appop/AppOpsService.java",
            "packages/providers/MediaProvider/"
          ],
          adbCommands: [
            { cmd: "adb shell ps -AZ | grep <package_name>", note: "Verify the app's Linux u0_a* UID and SELinux MCS security context" },
            { cmd: "adb shell dumpsys appops --package <package_name>", note: "Inspect AppOps modes and recent Privacy Dashboard access timestamps" },
            { cmd: "adb shell appops get <package_name> CAMERA", note: "Check exact runtime AppOps grant status for a sensitive capability" }
          ],
          terms: ["u0_a* UID", "SELinux MCS", "AppOpsService", "Privacy Dashboard", "Scoped Storage", "Photo Picker"],
          proTip: "Prefer `ActivityResultContracts.PickVisualMedia` (System Photo Picker) over `READ_MEDIA_IMAGES`—it requires zero permissions, supports cloud Google Photos seamlessly, and avoids Android 14+ partial-access edge cases."
        }
      ]
    },
    {
      id: "layer-framework",
      layerIndex: 1,
      tierCode: "L4",
      shortName: "04. Framework",
      title: "Deck 04: Android Framework (system_server)",
      tag: "DECK 04 · SYSTEM_SERVER",
      z: 110,
      modules: [
        {
          id: "fw-ams",
          name: "AMS, ATMS, OomAdjuster & Cached Apps Freezer",
          shortLabel: "AMS & ATMS",
          badge: "DECK 04 · SYSTEM_SERVER",
          narrator: "Drives Tasks, `ProcessRecord`, `oom_score_adj` (-1000..+1000), and cgroup v2 app freezing!",
          cloud: "All aboard! Inside `system_server`, **ATMS** manages every Activity Back Stack while **AMS** tracks `ProcessRecord`s, scores every app's **`oom_score_adj`** priority from `-1000` to `+1000`, and freezes idle background apps to 0% CPU!",
          internals: "Running inside **`system_server`** (UID 1000, 31 Binder threads, 60s `Watchdog.java`), **ATMS** owns the unified `WindowContainer` hierarchy (`RootWindowContainer -> DisplayContent -> TaskDisplayArea -> Task -> TaskFragment -> ActivityRecord`) while **AMS** owns `ProcessRecord`, `ActiveServices`, `BroadcastQueueModernImpl`, and **`OomAdjuster`**. `OomAdjuster` continuously computes three levers: (1) **`oom_score_adj`** (`-1000` NATIVE, `-900` SYSTEM, `0` FOREGROUND_APP, `100` VISIBLE, `200` PERCEPTIBLE/FGS, `600` HOME, `700` PREVIOUS, `900..999` CACHED killed first by `lmkd`), (2) `PROCESS_STATE_*` buckets, and (3) cgroup/Task Profiles. Once `CACHED` (`adj >= 900`), **`CachedAppOptimizer`** invokes `BINDER_FREEZE` and writes `1` to cgroup v2 **`cgroup.freeze`**, halting CPU burn to 0% without killing the process.",
          specs: [
            "system_server: UID 1000, 31 Binder threads, 60s Watchdog reboot guard",
            "OomAdjuster Range: `-1000` (native) -> `0` (top) -> `200` (FGS) -> `900..999` (cached)",
            "App Freezer: `BINDER_FREEZE` + cgroup v2 `cgroup.freeze = 1` (0% CPU)",
            "WindowContainer Tree: Root -> Display -> Task -> TaskFragment -> Activity"
          ],
          flow: ["startActivity IPC", "ATMS Task Tree", "ProcessRecord", "OomAdjuster (-1000..999)", "Freezer / LMKD"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/am/ActivityManagerService.java",
            "frameworks/base/services/core/java/com/android/server/am/OomAdjuster.java",
            "frameworks/base/services/core/java/com/android/server/am/CachedAppOptimizer.java",
            "frameworks/base/services/core/java/com/android/server/wm/ActivityTaskManagerService.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys activity oom", note: "View live sorted oom_score_adj (-1000..+1000) and cgroups for all processes" },
            { cmd: "adb shell dumpsys activity processes | grep -E \"Proc #|frozen\"", note: "Inspect ProcessRecord states and Cached Apps Freezer status" },
            { cmd: "adb shell dumpsys activity exit-info <package_name>", note: "Query ApplicationExitInfo history (LMK, ANR, Crash, REASON_FREEZER)" }
          ],
          terms: ["ATMS / AMS", "ProcessRecord", "OomAdjuster", "oom_score_adj", "Cached Apps Freezer", "Watchdog 60s"],
          proTip: "Never assume background threads keep running after leaving foreground—on Android 14-16 the Cached Apps Freezer suspends `CACHED` processes within seconds, and incoming synchronous Binder IPC can trigger `REASON_FREEZER` kills."
        },
        {
          id: "fw-wms",
          name: "WMS, InputFlinger, Insets & Predictive Back",
          shortLabel: "WMS & Input",
          badge: "DECK 04 · WINDOWS & INPUT",
          narrator: "Controls `SurfaceControl` Z-order, edge-to-edge Insets, Predictive Back, and 5s Input ANRs!",
          cloud: "Who sits on top? Me! **WMS** orchestrates every window's 3D Z-order, edge-to-edge **WindowInsets**, and **Predictive Back** swipe previews, while **InputFlinger** shoots touches down `InputChannel` with a strict **5-second ANR** timer!",
          internals: "**WindowManagerService** arranges `DisplayContent -> WindowToken -> WindowState` trees, mutating Z-order, crops, and WM Shell animation leashes via atomic **`SurfaceControl.Transaction`** commits. **`InsetsStateController`** pushes system bar/cutout/IME bounds (mandatory **edge-to-edge** in Android 15, opt-out removed in Android 16). **Predictive Back** (`BackNavigationController` + `WindowOnBackInvokedDispatcher`, default `true` in Android 16) lets WMS know the swipe destination *before* gesture completion to scrub 1:1 animations. Parallel to WMS, native **`inputflinger`** (`EventHub` epoll -> `InputReader` -> `InputDispatcher`) sends events over an **`AF_UNIX SOCK_SEQPACKET` `InputChannel`** and triggers a **5000 ms Input ANR** if the app fails to write back a `FINISHED` ACK.",
          specs: [
            "Edge-to-Edge: Default on Android 15 (API 35); opt-out removed in Android 16",
            "Predictive Back: `OnBackInvokedCallback` default `true` on Android 16 (API 36)",
            "Input Transport: Bidirectional `AF_UNIX SOCK_SEQPACKET` `InputChannel`",
            "Input ANR: `DEFAULT_INPUT_DISPATCHING_TIMEOUT_MILLIS = 5000ms`"
          ],
          flow: ["EventHub / WMS", "InputDispatcher", "InputChannel Socket", "ViewRootImpl + Insets", "SurfaceControl Tx"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/wm/WindowManagerService.java",
            "frameworks/base/services/core/java/com/android/server/wm/BackNavigationController.java",
            "frameworks/native/services/inputflinger/dispatcher/InputDispatcher.cpp",
            "frameworks/native/libs/input/InputTransport.cpp"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys window windows | grep -E \"Window #|mFrame|mViewVisibility\"", note: "Inspect all live WindowState frames, Z-order, and visibility" },
            { cmd: "adb shell dumpsys input | head -n 70", note: "Check focused window, InputDispatcher wait queues, and touch devices" },
            { cmd: "adb shell dumpsys window displays", note: "View DisplayContent hierarchy and active WindowInsets sources" }
          ],
          terms: ["WindowState", "SurfaceControl", "WindowInsets", "Predictive Back", "InputChannel", "5s Input ANR"],
          proTip: "Input ANRs only fire when an unacknowledged input event sits in `InputDispatcher`'s `mWaitQueue` for 5 seconds—and with Android 15/16 edge-to-edge, never hardcode `24dp` status-bar padding; consume `WindowInsets.Type.systemBars() | displayCutout() | ime()`."
        },
        {
          id: "fw-pms",
          name: "PMS, APK Signatures v2/v3/v4 & Permissions",
          shortLabel: "PMS Registry",
          badge: "DECK 04 · PACKAGE REGISTRY",
          narrator: "Lock-free `ComputerEngine` snapshots, APK Signature v2-v4 verification, and Intent matching!",
          cloud: "Need to verify a cryptographic APK signature, resolve an implicit Intent, or check runtime permissions? Ask my **`PackageManagerService`** registry—powered by lock-free **`ComputerEngine`** snapshots!",
          internals: "**PackageManagerService** parses APKs via `PackageInstallerService` + native `installd` (and `artd` for dexopt), serving read-heavy queries lock-free through immutable **`ComputerEngine`** snapshots. `ApkSignatureVerifier` enforces whole-file **APK Signature Scheme v2** (APK Signing Block before ZIP Central Directory), **v3 / v3.1** (Proof-of-Rotation targeting rotated keys to API 33+), and **v4** (external `.idsig` 4 KB `fs-verity` Merkle tree enabling **ADB Incremental** streaming installs). `ComponentResolver` enforces Android 13+ strict intent-filter matching on exported components and Android 14+ blocks on implicit intents to non-exported components, while `PermissionManagerServiceImpl` + Mainline `PermissionController` handle one-time grants and auto-revoke hibernation.",
          specs: [
            "Lock-Free Reads: Immutable `ComputerEngine` snapshots in Android 13-16",
            "Signatures: v2 whole-APK hash, v3/v3.1 key rotation, v4 `.idsig` fs-verity",
            "Intent Security: API 33+ filter match; API 34+ blocks internal implicit intents",
            "Permissions: One-time grants, Auto-Revoke Hibernation, Selected Photos"
          ],
          flow: ["APK Install", "ApkSignatureVerifier (v2-v4)", "installd + artd", "ComputerEngine Snapshot", "ComponentResolver"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/pm/PackageManagerService.java",
            "frameworks/base/services/core/java/com/android/server/pm/ComputerEngine.java",
            "frameworks/base/core/java/android/util/apk/ApkSignatureVerifier.java",
            "frameworks/base/services/core/java/com/android/server/pm/resolution/ComponentResolver.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys package <package_name> | head -n 80", note: "Inspect UID, signing lineage, permissions, and intent filters" },
            { cmd: "adb shell pm resolve-activity -a android.intent.action.VIEW -d https://example.com", note: "Trace exact Intent resolution via ComponentResolver" },
            { cmd: "apksigner verify --verbose --print-certs app-release.apk", note: "Verify v2, v3, v3.1, and v4 cryptographic signature blocks" }
          ],
          terms: ["ComputerEngine", "APK Sig v2/v3.1", "v4 .idsig", "ComponentResolver", "PermissionController", "installd"],
          proTip: "Always test deep links and internal broadcasts on Android 14+: firing an implicit Intent to an unexported receiver now throws `SecurityException` or drops silently unless you explicitly set the target package/component."
        },
        {
          id: "fw-ipc",
          name: "Intents, BroadcastQueueModernImpl & FileProvider",
          shortLabel: "Intents & IPC",
          badge: "DECK 04 · MESSAGING",
          narrator: "Per-process deferred broadcast queues, 2 MB `CursorWindow`s, and `UriGrants` FileProvider!",
          cloud: "Apps live behind locked walls, so they communicate with **Intents**, **`PendingIntent`** tokens, **`BroadcastQueueModernImpl`** announcements, and **`FileProvider`** `content://` FDs!",
          internals: "Intent extras ride Binder's **1 MB per-process shared buffer** (keep payloads well under ~500 KB). **`PendingIntent`** stores a `PendingIntentController` token (Android 12+ requires `FLAG_IMMUTABLE`/`FLAG_MUTABLE`; Android 14+ forbids mutable implicit `PendingIntent`s). Android 14+ replaced legacy FIFO broadcast queues with **`BroadcastQueueModernImpl`** (per-process `BroadcastProcessQueue`s so one slow app never stalls others, deferring non-urgent broadcasts while target apps are `CACHED`/frozen) and mandates `RECEIVER_EXPORTED` or `RECEIVER_NOT_EXPORTED` on dynamic receivers. **`ContentProvider`** transfers large queries via a **2 MB `ashmem`/`memfd` `CursorWindow`**, while **`FileProvider`** replaces banned `file://` URIs with scoped `ParcelFileDescriptor` grants tracked by **`UriGrantsManagerService`**.",
          specs: [
            "BroadcastQueueModernImpl: Per-process queues + defer while frozen (API 34+)",
            "Dynamic Receivers: Mandatory `RECEIVER_EXPORTED` / `NOT_EXPORTED` (API 34+)",
            "CursorWindow: 2 MB `ashmem`/`memfd` shared memory bypassing Binder 1 MB cap",
            "FileProvider: Ephemeral FD grants tracked by `UriGrantsManagerService`"
          ],
          flow: ["Intent / Broadcast", "PendingIntent / ModernQueue", "Binder / CursorWindow", "UriGrantsManager", "Receiver / Provider"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/am/BroadcastQueueModernImpl.java",
            "frameworks/base/services/core/java/com/android/server/uri/UriGrantsManagerService.java",
            "frameworks/base/core/java/android/database/CursorWindow.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys activity broadcasts | head -n 70", note: "Inspect BroadcastQueueModernImpl per-process queues and deferrals" },
            { cmd: "adb shell dumpsys activity providers | grep -A 15 \"Granted Uri\"", note: "Audit active FileProvider temporary URI permission grants" }
          ],
          terms: ["BroadcastQueueModernImpl", "PendingIntent", "RECEIVER_NOT_EXPORTED", "CursorWindow (2MB)", "FileProvider", "UriGrants"],
          proTip: "Never pass bitmaps or large Parcelable lists in `Intent` extras—the 1 MB Binder mmap ceiling is shared across *all* concurrent transactions in your process, so use a `ContentProvider`, `FileProvider` URI, or disk/Room ID."
        },
        {
          id: "fw-looper",
          name: "Main Looper, Linux epoll, SyncBarrier & Choreographer",
          shortLabel: "Looper & SyncBarrier",
          badge: "DECK 04 · EVENT LOOP",
          narrator: "Zero-CPU Linux `epoll_wait()` idle loop with `SyncBarrier` VSync priority lanes!",
          cloud: "Every app's Main Thread runs an endless **`Looper`**! When idle, Linux **`epoll_wait()`** sleeps at 0% CPU. On VSync, a **`SyncBarrier`** clears traffic so **`Choreographer`** draws your frame first!",
          internals: "`ActivityThread.main()` prepares the Main `Looper` and `MessageQueue` (a timestamp-sorted singly linked list using a 50-item `Message.obtain()` pool). When empty or waiting, `MessageQueue.next()` calls JNI `nativePollOnce()` -> **`epoll_wait()`** watching three FDs: `mWakeEventFd` (for cross-thread `Handler` wakes), the **`InputChannel`** socketpair, and **`DisplayEventReceiver`'s `BitTube`** VSync FD. When `ViewRootImpl.scheduleTraversals()` requests a frame, it posts a **`SyncBarrier`** (`msg.target == null`), stalling all normal synchronous messages so the **asynchronous** `MSG_DO_FRAME` message leaps straight to the front! `Choreographer.doFrame()` then executes five strict queues: `INPUT` -> `ANIMATION` -> `INSETS_ANIMATION` -> `TRAVERSAL` -> `COMMIT`.",
          specs: [
            "Zero-CPU Sleep: Native `Looper::pollInner()` blocks in Linux `epoll_wait()`",
            "Watched FDs: `eventfd` (`nativeWake`), `InputChannel`, VSync `BitTube`",
            "SyncBarrier: `msg.target == null` pauses sync work for async VSync frame",
            "5 Choreographer Queues: INPUT -> ANIMATION -> INSETS -> TRAVERSAL -> COMMIT"
          ],
          flow: ["Handler.post", "MessageQueue", "epoll_wait() Sleep", "SyncBarrier + VSync", "Choreographer.doFrame"],
          aospPaths: [
            "frameworks/base/core/java/android/os/MessageQueue.java",
            "frameworks/base/core/jni/android_os_MessageQueue.cpp",
            "system/core/libutils/Looper.cpp",
            "frameworks/base/core/java/android/view/Choreographer.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys gfxinfo <package_name> framestats", note: "Dump exact nanosecond Choreographer & RenderThread frame timestamps" },
            { cmd: "adb shell dumpsys activity top | grep -A 25 \"Looper\"", note: "Inspect pending messages on the top Activity's Main Looper" }
          ],
          terms: ["Main Looper", "MessageQueue", "epoll_wait()", "SyncBarrier", "BitTube VSync", "Choreographer"],
          proTip: "Never reflectively call hidden `MessageQueue.postSyncBarrier()`—a leaked barrier without `removeSyncBarrier(token)` permanently freezes all synchronous Main Thread messages while VSync keeps ticking, causing mysterious ANRs."
        },
        {
          id: "fw-views",
          name: "View System vs Jetpack Compose & RenderNode",
          shortLabel: "Views & Compose",
          badge: "DECK 04 · UI TOOLKIT",
          narrator: "Compose Slot Table & Strong Skipping converge with Views onto `RenderNode` & `RenderThread`!",
          cloud: "Whether you write XML Views or **Jetpack Compose**, both record lightweight drawing instructions into platform **`RenderNode`** DisplayLists! Compose skips unchanged subtrees with its **Slot Table** and **Strong Skipping**!",
          internals: "Classic **`ViewRootImpl.performTraversals()`** executes `measure()` -> `layout()` -> `draw()` (nested `LinearLayout` weights or `RelativeLayout` risk `O(2^d)` double-taxation re-measures), recording into hardware **`RenderNode`** DisplayLists via `RecordingCanvas`. **Jetpack Compose** mounts inside a single `AndroidComposeView` sharing the exact same `Choreographer`, `RenderNode`, `RenderThread`, Skia, and `BLASTBufferQueue` pipeline! `Recomposer` executes three phases: (1) **Composition** (flat Gap-Buffer **Slot Table** + Snapshot state tracking + **Strong Skipping Mode** default in Kotlin 2.0.20+), (2) **Layout** (strict single-pass `LayoutNode` measurement—measuring a child twice throws `IllegalStateException`), and (3) **Drawing** (`DrawScope` -> `RenderNode`). Deferring animated reads into `Modifier.graphicsLayer {}` skips both Composition and Layout!",
          specs: [
            "Compose Slot Table: Flat Gap Buffer storing nodes & remembered state",
            "Strong Skipping: Enabled by default (Kotlin 2.0.20+) to skip lambdas/params",
            "Single-Pass Layout: Compose forbids multi-measure (zero double taxation)",
            "Phase Skipping: `graphicsLayer {}` mutates `RenderNode` directly in Draw phase"
          ],
          flow: ["Snapshot State", "Composition (Slot Table)", "Single-Pass Layout", "Draw -> RenderNode", "RenderThread Sync"],
          aospPaths: [
            "frameworks/base/core/java/android/view/ViewRootImpl.java",
            "frameworks/base/graphics/java/android/graphics/RenderNode.java",
            "androidx/compose/ui/platform/AndroidComposeView.android.kt",
            "androidx/compose/runtime/Recomposer.kt"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys gfxinfo <package_name> reset", note: "Reset frame statistics before profiling a Compose or RecyclerView scroll" },
            { cmd: "adb shell dumpsys gfxinfo <package_name>", note: "Read Janky frames %, P50/P90/P95/P99 frame times, and RenderNode stats" }
          ],
          terms: ["Slot Table", "Strong Skipping", "ViewRootImpl", "RenderNode", "graphicsLayer", "RenderThread"],
          proTip: "Reading animated or scroll `State` directly inside a `@Composable` body forces full-tree recomposition on every 8.33ms 120Hz tick—defer those reads into lambda modifiers like `Modifier.offset {}`, `drawBehind {}`, or `graphicsLayer {}`."
        }
      ]
    },
    {
      id: "layer-hal",
      layerIndex: 2,
      tierCode: "L3",
      shortName: "03. HAL & ART",
      title: "Deck 03: HAL, Graphics, Native & ART",
      tag: "DECK 03 · HAL, NATIVE & RUNTIME",
      z: 0,
      modules: [
        {
          id: "hal-treble",
          name: "Stable AIDL HALs, Treble, VNDK Removal & APEX",
          shortLabel: "Treble & APEX",
          badge: "DECK 03 · VENDOR & MAINLINE",
          narrator: "Binderized `@VintfStability` AIDL HALs, VNDK deprecated in Android 15, and `.capex` Mainline!",
          cloud: "Pixel, Samsung, and Xiaomi use totally different silicon! **Project Treble** splits `/system` from `/vendor` across **Stable AIDL HALs**, while **Project Mainline APEX** updates ART, Wi-Fi, and codecs straight from Google Play!",
          internals: "HIDL is deprecated and retired; Android 14-16 devices run **binderized Stable AIDL HALs** (`@VintfStability`, `libbinder_ndk.so`) on unified `/dev/binder` with in-place versioning (`aidl_api/`) and runtime `AIBinder_setExtension()` validated by **VINTF** manifests. Partitions cleanly separate `/system`, `/system_ext`, `/product`, `/vendor`, `/odm`, and `*_dlkm`. In **Android 15 (API 35)**, **VNDK is deprecated and removed** for new vendor images (`ro.vndk.version` dropped), while ABI-stable **LL-NDK** (`libc.so`, `libbinder_ndk.so`, `libvulkan.so`, `libnativewindow.so`) remains enforced by `/system/bin/linkerconfig`. **Project Mainline** packages OS modules as dual-signed **`.apex` / compressed `.capex`** containers (`apex_payload.img` ext4 + AVB `dm-verity`) mounted early at boot by `apexd` to `/apex/<name>/` (flattened APEXes deprecated in Android 15).",
          specs: [
            "HAL Standard: Binderized `@VintfStability` Stable AIDL over `/dev/binder`",
            "VNDK Deprecated (API 35): Replaced by vendor-bundled libs + core LL-NDK",
            "APEX / .capex: Dual-signed ext4 + `dm-verity` mounted by `apexd` at boot",
            "Partitions: `/system`, `/system_ext`, `/product`, `/vendor`, `/odm`, `*_dlkm`"
          ],
          flow: ["Framework Service", "Stable AIDL (@Vintf)", "linkerconfig / LL-NDK", "Vendor HAL / APEX", "Kernel Driver"],
          aospPaths: [
            "hardware/interfaces/",
            "system/linkerconfig/",
            "system/apex/apexd/",
            "test/vts-testcase/hal/treble/vintf/"
          ],
          adbCommands: [
            { cmd: "adb shell service list | grep hardware", note: "List all active Binderized Stable AIDL HAL instances" },
            { cmd: "adb shell pm list packages --apex-only --show-versioncode -f", note: "Inspect all installed Mainline and Vendor APEX modules and versions" },
            { cmd: "adb shell getprop ro.vendor.api_level", note: "Check Vendor API level (replaces deprecated ro.vndk.version on API 35+)" }
          ],
          terms: ["Stable AIDL", "@VintfStability", "VNDK Removed", "LL-NDK", "APEX (.capex)", "linkerconfig"],
          proTip: "Trying to `dlopen()` private `/system/lib64/` libraries (like platform `libcrypto.so`) fails linker namespace isolation—bundle your own native dependencies inside your APK's `lib/arm64-v8a/` instead."
        },
        {
          id: "hal-surfaceflinger",
          name: "SurfaceFlinger, BLASTBufferQueue & HWC3",
          shortLabel: "SurfaceFlinger",
          badge: "DECK 03 · COMPOSITOR",
          narrator: "App-side `BLASTBufferQueue`, two-phase `commit`/`composite`, HWC3 overlays & FrameTimeline!",
          cloud: "Every app paints into its own **`BLASTBufferQueue`**! On each VSync, **SurfaceFlinger** runs `commit()` and `composite()`, handing layers to **HWC3** hardware planes for tear-free 120Hz scanout!",
          internals: "**BLASTBufferQueue** moves `BufferQueue` into the client app process so `dequeueBuffer()` avoids Binder IPC and `queueBuffer()` bundles the DMA-BUF `GraphicBuffer`, **`acquireFence`**, and window geometry into one atomic `SurfaceControl.Transaction` (eliminating legacy resize/SurfaceView tearing). SurfaceFlinger's `Scheduler` (`VSyncPredictor` PLL + `WorkDuration`) drives `vsync-app` and `vsync-sf`. On `vsync-sf`, SurfaceFlinger runs **`commit()`** (immutable `LayerSnapshot`s) then **`composite()`** negotiating with **HWC3 AIDL (`IComposerClient`)**: layers become zero-copy **`DEVICE`** hardware overlays (with per-layer HDR/SDR dimming and `DISPLAY_DECORATION` corners) or fall back to **`CLIENT`** GPU composition (`RenderEngine`), committing via **`drmModeAtomicCommit`** while **`FrameTimeline`** tags every `vsyncId` to pinpoint `AppDeadlineMissed` vs `BufferStuffing`.",
          specs: [
            "BLASTBufferQueue: Client-side triple-buffered atomic buffer + geometry sync",
            "Pipeline: Two-phase `commit()` -> `composite()` driven by `VSyncPredictor`",
            "HWC3 AIDL: Typed `DisplayCommand[]`, HDR/SDR dimming, `DISPLAY_DECORATION`",
            "Sync & Jank: Explicit `acquireFence`/`releaseFence` + `FrameTimeline` `vsyncId`"
          ],
          flow: ["RenderThread + BBQ", "SurfaceControl Tx", "SF commit/composite", "HWC3 (DEVICE/CLIENT)", "DRM Atomic Scanout"],
          aospPaths: [
            "frameworks/native/services/surfaceflinger/SurfaceFlinger.cpp",
            "frameworks/native/libs/gui/BLASTBufferQueue.cpp",
            "frameworks/native/services/surfaceflinger/FrameTimeline/FrameTimeline.cpp",
            "hardware/interfaces/graphics/composer3/aidl/android/hardware/graphics/composer3/"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys SurfaceFlinger --list", note: "List every active SurfaceFlinger layer currently on screen" },
            { cmd: "adb shell dumpsys SurfaceFlinger --frametimeline", note: "Inspect FrameTimeline Expected vs Actual presents and JankType causes" },
            { cmd: "adb shell dumpsys android.hardware.graphics.composer3.IComposer/default", note: "Inspect HWC3 hardware overlay planes (DEVICE vs CLIENT composition)" }
          ],
          terms: ["BLASTBufferQueue", "SurfaceFlinger", "HWC3 AIDL", "FrameTimeline", "BufferStuffing", "Sync Fences"],
          proTip: "Stacking unnecessary `LAYER_TYPE_HARDWARE` views or using `TextureView` instead of `SurfaceView` for video exceeds DPU overlay planes (~4-8), forcing HWC3 into power-hungry GPU `CLIENT` fallback and blanking DRM protected buffers."
        },
        {
          id: "hal-native",
          name: "Native C/C++: Bionic, Skia Graphite, Vulkan & ANGLE",
          shortLabel: "Native C/C++",
          badge: "DECK 03 · C/C++ ENGINES",
          narrator: "Scudo-hardened Bionic, Skia Graphite vs Ganesh, ANGLE over Vulkan, Codec2 & SQLite WAL!",
          cloud: "Need bare-metal C/C++ velocity? **Bionic** guards heaps with Scudo, **Skia** paints every Compose/View pixel on **Vulkan**, **ANGLE** runs OpenGL ES on Vulkan, **Codec2** decodes 4K AV1, and **BoringSSL** secures TLS 1.3!",
          internals: "**Bionic `libc`** uses the hardened **Scudo** allocator (guard pages, quarantine, ARM MTE), lockless mmap `/dev/__properties__`, compact **RELR** relocations, and Android 16 16 KB TLS optimizations. **Skia 2D** is transitioning from its legacy GL-era **Ganesh** backend (painter's order, lazy shader jank) to **Graphite** (Vulkan-first hardware depth-buffer early-Z clipping, precompiled consolidated pipelines, multithreaded `Recorder`s). **Vulkan 1.3** is Android's primary GPU API, while **ANGLE** becomes the default **OpenGL ES-on-Vulkan** driver in Android 15/16. **Codec2 (`C2`)** splits Mainline SW codecs (`com.android.media.swcodec`, AV1 `libdav1d`) from vendor HW codecs (Tunneled 4K HDR + Android 15 RoI encoding). **SQLite** (WAL + 25-slot LRU cache + Android 15 `beginTransactionReadOnly()`) and **BoringSSL** (`com.android.conscrypt` FIPS 140-3) round out the tier—all requiring **16 KB ELF `PT_LOAD` alignment** on API 35+.",
          specs: [
            "Bionic + Scudo: MTE-ready allocator, mmap properties, 16 KB ELF alignment",
            "Skia Graphite: Depth-buffer early-Z + precompiled pipelines (zero shader jank)",
            "GPU Stack: Vulkan 1.3 primary + ANGLE default GLES-over-Vulkan (Android 16)",
            "Media/Crypto: Codec2 APEX (AV1/RoI) + BoringSSL Conscrypt + SQLite WAL"
          ],
          flow: ["HWUI / App NDK", "Skia Graphite / ANGLE", "Vulkan 1.3 Driver", "Bionic + Scudo", "Kernel DRM / Codec"],
          aospPaths: [
            "bionic/libc/",
            "external/skia/",
            "external/angle/",
            "frameworks/av/media/codec2/"
          ],
          adbCommands: [
            { cmd: "adb shell getprop debug.hwui.renderer", note: "Check active HWUI Skia rendering backend (skiavk / skiagl / graphite)" },
            { cmd: "adb shell dumpsys dbinfo -v <package_name>", note: "Inspect SQLite WAL connection pools and 25-slot prepared statement cache" },
            { cmd: "llvm-objdump -p libnative.so | grep LOAD", note: "Verify 16 KB (2**14 / 0x4000) ELF PT_LOAD alignment on native .so files" }
          ],
          terms: ["Bionic / Scudo", "Skia Graphite", "Vulkan 1.3", "ANGLE", "Codec2", "BoringSSL / WAL"],
          proTip: "Never run raw `PRAGMA journal_mode=WAL` in SQL—it bypasses `SQLiteConnectionPool`, leaving you stuck with 1 connection and slow `synchronous=FULL` fsyncs. Enable WAL via Room or `SQLiteOpenHelper.setWriteAheadLoggingEnabled(true)`."
        },
        {
          id: "art-runtime",
          name: "ART Runtime, CMC userfaultfd GC & ART Service",
          shortLabel: "ART Runtime",
          badge: "DECK 03 · MANAGED VM",
          narrator: "Tiered nterp -> JIT -> `dex2oat` AOT plus read-barrier-free `userfaultfd` CMC GC!",
          cloud: "I'm **ART** — shipped as a Mainline APEX! Cold code starts in **nterp**, hot loops get **JIT** compiled while recording profiles, **ART Service** compiles `.odex`/`.art` while idle, and my new **CMC GC** compacts RAM using Linux `userfaultfd`!",
          internals: "Delivered via `/apex/com.android.art/` and orchestrated by **ART Service (`ArtManagerLocal` + `artd`, Android 14+)**, ART runs a hybrid pipeline: (1) fast assembly interpreter **`nterp`**, (2) in-memory **JIT + OSR** while `ProfileSaver` logs hot methods to `primary.prof`, and (3) profile-guided **`dex2oat`** AOT (`verify`, `speed-profile`, `speed`) emitting **`.vdex`** (verification metadata), **`.odex`** (ARM64 ELF machine code), and **`.art`** (mmap App Image of pre-resolved classes), boosted at install by **Baseline & Cloud Profiles** (`.dm`). In Android 14-16, ART replaced Baker read-barrier CC GC with the **`userfaultfd` Concurrent Mark-Compact (CMC) GC** (`mark_compact.cc`): after a brief `mremap` flip pause, background threads compact `from-space` -> `to-space` concurrently while mutator page faults resolve on demand—eliminating read-barrier CPU and code-size overhead across Moving, Immune (CoW `boot.art`), LOS (`>13 KB`), and Non-Moving spaces.",
          specs: [
            "Tiered Execution: `nterp` interpreter -> JIT + OSR -> `dex2oat` (`speed-profile`)",
            "Artifacts: `.vdex` (verify), `.odex` (ARM64 code), `.art` (App Image)",
            "CMC GC (`userfaultfd`): Zero Baker read barriers; concurrent page-fault compaction",
            "ART Service: Mainline `com.android.art` + `artd` + Job ID `27873780` bg-dexopt"
          ],
          flow: [".dex Bytecode", "nterp -> JIT + Profile", "dex2oat (.odex/.art)", "ARM64 Execution", "CMC userfaultfd GC"],
          aospPaths: [
            "art/runtime/gc/collector/mark_compact.cc",
            "art/libartservice/service/java/com/android/server/art/ArtManagerLocal.java",
            "art/dex2oat/",
            "/apex/com.android.art/bin/dex2oat64"
          ],
          adbCommands: [
            { cmd: "adb shell getprop ro.dalvik.vm.enable_uffd_gc", note: "Confirm whether ART's Concurrent Mark-Compact (userfaultfd) GC is active" },
            { cmd: "adb shell dumpsys package dexopt | grep -A 6 \"<package_name>\"", note: "Inspect AOT compiler filter (verify/speed-profile/speed) and reason" },
            { cmd: "adb shell pm art clear-app-profiles <package_name>", note: "Clear ART runtime profiles to benchmark clean Baseline Profile behavior" }
          ],
          terms: ["ART APEX", "nterp / JIT", "dex2oat (.odex)", "CMC GC", "userfaultfd", "ART Service"],
          proTip: "Shipping Jetpack Compose apps without a Baseline Profile drops freshly installed users into `verify` mode (interpreter + JIT warmup), triggering heavy first-scroll jank—always verify `status=speed-profile [reason=install-dm]`."
        },
        {
          id: "art-zygote",
          name: "Zygote, Copy-on-Write fork(), USAP & AppZygote",
          shortLabel: "Zygote & USAP",
          badge: "DECK 03 · PROCESS CLONER",
          narrator: "Pre-warmed `zygote64` + pre-forked **USAP Pool** + **WebViewZygote** & **AppZygote**!",
          cloud: "Clone Factory! Instead of booting ART from scratch on every icon tap, I preload thousands of framework classes ONCE and pull Linux **`fork()`**—or hand out a pre-forked **USAP** clone—sharing RAM via **Copy-on-Write**!",
          internals: "Started by `init` (`app_process64 --zygote`), **`ZygoteInit.main()`** preloads core framework classes, `boot.art`, ICU tables, and drawables, runs a pre-fork compaction GC, and listens on `/dev/socket/zygote`. On spawn, Linux **`fork()`** shares preloaded pages read-only via **Copy-on-Write (CoW)**, then specializes the child (UID/GID, SELinux `untrusted_app:s0:c*,c*`, `seccomp-bpf`, cgroup, and `fd_utils.cpp` FD sanitization) before calling `ActivityThread.main()`. To cut cold-start latency further, the **USAP (Unspecialized App Process) Pool** (`/dev/socket/usap_pool_primary`) keeps pre-forked warm children ready for instant specialization. Specialized variants include **`webview_zygote`** (preloading Chromium `.so`/`.pak` for isolated renderers) and per-app **`AppZygote`** (`ZygotePreload.doPreload()` for `isolatedProcess` services).",
          specs: [
            "Sockets: `/dev/socket/zygote`, `/dev/socket/usap_pool_primary`, `webview_zygote`",
            "USAP Pool: Pre-forked unspecialized processes slash cold-launch fork time",
            "AppZygote: Per-UID Zygote preloading app `.so` libs for isolated services",
            "CoW Memory: Immune `boot.art` pages shared cleanly across every app process"
          ],
          flow: ["AMS Spawn Request", "USAP Pool / zygote64", "Linux CoW fork()", "UID + SELinux + seccomp", "ActivityThread.main"],
          aospPaths: [
            "frameworks/base/cmds/app_process/app_main.cpp",
            "frameworks/base/core/java/com/android/internal/os/ZygoteInit.java",
            "frameworks/base/core/jni/com_android_internal_os_Zygote.cpp",
            "frameworks/base/core/java/android/app/ZygotePreload.java"
          ],
          adbCommands: [
            { cmd: "adb shell ps -AZ | grep -E \"zygote|usap\"", note: "Inspect zygote64, webview_zygote, app_zygote, and warm USAP processes" },
            { cmd: "adb shell getprop persist.device_config.runtime_native.usap_pool_enabled", note: "Check if the Unspecialized App Process (USAP) pool is active" }
          ],
          terms: ["zygote64", "Copy-on-Write", "USAP Pool", "AppZygote", "webview_zygote", "fd_utils"],
          proTip: "Zygote must remain strictly single-threaded before calling `fork()` (extra threads cause deadlocked mutexes in children)—and your cold-launch budget after specialization lives or dies in `Application.onCreate()`."
        },
        {
          id: "art-jni",
          name: "JNI, Reference Tables & @CriticalNative",
          shortLabel: "JNI & @CriticalNative",
          badge: "DECK 03 · NDK BRIDGE",
          narrator: "Thread-local `JNIEnv*`, local/global ref tables, and zero-overhead `@CriticalNative` ABI!",
          cloud: "Kotlin wants C++ Skia, Rust crypto, or an NDK audio synth? Step up to my passport booth! **`JNIEnv*`** translates managed objects and pointers, while **`@CriticalNative`** calls C at raw function-call speed!",
          internals: "`JavaVM*` is process-global, whereas **`JNIEnv*` is strictly thread-local** (native threads must call `AttachCurrentThread()` / `DetachCurrentThread()`). ART tracks pointers via **Local Refs** (512+ slots per frame—leaking in loops crashes with `local reference table overflow`), **Global Refs** (~51,200 cap), and **Weak Global Refs**. Public since Android 14, **`@FastNative`** skips the `kRunnable -> kNative` thread-state transition for micro-calls, while **`@CriticalNative`** (static methods with primitives only) drops `JNIEnv*` and `jclass` from the C ABI completely—matching direct C function call speed on ARM64! `System.loadLibrary()` calls `android_dlopen_ext()` to `mmap()` uncompressed 16 KB-aligned `.so` binaries straight from the APK and runs `JNI_OnLoad()`.",
          specs: [
            "JNIEnv*: Strictly thread-local; use `AttachCurrentThread()` on C++ threads",
            "Ref Limits: Local Ref table ~512+ slots; Global Ref limit ~51,200",
            "@FastNative / @CriticalNative: Public CTS APIs (API 34+); zero-ABI C calls",
            "Direct mmap: `android_dlopen_ext()` maps uncompressed 16 KB `.so` from APK"
          ],
          flow: ["Kotlin external fun", "RegisterNatives / JNI", "android_dlopen_ext", "C/C++ .so Execution", "DeleteLocalRef / Return"],
          aospPaths: [
            "art/runtime/jni/jni_env_ext.cc",
            "art/runtime/jni/java_vm_ext.cc",
            "bionic/linker/dlfcn.cpp",
            "libcore/dalvik/src/main/java/dalvik/annotation/optimization/CriticalNative.java"
          ],
          adbCommands: [
            { cmd: "adb shell setprop debug.checkjni 1", note: "Enable CheckJNI on debuggable apps to catch ref leaks & cross-thread JNIEnv bugs" },
            { cmd: "adb shell dumpsys meminfo <package_name> | grep -E \"Local|Global\"", note: "Inspect live JNI Local and Global reference counts" }
          ],
          terms: ["JNIEnv*", "Local/Global Refs", "@FastNative", "@CriticalNative", "RegisterNatives", "CheckJNI"],
          proTip: "ART's CMC GC CANNOT suspend a thread inside `@FastNative` or `@CriticalNative`—never acquire blocking locks, do disk I/O, or run unbounded loops there, or you will stall GC and trigger `Waiting for a blocking GC` ANRs app-wide."
        }
      ]
    },
    {
      id: "layer-kernel",
      layerIndex: 3,
      tierCode: "L2",
      shortName: "02. Kernel",
      title: "Deck 02: GKI Linux Kernel & Verified Boot",
      tag: "DECK 02 · KERNEL ENGINE ROOM",
      z: -110,
      modules: [
        {
          id: "kern-binder",
          name: "Binder IPC Driver (/dev/binder & Freezer)",
          shortLabel: "Binder IPC",
          badge: "DECK 02 · KERNEL IPC",
          narrator: "Single-copy `mmap()` IPC with unforgeable UID/PID stamps and `BINDER_FREEZE`!",
          cloud: "Isolated apps can't peek into each other's RAM! I map a shared receive buffer via **`mmap()`** so every cross-process call takes just **ONE copy**—stamped with unforgeable kernel UID/PID credentials!",
          internals: "Implemented in `drivers/android/binder.c`, Binder eliminates Linux pipe/socket double-copying: each process `mmap()`s a shared receive pool into user (RO) and kernel (RW) space, so `ioctl(BINDER_WRITE_READ)` runs a single `copy_from_user()` straight into the receiver's mapped page. The pool (**`BINDER_VM_SIZE`** = 1016 KB on 4 KB kernels, 992 KB on 16 KB kernels) is **shared across ALL concurrent transactions** (async `oneway` capped at half, ~508 KB); overflow throws **`TransactionTooLargeException`**. Modern Android consolidates framework and Stable AIDL HALs onto `/dev/binder` (`servicemanager`, handle 0; default 15+1 threads, 31 in `system_server`), stamps every call with kernel `sender_pid`/`sender_euid`, manages death recipients (`BR_DEAD_BINDER`), and enforces **`BINDER_FREEZE`** so cached apps never deadlock callers.",
          specs: [
            "1-Copy IPC: Single `copy_from_user()` directly into receiver's `mmap` pool",
            "Shared Cap: 1016 KB (4 KB) / 992 KB (16 KB) process-wide (~508 KB async)",
            "Thread Pool: Default max 15 spawned threads + main (31 in `system_server`)",
            "Identity & Freeze: Unforgeable `sender_euid`/`pid` + `BINDER_FREEZE` ioctl"
          ],
          flow: ["Proxy Parcel", "ioctl(BINDER_WRITE_READ)", "1-Copy into mmap Pool", "UID/PID Kernel Stamp", "Stub Thread Dispatch"],
          aospPaths: [
            "drivers/android/binder.c",
            "drivers/android/binder_alloc.c",
            "frameworks/native/libs/binder/ProcessState.cpp",
            "frameworks/native/cmds/servicemanager/"
          ],
          adbCommands: [
            { cmd: "adb shell service list | head -n 40", note: "List Binder services registered with servicemanager (handle 0)" },
            { cmd: "adb shell cat /dev/binderfs/binder_logs/stats | head -n 40", note: "Inspect live Binder transaction counts, allocations, and errors" }
          ],
          terms: ["/dev/binder", "1-Copy mmap()", "1 MB Cap", "TransactionTooLarge", "BINDER_FREEZE", "DeathRecipient"],
          proTip: "Blocking inside a Binder server stub with disk or network I/O rapidly exhausts all 16 Binder threads—starving incoming Activity lifecycle and input IPCs until your process ANRs."
        },
        {
          id: "kern-sched",
          name: "EAS Scheduler, uclamp, cgroups & PSI LMKD",
          shortLabel: "Scheduler & LMKD",
          badge: "DECK 02 · CPU & MEMORY",
          narrator: "Energy-Aware Scheduling + `uclamp` floors + cgroup v2 freezer + PSI-driven `lmkd`!",
          cloud: "Foreground UI gets instant Prime-core thrust via **`uclamp.min`**, background jobs stay capped on little cores, idle apps freeze in cgroups, and **`lmkd`** watches **PSI** stalls to reclaim cached RAM cleanly!",
          internals: "**EAS (Energy-Aware Scheduling)** uses per-cluster **Energy Models** + **PELT** load tracking + **`schedutil`** cpufreq to place tasks on the most energy-efficient ARMv9 cluster. **Utilization Clamping (`uclamp` in `[0, 1024]`)** lets `top-app` and **ADPF** threads set **`uclamp.min`** for instant Big/Prime placement while capping background tasks with **`uclamp.max`**. Android abstracts cgroups through **`cgroups.json`** and **`task_profiles.json`** (`top-app`, `foreground`, `background`, and **`cgroup.freeze`**). When memory tightens, userspace **`lmkd`** polls Linux **PSI (`/proc/pressure/memory`)** stall triggers + swap/thrashing metrics and terminates processes via race-free **`pidfd_send_signal(SIGKILL)`** in descending order of **`oom_score_adj`** (`+999` down to `0`, skipping `-1000` native daemons).",
          specs: [
            "EAS + schedutil: Energy-Model cluster placement across DynamIQ cores",
            "uclamp [0..1024]: `uclamp.min` boosts UI/ADPF; `uclamp.max` caps background",
            "Task Profiles: `cgroups.json` + `task_profiles.json` + cgroup v2 freezer",
            "PSI LMKD: Polls `/proc/pressure/memory` -> `pidfd_send_signal(SIGKILL)`"
          ],
          flow: ["Task Profile / ADPF", "uclamp [0..1024]", "EAS + schedutil", "PSI Memory Monitor", "LMKD pidfd SIGKILL"],
          aospPaths: [
            "kernel/sched/fair.c",
            "kernel/sched/psi.c",
            "system/core/libprocessgroup/profiles/task_profiles.json",
            "system/memory/lmkd/lmkd.cpp"
          ],
          adbCommands: [
            { cmd: "adb shell cat /proc/pressure/memory", note: "Read live Linux PSI memory stall percentages (some/full avg10/60/300)" },
            { cmd: "adb shell dumpsys activity oom | head -n 45", note: "Inspect oom_score_adj, cgroup placement, and RSS across processes" },
            { cmd: "adb logcat -s lowmemorykiller -d | tail -n 25", note: "Review recent LMKD PSI-triggered process kills and reclaimed memory" }
          ],
          terms: ["EAS Scheduler", "uclamp.min/max", "task_profiles.json", "PSI Stalls", "LMKD", "pidfd_send_signal"],
          proTip: "Running heavy background work inside a process dropped into `background` cgroup + low `uclamp.max` runs 5-10x slower—and holding cross-process `FileChannel.lock()` while cached can block freezing or trigger `REASON_FREEZER` kills."
        },
        {
          id: "kern-drivers",
          name: "GKI 2.0, KMI, Vendor .ko & Zero-Copy Subsystems",
          shortLabel: "GKI 2.0 & Drivers",
          badge: "DECK 02 · KERNEL DRIVERS",
          narrator: "Google-signed Generic Kernel Image + frozen KMI ABI + DRM/KMS, V4L2, DMA-BUF & ASoC!",
          cloud: "Instead of thousands of fragmented vendor kernels, **GKI 2.0** ships one Google-signed core kernel while SoC drivers plug in as **`.ko` modules** across a frozen **KMI** contract—passing camera & GPU buffers zero-copy via **DMA-BUF**!",
          internals: "**GKI 2.0** (`android14-6.1`, `android15-6.6`, `android16-6.12` LTS) ships a single generic signed `boot.img` core kernel while all SoC drivers live as dynamically loadable **`.ko` modules** in `vendor_boot` and `vendor_dlkm`/`odm_dlkm`. The frozen **KMI (Kernel Module Interface)** symbol/CRC contract plus **Android Vendor Hooks** (`DECLARE_HOOK`) enable quarterly CVE kernel updates without rebuilding vendor drivers. Core subsystems expose clean device nodes: **DRM/KMS** (`/dev/dri/card0`, Atomic Modesetting + explicit sync fences), **V4L2** (`/dev/video*` cameras/codecs), **DMA-BUF Heaps** (`/dev/dma_heap/*`, replacing legacy ION for zero-copy ISP -> GPU -> Display sharing), **ALSA/ASoC** (`/dev/snd/*` + `TinyALSA` <20 ms AAudio), and **`evdev`** (`/dev/input/event*`).",
          specs: [
            "GKI 2.0 LTS: `android14-6.1`, `android15-6.6`, `android16-6.12` generic core",
            "KMI Contract: Frozen ABI/CRC allowing GKI security updates over vendor `.ko`",
            "Zero-Copy DMA-BUF: `/dev/dma_heap/*` replaces legacy ION across ISP/GPU/DPU",
            "Standard Nodes: DRM/KMS (`/dev/dri`), V4L2, ALSA/ASoC, `evdev`"
          ],
          flow: ["GKI Core Kernel", "KMI + Vendor .ko", "DMA-BUF Heap FD", "DRM / V4L2 / ASoC", "Physical Silicon"],
          aospPaths: [
            "drivers/gpu/drm/",
            "drivers/dma-buf/dma-heap.c",
            "drivers/media/v4l2-core/",
            "sound/soc/"
          ],
          adbCommands: [
            { cmd: "adb shell uname -r", note: "Show exact GKI LTS kernel version and KMI generation string" },
            { cmd: "adb shell lsmod | head -n 35", note: "List all dynamically loaded vendor_dlkm and GKI .ko kernel modules" },
            { cmd: "adb shell dmabuf_dump", note: "Audit per-process zero-copy DMA-BUF memory usage to catch native buffer leaks" }
          ],
          terms: ["GKI 2.0", "KMI ABI", "Vendor .ko", "DMA-BUF Heaps", "DRM/KMS Atomic", "ALSA / ASoC"],
          proTip: "Forgetting to call `Image.close()` or `HardwareBuffer.close()` leaks megabytes of kernel **DMA-BUF** memory completely invisible to Java/Kotlin heap profilers—always audit with `adb shell dmabuf_dump`."
        },
        {
          id: "kern-selinux",
          name: "Kernel Security: UID DAC, SELinux MAC & seccomp-bpf",
          shortLabel: "SELinux & seccomp",
          badge: "DECK 02 · KERNEL SECURITY",
          narrator: "Triple-lock enforcement: Linux UID DAC, Enforcing SELinux MCS, and syscall `seccomp-bpf`!",
          cloud: "Halt! Even if an attacker compromises an app's native C++ code, three kernel walls stop them cold: unique **Linux UID**, **SELinux Enforcing MAC**, and a **`seccomp-bpf`** filter that kills forbidden syscalls instantly with `SIGSYS`!",
          internals: "Android's kernel enforces three orthogonal security layers: (1) **Linux UID/GID DAC** isolates every app (`u0_a*`, `0700` dirs) natively in the VFS; (2) **SELinux Enforcing MAC** (`setenforce 1`, mandatory by CTS/CDD; even `uid=0` root cannot violate policy) labels every process and file (`u:r:untrusted_app:s0:c*,c*`) with split Treble CIL policies guarded by compile-time **`neverallow`** assertions; and (3) **`seccomp-bpf`** compiles `SECCOMP_ALLOWLIST_APP.TXT` into kernel BPF bytecode installed by Zygote via `prctl(PR_SET_SECCOMP)` before privilege drop—blocking dangerous syscalls like `mount`, `ptrace`, `reboot`, and **`io_uring_setup`** (hardened in Android 14-16) with immediate **`SIGSYS`** termination.",
          specs: [
            "Layer 1 (DAC): Per-app UID (`10000+`) + `0700` private storage dirs",
            "Layer 2 (MAC): SELinux `Enforcing` + per-app MCS categories + `neverallow`",
            "Layer 3 (Syscalls): `seccomp-bpf` filter kills blocked calls with `SIGSYS`",
            "Android 14-16 Hardening: `io_uring` blocked for untrusted apps via seccomp"
          ],
          flow: ["App Syscall (EL0)", "seccomp-bpf Filter", "Linux UID/GID DAC", "SELinux MAC Policy", "Kernel Execution"],
          aospPaths: [
            "security/selinux/",
            "kernel/seccomp.c",
            "bionic/libc/seccomp/seccomp_policy.cpp",
            "system/sepolicy/public/"
          ],
          adbCommands: [
            { cmd: "adb shell getenforce", note: "Confirm SELinux is running in strict Enforcing mode" },
            { cmd: "adb shell grep Seccomp /proc/self/status", note: "Verify seccomp-bpf filter mode (Seccomp: 2) is active" },
            { cmd: "adb logcat -d | grep \"avc: denied\" | tail -n 20", note: "Inspect SELinux MAC denial audit logs when native calls fail with EACCES" }
          ],
          terms: ["SELinux Enforcing", "neverallow", "MCS Categories", "seccomp-bpf", "SIGSYS", "io_uring Block"],
          proTip: "Porting desktop C/C++/Rust/Go libraries that invoke raw Linux syscalls (`io_uring_setup` or legacy `open()` on arm64) instead of Bionic wrappers triggers fatal `SIGSYS (Bad system call)` crashes under Android's `seccomp-bpf`."
        },
        {
          id: "kern-power",
          name: "Power Management: autosleep, Wakeup Sources & Doze",
          shortLabel: "Power & Doze",
          badge: "DECK 02 · SLEEP & DOZE",
          narrator: "Opportunistic `autosleep` collapses rails whenever active kernel `wakeup_sources == 0`!",
          cloud: "Zzz... The instant your screen turns off and all **`wakeup_sources`** release, **`autosleep`** halts every CPU core into deep Suspend-to-RAM—while **Deep Doze** overrides rogue app wakelocks completely!",
          internals: "On screen-off, `SystemSuspend` AIDL writes `mem` to `/sys/power/autosleep`. Whenever active Linux **`struct wakeup_source`** counters hit `0`, the kernel opportunistically enters **Suspend-to-RAM** (CPUs halted, voltage rails collapsed, LPDDR5X self-refresh). Hardware drivers hold wakeup sources via `__pm_stay_awake()` / `EPOLLWAKEUP`, while app `PARTIAL_WAKE_LOCK`s route through `PowerManagerService` -> `SystemSuspend` -> `/sys/power/wake_lock`. Above the kernel, **`DeviceIdleController`** escalates unplugged stationary devices from **Light Doze** to **Deep Doze** (~30-60 min), which **ignores app partial wakelocks**, blocks background network, and batches jobs/alarms into exponentially spaced maintenance windows—only high-priority FCM or throttled `setExactAndAllowWhileIdle()` (~1 per 9-15 min) break through.",
          specs: [
            "autosleep: Writes `mem` to `/sys/power/autosleep` on screen-off",
            "wakeup_sources: Kernel drivers hold `__pm_stay_awake()`; 0 -> Suspend-to-RAM",
            "Deep Doze: Ignores app `PARTIAL_WAKE_LOCK`, blocks BG net, defers jobs",
            "Breakthroughs: High-priority FCM or throttled exact idle alarms (~9-15 min)"
          ],
          flow: ["Screen Off", "SystemSuspend (mem)", "wakeup_sources == 0", "Suspend-to-RAM", "Deep Doze Batching"],
          aospPaths: [
            "kernel/power/autosleep.c",
            "drivers/base/power/wakeup.c",
            "system/hardware/interfaces/suspend/",
            "frameworks/base/apex/jobscheduler/service/java/com/android/server/deviceidle/DeviceIdleController.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys power | grep -A 20 \"Wake Locks\"", note: "Inspect active app and framework PARTIAL_WAKE_LOCK holders" },
            { cmd: "adb shell dumpsys suspend_control_internal", note: "Audit kernel wakeup_sources and suspend abort stats for battery drain" },
            { cmd: "adb shell dumpsys deviceidle force-idle", note: "Force Deep Doze immediately to test push/WorkManager behavior (undo: unforce)" }
          ],
          terms: ["autosleep", "wakeup_sources", "SystemSuspend", "PARTIAL_WAKE_LOCK", "Deep Doze", "DeviceIdleController"],
          proTip: "If your phone drains overnight while `dumpsys power` shows zero app wakelocks, inspect `dumpsys suspend_control_internal`—rogue kernel IRQ storms (`NETLINK`, `alarmtimer`, modem wakeups) often abort `autosleep` silently."
        }
      ],
      bootSteps: [
        {
          id: "boot-rom",
          stepNum: 1,
          name: "Boot ROM (Primary Bootloader / PBL)",
          shortLabel: "1. Boot ROM",
          badge: "BOOT CHAIN · STEP 01",
          narrator: "Power hits the SoC — immutable mask ROM burned in silicon verifies hardware eFuses!",
          cloud: "ZAP! Hardwired inside silicon mask ROM so no malware, OTA, or factory reset can ever alter me! I wake up SRAM, read permanent **eFuse** public-key hashes, and cryptographically verify **XBL** before jumping!",
          internals: "The **Primary Bootloader (PBL / Boot ROM)** is the immutable Hardware Root of Trust etched into the SoC die. On cold reset, it initializes minimal on-chip SRAM and clocks, reads one-time-programmable **eFuses** (OEM Root of Trust public key hash, Secure Boot enable bit, and anti-rollback version counters), loads the Secondary Bootloader (`xbl`) from the UFS boot LUN into SRAM, and verifies its RSA/ECDSA signature before transferring execution.",
          specs: [
            "Storage: Immutable SoC mask ROM etched during silicon fabrication",
            "Root of Trust: Reads permanent OTP eFuses (OEM PK hash + Secure Boot)",
            "Memory: Runs purely in on-chip SRAM before external LPDDR5X is trained",
            "Handoff: Verifies XBL/SBL signature from UFS boot LUN"
          ],
          flow: ["Power-On Reset", "SoC Mask ROM", "Read OTP eFuses", "Verify XBL Signature", "Jump to SRAM XBL"],
          aospPaths: [
            "bootable/libbootloader/",
            "external/avb/",
            "/proc/cmdline"
          ],
          adbCommands: [
            { cmd: "adb shell getprop ro.boot.verifiedbootstate", note: "Check Verified Boot chain result (green = locked OEM, yellow = custom key, orange = unlocked)" },
            { cmd: "adb shell getprop ro.boot.flash.locked", note: "Verify whether the hardware bootloader lock state is 1 (locked) or 0 (unlocked)" }
          ],
          terms: ["Boot ROM (PBL)", "OTP eFuses", "Root of Trust", "On-Chip SRAM", "Verified Boot"],
          proTip: "Because eFuse keys are physically blown in silicon, a leaked OEM signing key cannot be deleted from shipped phones—vendors rely on blowing **anti-rollback eFuse** counters to revoke compromised bootloader binaries."
        },
        {
          id: "boot-xbl",
          stepNum: 2,
          name: "Secondary Bootloader (XBL / SBL, TF-A & EL2)",
          shortLabel: "2. XBL / TEE",
          badge: "BOOT CHAIN · STEP 02",
          narrator: "Trains LPDDR5X RAM, starts PMIC/UFS, and brings up ARM TF-A (EL3), TrustZone TEE & EL2!",
          cloud: "DRAM online! Running out of SRAM, I train high-speed **LPDDR5X** memory, bring up **PMIC** rails and **UFS**, initialize **TrustZone TEE (EL3/S-EL1)** and **pKVM (EL2)**, and verify the Android Bootloader (**ABL**)!",
          internals: "Vendor firmware (**XBL / SBL**, e.g. `xbl_a`/`xbl_b`) executes hardware bring-up before Android exists: it calibrates **LPDDR5X PHY** timings, initializes SPMI **PMIC** power rails and the **UFS 4.0** host controller, loads and verifies **ARM Trusted Firmware-A (TF-A at EL3)**, boots the **TrustZone Secure World OS (`tz_a/b` at S-EL1)**, sets up **ARM EL2** hypervisor context (`hyp_a/b`) for **pKVM**, and verifies the UEFI-based Android Bootloader (**ABL**).",
          specs: [
            "DRAM Bring-Up: Trains LPDDR5X PHY timings and multi-channel controllers",
            "Privilege Setup: Loads ARM TF-A (EL3), TrustZone TEE (S-EL1), EL2 hyp",
            "A/B Redundancy: Physical `xbl_a/b`, `tz_a/b`, and `hyp_a/b` flash slots",
            "Next Hop: Cryptographically verifies and hands off to UEFI ABL"
          ],
          flow: ["XBL in SRAM", "Train LPDDR5X & UFS", "Boot TF-A (EL3)", "Start TEE + EL2 Hyp", "Verify & Run ABL"],
          aospPaths: [
            "drivers/trusty/",
            "arch/arm64/kvm/hyp/nvhe/",
            "drivers/firmware/psci/"
          ],
          adbCommands: [
            { cmd: "adb shell getprop ro.boot.slot_suffix", note: "Show active A/B physical boot slot (_a or _b) selected by bootloader" },
            { cmd: "adb shell dmesg | grep -iE \"psci|trusty|kvm\"", note: "Inspect EL3 PSCI, TrustZone TEE, and EL2 pKVM initialization messages" }
          ],
          terms: ["XBL / SBL", "LPDDR5X Training", "ARM TF-A (EL3)", "TrustZone S-EL1", "EL2 pKVM", "A/B Slots"],
          proTip: "If an OTA corrupts the new A/B bootloader or kernel slot, the slot-retry counter trips during XBL/ABL boot and rolls back automatically to the untouched previous slot without user data loss."
        },
        {
          id: "boot-loader",
          stepNum: 3,
          name: "Android Bootloader (ABL, AVB 2.0 & Fastboot)",
          shortLabel: "3. ABL / AVB",
          badge: "BOOT CHAIN · STEP 03",
          narrator: "Verifies `vbmeta` + rollback index, seals Root of Trust into KeyMint, and loads GKI!",
          cloud: "Hold it! Using **`libavb`**, I verify **`vbmeta`** hashes and StrongBox rollback indexes on `boot.img`, `init_boot.img`, and `vendor_boot.img`, pass the Root of Trust to **KeyMint**, or enter **`fastboot`** if you hold Volume Down!",
          internals: "The **Android Bootloader (ABL)** runs **`libavb` (AVB 2.0)** to verify the signed **`vbmeta`** partition (and chained `vbmeta_system` / `vbmeta_vendor`), enforces **Rollback Protection** stored in RPMB/StrongBox so attackers cannot downgrade to vulnerable OS builds, and validates three split boot images: **`boot.img`** (v4 GKI kernel), **`init_boot.img`** (Android 13+ generic ramdisk), and **`vendor_boot.img`** (Device Tree DTB + first-stage vendor `.ko` modules). Crucially, ABL locks the **Verified Boot Root of Trust**, lock state, and OS/patch levels into the **KeyMint TA** before jumping to the kernel.",
          specs: [
            "AVB 2.0: `libavb` verifies `vbmeta` + chained system/vendor descriptors",
            "Split Boot v4: `boot.img` (GKI) + `init_boot.img` + `vendor_boot.img` (DTB/.ko)",
            "Anti-Rollback: Enforced against tamper-proof RPMB / StrongBox counters",
            "KeyMint Handoff: Locks Verified Boot state & patch levels into TEE/StrongBox"
          ],
          flow: ["ABL / Fastboot Check", "AVB 2.0 vbmeta Verify", "Rollback Protection", "KeyMint RoT Handoff", "Load GKI + Ramdisks"],
          aospPaths: [
            "external/avb/",
            "bootable/libbootloader/",
            "system/security/keystore2/"
          ],
          adbCommands: [
            { cmd: "adb shell cat /proc/bootconfig", note: "Inspect kernel bootconfig parameters passed from ABL/vendor_boot" },
            { cmd: "fastboot getvar all", note: "Query active slot, anti-rollback, and partition metadata in Fastboot mode" }
          ],
          terms: ["ABL", "AVB 2.0 / vbmeta", "init_boot.img", "Rollback Protection", "KeyMint RoT", "Fastboot"],
          proTip: "Unlocking the bootloader via `fastboot flashing unlock` wipes `/data` encryption keys and flips hardware KeyMint attestation to `orange`—permanently failing Play Integrity Strong Integrity and Widevine L1 DRM until relocked."
        },
        {
          id: "boot-kernel",
          stepNum: 4,
          name: "GKI Linux Kernel & EL2 pKVM Deprivileging",
          shortLabel: "4. GKI Kernel",
          badge: "BOOT CHAIN · STEP 04",
          narrator: "Deprivileges itself under EL2 pKVM, initializes 4KB/16KB MMU, EAS & Binder, and spawns PID 1!",
          cloud: "Engine roaring! At `start_kernel()`, I hand hypervisor isolation to **EL2 pKVM**, configure **4 KB or 16 KB page tables**, wake all **ARMv9** cores via PSCI, unpack `init_boot`+`vendor_boot`, and launch **`/init` (PID 1)**!",
          internals: "Execution enters `arch/arm64/kernel/head.S` -> `start_kernel()` (`init/main.c`). On pKVM devices, the kernel immediately **deprivileges itself** by installing the minimal audited **pKVM hypervisor at ARM EL2**. It initializes the **4 KB or 16 KB MMU**, SMP secondary cores via EL3 **PSCI**, **EAS + uclamp** scheduler, **`/dev/binder`**, **`dm-verity`**, **`fscrypt`**, parses the **DTB/DTBO**, unpacks the concatenated `vendor_boot` + `init_boot` initramfs, and spawns `kthreadd` (PID 2) plus userspace **`/init` (PID 1)**.",
          specs: [
            "Entry: `arch/arm64/kernel/head.S` -> `init/main.c:start_kernel()`",
            "pKVM Deprivilege: Installs EL2 Stage-2 hypervisor protecting pVMs from host",
            "Core Init: 4KB/16KB MMU, SMP/PSCI, EAS, Binder, dm-verity, fscrypt",
            "Userspace Launch: Unpacks split initramfs -> spawns PID 1 (`/init`)"
          ],
          flow: ["head.S -> start_kernel", "EL2 pKVM Deprivilege", "MMU + SMP + EAS + Binder", "Parse DTB & Initramfs", "Exec PID 1 (/init)"],
          aospPaths: [
            "arch/arm64/kernel/head.S",
            "init/main.c",
            "arch/arm64/kvm/hyp/nvhe/"
          ],
          adbCommands: [
            { cmd: "adb shell dmesg | head -n 60", note: "Read early GKI kernel boot log, MMU page size, and DTB setup" },
            { cmd: "adb shell uname -a", note: "Verify exact GKI build, architecture (aarch64), and LTS branch" }
          ],
          terms: ["start_kernel()", "pKVM Deprivilege", "PSCI SMP", "DTB / DTBO", "Initramfs", "PID 1 (/init)"],
          proTip: "A missing or KMI-mismatched UFS/storage `.ko` driver inside `vendor_boot.img` causes a fatal kernel panic before the dynamic `super` partition can even mount."
        },
        {
          id: "boot-init",
          stepNum: 5,
          name: "init Daemon (PID 1 · 3 Stages, snapuserd & apexd)",
          shortLabel: "5. init (PID 1)",
          badge: "BOOT CHAIN · STEP 05",
          narrator: "3-stage `exec` boot: Stage 1 mounts `super`/`dm-verity`, loads SELinux CIL, then runs `init.rc`!",
          cloud: "I'm **PID 1** — the site foreman! In **Stage 1** I load vendor `.ko` modules and mount `super` via `dm-verity` & `snapuserd`, then lock **SELinux Enforcing**, activate **APEX** modules, and launch `servicemanager`, `vold`, `SurfaceFlinger`, and **`zygote64`**!",
          internals: "`/init` executes across three `exec` transitions (`system/core/init/`): (1) **First Stage Init** loads first-stage vendor `.ko` modules, sets up **`dm-linear`** (`super`), **`dm-user`/`snapuserd`** (Virtual A/B COW snapshots), and **`dm-verity`**, mounts `/system`/`/vendor`, and `switch_root`s; (2) **SELinux Setup** compiles/loads split CIL policies into `/sys/fs/selinux/load` and switches to Enforcing MAC; (3) **Second Stage Init** starts **`property_service`** (lockless mmap `/dev/__properties__`), spawns **`ueventd`** (`/dev/*`), parses `init.rc` triggers (`early-init -> init -> late-init -> fs -> boot`), mounts FBE `/data`, activates Mainline **`.apex`/`.capex`** via **`apexd`**, and launches core daemons (`servicemanager`, `lmkd`, `vold`, `keystore2`, `surfaceflinger`, `zygote64`).",
          specs: [
            "Stage 1: Loads `.ko`, maps `super` (`dm-linear`), `snapuserd`, `dm-verity`",
            "SELinux Stage: Loads split Treble CIL policy -> enforces MAC before daemons",
            "Stage 2: `property_service` (mmap) + `ueventd` + `apexd` + `init.rc` triggers",
            "Core Daemons: `servicemanager`, `lmkd`, `vold`, `keystore2`, `surfaceflinger`"
          ],
          flow: ["Stage 1 (dm-verity/COW)", "Load SELinux CIL", "Stage 2 (init.rc + apexd)", "Mount FBE /data", "Spawn Core Daemons"],
          aospPaths: [
            "system/core/init/first_stage_init.cpp",
            "system/core/init/selinux.cpp",
            "system/core/init/init.cpp",
            "system/core/init/property_service.cpp"
          ],
          adbCommands: [
            { cmd: "adb shell getprop | grep ro.boottime.", note: "Measure exact millisecond boot timestamps for every init stage & daemon" },
            { cmd: "adb shell dmesg | grep \"init:\" | head -n 40", note: "Inspect init Stage 1, SELinux load, and init.rc service startup logs" }
          ],
          terms: ["First Stage Init", "dm-linear / super", "snapuserd", "property_service", "ueventd", "apexd"],
          proTip: "Every process on Android descends from PID 1 (`init`), and `ro.boottime.*` properties give you sub-millisecond timing to spot which daemon or `.capex` decompression slowed down boot."
        },
        {
          id: "boot-zygote",
          stepNum: 6,
          name: "Zygote & USAP Pool Initialization",
          shortLabel: "6. Zygote / USAP",
          badge: "BOOT CHAIN · STEP 06",
          narrator: "Boots ART, preloads `boot.art` & drawables for CoW sharing, forks `system_server` & USAPs!",
          cloud: "`app_process64 --zygote` online! I boot **ART**, preload thousands of framework classes into shared **Copy-on-Write** RAM, fork **`system_server`** as my very first child, and spin up a warm **USAP Pool** for instant app launches!",
          internals: "Launched by `init.zygote64.rc` via `app_process64 --zygote`, `ZygoteInit.main()` starts the ART VM, loads `boot.art` and `preloaded-classes` plus common framework resources/drawables, runs a pre-fork GC compaction so shared pages stay dense in the Immune Space, calls **`forkSystemServer()`** (UID 1000), opens `/dev/socket/zygote`, and pre-forks warm **USAP (Unspecialized App Process)** children listening on `/dev/socket/usap_pool_primary` so subsequent app launches skip fork overhead.",
          specs: [
            "Binary: `/system/bin/app_process64 --zygote` spawned by `init`",
            "Preload: Loads `preloaded-classes`, `boot.art`, ICU & drawables once",
            "First Child: `ZygoteInit.forkSystemServer()` spawns `system_server`",
            "Warm Pool: Pre-forks USAP children on `/dev/socket/usap_pool_primary`"
          ],
          flow: ["app_process64 --zygote", "Boot ART + Preload", "Pre-Fork GC Compact", "forkSystemServer()", "Open Socket + USAP"],
          aospPaths: [
            "frameworks/base/cmds/app_process/app_main.cpp",
            "frameworks/base/core/java/com/android/internal/os/ZygoteInit.java",
            "frameworks/base/core/java/com/android/internal/os/ZygoteServer.java",
            "frameworks/base/core/jni/com_android_internal_os_Zygote.cpp"
          ],
          adbCommands: [
            { cmd: "adb shell ps -ef | grep -E \"zygote|usap\"", note: "Inspect live zygote64, webview_zygote, and pre-forked USAP processes" },
            { cmd: "adb logcat -b events -d | grep boot_progress_preload", note: "Measure exact Zygote class and resource preloading duration" }
          ],
          terms: ["app_process64", "ZygoteInit", "preloaded-classes", "forkSystemServer", "USAP Pool", "Copy-on-Write"],
          proTip: "Zygote enforces a strict single-thread invariant before every `fork()` (`com_android_internal_os_Zygote.cpp`)—if any preloaded static initializer spawns a background thread, Zygote aborts boot to prevent deadlocked mutexes in every forked app."
        },
        {
          id: "boot-sysserver",
          stepNum: 7,
          name: "system_server (Bootstrap, Core & Other Tiers)",
          shortLabel: "7. sys_server",
          badge: "BOOT CHAIN · STEP 07",
          narrator: "Boots 70+ framework services in 3 ordered tiers through `PHASE_BOOT_COMPLETED` (1000)!",
          cloud: "City Hall is open! Forked from Zygote at UID `1000` (`oom_score_adj = -900`), I boot **ATMS, AMS, PMS, WMS, InputFlinger, Power, and Audio** across three ordered phases—watched every 30s by my **60s Watchdog**!",
          internals: "`SystemServer.main()` initializes its Main Looper, loads `libandroid_servers.so`, expands its Binder thread pool to **31 threads**, and starts services via `SystemServiceManager` in three tiers: **`startBootstrapServices()`** (ATMS, AMS, Power, Display, PMS, User), **`startCoreServices()`** (Battery, UsageStats, WebViewUpdate, Gpu), and **`startOtherServices()`** (WMS, InputManager, Audio, Notification, Connectivity, JobScheduler, DeviceIdle, AppOps, SystemUI). Services advance through boot phases **`PHASE_WAIT_FOR_DEFAULT_DISPLAY (100)` -> `PHASE_SYSTEM_SERVICES_READY (500)` -> `PHASE_THIRD_PARTY_APPS_CAN_START (600)` -> `PHASE_BOOT_COMPLETED (1000)`**, culminating in `AMS.systemReady()`. **`Watchdog.java`** checks locks/Loopers every 30s and kills `system_server` after 60s of deadlock.",
          specs: [
            "Identity: UID `1000`, `oom_score_adj = -900`, 31 Binder threads",
            "3 Startup Tiers: `Bootstrap` -> `Core` -> `Other` via `SystemServiceManager`",
            "Boot Phases: `100` (Display) -> `500` (Ready) -> `600` (3P Apps) -> `1000` (Done)",
            "Watchdog: 30s half-check / 60s deadlock kill triggers runtime soft-reboot"
          ],
          flow: ["SystemServer.main", "Bootstrap Services", "Core & Other Services", "Boot Phases 100..1000", "AMS.systemReady()"],
          aospPaths: [
            "frameworks/base/services/java/com/android/server/SystemServer.java",
            "frameworks/base/services/core/java/com/android/server/SystemServiceManager.java",
            "frameworks/base/services/core/java/com/android/server/Watchdog.java"
          ],
          adbCommands: [
            { cmd: "adb logcat -b events -d | grep boot_progress", note: "Trace exact millisecond timestamps from preload through AMS ready" },
            { cmd: "adb shell dumpsys -l | wc -l", note: "Count every active dumpable system service hosted in system_server" }
          ],
          terms: ["SystemServer", "Bootstrap/Core/Other", "SystemServiceManager", "Boot Phases", "Watchdog 60s", "AMS.systemReady"],
          proTip: "Any 60-second lock inversion on `mGlobalLock` (shared by ATMS and WMS) or a core `HandlerThread` triggers `WATCHDOG KILLING SYSTEM PROCESS`—causing a full runtime soft-reboot back to the boot animation."
        },
        {
          id: "boot-launcher",
          stepNum: 8,
          name: "Direct Boot (DE), Unlock (CE) & Home Launcher",
          shortLabel: "8. Home & FBE",
          badge: "BOOT CHAIN · STEP 08",
          narrator: "`FallbackHome` boots in Direct Boot (DE), then unlock decrypts CE keys for `Launcher3`!",
          cloud: "BOOT COMPLETE! Before you enter your PIN, **Direct Boot** runs `FallbackHome` behind the lockscreen using **DE** storage; once unlocked, `vold` decrypts **CE** storage, launches **Home**, and fires `BOOT_COMPLETED`!",
          internals: "At `AMS.systemReady()`, `ATMS.startHomeOnAllDisplays()` resolves `ACTION_MAIN` + `CATEGORY_HOME`. Because FBE **Credential Encrypted (CE)** storage is still locked on cold boot, Android launches `directBootAware` **`FallbackHome`** behind Keyguard, stops `BootAnimation`, sets `sys.boot_completed=1`, and broadcasts **`ACTION_LOCKED_BOOT_COMPLETED`** (only **DE** storage `/data/user_de/0` accessible—alarms, calls, IMEs). Once the user authenticates, **Gatekeeper/Weaver** derives the synthetic password, **`vold`** unlocks CE keys (`/data/user/0`), and `UserController` launches the real Launcher (`Launcher3`) while dispatching **`ACTION_USER_UNLOCKED`** and **`ACTION_BOOT_COMPLETED`**.",
          specs: [
            "Pre-Unlock (Direct Boot): `FallbackHome` + `ACTION_LOCKED_BOOT_COMPLETED` (DE)",
            "User Unlock: Gatekeeper/Weaver + `vold` unlocks CE `/data/user/0` keys",
            "Post-Unlock: `CATEGORY_HOME` (`Launcher3`) + `ACTION_USER_UNLOCKED` & `BOOT_COMPLETED`",
            "Android 14/15 Gate: Blocks starting `camera`/`mic`/`dataSync` FGS from `BOOT_COMPLETED`"
          ],
          flow: ["AMS.systemReady()", "Direct Boot (DE Only)", "PIN/Biometric Unlock", "vold Unlocks CE Keys", "Launcher3 + BOOT_COMPLETED"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/am/UserController.java",
            "frameworks/base/services/core/java/com/android/server/wm/RootWindowContainer.java",
            "system/vold/FsCrypt.cpp"
          ],
          adbCommands: [
            { cmd: "adb shell cmd package resolve-activity --brief -a android.intent.action.MAIN -c android.intent.category.HOME", note: "Show the currently registered Home Launcher component" },
            { cmd: "adb shell getprop sys.boot_completed && adb shell getprop dev.bootcomplete", note: "Verify that Android boot completed and Home UI is ready" }
          ],
          terms: ["Direct Boot (DE)", "Credential Encrypted (CE)", "FallbackHome", "CATEGORY_HOME", "ACTION_USER_UNLOCKED", "BOOT_COMPLETED"],
          proTip: "Android 14/15 blocks `BOOT_COMPLETED` receivers from launching `dataSync`, `camera`, `microphone`, `mediaPlayback`, or `mediaProjection` Foreground Services—schedule persistent post-boot work via `WorkManager` instead."
        }
      ]
    },
    {
      id: "layer-hw",
      layerIndex: 4,
      tierCode: "L1",
      shortName: "01. Silicon",
      title: "Deck 01: Physical Silicon Foundation",
      tag: "DECK 01 · BARE-METAL SILICON",
      z: -220,
      modules: [
        {
          id: "stack-hw-soc",
          name: "ARMv9 SoC, TrustZone, StrongBox & pKVM",
          shortLabel: "SoC & Security",
          badge: "DECK 01 · COMPUTE DIE",
          narrator: "Bare-metal ARMv9 DynamIQ cores, tile GPU, NPU, TrustZone TEE, StrongBox, and EL2 pKVM!",
          cloud: "Right at the foundation of the 5-deck tower sits bare-metal silicon! Every Kotlin loop, Skia draw call, and kernel syscall executes right here—guarded by **MTE**, **TrustZone**, **StrongBox**, and **EL2 pKVM**!",
          internals: "64-bit-only **ARMv9-A DynamIQ** clusters (Prime/Performance/Efficiency) share an L3 DSU cache and run hardware **PAC/BTI** + **MTE** memory tagging. Tile-based GPUs minimize DRAM bandwidth via on-chip tile buffers, NPUs accelerate INT8/FP16 inference, and **ARM TrustZone (EL3 / S-EL1)** + discrete **StrongBox** hardware (`IKeyMintDevice` + **RKP**) protect cryptographic roots of trust. At **ARM EL2**, **pKVM / AVF** enforces Stage-2 memory isolation for **Microdroid** confidential workloads.",
          specs: [
            "CPU: 64-bit ARMv9 DynamIQ + SVE2, PAC/BTI, 16-byte hardware MTE",
            "Security Rings: EL0 (Apps) -> EL1 (GKI) -> EL2 (pKVM) -> EL3 (TrustZone)",
            "Discrete Vault: Tamper-resistant StrongBox KeyMint + RKP attestation",
            "Co-Processors: Tile-based Vulkan 1.3 GPU + INT8 NPU + Multi-frame ISP"
          ],
          flow: ["EL0 App Code", "EL1 GKI Kernel", "EL2 pKVM Stage-2", "EL3 TrustZone / StrongBox", "ARMv9 / GPU / NPU"],
          aospPaths: [
            "arch/arm64/kvm/hyp/nvhe/",
            "packages/modules/Virtualization/",
            "system/security/keystore2/"
          ],
          adbCommands: [
            { cmd: "adb shell lscpu", note: "Inspect ARMv9 CPU topology, cluster counts, and architecture flags" },
            { cmd: "adb shell /apex/com.android.virt/bin/vm list", note: "List active EL2 pKVM / AVF Protected VMs (Microdroid)" }
          ],
          terms: ["ARMv9-A", "Tile GPU", "Hardware MTE", "TrustZone TEE", "StrongBox / RKP", "pKVM / AVF"],
          proTip: "Jump back to `Ch.01 Hardware 3D` and click the raised SoC chip on Slab 03 to inspect how this silicon die sits beneath PoP LPDDR5X on the motherboard."
        },
        {
          id: "stack-hw-mem",
          name: "LPDDR5X, 16 KB Pages, UFS 4.0 & FBE",
          shortLabel: "RAM & UFS 4.0",
          badge: "DECK 01 · MEMORY & FLASH",
          narrator: "9600 MT/s LPDDR5X + 16 KB MMU pages + 4.2 GB/s UFS 4.0 with inline FBE & Virtual A/B!",
          cloud: "Live apps sprint across my **LPDDR5X** RAM stretched by **zRAM (LZ4/ZSTD)**, while **UFS 4.0** locks `/system` under **dm-verity**, updates via **Virtual A/B COW**, and encrypts `/data` at wire speed with **FBE**!",
          internals: "Volatile **LPDDR5X** (~68-77 GB/s) pairs with **`zRAM` + `mmd`** (LZ4 -> ZSTD recompression) and Android 15/16 **16 KB page sizes** (4x larger TLB reach, mandatory `0x4000` ELF alignment). Persistent **UFS 4.0** (4.2 GB/s read, MCQ hardware queues) hosts **EROFS** dynamic partitions verified on every 4 KB read by **`dm-verity`**, updated seamlessly by **Virtual A/B** XOR-compressed COW snapshots (`dm-user` + `snapuserd`), and **F2FS** `/data` encrypted inline via UFS **ICE** (`fscrypt` AES-256-XTS split into **DE** and **CE** Direct Boot keys).",
          specs: [
            "LPDDR5X + zRAM: Up to 9600 MT/s + `mmd` LZ4 -> ZSTD background recompression",
            "16 KB Pages: 4x TLB reach; requires `0x4000` ELF & `zipalign -P 16`",
            "UFS 4.0 + Virtual A/B: 4.2 GB/s read + `snapuserd` XOR COW snapshots",
            "Inline Crypto (ICE): Zero-CPU-overhead FBE (DE boot + CE unlocked)"
          ],
          flow: ["LPDDR5X (16KB MMU)", "zRAM / mmd", "UFS 4.0 MCQ + ICE", "dm-verity + snapuserd", "EROFS & F2FS (DE/CE)"],
          aospPaths: [
            "system/memory/mmd/",
            "system/core/fs_mgr/libsnapshot/snapuserd/",
            "drivers/md/dm-verity-target.c",
            "fs/crypto/"
          ],
          adbCommands: [
            { cmd: "adb shell getconf PAGE_SIZE && adb shell snapshotctl status", note: "Check kernel page size (4096 vs 16384) and Virtual A/B snapshot state" },
            { cmd: "adb shell cat /proc/mounts | grep -E \"erofs|f2fs|dm-\"", note: "Inspect mounted EROFS, F2FS, and device-mapper integrity partitions" }
          ],
          terms: ["LPDDR5X", "16 KB Pages", "zRAM / mmd", "UFS 4.0 MCQ", "Virtual A/B COW", "FBE (DE/CE)"],
          proTip: "On 16 KB Android 15/16 devices, one leaked 16-byte native allocation can pin an entire 16 KB page in RSS—audit native memory carefully and use `zipalign -c -P 16 4` in CI."
        },
        {
          id: "stack-hw-io",
          name: "LTPO OLED, SPI Touch, GPIO Keys & Smart Amp",
          shortLabel: "Display, Touch & I/O",
          badge: "DECK 01 · HUMAN I/O",
          narrator: "MIPI DSI-2 1-120Hz LTPO pixels, 240Hz SPI touch IRQs, debounced GPIO keys & ASoC DAC!",
          cloud: "Every finger swipe, side-button click, booming speaker chord, and 120Hz OLED frame enters and exits the Android tower right here across **MIPI DSI-2**, **SPI**, **GPIO**, and **ASoC** hardware lines!",
          internals: "Physical human I/O links silicon to Linux via deterministic buses: **MIPI DSI-2** Command Mode + hardware **TE** pin drives 1-120Hz **LTPO AMOLED** panels; a 120-480Hz **SPI/I2C** capacitive Touch IC fires edge-triggered IRQs into `evdev`; PMIC **GPIO** pins debounce mechanical Volume/Power clicks (`gpio-keys`); USB-C CC pins negotiate **USB-PD 3.1/PPS** and **FunctionFS** ADB; and **ASoC / Smart Amp DACs** drive low-latency (<20 ms) AAudio output.",
          specs: [
            "Display: MIPI DSI-2 Command Mode + TE pin -> 1-120Hz LTPO OLED",
            "Touch: 120-480Hz SPI/I2C Touch IC IRQ -> Linux `evdev`",
            "Controls: PMIC-GPIO debounced side keys + USB-PD PPS / `ffs.adb`",
            "Audio: ASoC DSP -> Smart Amp DAC (<20ms AAudio MMAP path)"
          ],
          flow: ["Finger / Key / Audio", "SPI / GPIO / I2S", "Kernel IRQ / DMA", "evdev / DRM / ASoC", "OLED & Speaker Output"],
          aospPaths: [
            "drivers/gpu/drm/drm_mipi_dsi.c",
            "drivers/input/touchscreen/",
            "drivers/input/keyboard/gpio_keys.c",
            "sound/soc/"
          ],
          adbCommands: [
            { cmd: "adb shell getevent -lt /dev/input/event*", note: "Watch live raw kernel touchscreen and GPIO button input events" },
            { cmd: "adb shell dumpsys media.audio_flinger | head -n 50", note: "Inspect active ASoC/TinyALSA audio output tracks and latency" }
          ],
          terms: ["MIPI DSI-2", "LTPO OLED", "SPI Touch IRQ", "PMIC-GPIO", "USB-PD PPS", "ASoC Smart Amp"],
          proTip: "Every hardware input starts as a physical voltage edge or IRQ here on Deck 01 before climbing through Deck 02 Kernel drivers, Deck 03 HALs, Deck 04 `system_server`, and finally your Deck 05 App callbacks!"
        },
        {
          id: "stack-hw-comms",
          name: "CMOS Optics, CHRE Sensor Hub & 5G Baseband",
          shortLabel: "Optics, CHRE & 5G",
          badge: "DECK 01 · OPTICS & RADIOS",
          narrator: "MIPI CSI-2 >20 Gbps cameras, microwatt CHRE nanoapps, IOMMU 5G modem & Qi2/NFC!",
          cloud: "Photons, footsteps, 5G radio waves, and tap-to-pay pulses strike specialized silicon here—processed by the **ISP**, **CHRE Sensor Hub**, and **IOMMU-walled 5G Baseband** before climbing upward!",
          internals: "Multi-camera CMOS arrays stream >20 Gbps RAW Bayer frames over **MIPI CSI-2** directly into ISP **DMA-BUF** pipelines. The always-on **Sensor Hub** runs sandboxed **CHRE** C/C++ nanoapps and hardware FIFO batching over **I3C/SPI** while the main AP sleeps. The **5G NR / Wi-Fi 7 / BLE** baseband executes its own RTOS behind an **IOMMU/SMMU** over **PCIe/IPA**, while **Qi2** wireless power and **13.56 MHz NFC + eSE** complete rear induction.",
          specs: [
            "Camera: >20 Gbps MIPI CSI-2 RAW Bayer -> ISP + NPU DMA-BUF",
            "Sensing: Sub-mW CHRE MCU + hardware FIFO over I3C/SPI",
            "Cellular: IOMMU-isolated 5G NR Baseband RTOS + hardware IPA offload",
            "Contactless: Qi2 MPP 15W + 13.56 MHz NFC NCI -> HCE / Off-Host eSE"
          ],
          flow: ["CMOS / IMU / 5G RF", "CSI-2 / I3C / PCIe", "ISP / CHRE / IPA", "AIDL HALs (L3)", "Framework & App"],
          aospPaths: [
            "system/chre/",
            "hardware/interfaces/camera/provider/aidl/",
            "hardware/interfaces/radio/aidl/",
            "packages/modules/Nfc/"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys contexthub", note: "Inspect CHRE always-on nanoapps and wakeup counters" },
            { cmd: "adb shell dumpsys media.camera | head -n 45", note: "Check physical MIPI CSI-2 camera sensors and active streams" }
          ],
          terms: ["MIPI CSI-2", "SoC ISP", "CHRE Nanoapps", "IOMMU Baseband", "IPA Offload", "NFC eSE"],
          proTip: "Modern smartphones offload continuous work (5G paging, step detection, multi-frame HDR, NFC transit taps) to dedicated Deck 01 co-processors so the main ARMv9 CPU stays asleep as long as possible."
        }
      ]
    }
  ],

  /* ========================================================================
     CH.03: FIVE FULL-STACK SIGNAL TRACES ACROSS ALL 5 ARCHITECTURE DECKS
     ======================================================================== */
  traces: [
    {
      id: "tap-app",
      title: "Cold App Launch",
      budget: "Target TTID < 500ms (Play Vitals excessive cold start >= 5s)",
      summary: "Trace one finger tap from Deck 01 capacitive glass through InputFlinger, ATMS Starting Window, Zygote/USAP CoW fork, ART Startup/Baseline Profiles, and first OLED frame (TTID/TTFD)!",
      adbCmd: "adb shell am start-activity -W -S <package>/<activity>",
      steps: [
        {
          deckId: "layer-hw",
          moduleId: "stack-hw-io",
          layerName: "Deck 01 -> 02: Touch & evdev",
          actor: "Capacitive Touch IC -> evdev",
          sfx: "TAP!",
          cloudText: "1. Your fingertip alters the mutual-capacitance grid on the OLED glass! The Touch IC asserts a GPIO IRQ over SPI/I2C and the Linux touch driver stamps `EV_ABS` (`ABS_MT_POSITION_X/Y`) + `EV_SYN` into `/dev/input/eventX`.",
          techNote: "240-480Hz Touch IC -> SPI IRQ -> Type-B multi-touch protocol frames in kernel `evdev`.",
          aospPath: "drivers/input/evdev.c"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-wms",
          layerName: "Deck 04: InputFlinger",
          actor: "EventHub -> InputDispatcher",
          sfx: "ROUTE!",
          cloudText: "2. `EventHub` wakes from `epoll_wait()`, `TouchInputMapper` cooks screen coordinates, and `InputDispatcher` matches Launcher's `WindowInfoHandle`—writing `MotionEvent` over the `AF_UNIX` `InputChannel` socketpair!",
          techNote: "App `ViewRootImpl` receives `ACTION_DOWN`/`ACTION_UP` and writes `FINISHED` ACK within 5s ANR window.",
          aospPath: "frameworks/native/services/inputflinger/dispatcher/InputDispatcher.cpp"
        },
        {
          deckId: "layer-apps",
          moduleId: "app-components",
          layerName: "Deck 05 -> 04: Launcher -> ATMS",
          actor: "ActivityStarter & SplashScreen",
          sfx: "LAUNCH!",
          cloudText: "3. Launcher fires `ACTION_MAIN`/`CATEGORY_LAUNCHER` over Binder to **ATMS**. `ActivityStarter` resolves the component via PMS `ComputerEngine`, builds a `Task` + `ActivityRecord`, and shows a **SplashScreen Starting Window** in <20ms!",
          techNote: "Instant Starting Window in WM Shell hides cold process creation latency on the very next VSync.",
          aospPath: "frameworks/base/services/core/java/com/android/server/wm/ActivityTaskManagerService.java"
        },
        {
          deckId: "layer-hal",
          moduleId: "art-zygote",
          layerName: "Deck 03 -> 02: Zygote / USAP Fork",
          actor: "ProcessList -> USAP / zygote64",
          sfx: "FORK!",
          cloudText: "4. No live `ProcessRecord`! AMS pings `/dev/socket/usap_pool_primary` (claiming a pre-forked **USAP** clone) or `/dev/socket/zygote` (`fork()` via Copy-on-Write), then locks the child into UID `u0_a*`, SELinux MCS, `seccomp-bpf`, and `top-app`!",
          techNote: "USAP pool skips app-independent fork overhead; `fd_utils.cpp` sanitizes inherited descriptors.",
          aospPath: "frameworks/base/core/jni/com_android_internal_os_Zygote.cpp"
        },
        {
          deckId: "layer-hal",
          moduleId: "art-runtime",
          layerName: "Deck 03 -> 05: ART & BindApp",
          actor: "ActivityThread & ART Profiles",
          sfx: "LOAD!",
          cloudText: "5. Child enters `ActivityThread.main()`, binds to AMS, maps `.odex`/`.vdex`/`.art` from **Baseline Profiles** and R8 **Startup Profile** primary `classes.dex`, runs EVERY `<provider>` `onCreate()`, and executes `Application.onCreate()`!",
          techNote: "Startup + Baseline Profiles cut cold-launch code execution time by ~30% and slash flash page faults.",
          aospPath: "frameworks/base/core/java/android/app/ActivityThread.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-views",
          layerName: "Deck 04 -> 05: UI Inflation",
          actor: "Activity -> ViewRootImpl / Compose",
          sfx: "BUILD!",
          cloudText: "6. `performLaunchActivity()` runs `onCreate()` (View inflation or Compose initial Composition), `onStart()`, and `onResume()`. `WindowManagerImpl.addView()` creates `ViewRootImpl`, a new `InputChannel`, `SurfaceControl`, and `BLASTBufferQueue`!",
          techNote: "`IWindowSession.relayout()` allocates surface geometry atomically synchronized with WMS.",
          aospPath: "frameworks/base/core/java/android/view/ViewRootImpl.java"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-surfaceflinger",
          layerName: "Deck 03 -> 01: First Frame (TTID)",
          actor: "RenderThread -> SF -> HWC3 -> OLED",
          sfx: "GLOW!",
          cloudText: "7. On `VSync-app`, `Choreographer` records `RenderNode`s -> `RenderThread` rasterizes via Skia Vulkan -> `BLASTBufferQueue` submits buffer + fence -> SurfaceFlinger dismisses SplashScreen and HWC3 scans out to OLED! WMS logs **TTID** (`Displayed +XXXms`)!",
          techNote: "Call `Activity.reportFullyDrawn()` (or Compose `ReportDrawnWhen`) once async data arrives to log **TTFD**.",
          aospPath: "frameworks/native/services/surfaceflinger/SurfaceFlinger.cpp"
        }
      ]
    },
    {
      id: "ui-frame",
      title: "120Hz UI Frame",
      budget: "Hard Real-Time Budget: 8.33ms per frame at 120Hz (16.67ms at 60Hz)",
      summary: "Race against an 8.33ms clock from hardware VSync and Main Looper SyncBarrier through Compose/View RenderNodes, RenderThread Skia Vulkan, BLASTBufferQueue, SurfaceFlinger, HWC3, and LTPO OLED scanout!",
      adbCmd: "adb shell dumpsys SurfaceFlinger --frametimeline",
      steps: [
        {
          deckId: "layer-hw",
          moduleId: "stack-hw-io",
          layerName: "Deck 01 -> 03: HW VSync & PLL",
          actor: "HWC3 -> VSyncPredictor -> BitTube",
          sfx: "VSYNC!",
          cloudText: "1. The 120Hz LTPO display ticks every **8.33ms**! SurfaceFlinger's **`VSyncPredictor`** software PLL models the cadence (turning HW VSync off to save power) and fires phase-offset **`vsync-app`** + a **`FrameTimeline` `vsyncId`** over `BitTube`!",
          techNote: "Dynamic `WorkDuration` & `ReadyDuration` offsets align app work with SurfaceFlinger deadlines.",
          aospPath: "frameworks/native/services/surfaceflinger/Scheduler/VSyncPredictor.cpp"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-looper",
          layerName: "Deck 04: Looper & SyncBarrier",
          actor: "MessageQueue -> Choreographer",
          sfx: "SYNC!",
          cloudText: "2. `epoll_wait()` wakes the Main Thread immediately! Because `scheduleTraversals()` posted a **`SyncBarrier`** (`msg.target == null`), the async `MSG_DO_FRAME` leaps ahead of normal messages and runs `INPUT -> ANIMATION -> INSETS -> TRAVERSAL`!",
          techNote: "Resamples 240-480Hz batched touches to `vsyncTime - 5ms` during `CALLBACK_INPUT` to eliminate beat jitter.",
          aospPath: "frameworks/base/core/java/android/view/Choreographer.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-views",
          layerName: "Deck 04 -> 05: Compose / View Tree",
          actor: "Recomposer / ViewRootImpl -> RenderNode",
          sfx: "DRAW!",
          cloudText: "3. Compose runs dirty **Slot Table** Composition (Strong Skipping skips unchanged subtrees) -> single-pass Layout -> Draw (or Views run `measure/layout/draw`), recording Skia vector commands into lightweight **`RenderNode`** DisplayLists!",
          techNote: "Animated `Modifier.graphicsLayer {}` updates skip Composition and Layout completely.",
          aospPath: "androidx/compose/runtime/Recomposer.kt"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-native",
          layerName: "Deck 03: RenderThread & Skia GPU",
          actor: "ThreadedRenderer -> Skia Vulkan",
          sfx: "GPU!",
          cloudText: "4. `ThreadedRenderer.draw()` briefly syncs `RenderNode` state (<0.5ms) so the UI thread returns immediately while native **`RenderThread`** drives **Skia (Ganesh/Graphite)** over **Vulkan 1.3** into a Gralloc DMA-BUF `GraphicBuffer`!",
          techNote: "GPU executes asynchronously; Vulkan returns an explicit **Acquire Sync Fence FD** immediately.",
          aospPath: "frameworks/base/libs/hwui/renderthread/RenderThread.cpp"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-surfaceflinger",
          layerName: "Deck 03: BLASTBufferQueue",
          actor: "Client-Side BBQ -> SurfaceControl Tx",
          sfx: "QUEUE!",
          cloudText: "5. `RenderThread` calls `queueBuffer()` on the app-side triple-buffered **`BLASTBufferQueue`**, bundling the DMA-BUF handle + **Acquire Fence** + damage rect + `vsyncId` into ONE atomic `SurfaceControl.Transaction` over Binder!",
          techNote: "Triple buffering absorbs single-frame jitter at the cost of +1 frame latency (`BufferStuffing` if chronic).",
          aospPath: "frameworks/native/libs/gui/BLASTBufferQueue.cpp"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-surfaceflinger",
          layerName: "Deck 03: SurfaceFlinger & HWC3",
          actor: "SF commit/composite -> IComposerClient",
          sfx: "BLEND!",
          cloudText: "6. On `vsync-sf`, **SurfaceFlinger** runs `commit()` (`LayerSnapshot`s) and `composite()` against **HWC3 AIDL**! HWC3 assigns zero-copy **`DEVICE`** DPU overlay planes (or `CLIENT` `RenderEngine` GPU fallback) and hands back a Present Fence!",
          techNote: "`FrameTimeline` compares Expected vs Actual Present Fence timestamps to classify exact `JankType`.",
          aospPath: "hardware/interfaces/graphics/composer3/aidl/android/hardware/graphics/composer3/"
        },
        {
          deckId: "layer-kernel",
          moduleId: "kern-drivers",
          layerName: "Deck 02 -> 01: DRM/KMS & OLED",
          actor: "drmModeAtomicCommit -> MIPI DSI-2",
          sfx: "SCAN!",
          cloudText: "7. HWC3 commits the atomic frame via Linux **`drmModeAtomicCommit`** on `/dev/dri/card0`. Hardware waits in silicon on the Acquire Fence, then blasts fresh pixels over **MIPI DSI-2** straight onto the 120Hz LTPO OLED!",
          techNote: "Zero CPU pixel copies from Skia Vulkan render target to DPU scanout thanks to DMA-BUF + Sync Fences.",
          aospPath: "drivers/gpu/drm/drm_atomic_uapi.c"
        }
      ]
    },
    {
      id: "take-photo",
      title: "Snap a Photo",
      budget: "Zero-Shutter-Lag burst < 100ms; multi-frame HDR merge ~200-400ms",
      summary: "Follow a shutter tap from sandboxed CameraX/Camera2 down through CameraService + AppOps privacy dot, Camera AIDL HAL, V4L2 zero-copy DMA-BUF, MIPI CSI-2 ISP HDR, HW JPEG/HEIF encode, and MediaStore UFS 4.0!",
      adbCmd: "adb shell dumpsys media.camera",
      steps: [
        {
          deckId: "layer-apps",
          moduleId: "app-sandbox",
          layerName: "Deck 05: Camera App",
          actor: "CameraX / Camera2 Session",
          sfx: "SNAP!",
          cloudText: "1. Shutter pressed! Your sandboxed `untrusted_app` calls `ImageCapture.takePicture()` -> `CameraCaptureSession.capture()` (`TEMPLATE_STILL_CAPTURE`) targeting an `ImageReader` `Surface`—zero direct sensor hardware access!",
          techNote: "Requests `JPEG`/`YUV_420_888` output surfaces backed by Gralloc DMA-BUF handles.",
          aospPath: "frameworks/base/core/java/android/hardware/camera2/CameraCaptureSession.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-pms",
          layerName: "Deck 04 -> 03: CameraService & AppOps",
          actor: "cameraserver + AppOpsService",
          sfx: "GUARD!",
          cloudText: "2. Over Binder IPC, `cameraserver` checks runtime `CAMERA` permission and notes `OP_CAMERA` in **`AppOpsService`**—lighting the green privacy indicator in the status bar and recording the access in **Privacy Dashboard**!",
          techNote: "Foreground/AppOps policy enforces background camera denial unless authorized.",
          aospPath: "frameworks/av/services/camera/libcameraservice/CameraService.cpp"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-treble",
          layerName: "Deck 03: Camera AIDL HAL",
          actor: "Camera3Device -> ICameraDeviceSession",
          sfx: "AIDL!",
          cloudText: "3. `Camera3Device` invokes Stable AIDL **`ICameraDeviceSession.processCaptureRequest()`**, translating Android's capture metadata via Fast Message Queue (FMQ) into vendor lens VCM focus, OIS, ISO, and exposure tuning!",
          techNote: "Binderized vendor Camera HAL runs in its own SELinux sandbox isolated from framework.",
          aospPath: "hardware/interfaces/camera/device/aidl/android/hardware/camera/device/ICameraDeviceSession.aidl"
        },
        {
          deckId: "layer-kernel",
          moduleId: "kern-drivers",
          layerName: "Deck 02: Kernel V4L2 & DMA-BUF",
          actor: "V4L2 Drivers + DMA-BUF Heaps",
          sfx: "DMA!",
          cloudText: "4. The vendor HAL issues **`VIDIOC_QBUF`/`VIDIOC_DQBUF`** ioctls to Linux **V4L2**, handing zero-copy **DMA-BUF** file descriptors directly to the CSI receiver and ISP DMA engines—no CPU memory copies!",
          techNote: "IOMMU maps DMA-BUF scatter-gather pages directly for ISP hardware access.",
          aospPath: "drivers/media/v4l2-core/videobuf2-core.c"
        },
        {
          deckId: "layer-hw",
          moduleId: "stack-hw-comms",
          layerName: "Deck 01: CMOS + ISP + NPU",
          actor: "MIPI CSI-2 -> SoC ISP HDR",
          sfx: "HDR!",
          cloudText: "5. Photons strike the 50 MP CMOS sensor! RAW Bayer bursts race over >20 Gbps **MIPI CSI-2** lanes into the SoC **ISP + NPU** to demosaic, align multi-frame HDR frames, denoise, and tone-map into a crisp YUV DMA-BUF!",
          techNote: "CCI I2C bus synchronizes lens VCM focus, optical stabilization (OIS), and flash timing.",
          aospPath: "drivers/dma-buf/dma-heap.c"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-native",
          layerName: "Deck 03 -> 04: HW Encode & Callback",
          actor: "HW JPEG/Ultra HDR -> ImageReader",
          sfx: "ENCODE!",
          cloudText: "6. A dedicated hardware encoder compresses the YUV frame + EXIF + **Ultra HDR** gain map into JPEG/HEIF, signals its release fence, and notifies `ICameraDeviceCallback.processCaptureResult()` -> `ImageReader.OnImageAvailableListener`!",
          techNote: "Hardware JPEG/HEIC encoding finishes in milliseconds without stalling ARMv9 CPU cores.",
          aospPath: "frameworks/av/media/codec2/"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-ipc",
          layerName: "Deck 04 -> 01: MediaStore -> UFS 4.0",
          actor: "MediaProvider FUSE -> F2FS + ICE",
          sfx: "SAVE!",
          cloudText: "7. Your app inserts an `IS_PENDING=1` row into **`MediaStore.Images.Media`** (Mainline `MediaProvider` FUSE APEX, zero storage permissions needed!), streams bytes into the FD, flips `IS_PENDING=0`, and **F2FS + inline FBE** commits to **UFS 4.0**!",
          techNote: "Atomic `IS_PENDING` flag hides half-written images from Gallery/Photo Picker until flush completes.",
          aospPath: "packages/providers/MediaProvider/"
        }
      ]
    },
    {
      id: "volume-up",
      title: "Press Volume Up",
      budget: "Audio gain update < 5ms; visual slider overlay within 1-2 VSyncs (< 20ms)",
      summary: "Follow a physical Volume Up button press from Deck 01 PMIC-GPIO through `gpio-keys`, `PhoneWindowManager`, and `AudioService`'s dual fan-out to both the ASoC Speaker DAC and SystemUI's volume overlay!",
      adbCmd: "adb shell dumpsys audio && adb shell dumpsys media.audio_flinger",
      steps: [
        {
          deckId: "layer-hw",
          moduleId: "stack-hw-io",
          layerName: "Deck 01: Side Key GPIO",
          actor: "Dome Switch -> PMIC GPIO IRQ",
          sfx: "CLICK!",
          cloudText: "1. Click! Pressing the metal Volume Up button closes a tactile dome switch that pulls a **PMIC/SoC GPIO** interrupt line low—immediately firing a hardware IRQ into the ARM GIC interrupt controller!",
          techNote: "Hardware pull-up resistor detects edge transition even while CPU cores are in idle sleep.",
          aospPath: "drivers/pinctrl/"
        },
        {
          deckId: "layer-kernel",
          moduleId: "kern-drivers",
          layerName: "Deck 02: Kernel gpio-keys",
          actor: "gpio-keys Debounce -> /dev/input",
          sfx: "DEBOUNCE!",
          cloudText: "2. The Linux **`gpio-keys`** driver filters out mechanical metal bounce (~15-20ms debounce window) and writes a clean `EV_KEY` **`KEY_VOLUMEUP (115)`** event packet into `/dev/input/eventY`!",
          techNote: "Debouncing prevents a single physical press from registering as five accidental volume jumps.",
          aospPath: "drivers/input/keyboard/gpio_keys.c"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-wms",
          layerName: "Deck 04: InputFlinger & Policy",
          actor: "InputDispatcher -> PhoneWindowManager",
          sfx: "ROUTE!",
          cloudText: "3. `EventHub` -> `InputReader` translates Linux code `115` into Android **`KEYCODE_VOLUME_UP (24)`**. `InputDispatcher` calls **`PhoneWindowManager.interceptKeyBeforeQueueing()`**, routing system volume keys to `AudioService`!",
          techNote: "Foreground apps can override volume keys only if focused and actively handling `onKeyDown`.",
          aospPath: "frameworks/base/services/core/java/com/android/server/policy/PhoneWindowManager.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-ams",
          layerName: "Deck 04: AudioService Fan-Out",
          actor: "AudioService.adjustSuggestedStreamVolume",
          sfx: "BOOST!",
          cloudText: "4. Inside `system_server`, **`AudioService`** checks which stream is active (`STREAM_MUSIC`, `STREAM_VOICE_CALL`, or `STREAM_RING`), computes the logarithmic dB gain curve step, and fans out along **TWO parallel paths**!",
          techNote: "Enforces safe-hearing limits, DND rules, and Bluetooth AVRCP absolute volume routing.",
          aospPath: "frameworks/base/services/core/java/com/android/server/audio/AudioService.java"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-treble",
          layerName: "Deck 03 -> 01: Audio Path -> DAC",
          actor: "AudioFlinger -> Audio AIDL HAL -> ASoC",
          sfx: "AMP!",
          cloudText: "5. **Path A (Audio, <5ms):** `AudioPolicyService` -> **`AudioFlinger`** -> **Audio AIDL HAL** (`IModule`/`IStreamOut.setVolume()`) -> `TinyALSA` `/dev/snd/controlC0` -> Linux **ALSA/ASoC** raises the Smart Amp DAC gain instantly!",
          techNote: "Real-time audio threads and DSP volume ramping prevent audible pops or buffer underruns.",
          aospPath: "hardware/interfaces/audio/aidl/android/hardware/audio/core/IModule.aidl"
        },
        {
          deckId: "layer-apps",
          moduleId: "app-components",
          layerName: "Deck 05 -> 03: Visual Overlay",
          actor: "SystemUI VolumeDialogImpl -> SF",
          sfx: "POP!",
          cloudText: "6. **Path B (Visual):** Simultaneously, `AudioService` pings `IVolumeController` in **`com.android.systemui`**. `VolumeDialogImpl` renders a high-Z-order `TYPE_VOLUME_OVERLAY` window that WMS + SurfaceFlinger + HWC3 composite smoothly onto OLED!",
          techNote: "SystemUI draws in its own persistent process so volume HUD works even if the foreground app hangs.",
          aospPath: "frameworks/base/packages/SystemUI/src/com/android/systemui/volume/VolumeDialogImpl.java"
        }
      ]
    },
    {
      id: "push-doze",
      title: "Push in Doze",
      budget: "Temporary Doze Allowlist ~10s (`REASON_PUSH_MESSAGING`); immediate re-suspend after release",
      summary: "Watch a high-priority FCM push punch through Deep Doze from a 5G NR paging IRQ through kernel `wakeup_sources`, GMS decrypt, `DeviceIdleController` temp allowlist, `BroadcastQueueModernImpl` thaw, `NotificationManagerService`, and SystemUI AOD!",
      adbCmd: "adb shell dumpsys deviceidle && adb shell dumpsys power",
      steps: [
        {
          deckId: "layer-hw",
          moduleId: "stack-hw-comms",
          layerName: "Deck 01: 5G Baseband Paging",
          actor: "5G NR Modem -> PCIe/MHI/IPA IRQ",
          sfx: "PING!",
          cloudText: "1. While the ARMv9 AP sleeps in **Deep Doze** (Suspend-to-RAM), the isolated **5G NR Baseband** wakes on its DRX paging cycle, receives a high-priority FCM packet on TCP port `5228`, and asserts a **PCIe/MHI/IPA** hardware wakeup IRQ!",
          techNote: "Modem RTOS keeps the cellular heartbeat alive at milliwatts while main AP rails stay collapsed.",
          aospPath: "drivers/net/wwan/"
        },
        {
          deckId: "layer-kernel",
          moduleId: "kern-power",
          layerName: "Deck 02: Kernel Wakeup Source",
          actor: "__pm_stay_awake() -> TCP epoll",
          sfx: "WAKE!",
          cloudText: "2. The AP resumes from Suspend-to-RAM! The modem/IPA driver calls **`__pm_stay_awake()`** to grab a kernel **`wakeup_source`**, halting `autosleep` while the Linux TCP stack wakes the blocked FCM socket's `epoll_wait()`!",
          techNote: "Hardware IRQ -> `wakeup_source` count > 0 prevents immediate re-entry into `/sys/power/autosleep`.",
          aospPath: "drivers/base/power/wakeup.c"
        },
        {
          deckId: "layer-apps",
          moduleId: "app-sandbox",
          layerName: "Deck 05: GMS / FCM Receiver",
          actor: "com.google.android.gms (Exempt)",
          sfx: "DECRYPT!",
          cloudText: "3. Power-exempt persistent **`com.google.android.gms`** decrypts the high-priority FCM payload, verifies the target package's **App Standby Bucket** quota (downgrading abusive senders to normal priority), and requests wakeup!",
          techNote: "Normal-priority FCM messages are deferred until the next Deep Doze maintenance window.",
          aospPath: "frameworks/base/apex/jobscheduler/service/java/com/android/server/usage/AppStandbyController.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-ams",
          layerName: "Deck 04: DeviceIdle Temp Allowlist",
          actor: "DeviceIdleController + SystemSuspend",
          sfx: "ALLOW!",
          cloudText: "4. **`DeviceIdleController.addPowerSaveTempWhitelistApp()`** grants the target UID a **~10-second temporary allowlist** (`REASON_PUSH_MESSAGING`), punches a hole in the eBPF network firewall, and grabs a **`PARTIAL_WAKE_LOCK`** via `SystemSuspend`!",
          techNote: "Without this allowlist, Deep Doze ignores app wakelocks and drops all background sockets in eBPF.",
          aospPath: "frameworks/base/apex/jobscheduler/service/java/com/android/server/deviceidle/DeviceIdleController.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-ipc",
          layerName: "Deck 04 -> 05: Thaw & Broadcast",
          actor: "BroadcastQueueModernImpl -> Target App",
          sfx: "THAW!",
          cloudText: "5. **`BroadcastQueueModernImpl`** unfreezes the cached target app (or spawns it via Zygote/USAP at `oom_score_adj=RECEIVER`) and delivers `FirebaseMessagingService.onMessageReceived()`—temporarily allowing network fetch and an FGS exemption!",
          techNote: "Android 14/15 `CachedAppOptimizer` clears `cgroup.freeze` and `BINDER_FREEZE` cleanly before delivery.",
          aospPath: "frameworks/base/services/core/java/com/android/server/am/BroadcastQueueModernImpl.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "fw-pms",
          layerName: "Deck 04: NotificationManagerService",
          actor: "NotificationManager.notify() -> NMS",
          sfx: "NOTIFY!",
          cloudText: "6. Your app calls `NotificationManager.notify()`. **`NotificationManagerService`** verifies Android 13+ **`POST_NOTIFICATIONS`** runtime permission, channel importance, DND filters, and triggers chime + haptic motor feedback!",
          techNote: "Silently drops notifications if user revoked `POST_NOTIFICATIONS` or muted the channel.",
          aospPath: "frameworks/base/services/core/java/com/android/server/notification/NotificationManagerService.java"
        },
        {
          deckId: "layer-hal",
          moduleId: "hal-surfaceflinger",
          layerName: "Deck 03 -> 01: SystemUI AOD & Re-Sleep",
          actor: "SystemUI -> SF/HWC3 -> LTPO 1Hz AOD",
          sfx: "ALERT!",
          cloudText: "7. **`com.android.systemui`** draws the Lockscreen / Heads-Up / Always-On Display card via SurfaceFlinger + HWC3 on the 1Hz LTPO OLED! Once the ~10s allowlist and wakelocks release, `SystemSuspend` drops the SoC straight back into Deep Doze!",
          techNote: "Total active AP time stays under a few seconds, preserving multi-day standby battery life.",
          aospPath: "frameworks/native/services/surfaceflinger/SurfaceFlinger.cpp"
        }
      ]
    }
  ],

  /* ========================================================================
     12 DEEP MASTERY QUIZZES (3 QUESTIONS PER MODE: device, hardware, stack, tracer)
     ======================================================================== */
  quizzes: {
    device: [
      {
        question: "Why does an invisible `ValueAnimator` or stray `invalidate()` loop quietly drain battery on modern Android 15+ LTPO OLED phones?",
        options: [
          "It forces SurfaceFlinger's `RefreshRateSelector` to stay pinned at 120Hz instead of dropping via ARR/LTPO to 1-10Hz",
          "It disables File-Based Encryption inside UFS 4.0 flash",
          "It turns off the Touch IC's SPI hardware interrupt pin"
        ],
        answerIndex: 0,
        explain: "Correct! LTPO OLEDs save 15-25% display power by dropping to 1-10Hz when pixels are static. Stray animations keep voting for 120Hz via `RefreshRateSelector`."
      },
      {
        question: "How does `adbd` transport ADB shell, JDWP, and APK installs over a USB Type-C cable on modern Android?",
        options: [
          "By writing raw bytes directly to `/dev/binder` over HDMI",
          "Through a Linux ConfigFS USB Gadget exposing FunctionFS (`ffs.adb`) endpoints negotiated over Type-C TCPC",
          "By tunneling exclusively through the 5G cellular baseband RIL"
        ],
        answerIndex: 1,
        explain: "Spot on! Android configures `/config/usb_gadget/g1` with FunctionFS (`ffs.adb`) endpoints so `adbd` multiplexes streams up to USB 3.2 Gen 2 (10 Gbps) when using a SuperSpeed cable."
      },
      {
        question: "Why can transit cards (like Suica/FeliCa) or digital car keys still tap-to-pay via NFC even when the Android battery is depleted?",
        options: [
          "The Android Java `NfcService` stays running inside LPDDR5X RAM without power",
          "Off-host NFC routing connects the 13.56 MHz loop via NFCC/SWP directly to an Embedded Secure Element (eSE) powered by RF field harvesting",
          "The Qi2 charging coil boots the Linux Kernel in 2 milliseconds"
        ],
        answerIndex: 1,
        explain: "Exactly right! Off-host card emulation bypasses the main SoC and `NfcService`, routing ISO 7816/SWP directly from the NFCC to an eSE powered by the reader's 13.56 MHz RF field."
      }
    ],
    hardware: [
      {
        question: "What architectural advantage does ARM EL2 `pKVM` (Android Virtualization Framework) provide beyond traditional Linux kernel isolation?",
        options: [
          "It lets third-party apps access raw MIPI CSI-2 camera registers directly",
          "It deprivileges the host Android Linux kernel using EL2 Stage-2 page tables so even a compromised host kernel cannot read a Protected VM's (Microdroid) memory",
          "It doubles LPDDR5X clock speeds by disabling memory encryption"
        ],
        answerIndex: 1,
        explain: "Correct! pKVM runs a minimal audited hypervisor at ARM EL2 that owns Stage-2 physical page tables, keeping `pvmfw` + Microdroid pVMs confidential even against a compromised EL1 Linux kernel."
      },
      {
        question: "Why do native C/C++ libraries compiled with 4 KB ELF alignment crash with `SIGSEGV` on Android 15/16 16 KB memory page-size devices?",
        options: [
          "Because 16 KB kernels remove the Bionic dynamic linker completely",
          "Because `linker64` rounds `GNU_RELRO` protection to a 16 KB (`0x4000`) boundary, marking adjacent writable `.data`/`.bss` pages read-only when `PT_LOAD` segments are only 4 KB aligned",
          "Because `zRAM` cannot compress 16 KB memory pages"
        ],
        answerIndex: 1,
        explain: "Nailed it! Every native `.so` must have 16 KB (`0x4000`) ELF `PT_LOAD` alignment (NDK r28+ / `-Wl,-z,max-page-size=16384`) and `zipalign -P 16` for uncompressed APK libs."
      },
      {
        question: "In Virtual A/B OTA updates on Android 14-16, how are dynamic partitions inside `super` updated without doubling flash storage?",
        options: [
          "By writing compressed LZ4/ZSTD + XOR Copy-on-Write (COW) snapshot files on `/data` served via `dm-user` and `snapuserd`, then merging after `BootCompleted`",
          "By temporarily storing `/system` inside volatile LPDDR5X RAM during reboot",
          "By disabling `dm-verity` and overwriting `/system` live while apps run"
        ],
        answerIndex: 0,
        explain: "Spot on! Only bootloader-accessed partitions (`boot`, `init_boot`, `vendor_boot`, `vbmeta`) keep physical `_a`/`_b` slots; `super` dynamic partitions use compressed COW snapshots via `dm-user` + `snapuserd`."
      }
    ],
    stack: [
      {
        question: "How does ART's Concurrent Mark-Compact (`CMC`) GC in Android 14-16 eliminate the Baker read-barrier overhead of the older Concurrent Copying (CC) collector?",
        options: [
          "By pausing all app threads for the entire compaction phase (Stop-The-World)",
          "By remapping the heap into `from-space` and registering unmapped `to-space` with Linux `userfaultfd` so page faults compact touched pages on demand while background threads compact concurrently",
          "By disabling garbage collection whenever an app is in the foreground"
        ],
        answerIndex: 1,
        explain: "Exactly! `userfaultfd` lets the CPU's hardware MMU trap touches to uncompacted pages instead of injecting software read-barrier instructions before every single object load."
      },
      {
        question: "What happens if an app annotates a native method with `@CriticalNative` (or `@FastNative`) and then acquires a blocking mutex or performs disk I/O inside C++?",
        options: [
          "ART automatically moves the C++ call onto `Dispatchers.IO`",
          "ART's GC cannot suspend that thread at a safepoint, stalling garbage collection across the entire app process and risking `Waiting for a blocking GC` ANRs",
          "Bionic automatically converts it into an asynchronous `oneway` Binder call"
        ],
        answerIndex: 1,
        explain: "Critical insight! `@FastNative` and `@CriticalNative` omit standard JNI thread-state transitions (`kRunnable -> kNative`), so any blocking call holds up process-wide GC checkpoints."
      },
      {
        question: "Why did Android 15 deprecate VNDK while keeping LL-NDK intact, and how do modern HALs cross the `/system` <-> `/vendor` boundary?",
        options: [
          "VNDK caused heavy multi-version APEX bloat; new vendor images bundle their own C++ helpers, link strictly to ABI-stable LL-NDK (`libc`, `libbinder_ndk`, `libvulkan`), and expose `@VintfStability` Stable AIDL HALs",
          "Android 15 merged `/vendor` back into `/system` and removed Project Treble",
          "Android 15 replaced all HALs with legacy HIDL over `/dev/hwbinder`"
        ],
        answerIndex: 0,
        explain: "Correct! VNDK is deprecated in API 35+, `linkerconfig` enforces LL-NDK namespace isolation, and Stable AIDL HALs unify cross-partition IPC on `/dev/binder`."
      }
    ],
    tracer: [
      {
        question: "Why does `ViewRootImpl.scheduleTraversals()` post a `SyncBarrier` (`msg.target == null`) on the Main Thread `MessageQueue` before a 120Hz frame?",
        options: [
          "To pause normal synchronous messages so the asynchronous VSync `Choreographer.doFrame()` callback jumps straight to the front of the queue",
          "To flush all pending `ContentProvider` SQLite transactions to UFS 4.0",
          "To freeze the app process in cgroup v2 while the GPU is busy"
        ],
        answerIndex: 0,
        explain: "Spot on! When `MessageQueue.next()` hits `msg.target == null`, it skips synchronous messages and runs only `isAsynchronous()` messages—guaranteeing VSync drawing isn't stuck behind queued `Handler.post` work."
      },
      {
        question: "In the Cold App Launch trace, why do Startup Profiles AND Baseline Profiles work best together?",
        options: [
          "Startup Profiles run at build time in R8 to pack launch classes into primary `classes.dex` (cutting flash page faults), while Baseline Profiles let ART `dex2oat` AOT-compile hot paths (`speed-profile`) at install time",
          "Startup Profiles replace `AndroidManifest.xml`, while Baseline Profiles replace `Zygote`",
          "Startup Profiles only apply to C++ NDK code, while Baseline Profiles only compress PNG drawables"
        ],
        answerIndex: 0,
        explain: "Exactly right! Build-time R8 DEX Layout Optimization (Startup Profile) + install-time ART `speed-profile` AOT (Baseline Profile `.dm`) compound together to slash cold-start TTID and eliminate first-run Compose JIT jank."
      },
      {
        question: "During Deep Doze, how does a high-priority FCM push wake an app whose partial wakelocks and background sockets are normally blocked?",
        options: [
          "The app polls the server every 5 seconds using `AlarmManager.setRepeating()`",
          "The 5G modem IRQ triggers a kernel `wakeup_source`, GMS decrypts the push, and `DeviceIdleController` grants a ~10s temporary allowlist (`REASON_PUSH_MESSAGING`) that opens eBPF network access and unfreezes the app via `BroadcastQueueModernImpl`",
          "SurfaceFlinger wakes the CPU automatically whenever a TCP packet hits Wi-Fi"
        ],
        answerIndex: 1,
        explain: "Mastery achieved! Deep Doze blocks normal app wakelocks and sockets until a high-priority FCM triggers `DeviceIdleController.addPowerSaveTempWhitelistApp()`, opening a brief ~10s execution window before `SystemSuspend` re-enters Doze."
      }
    ]
  }
};
