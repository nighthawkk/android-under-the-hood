/* ==========================================================================
   Android: Under the Hood — VOL. 02: Security Research Edition
   Verified Android 14/15/16 AOSP Security, Threat Modeling & Auditing Dataset
   100% Pure English · 48 Security Modules · 5 Security Traces · 12 Quizzes
   ========================================================================== */

window.ANDROID_MANGA_DATA = {
  volumeConfig: {
    volumeKey: "vol2",
    storageKey: "android_uth_vol2_security_v1",
    brandKickerManga: "VOL. 02 · ANDROID SECURITY RESEARCH ATLAS",
    brandKickerColor: "VOL. 02 · FULL-COLOR 3D SECURITY RESEARCH ATLAS",
    bootStripTitle: "VERIFIED BOOT & HARDWARE ATTESTATION CHAIN (STEPS 1 -> 8):",
    phone: {
      netLabel: "TLS",
      clock: "SEC",
      badge: "VOL 02",
      sub: "API 36 · MTE",
      stamp: "AUDIT!!",
      torso: "SEC LAB",
      ctaTop: "ZAP!! AUDIT PHONE",
      ctaBottom: "INSPECT DEFENSES!",
      rearCoil: "NFC + eSE",
      rearBadge: "PERIMETER · RF + HSM",
      diveLabel: "DIVE SEC"
    },
    hardware: {
      glassTitle: "01. LOCKSCREEN & BIOMETRIC",
      glassFlex: "TRUSTED UI",
      frameTitle: "02. USB-C / ADB & DEBUG",
      frameCenter: "PHYSICAL PERIMETER",
      frameSub: "JTAG FUSES + ADB RSA",
      framePort: "USB-C / ADB",
      pcbMangaTitle: "03. HARDWARE TRUST PCB",
      pcbColorTitle: "03. EMERALD TRUST PCB",
      batTitle: "04. FAULT & SIDE-CHANNEL",
      batPipe: "GLITCH GUARD",
      batMain: "POWER RAIL",
      batSub: "EM / VOLTAGE MONITOR",
      batBottom: "TAMPER & PMIC GUARD",
      backCoil: "NFC + UWB",
      backSub: "RF ATTACK SURFACE",
      backTitle: "05. RF & eSE SHELL",
      chips: {
        "hw-soc": { title: "ARMv9 MTE/PAC", sub: "TEE · pKVM · EL3" },
        "hw-ram": { title: "SCUDO RAM", sub: "16KB · ASLR" },
        "hw-storage": { title: "FBE & AVB", sub: "dm-verity · ICE" },
        "hw-modem": { title: "5G BASEBAND", sub: "SMMU · 2G Off" },
        "hw-sensors": { title: "STRONGBOX HSM & KEYMINT", sub: "Weaver PIN · Attestation" }
      }
    },
    deckLabels: {
      "layer-apps": { tab: "05 SURFACE", wingL: "Manifest & IPC", wingR: "WebView & RE" },
      "layer-framework": { tab: "04 GUARDS", wingL: "Perms & Binder", wingR: "Keystore & TLS" },
      "layer-hal": { tab: "03 HARDEN", wingL: "Rust & Media", wingR: "Scudo & Sandbox" },
      "layer-kernel": { tab: "02 KERNEL", wingL: "SELinux & Binder", wingR: "seccomp & KCFI" },
      "layer-hw": { tab: "01 TRUST", wingL: "MTE & TrustZone", wingR: "StrongBox & pKVM" }
    },
    callouts: {
      device: [
        { id: "dev-screen", anchorId: "dev-screen", title: "TAPJACK & BIOMETRIC", text: "FLAG_SECURE & Class 3 Biometric", side: "left", slot: 0 },
        { id: "dev-os", anchorId: "dev-os", title: "5-LAYER DEFENSE", text: "Tap phone to inspect trust silicon!", side: "left", slot: 1 },
        { id: "dev-camera", anchorId: "dev-camera", title: "RF & SENSOR GUARD", text: "NFC/HCE, eSE & Privacy Dots", side: "right", slot: 0 },
        { id: "dev-buttons", anchorId: "dev-buttons", title: "ADB & USB-C SURFACE", text: "RSA keys, Fastboot & USB block", side: "right", slot: 1 }
      ],
      hardwareAll: [
        { id: "hw-glass", anchorId: "hw-glass", title: "01. TRUSTED UI", text: "Anti-overlay & Biometric auth", side: "left", slot: 0 },
        { id: "hw-soc", anchorId: "hw-soc", title: "03. TRUST SILICON", text: "Click to inspect MTE, TEE & HSM!", side: "left", slot: 1 },
        { id: "hw-battery", anchorId: "hw-battery", title: "04. GLITCH GUARD", text: "Power side-channel & fault checks", side: "right", slot: 0 },
        { id: "hw-back", anchorId: "hw-back", title: "05. RF & eSE SHELL", text: "NFC/UWB surface & Secure Element", side: "right", slot: 1 }
      ],
      hardwarePcb: [
        { id: "hw-soc", anchorId: "hw-soc", title: "ARMv9 MTE / PAC", text: "Hardware memory tags & TEE/pKVM", side: "left", slot: 0 },
        { id: "hw-modem", anchorId: "hw-modem", title: "5G BASEBAND", text: "SMMU DMA isolation & 2G off", side: "left", slot: 1 },
        { id: "hw-ram", anchorId: "hw-ram", title: "SCUDO & 16KB", text: "Hardened allocator & ASLR", side: "right", slot: 0 },
        { id: "hw-storage", anchorId: "hw-storage", title: "AVB 2.0 & FBE", text: "dm-verity Merkle tree & ICE", side: "right", slot: 1 }
      ],
      stackAll: [
        { id: "sec-app-manifest", anchorId: "layer-apps-L", title: "05 · APP SURFACE", text: "Exported IPC · WebView · JADX", side: "left", slot: 0 },
        { id: "sec-fw-perms", anchorId: "layer-framework-R", title: "04 · FRAMEWORK", text: "Perms · Keystore2 · Integrity", side: "right", slot: 0 },
        { id: "sec-hal-rust", anchorId: "layer-hal-L", title: "03 · NATIVE & ART", text: "Rust HALs · Scudo · Isolated", side: "left", slot: 1 },
        { id: "sec-kern-selinux", anchorId: "layer-kernel-R", title: "02 · KERNEL MAC", text: "SELinux · seccomp · Attestation", side: "right", slot: 1 }
      ]
    }
  },

  ranks: [
    { minRatio: 0, title: "RECON ROOKIE" },
    { minRatio: 0.25, title: "APP AUDITOR" },
    { minRatio: 0.55, title: "KERNEL HUNTER" },
    { minRatio: 0.85, title: "PRINCIPAL SEC" }
  ],

  modes: [
    {
      id: "device",
      index: 0,
      chNum: "CH.00",
      arcStamp: "VOL.02 · PERIMETER",
      pageFolio: "P.01",
      shortName: "Attack Surface",
      title: "Ch.00 · External Attack Surface",
      tag: "VOL.02 · CH.00 PERIMETER",
      narrator: "Orbit the hardened 3D handset! Audit physical I/O, USB-C/ADB auth, lockscreen overlays, and RF boundaries — or tap the screen to crack open the trust silicon!",
      ctaLabel: "SCAN! INSPECT TRUST SILICON ->",
      defaultPartId: "dev-os"
    },
    {
      id: "hardware",
      index: 1,
      chNum: "CH.01",
      arcStamp: "VOL.02 · TRUST SILICON",
      pageFolio: "P.02",
      shortName: "Trust Hardware",
      title: "Ch.01 · Hardware Security & Trust Silicon",
      tag: "VOL.02 · CH.01 SILICON TRUST",
      narrator: "Explode all 5 security perimeter slabs! Peel to Slab 03 to examine ARMv9 MTE/PAC, Scudo RAM, FBE/AVB storage, SMMU-isolated 5G Baseband, and StrongBox HSM.",
      ctaLabel: "SLASH! DIVE TO SECURITY TOWER ->",
      defaultPartId: "hw-soc"
    },
    {
      id: "stack",
      index: 2,
      chNum: "CH.02",
      arcStamp: "VOL.02 · SECURITY TOWER",
      pageFolio: "P.03",
      shortName: "Security Stack",
      title: "Ch.02 · 5-Deck Security Architecture Tower",
      tag: "VOL.02 · CH.02 5 SECURITY DECKS",
      narrator: "Peel any deck to audit all 26 Android 14-16 security mechanisms — from exported Intents and Keystore2 down to Rust HALs, SELinux neverallow rules, and the 8-step Attestation Chain!",
      ctaLabel: "FLASH! LAUNCH SECURITY TRACER ->",
      defaultPartId: "sec-fw-perms"
    },
    {
      id: "tracer",
      index: 3,
      chNum: "CH.03",
      arcStamp: "VOL.02 · DEFENSE TRACER",
      pageFolio: "P.04",
      shortName: "Audit Tracer",
      title: "Ch.03 · Live Attack-Defense Signal Tracer",
      tag: "VOL.02 · CH.03 LIVE MITIGATIONS",
      narrator: "Watch 5 real security flows race across the stack: Intent Redirection defense, SELinux AVC Denial, ARMv9 MTE UAF catch, StrongBox Key Attestation, and TLS Pinning!",
      ctaLabel: "SNAP! RETURN TO PERIMETER",
      defaultPartId: "sec-app-manifest"
    }
  ],

  /* ========================================================================
     CH.00: EXTERNAL ATTACK SURFACE (4 DISCOVERABLE ITEMS)
     ======================================================================== */
  deviceParts: [
    {
      id: "dev-screen",
      name: "Lockscreen, Tapjacking & BiometricPrompt",
      shortLabel: "Tapjack & Auth",
      badge: "VOL.02 · UI SECURITY",
      narrator: "Invisible overlays and screenshots are classic UI attack vectors — Android defends sensitive surfaces inside InputFlinger and SurfaceFlinger!",
      cloud: "Audit my glass first! Malicious apps try **tapjacking** (drawing fake buttons over permission dialogs) or scraping screenshots. Android blocks untrusted overlays in `InputDispatcher`, enforces `FLAG_SECURE` in SurfaceFlinger, and binds Class 3 biometrics to hardware keys!",
      internals: "Android's UI security perimeter spans three layers: (1) **Tapjacking Defense**: Since Android 12, `InputDispatcher` drops touches passing through untrusted windows from other UIDs (`BLOCK_UNTRUSTED_TOUCHES`) unless opacity is below threshold and unobstructed; sensitive activities add `setHideOverlayWindows(true)` (`HIDE_NON_SYSTEM_OVERLAY_WINDOWS`) and `filterTouchesWhenObscured=true`. (2) **Screen Capture Defense**: `WindowManager.LayoutParams.FLAG_SECURE` marks surfaces so `SurfaceFlinger` excludes them from `MediaProjection`, screenshots, and non-secure displays, while Android 15 adds `ScreenCaptureCallback` detection. (3) **BiometricPrompt**: Only **Class 3 (Strong)** sensors (spoof acceptance <=7%, hardware TEE matching) can unlock `BiometricPrompt.CryptoObject` keys stored in KeyMint/StrongBox.",
      specs: [
        "Untrusted Touch Block: Enforced globally by InputFlinger (API 31+)",
        "Overlay Protection: HIDE_NON_SYSTEM_OVERLAY_WINDOWS hides non-system toasts/overlays",
        "Class 3 Biometrics: SAR <= 7%, hardware matcher inside TEE, unlocks CryptoObject",
        "Android 14/15: Screen recording & screenshot detection callbacks"
      ],
      flow: ["Overlay Attempt", "InputDispatcher Filter", "FLAG_SECURE Check", "TEE Biometric Match", "KeyMint CryptoObject"],
      aospPaths: [
        "frameworks/native/services/inputflinger/dispatcher/InputDispatcher.cpp",
        "frameworks/base/services/core/java/com/android/server/biometrics/",
        "frameworks/base/core/java/android/view/WindowManager.java"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys window windows | grep -E \"Window #|mFlags|SECURE\"", note: "Audit which live app windows set FLAG_SECURE against screen capture" },
        { cmd: "adb shell dumpsys biometric", note: "Inspect enrolled sensor strength classes (Class 3 Strong vs Class 2 Weak)" },
        { cmd: "adb shell dumpsys input | grep -i -A 6 \"TouchOcclusion\"", note: "Check InputDispatcher untrusted touch occlusion mode" }
      ],
      terms: ["Tapjacking", "FLAG_SECURE", "BLOCK_UNTRUSTED_TOUCHES", "Class 3 Biometrics", "CryptoObject"],
      proTip: "When auditing banking or auth flows, verify the app uses `BiometricPrompt` WITH a `CryptoObject` backed by a Keystore key (`setUserAuthenticationRequired(true)`). A boolean `onAuthenticationSucceeded()` callback without crypto is trivially bypassed during authorized dynamic analysis."
    },
    {
      id: "dev-camera",
      name: "Radio, NFC/HCE & Zero-Click Sensor Perimeter",
      shortLabel: "RF & Sensors",
      badge: "VOL.02 · RADIO PERIMETER",
      narrator: "Wireless radios (5G, Wi-Fi, BLE, NFC, UWB) parse untrusted packets before the user ever unlocks the phone!",
      cloud: "Flip me 180 degrees! Every wireless chip is a **proximity attack surface**: NFC parsers read NDEF tags on tap, Bluetooth handles zero-click L2CAP frames, and cameras/mics are guarded by Android's hardware-linked **Privacy Indicators**!",
      internals: "Android hardens its proximity perimeter by isolating wireless stacks into dedicated minimal-privilege processes and Memory-Safe Rust daemons: **NFC** (`com.android.nfc`) runs HCE APDU routing while off-host payment/transit applets execute inside an **Embedded Secure Element (eSE)** isolated from Android. **Bluetooth** (`com.android.bluetooth`) and **UWB** increasingly use Rust parsers (`pdl`, `uwb_core`) to eliminate zero-click memory corruption in packet framing. For **Camera & Microphone**, `SensorPrivacyManagerService` enforces global kill switches and `PrivacyItemController` renders mandatory green status-bar dots tracked directly from `AppOpsManager`.",
      specs: [
        "NFC Perimeter: 13.56 MHz NCI stack; eSE isolates EMV/transit keys from Android OS",
        "UWB & Bluetooth: Rust protocol parsers reduce zero-click RCE risk",
        "Sensor Privacy: System-level Camera/Mic kill switches + mandatory AppOps dots",
        "Zero-Click Mitigation: Background apps blocked from camera/mic/location access"
      ],
      flow: ["RF / Sensor Input", "Controller Firmware", "AIDL HAL Boundary", "AppOps / SELinux Check", "Privacy Indicator"],
      aospPaths: [
        "packages/modules/Bluetooth/system/gd/rust/",
        "packages/modules/Uwb/service/uci/",
        "packages/modules/Nfc/",
        "frameworks/base/services/core/java/com/android/server/sensorprivacy/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys appops | grep -E \"CAMERA|RECORD_AUDIO|BLUETOOTH\"", note: "Audit recent camera, mic, and Bluetooth access timestamps per package" },
        { cmd: "adb shell dumpsys sensor_privacy", note: "Inspect global hardware camera and microphone privacy toggle state" },
        { cmd: "adb shell dumpsys nfc | head -n 40", note: "Check active NFC discovery state and HCE AID routing table" }
      ],
      terms: ["Proximity Attack Surface", "HCE vs eSE", "Rust Packet Parsers", "SensorPrivacy", "AppOps Audit"],
      proTip: "During threat modeling, always separate **unlocked user-initiated** surfaces from **locked zero-click** surfaces (BLE advertising, Wi-Fi beacon parsing, cellular paging, NFC polling). Zero-click parsers deserve top fuzzing priority."
    },
    {
      id: "dev-buttons",
      name: "USB-C Attack Surface, ADB Auth & Bootloader Lock",
      shortLabel: "USB & ADB",
      badge: "VOL.02 · PHYSICAL I/O",
      narrator: "USB-C bridges physical attackers straight into kernel USB gadget drivers, Fastboot, and ADB unless locked down!",
      cloud: "Inspect my rails and bottom port! Physical security hinges on three locks: **Bootloader Lock** (blocks flashing unsigned boot images), **ADB RSA Auth** (blocks unauthorized shells), and **USB Data Signaling Off** while locked!",
      internals: "When an Android device is locked (BFU — Before First Unlock — or AFU — After First Unlock), the USB-C port exposes kernel USB gadget / HID / MTP / charging drivers. Android's **USB HAL** (`enableUsbData()`) allows enterprise policies and Advanced Protection / Graphene-style hardening to sever D+/D- and SuperSpeed data lanes when locked. **ADB (`adbd`)** requires explicit user confirmation on an unlocked screen and verifies the host's RSA-2048 public key against `/data/misc/adb/adb_keys` (stored in CE encrypted storage). **OEM Unlocking** (`ro.boot.flash.locked=1`) forces a factory wipe on unlock and prevents unauthorized `fastboot flash`.",
      specs: [
        "BFU vs AFU: Before First Unlock keeps CE user data keys evicted from RAM",
        "ADB Auth: RSA challenge-response stored in CE `/data/misc/adb/adb_keys`",
        "Bootloader Lock: `ro.boot.verifiedbootstate=green` + `ro.boot.flash.locked=1`",
        "USB Hardening: `UsbPortManager` can disable USB data lanes while charging"
      ],
      flow: ["USB-C Plug", "TCPC / USB HAL", "Lockstate Check", "ADB RSA Challenge", "SELinux shell Domain"],
      aospPaths: [
        "packages/modules/adb/daemon/auth.cpp",
        "frameworks/base/services/usb/java/com/android/server/usb/",
        "hardware/interfaces/usb/aidl/"
      ],
      adbCommands: [
        { cmd: "adb shell getprop | grep -E \"verifiedbootstate|flash.locked|debuggable|secure\"", note: "Audit Verified Boot state, bootloader lock, ro.debuggable, and ro.secure" },
        { cmd: "adb shell dumpsys usb", note: "Inspect active USB gadget functions (adb, mtp, ptp) and data signaling status" },
        { cmd: "adb shell id && adb shell getenforce", note: "Verify current shell UID/SELinux context (u:r:shell:s0) and Enforcing mode" }
      ],
      terms: ["BFU vs AFU", "ADB RSA Auth", "Bootloader Lock", "USB Data Signaling", "ro.debuggable"],
      proTip: "In forensic & physical security reviews, **BFU (Before First Unlock)** is dramatically stronger than **AFU (After First Unlock)**: in BFU, Credential-Encrypted (CE) keys have never been derived into kernel memory, making offline extraction infeasible."
    },
    {
      id: "dev-os",
      name: "5-Layer Android Defense-in-Depth Model",
      shortLabel: "Defense Model",
      badge: "VOL.02 · OVERVIEW",
      narrator: "Android assumes any single layer can have a bug — so a full compromise requires chaining multiple distinct security boundaries!",
      cloud: "Welcome to **Vol. 02: Security Research**! A real Android security researcher thinks in **trust boundaries**: compromising an app gives you only an `untrusted_app` sandbox; escaping requires crossing **Binder/SELinux**, **seccomp**, **GKI KCFI**, **ARMv9 MTE/PAC**, and **TrustZone/StrongBox**!",
      internals: "Android's security model is built on **defense-in-depth** across 5 stacked boundaries: (L5) **App Attack Surface** — manifest permissions, IPC hygiene, WebView origin isolation, and TLS pinning; (L4) **Framework Access Control** — PermissionManager, AppOps, Keystore2, and Play Integrity; (L3) **Native Hardening** — Rust HALs, isolated media parsers, Scudo allocator, CFI, and `isolatedProcess`; (L2) **Kernel MAC** — Enforcing SELinux with CTS `neverallow` assertions, `seccomp-bpf` syscall filtering, and GKI KCFI; (L1) **Hardware Trust** — ARMv9 MTE/PAC/BTI, TrustZone TEE, StrongBox HSM, AVB 2.0, and pKVM.",
      specs: [
        "Core Principle: Every app runs as an untrusted unique Linux UID (`u0_a*`)",
        "Escape Chain: App Bug -> Sandbox Escape (IPC/Kernel) -> SELinux/MAC -> Hardware RoT",
        "Android 14-16 Shift: Rust memory safety + ARMv9 MTE + Safer Intents + pKVM",
        "48 Security Modules + 4 Interactive Audit & Break Labs in Vol. 02"
      ],
      flow: ["L5 App Surface", "L4 Framework Guards", "L3 Rust & Scudo", "L2 SELinux & Kernel", "L1 MTE / TEE / HSM"],
      aospPaths: [
        "system/sepolicy/",
        "frameworks/base/services/core/java/com/android/server/pm/permission/",
        "system/security/keystore2/",
        "external/avb/"
      ],
      adbCommands: [
        { cmd: "adb shell getprop ro.build.version.security_patch", note: "Check device Android Security Patch Level (SPL)" },
        { cmd: "adb shell getenforce && adb shell sestatus 2>/dev/null || true", note: "Verify SELinux is strictly in Enforcing mode" }
      ],
      terms: ["Defense-in-Depth", "Trust Boundary", "Sandbox Escape", "Attack Surface", "Security Patch Level"],
      proTip: "Tap the 3D handset screen (or click **Story Mode** / **Audit Labs**) to peel open all 5 security layers and test SELinux, IPC, MTE, and Key Attestation interactively!"
    }
  ],

  /* ========================================================================
     CH.01: HARDWARE SECURITY & TRUST SILICON (5 SLABS + 5 CHIPS = 10 ITEMS)
     ======================================================================== */
  hardwareSlabs: [
    { id: "hw-glass", label: "01. Trusted UI", fullLabel: "Slab 01: Lockscreen & Trusted UI Glass", z: 185 },
    { id: "hw-frame", label: "02. USB & JTAG", fullLabel: "Slab 02: Physical Perimeter & USB-C / JTAG", z: 95 },
    { id: "hw-pcb", label: "03. Trust PCB", fullLabel: "Slab 03: Hardware Trust PCB & 5 Security Chips", z: 0 },
    { id: "hw-battery", label: "04. Glitch Guard", fullLabel: "Slab 04: Power Glitch & Side-Channel Guard", z: -95 },
    { id: "hw-back", label: "05. RF & eSE", fullLabel: "Slab 05: Rear RF & Secure Element Shell", z: -185 }
  ],

  hardwareParts: [
    {
      id: "hw-glass",
      slabId: "hw-glass",
      name: "Trusted UI, Android Protected Confirmation & Touch Security",
      shortLabel: "Trusted UI",
      badge: "SLAB 01 · DISPLAY TRUST",
      narrator: "Even if the Android OS kernel were compromised, Trusted UI lets the TEE display critical confirmation prompts directly to the OLED!",
      cloud: "I'm **Slab 01**! With **Android Protected Confirmation (APC)**, the TrustZone TEE takes exclusive ownership of the display framebuffer and physical side buttons to prove a human truly saw and approved a high-value transaction!",
      internals: "**Android Protected Confirmation** (`ConfirmationPrompt`) routes a prompt string into the **TrustZone TEE** (`confirmationui` HAL), which renders pixels directly to a secure display overlay that the Normal World Android kernel cannot read or spoof. Confirmation requires pressing physical hardware keys (power/volume) read inside the Secure World, producing an HMAC/CBOR token signed by a hardware KeyMint key. Meanwhile, under normal operation, **Protected Video Path (Widevine L1)** allocates secure `DMA-BUF` heaps so decrypted frames go straight to the Display Processing Unit without ever entering Android-readable RAM.",
      specs: [
        "Protected Confirmation: TEE-rendered UI + physical key verification",
        "Secure Framebuffer: Hardware TZASC blocks Normal World from reading protected buffers",
        "Widevine L1: Hardware-decrypted media buffers never exposed to user/kernel RAM",
        "Touch Anti-Spoofing: Hardware-verified physical button presses for critical prompts"
      ],
      flow: ["App Prompt Request", "confirmationui HAL", "TEE Secure Render", "Physical Key Press", "Signed CBOR Token"],
      aospPaths: [
        "hardware/interfaces/confirmationui/aidl/",
        "frameworks/base/core/java/android/security/ConfirmationPrompt.java"
      ],
      adbCommands: [
        { cmd: "adb shell lshal | grep -i confirmationui", note: "Check if device exposes the Trusted UI ConfirmationUI HAL" },
        { cmd: "adb shell dumpsys media.drm", note: "Inspect Widevine Security Level (L1 hardware vs L3 software)" }
      ],
      terms: ["Trusted UI", "Protected Confirmation", "TZASC", "Widevine L1", "Secure Buffer"],
      proTip: "Widevine L1 vs L3 is a quick litmus test during hardware security assessments: unlocked bootloaders often downgrade Widevine to L3 because hardware keyboxes refuse to load when Verified Boot is Orange."
    },
    {
      id: "hw-frame",
      slabId: "hw-frame",
      name: "Physical Perimeter, JTAG/SWD eFuses & UART Lockdown",
      shortLabel: "USB & JTAG",
      badge: "SLAB 02 · PHYSICAL GUARD",
      narrator: "Production retail Android boards blow permanent silicon eFuses to disable JTAG/SWD hardware debuggers and lock serial UART consoles!",
      cloud: "I'm **Slab 02**! On engineering dev boards, JTAG lets you halt the CPU and dump RAM. On retail Android phones, OEMs blow **Secure Boot & Debug Disable eFuses** at the factory so hardware debuggers hit a brick wall!",
      internals: "Hardware security researchers inspect physical test pads on the chassis and PCB: **JTAG/SWD** (ARM CoreSight), **UART** serial consoles, **EDL (Emergency Download Mode / Qualcomm 9008)**, and **USB-C**. On production devices, OEMs permanently burn OTP **eFuses** (QFPROM on Qualcomm, OTP on Tensor/Exynos) enforcing `SECURE_BOOT_EN` and `DAP_DISABLE` (blocking external JTAG attachment unless a cryptographically signed per-device debug policy token matching the SoC serial number is presented). Even EDL firehose loaders must carry a valid OEM signature verified by the Boot ROM.",
      specs: [
        "OTP eFuses: Permanently lock Secure Boot Root of Trust & disable JTAG DAP",
        "Debug Policy: Signed per-SoC-ID certificate required to re-enable CoreSight",
        "EDL / Download Mode: Signed programmer binaries verified by immutable Boot ROM",
        "UART Console: Disabled in production kernel cmdline (`console=null`)"
      ],
      flow: ["Physical Probe", "JTAG / EDL Attempt", "OTP eFuse Check", "Signed Debug Token?", "Hardware Lockout"],
      aospPaths: [
        "system/core/fastboot/",
        "bootable/recovery/"
      ],
      adbCommands: [
        { cmd: "adb shell cat /proc/cmdline | tr ' ' '\\n' | grep -E \"console|verifiedboot|androidboot\"", note: "Audit kernel boot parameters for console, AVB, and lock flags" },
        { cmd: "adb shell getprop ro.boot.warranty_bit", note: "Check OEM hardware fuse / tamper bit status where exposed" }
      ],
      terms: ["OTP eFuses", "JTAG / SWD", "ARM CoreSight", "EDL Signed Loader", "UART Lockdown"],
      proTip: "Checking `/proc/cmdline` during authorized device audits immediately reveals bootloader-passed security flags like `androidboot.verifiedbootstate`, `androidboot.vbmeta.device_state`, and `androidboot.veritymode`."
    },
    {
      id: "hw-pcb",
      slabId: "hw-pcb",
      name: "Hardware Trust PCB (5 Security Silicon Chips)",
      shortLabel: "Trust PCB",
      badge: "SLAB 03 · TRUST BOARD",
      narrator: "Peel open Slab 03 to audit the 5 core silicon security boundaries: ARMv9 MTE/PAC, Scudo RAM, FBE/AVB Flash, SMMU Baseband, and StrongBox HSM!",
      cloud: "Click any of my 5 raised silicon chips! Modern Android pushes critical security guarantees down into **hardware silicon** so software bugs alone cannot easily defeat the platform!",
      internals: "Android's hardware Root of Trust distributes security responsibilities across five cooperating silicon domains on the mainboard: the **ARMv9 SoC** (MTE/PAC/BTI + EL3 TF-A + EL2 pKVM), **LPDDR5X memory** (guarded by Scudo, ASLR, and 16 KB pages), **UFS 4.0 storage** (inline AES-XTS encryption + AVB 2.0 `dm-verity`), the **5G Baseband** (fenced behind an IOMMU/SMMU), and a discrete **StrongBox HSM** (like Titan M2) with its own CPU, RAM, and tamper-resistant flash.",
      specs: [
        "5 Silicon Domains: ARMv9 SoC, Scudo RAM, FBE/AVB Flash, SMMU Modem, StrongBox HSM",
        "Privilege Rings: EL0 (Apps) < EL1 (GKI Kernel) < EL2 (pKVM) < EL3 (TF-A Monitor)",
        "Discrete HSM: StrongBox isolates keys even if the main SoC kernel is compromised"
      ],
      flow: ["StrongBox HSM", "ARMv9 EL3/EL2", "AVB 2.0 & FBE", "SMMU Isolated Modem", "GKI Kernel"],
      aospPaths: [
        "hardware/interfaces/security/keymint/",
        "packages/modules/Virtualization/",
        "external/avb/"
      ],
      adbCommands: [
        { cmd: "adb shell pm list features | grep -E \"strongbox|keystore|mte|virtualization\"", note: "Audit hardware security features exposed on the device" }
      ],
      terms: ["Hardware Trust PCB", "EL0-EL3 Privilege Rings", "StrongBox", "SMMU", "AVB 2.0"],
      proTip: "Run `adb shell pm list features | grep security` on any test device first to map out whether it supports StrongBox, Hardware Key Attestation, Identity Credential, and pKVM."
    },
    {
      id: "hw-soc",
      slabId: "hw-pcb",
      name: "ARMv9 MTE, PAC/BTI, TrustZone EL3 & pKVM EL2",
      shortLabel: "ARMv9 MTE/PAC",
      badge: "CHIP 01 · CPU SECURITY",
      narrator: "ARMv9 silicon embeds hardware memory-bug traps (MTE) and control-flow signatures (PAC/BTI) directly into CPU instructions!",
      cloud: "I'm the **ARMv9 Security SoC**! **MTE** stamps every 16 bytes of heap with a 4-bit hardware color tag to catch Use-After-Free & Buffer Overflows instantly, while **PAC** cryptographically signs return addresses against ROP attacks!",
      internals: "Modern Android flagships (Pixel 8/9+, Snapdragon 8 Gen 3/Elite) leverage four ARMv9 hardware defenses: (1) **MTE (Memory Tagging Extension)**: tags every 16-byte memory granule with a 4-bit tag and embeds the matching tag in bits `[59:56]` of pointers — any mismatch triggers instant `SIGSEGV (SEGV_MTESERR)` in Sync mode or logs telemetry in Async mode. (2) **PAC (Pointer Authentication)**: signs return addresses (`PACIASP`/`AUTIASP`) using QARMA/PAC keys in EL1/EL2, breaking ROP chains. (3) **BTI (Branch Target Identification)**: restricts indirect jumps to valid landing pads (`BTI c/j`), defeating JOP. (4) **EL2 pKVM & EL3 TF-A**: isolate TrustZone Secure World and Protected VMs from the Android kernel.",
      specs: [
        "MTE: 4-bit hardware tag per 16-byte granule; catches Spatial OOB & Temporal UAF",
        "PAC / BTI: Cryptographic return-address signing + indirect-branch landing pads",
        "Android 14-16: Per-app MTE opt-in + Advanced Memory Protection toggle in Settings",
        "pKVM (EL2): Deprivileges Android EL1 kernel from accessing Protected VM memory"
      ],
      flow: ["Pointer Tag [59:56]", "16B Granule Tag", "CPU Load/Store Check", "Mismatch -> SEGV_MTESERR", "Exploit Stopped!"],
      aospPaths: [
        "bionic/libc/bionic/malloc_tagged_pointers.h",
        "frameworks/base/core/java/android/content/pm/ApplicationInfo.java",
        "packages/modules/Virtualization/pvmfw/"
      ],
      adbCommands: [
        { cmd: "adb shell grep -o 'mte\\|paca\\|bti' /proc/cpuinfo | sort -u", note: "Check whether the SoC CPU exposes ARMv9 MTE, PAC, and BTI extensions" },
        { cmd: "adb shell getprop arm64.memtag.bootctl", note: "Check if MTE is enabled device-wide via Advanced Memory Protection" }
      ],
      terms: ["ARMv9 MTE", "PAC (Pointer Auth)", "BTI", "SEGV_MTESERR", "pKVM EL2", "TrustZone EL3"],
      proTip: "Security researchers can enable MTE per-app on supported Pixel devices via `adb shell am compat enable NATIVE_MEMTAG_SYNC <pkg>` to immediately turn silent native heap overflows into crisp crash reports!"
    },
    {
      id: "hw-ram",
      slabId: "hw-pcb",
      name: "Memory Hardening: Scudo Allocator, ASLR & 16 KB Pages",
      shortLabel: "Scudo RAM",
      badge: "CHIP 02 · MEMORY SAFETY",
      narrator: "Android replaced classic `jemalloc` with the hardened Scudo allocator to make heap metadata corruption and double-frees fail loudly!",
      cloud: "Every `malloc()` and `free()` in Android native code goes through **Scudo**! I checksum chunk headers, randomize allocation order, quarantine freed slots, and zero-initialize stack variables!",
      internals: "Android's Bionic `libc` uses **Scudo** as its default native heap allocator. Scudo defends RAM with: (1) **Checksummed Chunk Headers** (CRC32/hardware hash with per-process secret) that immediately abort on linear heap overflows or double-frees; (2) **Randomized Size-Class Transfer Batches** that break deterministic heap feng-shui; (3) **Per-Region Separation** isolating metadata from user chunks; (4) **Full ASLR** (high-entropy PIE, mmap, stack randomization) plus `-ftrivial-auto-var-init=zero` across AOSP C/C++ to kill uninitialized stack info-leaks; and (5) **Native MTE integration** re-tagging freed chunks immediately on `free()`.",
      specs: [
        "Scudo Allocator: Checksummed headers + randomized batches + quarantine",
        "Zero-Init: `-ftrivial-auto-var-init=zero` eliminates uninitialized stack leaks",
        "ASLR: PIE binaries enforced since Android 5; high-entropy 64-bit address space",
        "16 KB Guard Pages: Wider unmapped guard regions around thread stacks"
      ],
      flow: ["malloc() / free()", "Scudo Secret Checksum", "Randomized Batch", "MTE Re-Tag on Free", "Abort on Corruption"],
      aospPaths: [
        "external/scudo/standalone/",
        "bionic/libc/bionic/malloc_common.cpp"
      ],
      adbCommands: [
        { cmd: "adb shell cat /proc/sys/kernel/randomize_va_space", note: "Confirm full kernel ASLR is active (value = 2)" },
        { cmd: "adb shell dumpsys meminfo <pkg>", note: "Inspect native heap, Dalvik heap, and mmap regions of a target process" }
      ],
      terms: ["Scudo Allocator", "Chunk Checksum", "ASLR", "Zero-Init Stack", "Heap Feng-Shui Defense"],
      proTip: "When triaging native crashes in `tombstones` (`/data/tombstones/`), look for `Scudo ERROR: corrupted chunk header` or `invalid chunk state` — those are high-signal indicators of exploitable heap memory corruption."
    },
    {
      id: "hw-storage",
      slabId: "hw-pcb",
      name: "AVB 2.0, dm-verity & Inline File-Based Encryption (FBE)",
      shortLabel: "FBE & AVB",
      badge: "CHIP 03 · STORAGE CRYPTO",
      narrator: "Flash chips are physically removable — so Android cryptographically authenticates every read-only OS block and encrypts every user file in hardware!",
      cloud: "Pull my UFS 4.0 chip off the board and you'll only see ciphertext! **AVB 2.0 + `dm-verity`** catches a single flipped bit in `/system`, while **FBE + Inline Crypto Engine (ICE)** encrypts `/data` per-file at full bus speed!",
      internals: "Storage security combines integrity and confidentiality: (1) **Integrity (`AVB 2.0` + `dm-verity`)**: `vbmeta` carries signed SHA-256 Merkle tree root hashes for `/system`, `/vendor`, and `/product`. Every 4 KB read is verified on-the-fly by the kernel `dm-verity` device mapper — tampering causes an I/O error or reboot. **Rollback Index Protection** in tamper-evident storage prevents flashing older vulnerable OS images. (2) **Confidentiality (`FBE` + `Metadata Encryption`)**: `fscrypt` v2 uses hardware-wrapped keys derived from StrongBox/TEE + Weaver PIN secret; the SoC's **Inline Crypto Engine (ICE)** performs AES-256-XTS encryption directly in the UFS controller so raw keys never sit in normal DRAM.",
      specs: [
        "dm-verity: Real-time SHA-256 Merkle-tree verification of read-only OS blocks",
        "AVB 2.0 Rollback: Blocks downgrade attacks to older vulnerable firmware",
        "FBE v2 + ICE: Per-file AES-256-XTS + AES-256-CTS filename encryption in hardware",
        "Metadata Encryption: Encrypts directory metadata & free space before first unlock"
      ],
      flow: ["UFS Block Read", "Inline Crypto Engine", "dm-verity Merkle Check", "fscrypt DE/CE Key", "Verified Plaintext"],
      aospPaths: [
        "external/avb/libavb/avb_slot_verify.c",
        "system/vold/FsCrypt.cpp",
        "common/drivers/md/dm-verity-target.c"
      ],
      adbCommands: [
        { cmd: "adb shell getprop ro.crypto.type && adb shell getprop ro.crypto.state", note: "Confirm File-Based Encryption (file) and encrypted state" },
        { cmd: "adb shell getprop | grep -E \"vbmeta|veritymode\"", note: "Inspect AVB 2.0 vbmeta digest and dm-verity enforcing mode" }
      ],
      terms: ["AVB 2.0", "dm-verity Merkle Tree", "Rollback Protection", "FBE v2", "Inline Crypto Engine (ICE)"],
      proTip: "Hardware-wrapped inline encryption keys mean even an attacker with kernel memory read access (post-unlock) cannot extract the raw AES-256-XTS storage key — only an ephemeral hardware keyslot handle exists in RAM!"
    },
    {
      id: "hw-modem",
      slabId: "hw-pcb",
      name: "5G Baseband Isolation, SMMU & Cellular Security",
      shortLabel: "5G Baseband",
      badge: "CHIP 04 · RADIO ISOLATION",
      narrator: "Cellular modems run complex C RTOS stacks parsing untrusted towers over the air — Android walls them off behind an IOMMU/SMMU!",
      cloud: "Baseband processors have historically been prime zero-click targets! To contain modem bugs, Android places an **SMMU (System MMU)** between my DMA engine and main RAM — plus Android 14-15 lets users disable legacy **2G** and **null-cipher** links!",
      internals: "A 5G/LTE baseband parses massive ASN.1/NAS/RRC cellular control-plane messages from any nearby cell tower (including rogue IMSI catchers / fake base stations). Because a baseband bug must NOT compromise the Android Application Processor, modern SoCs enforce **IOMMU/SMMU** hardware firewalls restricting modem DMA strictly to a tiny shared IPC ring buffer. At the OS layer, Android 14–15 added **Cellular Security** controls via Radio AIDL HAL: disabling insecure **2G** (which lacks mutual authentication), rejecting **unencrypted null ciphers** (EEA0/NEA0), and alerting users to IMSI/IMEI disclosure requests.",
      specs: [
        "SMMU / IOMMU: Blocks compromised baseband DMA from reading/writing Android RAM",
        "2G Kill Switch: Disables unauthenticated GSM fallback (IMSI catcher defense)",
        "Null-Cipher Block: Android 14+ blocks unencrypted cellular user-plane fallback",
        "Radio AIDL HAL: Strict Binder/SELinux boundary (`rild`) between modem and framework"
      ],
      flow: ["RF Tower Frame", "Baseband RTOS", "SMMU DMA Fence", "Radio AIDL HAL", "Telephony Framework"],
      aospPaths: [
        "hardware/interfaces/radio/aidl/",
        "frameworks/opt/telephony/src/java/com/android/internal/telephony/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys telephony.registry | head -n 35", note: "Inspect active cellular network type and security state" },
        { cmd: "adb shell lshal | grep -i radio", note: "List active Stable AIDL Radio HAL instances" }
      ],
      terms: ["Baseband RTOS", "SMMU / IOMMU", "2G Disable", "Null-Cipher Defense", "IMSI Catcher"],
      proTip: "When auditing custom OEM devices, verify that the modem shares NO unguarded physical RAM carveout with the AP and that `enableNullCipher` / `allow2g` policies match Android 14+ CDD recommendations."
    },
    {
      id: "hw-sensors",
      slabId: "hw-pcb",
      name: "StrongBox HSM, KeyMint 3 & Weaver PIN Throttling",
      shortLabel: "StrongBox HSM",
      badge: "CHIP 05 · DISCRETE HSM",
      narrator: "StrongBox is a completely separate miniature security computer soldered onto the PCB — designed to resist even physical attacks and root compromise!",
      cloud: "I'm **StrongBox** (like Google's **Titan M2**)! I have my own CPU, RAM, internal flash, true random number generator, and side-channel shields. Even if someone roots Android, they STILL cannot extract keys sealed inside me!",
      internals: "**StrongBox** implements the **KeyMint** HAL inside a discrete tamper-resistant Secure Element rather than sharing the main SoC CPU with TrustZone. It provides three superpowers for security architects: (1) **Non-Exportable Keys** (`setIsStrongBoxBacked(true)`) that perform ECDSA/RSA/AES operations inside the HSM without raw key material ever leaving; (2) **Weaver Hardware Rate-Limiting**: your lockscreen PIN/password is verified against a Weaver token inside StrongBox with hardware-enforced exponential delays (up to 24h per guess), defeating offline brute-forcing; and (3) **Hardware Key Attestation & RKP (Remote Key Provisioning)**: signs X.509 certificates binding app keys to verified boot state and OS patch level.",
      specs: [
        "Discrete Silicon: Dedicated CPU, SRAM, flash, TRNG, and EM/glitch sensors",
        "Weaver Throttling: Hardware-enforced lockscreen PIN backoff (anti-brute-force)",
        "KeyMint 3 + RKP: Cloud-provisioned short-lived attestation keys (privacy-preserving)",
        "Insider Attack Resistance: Refuses firmware downgrade without factory reset"
      ],
      flow: ["KeyGen Request", "Keystore2 (Rust)", "KeyMint AIDL HAL", "StrongBox HSM", "Signed X.509 Cert Chain"],
      aospPaths: [
        "hardware/interfaces/security/keymint/aidl/",
        "hardware/interfaces/weaver/aidl/",
        "system/security/keystore2/"
      ],
      adbCommands: [
        { cmd: "adb shell pm list features | grep strongbox", note: "Verify StrongBox hardware security module availability & version" },
        { cmd: "adb shell dumpsys android.security.maintenance", note: "Inspect Keystore2 and KeyMint security maintenance state" }
      ],
      terms: ["StrongBox HSM", "Titan M2", "KeyMint 3", "Weaver Throttling", "Remote Key Provisioning (RKP)"],
      proTip: "During high-assurance mobile audits, confirm sensitive signing keys set `setIsStrongBoxBacked(true)` (with TEE fallback) and verify the server actually validates the **Attestation Certificate Chain** up to the Google Hardware Attestation Root CA!"
    },
    {
      id: "hw-battery",
      slabId: "hw-battery",
      name: "Fault Injection, Voltage Glitching & Side-Channel Defenses",
      shortLabel: "Glitch Guard",
      badge: "SLAB 04 · FAULT SECURITY",
      narrator: "Physical hardware hackers try injecting nanosecond voltage drops or EM pulses to skip signature checks — StrongBox & modern SoCs actively detect them!",
      cloud: "I'm **Slab 04**! In hardware security labs, researchers test **voltage glitching** and **EM fault injection** against bootloaders. Modern PMICs and StrongBox chips embed active glitch detectors, clock monitors, and active metal shield meshes!",
      internals: "Fault Injection (FI) attacks briefly crowbar a CPU's power rail (voltage glitching) or fire an electromagnetic pulse (EMFI) during a critical branch like `if (verify_signature() != OK) halt();` hoping to flip an instruction fetch. Modern Android Trust Silicon counters FI with: (1) **On-Die Voltage & Clock Glitch Detectors** inside StrongBox and SoC security islands that immediately zeroize SRAM and reset on anomalies; (2) **Redundant Hardened Control Flow** (`avb_slot_verify` double-checks critical booleans with multi-bit constants like `0xA5A55A5A` instead of `0`/`1`); and (3) **Constant-Time Crypto** mitigating timing and power-analysis (DPA/CPA) side channels.",
      specs: [
        "Glitch Sensors: On-die brownout, over-voltage, and clock-frequency anomaly traps",
        "Hardened Checks: Multi-bit magic constants resist single-bit fault flips",
        "Side-Channel Defense: Constant-time BoringSSL & masked StrongBox AES/ECC",
        "Active Mesh: Physical decapsulation/probing triggers instant key zeroization"
      ],
      flow: ["Power Rail Anomaly", "Glitch Detector Trigger", "HSM SRAM Zeroize", "Hardware Security Reset"],
      aospPaths: [
        "external/boringssl/crypto/constant_time_test.cc",
        "external/avb/libavb/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys battery", note: "Inspect PMIC voltage, current, and temperature telemetry" }
      ],
      terms: ["Voltage Glitching", "EMFI", "Constant-Time Crypto", "Active Shield Mesh", "Double-Check Branching"],
      proTip: "Never write security checks in native C/C++ with `memcmp()` on HMACs or tokens — use `CRYPTO_memcmp()` (constant-time) to eliminate timing side channels!"
    },
    {
      id: "hw-back",
      slabId: "hw-back",
      name: "Rear RF Perimeter, Embedded Secure Element (eSE) & UWB",
      shortLabel: "RF & eSE",
      badge: "SLAB 05 · RF SHELL",
      narrator: "Under the rear glass sits the contactless antenna perimeter: NFC, UWB ranging, and the Embedded Secure Element guarding digital car keys and transit passes!",
      cloud: "I'm **Slab 05**! Because NFC and UWB handle physical access (payments, smart locks, digital car keys), Android pairs **Scrambled Timestamp Sequences (STS)** on UWB against relay attacks and seals keys inside the **eSE**!",
      internals: "Digital car keys (CCC), tap-to-pay (EMV), and mobile IDs face **relay attacks** (forwarding radio signals across rooms). Android defends this rear RF slab via: (1) **UWB Precision Time-of-Flight (ToF)** with cryptographically protected **STS (Scrambled Timestamp Sequence)** frames, proving physical distance down to centimeters; (2) **Off-Host eSE Routing (SWP)** so NFC payment applets execute directly on tamper-resistant JavaCard silicon without touching Android's app processor; and (3) **Zero-Permission Isolation** requiring explicit `NFC` and `UWB_RANGING` grants.",
      specs: [
        "UWB STS: Cryptographic Time-of-Flight defeats wireless relay attacks",
        "eSE Isolation: Off-host JavaCard Secure Element handles EMV & CCC car keys",
        "NFC Polling Audit: Background apps cannot silently read NFC tags",
        "RF Separation: Dedicated AIDL HALs for NFC, UWB, and SecureElement"
      ],
      flow: ["RF Challenge", "UWB STS ToF Check", "NFC Controller (NCI)", "Off-Host eSE Applet", "Verified Tap"],
      aospPaths: [
        "hardware/interfaces/uwb/aidl/",
        "hardware/interfaces/secure_element/aidl/",
        "packages/modules/Nfc/"
      ],
      adbCommands: [
        { cmd: "adb shell dumpsys uwb", note: "Inspect UWB chip state, active ranging sessions, and UCI capabilities" },
        { cmd: "adb shell dumpsys secure_element", note: "List physical eSE and UICC Secure Element terminals" }
      ],
      terms: ["Relay Attack Defense", "UWB STS", "Embedded Secure Element (eSE)", "NCI / SWP", "Digital Car Key"],
      proTip: "Always test whether an NFC HCE payment or access service sets `android:requireDeviceUnlock=\"true\"` in `apduservice.xml` — otherwise a locked phone could still respond to unauthorized NFC reader probes!"
    }
  ],

  /* ========================================================================
     CH.02: 5-DECK SECURITY ARCHITECTURE TOWER (26 MODULES + 8 ATTESTATION STEPS)
     ======================================================================== */
  stackDecks: [
    {
      id: "layer-apps",
      layerIndex: 5,
      tierCode: "L5",
      shortName: "05. App Surface",
      title: "Deck 05 · App Attack Surface & Reverse Engineering",
      tag: "APK · IPC · RE",
      modules: [
        {
          id: "sec-app-manifest",
          iconKey: "app-manifest",
          shortLabel: "Manifest & Export",
          name: "AndroidManifest.xml Attack Surface & Exported Components",
          badge: "DECK 05 · RECON",
          narrator: "Every mobile security audit begins with `AndroidManifest.xml` — one stray `android:exported=\"true\"` opens a direct door into your app!",
          cloud: "Start every APK audit right here! Check **exported** Activities, Services, BroadcastReceivers, and ContentProviders, verify `debuggable=false`, `allowBackup=false`, and inspect **deep links** for untrusted URI inputs!",
          internals: "Since Android 12 (API 31), any component declaring an `<intent-filter>` MUST explicitly specify `android:exported`, eliminating accidental silent exports — yet developers frequently copy `android:exported=\"true\"` without a custom `android:permission` guard. Researchers audit: (1) **Exported Components** reachable by any malicious co-resident app; (2) **Deep Links & App Links** (`autoVerify=\"true\"` + `/.well-known/assetlinks.json` to prevent scheme hijacking); (3) **Flags** (`android:debuggable`, `android:allowBackup`, `android:usesCleartextTraffic`, `android:taskAffinity` for StrandHogg task hijacking); and (4) **Custom Permissions** (ensuring `protectionLevel=\"signature\"`, never `normal`).",
          specs: [
            "Rule #1: Audit every component with `android:exported=\"true\"` + no signature permission",
            "Task Hijacking: Set `taskAffinity=\"\"` or `launchMode=\"singleTask\"` to defeat StrandHogg",
            "Deep Links: Prefer verified HTTPS App Links (`assetlinks.json`) over custom schemes",
            "Backup Leakage: Configure `dataExtractionRules` (API 31+) to exclude secrets/tokens"
          ],
          flow: ["APK Extract", "Decode Binary Manifest", "Enumerate Exported", "Verify Permissions", "Audit Deep Links"],
          aospPaths: [
            "frameworks/base/core/java/android/content/pm/parsing/ParsingPackageUtils.java",
            "frameworks/base/services/core/java/com/android/server/pm/verify/domain/"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys package <pkg> | grep -E \"exported=|Activity|Provider|Receiver|flags=\"", note: "Enumerate exported components and debuggable/allowBackup flags directly on device" },
            { cmd: "adb shell pm get-app-links <pkg>", note: "Verify HTTPS App Link domain verification status (`verified` vs `none`)" }
          ],
          terms: ["android:exported", "App Links (assetlinks.json)", "StrandHogg taskAffinity", "protectionLevel=signature", "dataExtractionRules"],
          proTip: "Even when `android:allowBackup=\"false\"` is set on Android 12+, check `android:dataExtractionRules` for device-to-device transfer (`<device-transfer>`), which is separate from cloud backup!"
        },
        {
          id: "sec-app-ipc",
          iconKey: "sec-bug",
          shortLabel: "IPC & Intents",
          name: "Intents, PendingIntent Mutability & ContentProvider Audits",
          badge: "DECK 05 · IPC BUGS",
          narrator: "The #1 high-severity bug class in Android apps: Intent Redirection, mutable PendingIntents, and ContentProvider Path Traversal!",
          cloud: "Never trust an incoming `Intent` or `Uri`! Classic high-bounty bugs include forwarding a caller-supplied nested Intent (`Intent Redirection`), creating **mutable implicit `PendingIntent`s**, or concatenating `uri.getLastPathSegment()` into `new File()`!",
          internals: "Android's inter-app IPC surface accounts for a huge share of real-world mobile vulnerabilities: (1) **Intent Redirection**: an exported Activity extracts an embedded `Intent` extra (`getParcelableExtra(\"next\")`) and passes it to `startActivity()` — letting an attacker launch the victim's *non-exported* internal Activities or leak private `ContentProvider` URIs via `FLAG_GRANT_READ_URI_PERMISSION`. (2) **PendingIntent Hijacking**: creating a `FLAG_MUTABLE` PendingIntent with an *implicit* base Intent lets another app intercept it and fill in arbitrary targets/extras (Android 14+ now throws `IllegalArgumentException` for mutable implicit PendingIntents!). (3) **ContentProvider SQLi & Path Traversal**: unsanitized `selection` clauses or `openFile()` calls lacking `canonicalPath.startsWith(allowedDir)` allow arbitrary private file reads/overwrites.",
          specs: [
            "Android 14+ Defense: Throws on `FLAG_MUTABLE` + implicit `PendingIntent`",
            "Android 15 Safer Intents: Blocks implicit Intents from resolving non-exported components",
            "Path Traversal Fix: Always validate `file.canonicalPath.startsWith(baseDir.canonicalPath)`",
            "ContentProvider Fix: Use parameterized `?` queries & `FileProvider` with narrow `<paths>`"
          ],
          flow: ["Untrusted Caller App", "Crafted Intent / Uri", "Exported Component", "Missing Validation?", "Private Data / Component Access"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/am/PendingIntentRecord.java",
            "frameworks/base/services/core/java/com/android/server/wm/ActivityStarter.java"
          ],
          adbCommands: [
            { cmd: "adb shell am start -n <pkg>/<exported_activity> --es test \"audit\"", note: "Authorized test of an exported Activity's Intent extra handling" },
            { cmd: "adb shell content query --uri content://<authority>/", note: "Authorized probe of an exported ContentProvider's read access control" }
          ],
          terms: ["Intent Redirection", "FLAG_IMMUTABLE", "Safer Intents (API 35)", "ContentProvider Path Traversal", "FileProvider"],
          proTip: "When auditing `startActivityForResult` or proxy trampolines, check whether `Intent.FLAG_GRANT_READ_URI_PERMISSION` is stripped (`intent.removeFlags(...)`) before forwarding — otherwise an attacker can pivot into private `FileProvider` files!"
        },
        {
          id: "sec-app-webview",
          iconKey: "sec-radar",
          shortLabel: "WebView & JS",
          name: "WebView Security, JS Bridges & Origin Isolation",
          badge: "DECK 05 · WEBVIEW",
          narrator: "A misconfigured `WebView` turns a single XSS or untrusted deep link into full Java method invocation and private file theft!",
          cloud: "Always audit every `WebSettings` call! Enabling `setJavaScriptEnabled(true)` plus `@JavascriptInterface` on untrusted URLs — or leaving `setAllowFileAccessFromFileURLs(true)` on — hands attackers the keys to your app's sandbox!",
          internals: "Security researchers systematically audit 5 `WebView` settings: (1) **URL Origin Allowlisting**: verify `loadUrl()` and `shouldOverrideUrlLoading()` parse `Uri.parse(url)` strictly (`https` scheme + exact `host` equality, NEVER `url.startsWith(\"https://good.com\")` which `https://good.com.evil.com` bypasses!). (2) **JS Bridges**: `@JavascriptInterface` methods execute inside the app's Java process — never expose them to untrusted origins; use `WebViewCompat.addWebMessageListener()` with strict `allowedOriginRules` instead. (3) **File Access**: disable `setAllowFileAccess(false)`, `setAllowContentAccess(false)`, and `setAllowUniversalAccessFromFileURLs(false)`; serve local assets via `WebViewAssetLoader`. (4) **SSL Errors**: NEVER call `handler.proceed()` in `onReceivedSslError()`. (5) **SafeBrowsing & Renderer Isolation**: WebView renders HTML/JS inside an `isolated_app` sandbox process.",
          specs: [
            "Modern JS Bridge: `WebViewCompat.addWebMessageListener` with origin allowlist",
            "Local Assets: Use `WebViewAssetLoader` (HTTPS virtual origin) instead of `file://`",
            "SSL Trap: `onReceivedSslError -> handler.proceed()` = instant MITM vulnerability",
            "URL Check Bug: `startsWith()` / `contains()` host checks are trivially bypassable"
          ],
          flow: ["Deep Link / URL", "Strict Origin Check", "Isolated Renderer", "WebMessage Origin Gate", "Safe App Callback"],
          aospPaths: [
            "frameworks/base/core/java/android/webkit/WebView.java",
            "frameworks/base/core/java/android/webkit/WebSettings.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys webviewupdate", note: "Check installed Android System WebView provider and Chromium security version" }
          ],
          terms: ["@JavascriptInterface", "WebViewAssetLoader", "addWebMessageListener", "onReceivedSslError", "Origin Allowlist"],
          proTip: "Watch for `Uri.parse()` vs `java.net.URI` parser differentials on URLs with backslashes (`https://evil.com\\@trusted.com`) — always normalize and validate the exact `host` and `scheme` before loading or attaching auth headers!"
        },
        {
          id: "sec-app-storage",
          iconKey: "sec-vault",
          shortLabel: "Storage & Crypto",
          name: "App Data Storage, Keystore & Side-Channel Leaks",
          badge: "DECK 05 · DATA AUDIT",
          narrator: "Private files live inside `/data/data/<pkg>/`, yet careless logging, world-readable storage, or hardcoded keys still leak secrets!",
          cloud: "Audit where secrets rest! Check `SharedPreferences`, SQLite databases, external storage, **Logcat**, **Clipboard**, and **keyboard caches** — and verify real **AES-256-GCM** encryption backed by Android Keystore!",
          internals: "Android's App Sandbox protects `/data/data/<pkg>/` via Linux UID ownership (`0700`) and SELinux (`app_data_file`), while Scoped Storage (FUSE) restricts external `/sdcard` access. However, researchers routinely find four data-at-rest & leakage flaws: (1) **Hardcoded Secrets / Weak Crypto**: static AES keys in DEX/native `.so`, ECB mode (`AES/ECB/PKCS5Padding`), or static IVs; (2) **Keystore Misuse**: generating keys without `setUserAuthenticationRequired` or storing raw tokens in plaintext `SharedPreferences` on rooted/backed-up devices (note: `EncryptedSharedPreferences` in Jetpack Security was deprecated in favor of Tink + DataStore + Android Keystore); (3) **Logcat & Crash Leaks**: printing JWTs/PII in `Log.d()` or exception traces; (4) **Clipboard & Snapshot Leaks**: sensitive fields copied to clipboard without `EXTRA_IS_SENSITIVE` or captured in Recents thumbnails without `FLAG_SECURE`.",
          specs: [
            "Recommended Crypto: Tink / AES-256-GCM with random 96-bit IV + Keystore Master Key",
            "Clipboard Hygiene: Tag secrets with `ClipDescription.EXTRA_IS_SENSITIVE` (API 33+)",
            "External Storage: Never write tokens/PII to `/sdcard` or `getExternalFilesDir()`",
            "Log Hygiene: Strip `Log.d/v` in release builds via R8 `-assumenosideeffects`"
          ],
          flow: ["Secret Token", "Android Keystore Key", "Tink AES-256-GCM", "App-Private DataStore", "FBE Hardware Crypto"],
          aospPaths: [
            "frameworks/base/keystore/java/android/security/keystore/",
            "packages/providers/MediaProvider/"
          ],
          adbCommands: [
            { cmd: "adb shell run-as <debuggable_pkg> ls -la shared_prefs databases files", note: "Audit private files of your own debuggable build cleanly via run-as" },
            { cmd: "adb logcat -d | grep -iE \"Bearer |eyJ|password|token\" | head -n 20", note: "Audit Logcat output for accidental credential or JWT leaks during QA" }
          ],
          terms: ["Android Keystore", "AES-256-GCM", "Google Tink", "EXTRA_IS_SENSITIVE", "Scoped Storage"],
          proTip: "Always check `databases/` for SQLite `-wal` (Write-Ahead Log) files and `cache/http/` (OkHttp disk cache) — apps often clear their main DB on logout while leaving session responses cached on disk!"
        },
        {
          id: "sec-app-re",
          iconKey: "sec-hook",
          shortLabel: "APK / DEX & RE",
          name: "Static & Dynamic Analysis (APK, JADX, Ghidra & Frida)",
          badge: "DECK 05 · RE TOOLKIT",
          narrator: "An APK is a signed ZIP archive containing Dalvik bytecode (`.dex`) and native ARM64 ELF binaries (`.so`) — every researcher needs both static and dynamic lenses!",
          cloud: "Time to inspect the binary! Use **apktool / JADX** for static DEX & Manifest review, **Ghidra** for native `.so` JNI libraries, and authorized **Frida** instrumentation to trace runtime crypto, IPC, and API calls!",
          internals: "Authorized Android security assessments pair **static analysis** with **dynamic instrumentation**: (1) **Static Recon**: verify signatures with `apksigner verify --verbose`, unpack resources with `apktool`, decompile `classes*.dex` with **JADX** (handling R8/ProGuard obfuscation via call-graph & string cross-references), and analyze `lib/arm64-v8a/*.so` ELF binaries in **Ghidra** or `readelf`/`nm` (checking RELRO, NX, Stack Canaries, PAC/BTI notes, and 16 KB `LOAD` alignment). (2) **Dynamic Auditing**: on authorized test devices, researchers inspect traffic with an MITM proxy, trace Binder/Java/JNI calls with **Frida** (`Java.perform`, `Interceptor.attach`), and monitor file/network syscalls to validate actual runtime behavior against the threat model.",
          specs: [
            "Static Tools: `apksigner`, `apktool`, `jadx-gui`, `Ghidra`, `readelf -l/-d`",
            "ELF Hardening Check: Full RELRO, PIE, NX Stack, Stack Canary, PAC/BTI, 16KB Align",
            "Dynamic Tools: `adb`, `dumpsys`, Perfetto, authorized `Frida` / `objection` hooks",
            "Split APKs (AAB): Pull all base + ABI + config splits (`pm path <pkg>`) before analysis"
          ],
          flow: ["pm path -> Pull APKs", "apksigner Verify", "JADX (DEX) + Ghidra (.so)", "Authorized Runtime Trace", "Security Audit Report"],
          aospPaths: [
            "tools/apksig/",
            "art/dexdump/"
          ],
          adbCommands: [
            { cmd: "adb shell pm path <pkg>", note: "Locate base.apk and all split_config.*.apk paths on an authorized test device" },
            { cmd: "apksigner verify --verbose --print-certs base.apk", note: "Inspect APK Signature Scheme v2/v3/v3.1/v4 and signing certificate SHA-256" }
          ],
          terms: ["JADX", "Ghidra ARM64", "apksigner", "ELF RELRO/PIE/NX", "Authorized Frida Audit"],
          proTip: "Modern Play Store apps ship as **Split APKs (AAB)**. Always pull EVERY path returned by `adb shell pm path <pkg>` — native `.so` libraries live inside `split_config.arm64_v8a.apk`, not `base.apk`!"
        }
      ]
    },
    {
      id: "layer-framework",
      layerIndex: 4,
      tierCode: "L4",
      shortName: "04. Framework",
      title: "Deck 04 · Framework Security & Access Control",
      tag: "PERMS · KEYSTORE2 · TLS",
      modules: [
        {
          id: "sec-fw-perms",
          iconKey: "sec-shield",
          shortLabel: "Perms & AppOps",
          name: "Permission Manager, Protection Levels & AppOps",
          badge: "DECK 04 · ACCESS CTRL",
          narrator: "Every sensitive Android API gates access through two layers: declared Permissions and dynamic per-operation AppOps!",
          cloud: "Not all permissions are equal! **Normal** permissions auto-grant, **Dangerous** permissions prompt the user (with one-time & auto-revoke), **Signature** permissions require matching signing certs, and **Privileged** ones require `/system/priv-app` + an XML allowlist!",
          internals: "`PermissionManagerService` enforces install-time and runtime capabilities, while **`AppOpsManager`** tracks fine-grained runtime state (`MODE_ALLOWED`, `MODE_FOREGROUND`, `MODE_IGNORED`, `MODE_ERRORED`) and access history. Android 14–16 tightened privacy with: **Selected Photos Access** (`READ_MEDIA_VISUAL_USER_SELECTED`), **Foreground Service type enforcement** (`FOREGROUND_SERVICE_*` permissions), **Auto-Revoke** for hibernated apps, and **Restricted Settings** blocking sideloaded apps from trivially requesting Accessibility or Notification Listener abuse!",
          specs: [
            "Protection Levels: normal | dangerous | signature | privileged | role",
            "AppOps: Tracks exact access timestamps, attribution tags, and foreground-only gates",
            "Restricted Settings: Shields Accessibility & NotificationListener from sideload abuse",
            "Android 14-16: Selected Photos Access + mandatory typed FGS permissions"
          ],
          flow: ["App API Call", "Binder UID Check", "PermissionManager", "AppOpsManager NoteOp", "Granted / SecurityException"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/pm/permission/",
            "frameworks/base/services/core/java/com/android/server/appop/AppOpsService.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys package <pkg> | grep -A 25 \"requested permissions:\"", note: "Audit all requested and granted permissions for a package" },
            { cmd: "adb shell cmd appops get <pkg>", note: "Inspect live AppOps modes and recent sensitive operation timestamps" }
          ],
          terms: ["PermissionManager", "AppOpsManager", "ProtectionLevel", "Restricted Settings", "Attribution Tags"],
          proTip: "When auditing OEM pre-installed apps in `/system/priv-app`, check `/etc/permissions/privapp-permissions-*.xml` — overly broad privileged grants on exported OEM components are a classic source of LPE (Local Privilege Escalation) bugs!"
        },
        {
          id: "sec-fw-pms",
          iconKey: "fw-pms",
          shortLabel: "PMS & Signing",
          name: "APK Signing Schemes (v2/v3.1/v4) & Package Verification",
          badge: "DECK 04 · INTEGRITY",
          narrator: "Signing certificates define app identity and update authority — APK Signature Scheme v2+ closed historic ZIP-tampering bugs like Janus!",
          cloud: "Why did Android invent **APK Sig v2 & v3**? Old JAR v1 signatures left ZIP headers unsigned (allowing the **Janus** DEX-prepend attack)! v2 hashes the entire APK binary block, and v3/v3.1 adds cryptographic **key rotation**!",
          internals: "`PackageManagerService` enforces cryptographic continuity on every install and update: **v2** (API 24+) computes a Merkle-style digest over the whole ZIP file (excluding only the Signing Block itself), preventing ZIP-structure spoofing. **v3 / v3.1** embeds a `Proof-of-Rotation` signing lineage so developers can rotate compromised keys safely while preserving UID continuity (v3.1 targets SDK >=33 cleanly). **v4** stores a detached Merkle tree for IncrementalFS streaming installs. Meanwhile, `android:sharedUserId` is **deprecated** because sharing a Linux UID collapses sandbox isolation between apps.",
          specs: [
            "v1 (JAR): Deprecated & vulnerable to Janus on legacy APIs; minSdk 30+ requires v2+",
            "v2/v3/v3.1: Whole-APK binary integrity + cryptographic key-rotation lineage",
            "v4: Detached Merkle tree for Play Incremental Delivery",
            "sharedUserId: Deprecated (never share UIDs between untrusted or complex apps)"
          ],
          flow: ["APK Install", "ApkSignatureVerifier", "v2/v3.1 Block Digest", "Cert Lineage Match", "UID Assignment"],
          aospPaths: [
            "frameworks/base/core/java/android/util/apk/ApkSignatureVerifier.java",
            "frameworks/base/services/core/java/com/android/server/pm/InstallPackageHelper.java"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys package <pkg> | grep -E \"signatures:|apkSigningVersion\"", note: "Verify active APK signing scheme version (2/3/4) on device" }
          ],
          terms: ["APK Sig v2/v3.1", "Janus CVE", "Proof-of-Rotation", "sharedUserId Deprecation", "PackageVerifier"],
          proTip: "Check `apkSigningVersion` during audits: any app still supporting v1-only signatures or legacy `sharedUserId` with a wide-attack-surface companion app is an immediate architecture finding."
        },
        {
          id: "sec-fw-ipc-guard",
          iconKey: "fw-ipc",
          shortLabel: "Binder Auth",
          name: "System Service Binder Auth & Confused Deputy Bugs",
          badge: "DECK 04 · SYSTEM_SERVER",
          narrator: "Inside `system_server`, one misplaced `clearCallingIdentity()` or missing `getCallingUid()` check turns a system service into a Confused Deputy!",
          cloud: "Auditing AOSP or OEM system services? Always inspect **Binder caller verification**! Remember: `Binder.getCallingUid()` comes from the **kernel** and cannot be spoofed — whereas a `packageName` string passed as an argument CAN be spoofed!",
          internals: "A huge class of Android platform CVEs live in `system_server` Binder endpoints (`I*.aidl` implementations): (1) **Package/UID Mismatch**: trusting a caller-supplied `String packageName` without calling `AppOpsManager.checkPackage(Binder.getCallingUid(), packageName)`; (2) **`enforceCallingOrSelfPermission` Trap**: using `OrSelf` instead of `enforceCallingPermission` allows an unprivileged caller to pass the check whenever `system_server` itself holds that permission (especially after `clearCallingIdentity()`); (3) **Parcel Mismatch (CVE-2017-13288 class)**: custom `Parcelable` `writeToParcel()` / `createFromParcel()` reading different byte counts can smuggle spoofed `Intent`s across `system_server`!",
          specs: [
            "Unforgeable ID: Always use `Binder.getCallingUid()` / `getCallingPid()` from kernel",
            "Classic Bug #1: Trusting caller-supplied `packageName` without `checkPackage()`",
            "Classic Bug #2: `enforceCallingOrSelfPermission` after `clearCallingIdentity()`",
            "Classic Bug #3: Asymmetric `Parcelable` read/write causing Bundle smuggling"
          ],
          flow: ["Untrusted Binder Call", "Kernel Stamps UID/PID", "enforceCallingPermission", "checkPackage(uid, pkg)", "Safe clearCallingIdentity"],
          aospPaths: [
            "frameworks/base/core/java/android/os/Binder.java",
            "frameworks/base/services/core/java/com/android/server/"
          ],
          adbCommands: [
            { cmd: "adb shell service list", note: "Enumerate all registered system Binder services (attack surface inventory)" },
            { cmd: "adb shell dumpsys binder_calls_stats", note: "Inspect top Binder endpoints called across system_server" }
          ],
          terms: ["Confused Deputy", "Binder.getCallingUid()", "clearCallingIdentity()", "Parcelable Mismatch", "checkPackage"],
          proTip: "When reviewing OEM system services (written in Java/Kotlin or C++), grep for `clearCallingIdentity()` and `enforceCallingOrSelfPermission` — verify every `clearCallingIdentity()` is wrapped in `try { ... } finally { restoreCallingIdentity(token); }` AFTER all permission checks!"
        },
        {
          id: "sec-fw-keystore",
          iconKey: "sec-key",
          shortLabel: "Keystore2",
          name: "Keystore2 (Rust), KeyMint & Auth-Bound Keys",
          badge: "DECK 04 · CRYPTO CORE",
          narrator: "Rewritten in Memory-Safe Rust in Android 12+, `keystore2` enforces per-UID key isolation and delegates crypto directly to TEE/StrongBox!",
          cloud: "I'm **Keystore2** — one of Android's flagship **Rust** security daemons! Every app gets its own isolated key namespace, and keys never leave TEE or StrongBox hardware in plaintext!",
          internals: "`keystore2` replaces the legacy C++ `keystore` daemon with a memory-safe **Rust** service backed by SQLite metadata (`/data/misc/keystore`) and **KeyMint** AIDL HALs (TEE + StrongBox). Every key blob is encrypted by hardware keys and cryptographically bound to the owning app's `UID` + `SELinux` context + key usage authorizations (`PURPOSE_ENCRYPT`, `BLOCK_MODE_GCM`, `USER_AUTHENTICATION_REQUIRED`, `UNLOCKED_DEVICE_REQUIRED`). Even if another app reads the SQLite file or calls Keystore2, the hardware refuses to unwrap a blob whose bound UID doesn't match the kernel-authenticated Binder caller.",
          specs: [
            "Language: Memory-safe Rust (`system/security/keystore2`)",
            "Isolation: Keys bound to Linux UID + SELinux context + usage tags in hardware",
            "Auth-Bound: `setUserAuthenticationParameters(0, AUTH_BIOMETRIC_STRONG)` per-use auth",
            "Anti-Downgrade: `setInvalidatedByBiometricEnrollment(true)` invalidates key on new finger"
          ],
          flow: ["App KeyStore API", "Keystore2 (Rust)", "UID + Auth Token Check", "KeyMint TEE / StrongBox", "Hardware Crypto Op"],
          aospPaths: [
            "system/security/keystore2/src/",
            "hardware/interfaces/security/keymint/aidl/"
          ],
          adbCommands: [
            { cmd: "adb shell ps -AZ | grep keystore2", note: "Confirm keystore2 process runs in its dedicated `u:r:keystore:s0` SELinux domain" }
          ],
          terms: ["Keystore2 (Rust)", "KeyMint", "Auth-Bound Keys", "Biometric Invalidation", "Per-UID Namespace"],
          proTip: "For high-security signing keys, check that `setInvalidatedByBiometricEnrollment(true)` is enabled AND `setUnlockedDeviceRequired(true)` is set so keys cannot operate while the device is locked!"
        },
        {
          id: "sec-fw-netsec",
          iconKey: "sec-shield",
          shortLabel: "TLS & Pinning",
          name: "Network Security Config, CA Trust & Certificate Pinning",
          badge: "DECK 04 · NETWORK SEC",
          narrator: "Since Android 7 (API 24), apps ignore user-installed MITM certificates by default — and `network_security_config.xml` controls TLS pinning and cleartext!",
          cloud: "Testing an app's network security? Inspect `res/xml/network_security_config.xml`! Check for `cleartextTrafficPermitted=\"true\"`, accidental `<certificates src=\"user\"/>` in release builds, and **SPKI SHA-256 certificate pins**!",
          internals: "Android's **Conscrypt** (BoringSSL-backed) TLS provider enforces `NetworkSecurityConfig` declaratively: (1) **CA Separation**: Release builds (`targetSdk >= 24`) trust ONLY `<certificates src=\"system\"/>` (managed via the updatable **Mainline Conscrypt APEX** since Android 14), blocking user-installed proxy CAs by default; `<debug-overrides>` safely restricts user CAs to `debuggable=\"true\"` builds only. (2) **Cleartext Block**: `cleartextTrafficPermitted=\"false\"` (default API 28+) blocks plaintext HTTP. (3) **Pinning & CT**: `<pin-set>` pins Subject Public Key Info (SPKI) SHA-256 hashes (always include a backup pin + expiration date!), while Android 16 adds declarative **Certificate Transparency** enforcement (`certificateTransparency`).",
          specs: [
            "Default Trust (API 24+): System CAs ONLY — User CAs ignored in release builds",
            "Android 14+ Root Store: System CAs updated via Conscrypt Mainline APEX",
            "Pinning: Pin SPKI SHA-256 (leaf or intermediate) + backup key + expiry date",
            "Android 16: Built-in declarative Certificate Transparency (CT) in NetworkSecurityConfig"
          ],
          flow: ["HTTPS Connect", "Conscrypt / BoringSSL", "NetworkSecurityConfig", "System CA + SPKI Pin + CT", "Verified TLS 1.3"],
          aospPaths: [
            "frameworks/base/core/java/android/security/net/config/",
            "external/conscrypt/"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys netd", note: "Inspect DNS-over-TLS (Private DNS) and network policy state" },
            { cmd: "adb shell ls /apex/com.android.conscrypt/cacerts | wc -l", note: "Count active system root CAs delivered by the Conscrypt Mainline APEX" }
          ],
          terms: ["network_security_config.xml", "Conscrypt APEX", "SPKI SHA-256 Pin", "User vs System CA", "Certificate Transparency"],
          proTip: "During APK audits, always inspect `network_security_config.xml` for `<trust-anchors><certificates src=\"user\"/></trust-anchors>` left inside `<base-config>` instead of `<debug-overrides>` — that silently disables Android's user-CA protection in production!"
        },
        {
          id: "sec-fw-integrity",
          iconKey: "sec-key",
          shortLabel: "Attestation",
          name: "Hardware Key Attestation & Play Integrity API",
          badge: "DECK 04 · ATTESTATION",
          narrator: "Client-side root checks can always be hooked — cryptographic Hardware Key Attestation proves device integrity to your backend server!",
          cloud: "Stop relying solely on client-side `File(\"/system/bin/su\").exists()` checks! **Hardware Key Attestation** embeds `verifiedBootState`, `deviceLocked`, and `osPatchLevel` inside an X.509 cert signed by StrongBox/TEE!",
          internals: "To distinguish genuine unmodified devices from tampered environments, Android offers two server-verified layers: (1) **Android Hardware Key Attestation**: the backend sends a fresh cryptographic **challenge nonce**; the app generates a KeyMint keypair with `setAttestationChallenge(nonce)` and returns the X.509 certificate chain. The server verifies the chain up to the Google Hardware Attestation Root CA, checks CRL revocation, confirms the nonce matches, and inspects the ASN.1 `KeyDescription` extension (`verifiedBootState == Verified`, `deviceLocked == true`, `osPatchLevel`, and app signing cert digest). (2) **Play Integrity API**: adds Google-signed verdicts (`MEETS_STRONG_INTEGRITY`, `MEETS_DEVICE_INTEGRITY`, `MEETS_BASIC_INTEGRITY`) backed by hardware attestation on Android 13+.",
          specs: [
            "Root of Trust: Google Hardware Attestation Root CA (verified server-side!)",
            "Embedded Claims: `verifiedBootState`, `deviceLocked`, `osPatchLevel`, `attestationApplicationId`",
            "Play Integrity: `MEETS_STRONG_INTEGRITY` requires StrongBox/TEE hardware verdict",
            "Anti-Replay: Always bind a fresh single-use server nonce to every attestation"
          ],
          flow: ["Server Nonce", "KeyMint KeyGen", "StrongBox Signs X.509", "Send Cert Chain", "Server Validates Root CA + Claims"],
          aospPaths: [
            "hardware/interfaces/security/keymint/aidl/android/hardware/security/keymint/KeyCreationResult.aidl",
            "system/security/keystore2/"
          ],
          adbCommands: [
            { cmd: "adb shell getprop ro.boot.vbmeta.digest", note: "Read the verified boot vbmeta SHA-256 digest embedded in attestation claims" }
          ],
          terms: ["Hardware Key Attestation", "Play Integrity API", "MEETS_STRONG_INTEGRITY", "KeyDescription ASN.1", "Challenge Nonce"],
          proTip: "Any attestation check performed ONLY on the client device is meaningless — a researcher with dynamic instrumentation can simply return `true`. Verification MUST happen on your backend server with a single-use nonce!"
        }
      ]
    },
    {
      id: "layer-hal",
      layerIndex: 3,
      tierCode: "L3",
      shortName: "03. Native & ART",
      title: "Deck 03 · Native Hardening, Rust HALs & ART Sandboxing",
      tag: "RUST · SCUDO · ISOLATED",
      modules: [
        {
          id: "sec-hal-rust",
          iconKey: "sec-shield",
          shortLabel: "Rust in AOSP",
          name: "Memory-Safe Rust in AOSP & Stable AIDL HALs",
          badge: "DECK 03 · MEMORY SAFETY",
          narrator: "Memory safety bugs caused ~76% of Android security vulnerabilities in 2019 — adopting Rust for new native AOSP code drove that share under 24%!",
          cloud: "C/C++ buffer overflows and Use-After-Frees ruled Android exploits for a decade. Now Google writes new privileged services — `keystore2`, **UWB**, **Bluetooth**, **pvmfw**, and **DNS Resolver** — in **Memory-Safe Rust**!",
          internals: "Android's largest structural security victory over the past five years is transitioning new native OS components from C/C++ to **Rust** (alongside Java/Kotlin). Because Android's **Stable AIDL** compiler generates native Rust Binder stubs directly (`aidl_interface`), HALs and system daemons gain compile-time borrow checking, bounds-checked slices, and zero data races without GC pauses. Google Security reported that as Rust adoption scaled across Android 12–16, memory safety vulnerabilities dropped from **76% (2019)** to **under 24%**, with near-zero memory-safety CVEs discovered in Android's Rust codebase.",
          specs: [
            "Impact: Memory-safety CVEs dropped from ~76% (2019) to <24% of Android vulns",
            "Rust Components: `keystore2`, `uwb_core`, `dnsresolver`, `pvmfw`, `crosvm`, `Bluetooth`",
            "Binder Integration: First-class Rust AIDL backend + Rust Binder driver work",
            "Defense Strategy: Eliminate entire UAF/OOB bug classes at compile time"
          ],
          flow: ["AIDL Interface", "Rust Compiler Borrow Check", "Zero-Cost Bounds Check", "Safe Native Daemon"],
          aospPaths: [
            "system/security/keystore2/",
            "packages/modules/Virtualization/pvmfw/",
            "frameworks/native/libs/binder/rust/"
          ],
          adbCommands: [
            { cmd: "adb shell lshal | head -n 25", note: "List active vendor and framework Stable AIDL HAL boundaries" }
          ],
          terms: ["Rust in AOSP", "Memory Safety", "Rust AIDL Backend", "Borrow Checker", "Stable AIDL HAL"],
          proTip: "For vulnerability researchers, shifting focus toward **legacy C/C++ vendor HALs** (camera, audio, proprietary DSP/NPU blobs) is where memory corruption bugs still cluster compared to AOSP's modern Rust services."
        },
        {
          id: "sec-hal-media",
          iconKey: "sec-vault",
          shortLabel: "Media Sandbox",
          name: "Post-Stagefright Media & Codec Isolation",
          badge: "DECK 03 · SANDBOXING",
          narrator: "After Stagefright (2015), Android shattered the monolithic `mediaserver` into tiny, strictly sandboxed parser processes!",
          cloud: "Parsing untrusted MP4s, WebP images, or audio streams over the internet is super risky! Android runs codecs inside **`media.swcodec`** and **`media.extractor`** — stripped of filesystem access, network access, and wrapped in tight `seccomp-bpf` filters!",
          internals: "Historically, a single memory bug in `mediaserver` gave remote attackers camera, mic, and high-privilege system access. Android re-architected media into **least-privilege microservices**: (1) `media.extractor` parses untrusted container headers (MP4/MKV/MP3) with minimal SELinux permissions and strict `seccomp-bpf` allowlists; (2) `media.swcodec` executes software decoders inside a **Project Mainline APEX** (`com.android.media.swcodec`) so critical codec CVEs patch via Google Play without OEM OTAs; (3) **Integer Overflow Sanitizer (`IntSan`)** and **CFI** compile right into `libstagefright` and codecs in production builds!",
          specs: [
            "Process Split: `mediaserver` split into `media.extractor`, `media.swcodec`, `cameraserver`, `audioserver`",
            "Production Sanitizers: BoundSan, IntSan, and LLVM CFI compiled into media parsers",
            "Mainline APEX: Codec zero-days patched directly via Google Play System Updates",
            "seccomp-bpf: Software codecs restricted to ~50 essential Linux syscalls"
          ],
          flow: ["Untrusted MP4 / Image", "media.extractor (CFI+IntSan)", "DMA-BUF Handoff", "media.swcodec (APEX + seccomp)", "Safe Decoded Frame"],
          aospPaths: [
            "frameworks/av/media/extractors/",
            "frameworks/av/services/mediacodec/",
            "packages/modules/Media/"
          ],
          adbCommands: [
            { cmd: "adb shell ps -AZ | grep -E \"media|codec|camera|audio\"", note: "Inspect separate UIDs and SELinux domains of split media processes" }
          ],
          terms: ["Post-Stagefright Split", "media.swcodec APEX", "Production IntSan/BoundSan", "LLVM CFI", "seccomp-bpf"],
          proTip: "Running `adb shell ps -AZ | grep media` shows least-privilege architecture in action: notice how `media.extractor`, `media.swcodec`, and `cameraserver` each occupy distinct SELinux domains so a parser crash cannot touch the camera!"
        },
        {
          id: "sec-hal-scudo",
          iconKey: "sec-shield",
          shortLabel: "CFI & SCS",
          name: "LLVM CFI, ShadowCallStack & Bionic Hardening",
          badge: "DECK 03 · COMPILER DEF",
          narrator: "Even when a memory bug exists in native C/C++, compiler-inserted Control Flow Integrity (CFI) and ShadowCallStack block code execution!",
          cloud: "Found a C++ vtable overwrite or stack overflow? Android compiles critical native libraries with **LLVM CFI** (verifying indirect call target types), **ShadowCallStack** (storing return addresses in a separate `x18`-guarded stack), and **FORTIFY**!",
          internals: "AOSP's Soong build system enforces aggressive production exploit mitigations across system and HAL binaries: (1) **LLVM Control Flow Integrity (CFI)**: inserts fast jump-table checks before every virtual function call and function-pointer call, aborting vtable-hijacking exploits; (2) **ARM64 ShadowCallStack (SCS)**: saves return addresses to a separate randomized shadow stack pointed to by reserved register `x18` (replaced by hardware **PAC** on ARMv8.3+/ARMv9 CPUs); (3) **Bionic FORTIFY**: compile-time + runtime buffer bounds checks on `memcpy`/`strcpy`; (4) **Integer/Bounds Sanitizers** (`-fsanitize=signed-integer-overflow,bounds`) shipped in production media, Bluetooth, and NFC libraries.",
          specs: [
            "LLVM CFI: Blocks vtable hijacking & arbitrary indirect-call redirects",
            "ShadowCallStack (SCS): Separate `x18` return-address stack defeats classic stack ROP",
            "Bionic FORTIFY: Runtime bounds checking on string & memory libc routines",
            "Full RELRO + PIE + NX: Makes GOT read-only and blocks shellcode execution"
          ],
          flow: ["Indirect Call / Return", "LLVM CFI Type Check", "SCS / PAC Return Verify", "Violation -> SIGABRT"],
          aospPaths: [
            "build/soong/cc/sanitize.go",
            "bionic/libc/include/bits/fortify/"
          ],
          adbCommands: [
            { cmd: "adb shell readelf -l /system/bin/mediaserver 2>/dev/null | grep -E \"GNU_RELRO|GNU_STACK\"", note: "Verify ELF security headers (Full RELRO and non-executable stack)" }
          ],
          terms: ["LLVM CFI", "ShadowCallStack (x18)", "Bionic FORTIFY", "Full RELRO", "BoundSan"],
          proTip: "When auditing third-party NDK `.so` libraries inside an APK, run `readelf -d` and `readelf -l` to check for `BIND_NOW` (Full RELRO), `GNU_STACK` (`RW`, never `RWE`), and `__stack_chk_fail` stack canaries!"
        },
        {
          id: "sec-art-sandbox",
          iconKey: "app-sandbox",
          shortLabel: "Isolated Apps",
          name: "App Sandbox, `isolatedProcess` & AppZygote",
          badge: "DECK 03 · ISOLATION",
          narrator: "Android's strongest app-level sandbox isn't `untrusted_app` — it's `isolated_app`, which has ZERO direct filesystem, network, or Binder access!",
          cloud: "Handling untrusted HTML, PDFs, or third-party SDKs? Move them into an **`android:isolatedProcess=\"true\"`** Service! It gets a throwaway ephemeral UID (`u0_i*`), zero permissions, and can ONLY talk through the single Binder channel you hand it!",
          internals: "Every normal app gets a persistent Linux UID (`10000+`, `u0_a*`) and SELinux `untrusted_app` domain. For ultra-high-risk workloads (like Chrome/WebView HTML/JS renderers or untrusted file parsers), Android provides **`isolatedProcess`** (`u0_i*`, UID `90000–99999`, SELinux `isolated_app`): an isolated process has **no** declared permissions, **no** access to `/data/data/<pkg>`, **no** network sockets, and **no** ServiceManager lookup — it can communicate strictly via the bound `IBinder` or passed `ParcelFileDescriptor`s. **AppZygote** pre-forks pools of isolated services cleanly, and Android 14+ **SDK Runtime** (`sdk_sandbox`) isolates ad SDKs into a separate sandbox process!",
          specs: [
            "Normal App UID: `10000-19999` (`u0_a*`) -> `u:r:untrusted_app:s0`",
            "Isolated UID: `90000-99999` (`u0_i*`) -> `u:r:isolated_app:s0` (0 perms, 0 disk, 0 net)",
            "SDK Runtime: Separates third-party ad/analytics SDKs from host app's private data",
            "AppZygote: Fast preloading for isolated multi-process renderers"
          ],
          flow: ["Untrusted Input", "Bind isolatedProcess", "u0_i* Ephemeral UID", "No Disk / No Net / No Perms", "Return Parsed Result"],
          aospPaths: [
            "frameworks/base/services/core/java/com/android/server/am/ProcessList.java",
            "system/sepolicy/private/isolated_app.te"
          ],
          adbCommands: [
            { cmd: "adb shell ps -AZ | grep isolated_app", note: "Observe live Chrome/WebView isolated renderer sandboxes (`u0_i*`)" }
          ],
          terms: ["isolatedProcess", "isolated_app SELinux", "AppZygote", "SDK Runtime", "Ephemeral UID (u0_i*)"],
          proTip: "Recommending `android:isolatedProcess=\"true\"` for apps that parse untrusted binary formats (PDF, archives, custom protocols) in native C/C++ is one of the highest-impact architectural mitigations you can propose in a security review!"
        },
        {
          id: "sec-art-jdwp",
          iconKey: "sec-hook",
          shortLabel: "JDWP & Debug",
          name: "JDWP, `run-as`, `ptrace` & Instrumentation Boundaries",
          badge: "DECK 03 · RUNTIME",
          narrator: "How does Android stop apps or ADB shell from attaching a debugger (`ptrace` / JDWP) to production apps?",
          cloud: "On `user` production builds, **`ro.debuggable=0`** locks down JDWP debugging, `run-as`, and `ptrace`! Only an app that explicitly sets `android:debuggable=\"true\"` opens a JDWP socket or allows `run-as`!",
          internals: "Android tightly restricts runtime introspection on production `user` builds (`ro.debuggable=0`): (1) **JDWP**: ART only starts the `libadbconnection` JDWP thread if `android:debuggable=\"true\"` (or `ro.debuggable=1` on `userdebug` builds); (2) **`run-as`**: a setuid binary that verifies the target package is `debuggable` in `/data/system/packages.list` before switching UID; (3) **`ptrace` & SELinux**: `untrusted_app` is strictly forbidden by SELinux (`neverallow`) from `ptrace`-attaching to other UIDs, and `PR_SET_DUMPABLE=0` blocks `/proc/<pid>/mem` reads on non-debuggable apps; (4) **JVMTI Agents**: ART only loads runtime JVMTI profiling agents into debuggable apps (or via `profileable` restricted telemetry).",
          specs: [
            "Production `user` Build: `ro.debuggable=0`, `ro.secure=1`",
            "JDWP Gate: Disabled in ART unless app has `android:debuggable=\"true\"`",
            "ptrace Block: SELinux denies cross-app ptrace; `PR_SET_DUMPABLE=0` guards `/proc/pid/mem`",
            "userdebug vs user: Always verify final security posture on a `user` release build"
          ],
          flow: ["Debug / Attach Attempt", "Check ro.debuggable", "Check app debuggable", "SELinux ptrace Gate", "Denied on Release!"],
          aospPaths: [
            "system/core/run-as/run-as.cpp",
            "art/adbconnection/adbconnection.cc"
          ],
          adbCommands: [
            { cmd: "adb shell getprop ro.build.type && adb shell getprop ro.debuggable", note: "Verify whether device is a `user` (production) or `userdebug` test build" },
            { cmd: "adb jdwp", note: "List PIDs currently exposing a JDWP debugger transport" }
          ],
          terms: ["ro.debuggable", "JDWP", "run-as", "PR_SET_DUMPABLE", "user vs userdebug"],
          proTip: "Finding `android:debuggable=\"true\"` in a production Play Store APK is a critical finding: anyone with USB access can run `adb shell run-as <pkg>` to read the entire private `/data/data/<pkg>` directory without root!"
        },
        {
          id: "sec-hal-jni",
          iconKey: "art-jni",
          shortLabel: "JNI & .so Audit",
          name: "JNI Bridge & Native `.so` Vulnerability Auditing",
          badge: "DECK 03 · NATIVE BUGS",
          narrator: "Crossing from memory-safe Kotlin/Java into C/C++ via JNI drops all Java bounds checks — making native `.so` libraries a favorite bug-hunting target!",
          cloud: "Kotlin protects you from buffer overflows — until you call `external fun`! Once execution crosses **JNI**, raw pointers, unchecked `jsize` lengths, integer overflows, and exported C symbols are fair game for memory-safety bugs!",
          internals: "When auditing APK native libraries (`lib/arm64-v8a/*.so`), researchers focus on four high-yield areas: (1) **Entry Points**: enumerate `Java_*` static JNI exports and `JNI_OnLoad` (`RegisterNatives`) dynamic registrations in Ghidra; (2) **Input Validation**: untrusted `jbyteArray` / `jstring` lengths passed into `malloc(len + header)` causing integer wrap-around and heap buffer overflow; (3) **Hardcoded Native Secrets**: API keys, TLS pins, or custom XOR obfuscators hidden in `.rodata` (still readable via `strings` or runtime hooks!); (4) **Memory Management**: `GetByteArrayElements` leaks, dangling C++ raw pointers cast to `jlong` handles (`long nativePtr`) passed from Java — classic Use-After-Free if an attacker calls `nativeDestroy(ptr)` then `nativeUse(ptr)`!",
          specs: [
            "jlong Handle Pattern: Passing raw C++ pointers as `long` invites Use-After-Free!",
            "Integer Wrap: `malloc(userLen + 16)` overflows 32-bit `size_t`/int into small alloc",
            "Hardening: Check `-fstack-protector-strong`, `-D_FORTIFY_SOURCE=2`, PIE, Full RELRO",
            "Mitigation: Enable ARMv9 MTE (`memtagMode=\"sync\"`) & fuzz JNI parsers with libFuzzer"
          ],
          flow: ["Java/Kotlin Call", "JNI_OnLoad / Java_*", "Unchecked jsize / jlong?", "Native C/C++ Memory", "Scudo / MTE Trap"],
          aospPaths: [
            "art/runtime/jni/check_jni.cc",
            "art/runtime/jni/jni_internal.cc"
          ],
          adbCommands: [
            { cmd: "adb shell setprop debug.checkjni 1", note: "Enable ART CheckJNI mode on test builds to catch JNI contract violations" }
          ],
          terms: ["JNI_OnLoad", "jlong Pointer UAF", "Integer Wrap-Around", "CheckJNI", "ELF .rodata Audit"],
          proTip: "Any Java class storing `private long mNativeHandle;` and exposing `native` methods taking that `long` directly is an instant audit hotspot — test double-free (`close()` twice) and race conditions between threads!"
        }
      ]
    },
    {
      id: "layer-kernel",
      layerIndex: 2,
      tierCode: "L2",
      shortName: "02. Kernel MAC",
      title: "Deck 02 · Kernel Hardening, SELinux & Attestation Chain",
      tag: "SELINUX · SECCOMP · KCFI",
      modules: [
        {
          id: "sec-kern-selinux",
          iconKey: "kern-selinux",
          shortLabel: "SELinux MAC",
          name: "SELinux Enforcing MAC, CIL Policy & `neverallow` Rules",
          badge: "DECK 02 · MAC ENGINE",
          narrator: "Even UID 0 (`root`) is caged by SELinux! Android's Mandatory Access Control policy is the backbone that stops sandbox escapes dead!",
          cloud: "Default-DENY everything! Every process has a **domain** (`u:r:untrusted_app:s0`) and every file/socket/Binder service has a **type** (`u:object_r:app_data_file:s0`). No explicit `allow` rule = instant `avc: denied`!",
          internals: "Android runs SELinux in **Enforcing** mode across every process since Android 5.0, using **Type Enforcement (TE)** + **Multi-Category Security (MCS)** (isolating each app's `c512,c768` categories so `untrusted_app` A cannot read `untrusted_app` B's files even though both share the `untrusted_app` domain!). Policies split into **platform** (`/system/etc/selinux/plat_sepolicy.cil`) and **vendor** (`/vendor/etc/selinux/`) compiled at boot by `init`. Crucially, Google enforces thousands of **`neverallow`** assertions in **CTS (`SELinuxNeverallowRulesTest`)** — preventing OEMs from accidentally granting `untrusted_app` raw `/dev` access, `execmem`, or `ptrace`!",
          specs: [
            "Context Format: `user:role:type:mls_level` (e.g. `u:r:untrusted_app:s0:c100,c256`)",
            "MCS Categories: Separate per-app categories prevent cross-app `app_data_file` access",
            "CTS neverallow: Automated compliance tests reject overly permissive vendor policies",
            "Audit Logs: Every block logs `avc: denied { perm } scontext=... tcontext=... tclass=...`"
          ],
          flow: ["Syscall / Binder IPC", "Linux LSM Hook", "SELinux AVC Lookup", "TE + MCS Check", "Allow or avc: denied!"],
          aospPaths: [
            "system/sepolicy/public/untrusted_app.te",
            "system/sepolicy/private/domain.te",
            "cts/hostsidetests/security/src/android/security/cts/SELinuxHostTest.java"
          ],
          adbCommands: [
            { cmd: "adb shell dmesg 2>/dev/null | grep \"avc: denied\" | tail -n 15", note: "Inspect live SELinux AVC denial events from kernel ring buffer" },
            { cmd: "adb shell ps -AZ | head -n 25", note: "List running processes alongside their exact SELinux security contexts" },
            { cmd: "adb shell ls -Z /data/system /dev/binder", note: "Inspect SELinux file/device object labels (`tcontext`)" }
          ],
          terms: ["SELinux Enforcing", "AVC Denial", "MCS Categories", "CTS neverallow", "CIL Policy"],
          proTip: "Pull `/sys/fs/selinux/policy` on an authorized test device and analyze it offline with `sesearch --allow -s untrusted_app` (SETools) to map the EXACT device nodes, ioctls, and Binder services reachable from an unprivileged app!"
        },
        {
          id: "sec-kern-binder",
          iconKey: "kern-binder",
          shortLabel: "Binder Driver",
          name: "Binder Kernel Driver Security & Historic UAF Lessons",
          badge: "DECK 02 · IPC KERNEL",
          narrator: "`/dev/binder` is reachable from EVERY untrusted app — making the kernel Binder driver one of the most heavily audited subsystems in Linux!",
          cloud: "Because every app can `ioctl(/dev/binder)` directly, a single kernel bug here can become a **zero-click sandbox escape** (like historic **CVE-2019-2215**)! That's why Binder now has strict locking, refcount hardening, and SELinux Binder hooks!",
          internals: "The Linux Binder driver (`drivers/android/binder.c`) handles cross-process transactions, object handle translation, and file-descriptor passing (`BINDER_TYPE_FD`). Every transaction triggers **SELinux Binder LSM hooks** (`binder_call`, `binder_transfer`, `binder_impersonate`, `set_context_mgr`). Historic exploits like **CVE-2019-2215** (a Use-After-Free on `binder_thread->wait` via `epoll` + `BINDER_THREAD_EXIT`) drove deep GKI kernel hardening: strict `binder_inner_proc_lock` synchronization, `CONFIG_LIST_HARDENED`, `binder_alloc` bounds checks, `BINDER_FREEZE` for cached apps, and ongoing work on a **Memory-Safe Rust Binder driver**!",
          specs: [
            "Reachability: `/dev/binder` accessible from `untrusted_app` (prime fuzzing target)",
            "SELinux Hooks: `call`, `transfer`, `impersonate`, `set_context_mgr` checked per IPC",
            "CVE-2019-2215 Lesson: Dangling `epoll` waitqueue UAF -> hardened locking & KASAN CI",
            "Future Defense: Rust Binder driver under active upstream Linux & Android development"
          ],
          flow: ["ioctl(/dev/binder)", "SELinux Binder LSM", "Refcount & Lock Check", "1-Copy mmap Write", "Target Thread Wake"],
          aospPaths: [
            "common/drivers/android/binder.c",
            "common/drivers/android/binder_alloc.c",
            "common/security/selinux/hooks.c"
          ],
          adbCommands: [
            { cmd: "adb shell dumpsys binder_calls_stats --dump-top", note: "Inspect top Binder IPC call paths and latency" },
            { cmd: "adb shell ls -Z /dev/binder /dev/hwbinder /dev/vndbinder", note: "Verify separation of Framework, HAL, and Vendor Binder domains" }
          ],
          terms: ["CVE-2019-2215 Lesson", "SELinux Binder LSM", "BINDER_TYPE_FD", "Rust Binder", "Domain Separation"],
          proTip: "Notice Android splits Binder into **3 isolated domains**: `/dev/binder` (framework), `/dev/hwbinder` (HIDL/AIDL HALs), and `/dev/vndbinder` (vendor-only) — SELinux enforces strict boundaries so untrusted apps cannot directly talk to vendor-internal Binder services!"
        },
        {
          id: "sec-kern-seccomp",
          iconKey: "sec-shield",
          shortLabel: "seccomp-bpf",
          name: "`seccomp-bpf` Syscall Filtering & Capability Dropping",
          badge: "DECK 02 · SYSCALL WALL",
          narrator: "Linux has 400+ system calls — Android's `seccomp-bpf` filter slashes the kernel attack surface available to apps before the first line of app code runs!",
          cloud: "Why let a flashlight app invoke `io_uring`, `userfaultfd`, or `bpf()`? When Zygote forks a new app, it drops ALL Linux capabilities and locks a **`seccomp-bpf` allowlist** onto the process permanently!",
          internals: "Every app forked from Zygote receives an immutable **`seccomp-bpf`** filter (`install_setuid_seccomp_filter` in `bionic/libc/seccomp/`) plus **zero Linux capabilities** (`CapEff: 0000000000000000`) and `PR_SET_NO_NEW_PRIVS` (preventing `setuid` binary elevation). The BPF program inspects every syscall number in kernel space and immediately kills the process (`SECCOMP_RET_TRAP` / `SIGSYS`) on disallowed syscalls. Notably, Android explicitly restricts high-risk kernel exploitation primitives from untrusted apps — including **`io_uring`**, **`userfaultfd`** (often abused to stall kernel race conditions), **`bpf()`**, and legacy 32-bit compat syscalls!",
          specs: [
            "Installed by: Zygote on every app fork + `media.extractor` / `media.swcodec`",
            "Blocked Primitives: `io_uring`, `userfaultfd` (app calls), `bpf`, `perf_event_open`, `ptrace`",
            "No New Privs: `PR_SET_NO_NEW_PRIVS=1` + `CapEff=0` blocks setuid escalation",
            "Violation Result: Instant `SIGSYS` (`SYS_SECCOMP`) crash + tombstone"
          ],
          flow: ["App Syscall (SVC)", "seccomp-bpf Filter", "Allowlist Match?", "Blocked -> SIGSYS!", "Allowed -> Kernel LSM"],
          aospPaths: [
            "bionic/libc/seccomp/seccomp_policy.cpp",
            "bionic/libc/seccomp/SYSCALLS.TXT"
          ],
          adbCommands: [
            { cmd: "adb shell grep -E \"Seccomp|CapEff|NoNewPrivs\" /proc/$(adb shell pidof com.android.settings | awk '{print $1}')/status 2>/dev/null", note: "Inspect live Seccomp mode (2 = filter), CapEff (0), and NoNewPrivs (1) of a process" }
          ],
          terms: ["seccomp-bpf", "PR_SET_NO_NEW_PRIVS", "CapEff=0", "io_uring Block", "SIGSYS"],
          proTip: "Checking `/proc/<pid>/status` for `Seccomp: 2` and `NoNewPrivs: 1` is a 1-second audit check to verify whether a native daemon or custom vendor service actually sandboxes itself!"
        },
        {
          id: "sec-kern-cfi",
          iconKey: "sec-shield",
          shortLabel: "GKI & KCFI",
          name: "GKI Kernel Hardening (KCFI, KASLR, PAN & Auto-Init)",
          badge: "DECK 02 · KERNEL DEF",
          narrator: "Android's Generic Kernel Image (GKI 2.0) ships upstream Linux with Google's full kernel exploit-mitigation stack enabled by default!",
          cloud: "Even if you trigger a kernel memory bug, **GKI 2.0** fights back at every step: **KASLR** hides kernel addresses, **PAN** blocks touching user memory, **KCFI** verifies every indirect kernel call, and **Auto-Init** zeroes uninitialized heap/stack!",
          internals: "Android's GKI kernel enforces a strict baseline of upstream Linux hardening (`gki_defconfig`): (1) **KCFI (`CONFIG_CFI_CLANG`)**: validates indirect function-pointer hashes in kernel code, defeating kernel ROP/JOP; (2) **Shadow Call Stack (`CONFIG_SHADOW_CALL_STACK`)** & **ARMv9 PAC**: protect kernel return addresses; (3) **PAN (`ARM64_SW_TTBR0_PAN` / hardware PAN)**: prevents the kernel from accidentally dereferencing attacker-controlled userspace addresses (blocking ret2usr); (4) **Memory Hardening**: `CONFIG_INIT_ON_ALLOC_DEFAULT_ON`, `CONFIG_INIT_STACK_ALL_ZERO`, `CONFIG_HARDENED_USERCOPY`, `CONFIG_SLAB_FREELIST_HARDENED` & `RANDOM`; (5) **Debug/Testing Builds**: KASAN, KFENCE, and KCSAN catch kernel bugs continuously in CI.",
          specs: [
            "KCFI + Kernel SCS: Defeats kernel function-pointer hijacking & return overwrites",
            "ARM64 PAN + PXN: Hardware blocks executing or dereferencing userspace memory in EL1",
            "Heap Hardening: `INIT_ON_ALLOC_DEFAULT_ON` + hardened randomized SLUB freelists",
            "KFENCE: Low-overhead sampling detector catches heap OOB/UAF in production fleets"
          ],
          flow: ["Kernel Bug Trigger", "SLUB Freelist Hardening", "PAN / PXN Hardware Gate", "KCFI Indirect Check", "Kernel Panic (Blocked!)"],
          aospPaths: [
            "common/arch/arm64/configs/gki_defconfig",
            "common/mm/kfence/",
            "common/kernel/cfi.c"
          ],
          adbCommands: [
            { cmd: "adb shell uname -r && adb shell zcat /proc/config.gz 2>/dev/null | grep -E \"CFI_CLANG|SHADOW_CALL_STACK|INIT_ON_ALLOC|KFENCE\"", note: "Audit active GKI kernel hardening flags in `/proc/config.gz`" }
          ],
          terms: ["GKI 2.0", "KCFI (CFI_CLANG)", "ARM64 PAN/PXN", "SLUB Hardening", "KFENCE / KASAN"],
          proTip: "GKI 2.0 also accelerates security patching: Google can ship core Linux kernel CVE fixes via GKI boot-image updates without waiting for OEMs to rebase millions of lines of vendor drivers!"
        },
        {
          id: "sec-kern-ebpf",
          iconKey: "sec-bug",
          shortLabel: "Driver ioctl",
          name: "Kernel Attack Surface: GPU/NPU `ioctl` Drivers & Fuzzing",
          badge: "DECK 02 · RESEARCH",
          narrator: "Where do most modern Android kernel zero-days actually live? Inside massive vendor GPU, NPU, and camera `ioctl()` drivers exposed to `untrusted_app`!",
          cloud: "Because every 3D game needs the GPU, `/dev/kgsl-3d0` or `/dev/mali0` MUST be reachable by `untrusted_app`! That makes vendor GPU memory-mapping **`ioctl()`** handlers the #1 kernel vulnerability research surface on Android!",
          internals: "While core GKI Linux subsystems are fiercely fuzzed by **syzkaller**, vendor out-of-tree kernel modules (Adreno `kgsl`, ARM `mali`, PowerVR, NPU, ISP, and audio DSP drivers) contain hundreds of thousands of lines of custom C memory-management `ioctl()` code directly accessible from `untrusted_app` or `mediacodec`. Common bug patterns include: race conditions on `DMA-BUF` / GPU page-table mappings (mapping a freed physical page into userspace!), missing `copy_from_user` bounds checks, and refcount overflows. Defense focuses on **syzkaller coverage-guided fuzzing**, **KASAN/KCSAN**, **SELinux `allowxperm` ioctl allowlisting**, and shrinking GPU driver surface.",
          specs: [
            "Top Kernel Surface: Vendor GPU (`/dev/kgsl-3d0`, `/dev/mali0`) & DMA-BUF ioctls",
            "SELinux `allowxperm`: Restricts specific `ioctl` command numbers per domain!",
            "Bug Patterns: GPU page-table UAF, DMA-BUF refcount races, unchecked user pointers",
            "Research Tooling: `syzkaller` kernel fuzzer + Cuttlefish / Pixel KASAN kernels"
          ],
          flow: ["untrusted_app", "open(/dev/mali0 | kgsl)", "SELinux allowxperm", "Vendor ioctl Handler", "Fuzz & Harden with syzkaller"],
          aospPaths: [
            "system/sepolicy/public/ioctl_defines",
            "system/sepolicy/private/untrusted_app_all.te"
          ],
          adbCommands: [
            { cmd: "adb shell ls -Z /dev/kgsl* /dev/mali* /dev/dma_heap/* 2>/dev/null", note: "Inspect GPU and DMA-BUF device nodes and their SELinux object labels" }
          ],
          terms: ["Vendor GPU ioctl", "SELinux allowxperm", "DMA-BUF Races", "syzkaller Fuzzing", "Cuttlefish KASAN"],
          proTip: "When auditing a custom Android device's SELinux policy, inspect every `allow untrusted_app <vendor_device>:chr_file ioctl` rule — and check whether `allowxperm` restricts it to safe ioctl numbers!"
        }
      ],

      /* 8-STEP VERIFIED BOOT & HARDWARE ATTESTATION CHAIN (8 DISCOVERABLE ITEMS) */
      bootSteps: [
        {
          id: "boot-rot",
          shortLabel: "1. eFuse RoT",
          name: "Step 1 · Immutable Silicon Boot ROM & eFuse Root of Trust",
          badge: "ATTESTATION · 1/8",
          narrator: "Trust cannot start in writable flash — it begins in immutable mask ROM and one-time programmable eFuses inside the SoC!",
          cloud: "Step 1! On Power-On Reset, the **Primary Bootloader (PBL)** in mask ROM hashes the next bootloader stage against OEM public-key hashes permanently blown into **OTP eFuses**. Tamper with Step 2 and the phone halts immediately!",
          internals: "Hardware Verified Boot anchors in immutable silicon mask ROM inside the SoC. OTP eFuses store the **OEM Root Public Key Hash** plus debug-disable flags (`DAP_DISABLE`, `SECURE_BOOT_EN`). No software or root compromise can overwrite mask ROM or un-blow eFuses, establishing an unforgeable starting anchor for the entire chain.",
          specs: ["Location: Immutable SoC Mask ROM + OTP eFuses", "Verifies: Cryptographic RSA/ECDSA signature of XBL/BL2"],
          flow: ["Power-On Reset", "Read OTP eFuses", "Verify XBL Signature", "Jump to XBL"],
          aospPaths: ["external/avb/README.md"],
          adbCommands: [{ cmd: "adb shell getprop ro.boot.verifiedbootstate", note: "Confirm final Verified Boot state (`green` = locked & verified)" }],
          terms: ["Mask ROM", "OTP eFuses", "Root of Trust (RoT)"],
          proTip: "If `ro.boot.verifiedbootstate` is `orange`, the bootloader is unlocked and the chain of trust is broken from Step 3 onward."
        },
        {
          id: "boot-tfa",
          shortLabel: "2. TF-A & TEE",
          name: "Step 2 · ARM Trusted Firmware (EL3) & TrustZone TEE",
          badge: "ATTESTATION · 2/8",
          narrator: "Before Android ever runs, the Secure World initializes at ARM Exception Level 3 (EL3) and locks down protected memory regions!",
          cloud: "Step 2! **ARM TF-A (BL31)** takes over EL3, configures the **TZASC** memory firewall so Normal World can never read Secure World RAM, and boots the **TrustZone TEE** OS!",
          internals: "Secondary Bootloader (XBL/BL2) trains DRAM and loads **BL31 (ARM Trusted Firmware)** at **EL3** plus the **TrustZone TEE** OS (Trusty, QSEE, or Kinibi) at Secure EL1. TZASC hardware firewalls wall off Secure World DRAM and crypto peripherals before Normal World execution even begins.",
          specs: ["Privilege: ARM EL3 (Secure Monitor) + S-EL1 (TrustZone TEE)", "Firewall: TZASC hardware memory isolation"],
          flow: ["XBL/BL2", "Load TF-A (EL3)", "Configure TZASC", "Boot TrustZone TEE"],
          aospPaths: ["trusty/kernel/"],
          adbCommands: [{ cmd: "adb shell lshal | grep -i keymint", note: "Verify TEE / StrongBox KeyMint service is online" }],
          terms: ["ARM TF-A (EL3)", "TrustZone TEE", "TZASC Firewall", "Trusty OS"],
          proTip: "All communication between Android and TrustZone crosses EL3 via `SMC` (Secure Monitor Call) instructions mediated by TF-A."
        },
        {
          id: "boot-pkvm",
          shortLabel: "3. pKVM (EL2)",
          name: "Step 3 · pKVM Hypervisor & Protected VM Firmware (EL2)",
          badge: "ATTESTATION · 3/8",
          narrator: "Android 13–16 inserts a tiny verified hypervisor at EL2 so even a compromised Linux kernel cannot inspect Protected VMs!",
          cloud: "Step 3! **pKVM** claims ARM **EL2** before the Android kernel boots, deprivileging Linux to EL1 and standing up **pvmfw** to verify isolated Microdroid VMs!",
          internals: "Protected KVM (**pKVM**) initializes at **EL2** during early boot and locks down Stage-2 page tables. Even if a zero-day compromises Android's EL1 Linux kernel, EL2 pKVM prevents the kernel from reading or tampering with memory owned by **Protected Virtual Machines (pVMs)** running inside the Android Virtualization Framework (AVF), such as `compd` (isolated ART compilation) or hardware-attested secret enclaves.",
          specs: ["Privilege: ARM EL2 (higher than Linux EL1 kernel!)", "Firmware: `pvmfw` (written in Memory-Safe Rust) verifies pVM images"],
          flow: ["EL2 Boot", "Init pKVM Stage-2 Tables", "Deprivilege Linux to EL1", "Ready for AVF pVMs"],
          aospPaths: ["packages/modules/Virtualization/pvmfw/", "common/arch/arm64/kvm/hyp/nvhe/"],
          adbCommands: [{ cmd: "adb shell pm list features | grep virtualization", note: "Check if device supports Android Virtualization Framework (pKVM)" }],
          terms: ["pKVM (EL2)", "pvmfw (Rust)", "Stage-2 Page Tables", "AVF / Microdroid"],
          proTip: "pKVM shrinks the Trusted Computing Base (TCB): instead of trusting 20 million lines of Linux + vendor drivers, pVMs trust only a tiny verified EL2 hypervisor!"
        },
        {
          id: "boot-avb",
          shortLabel: "4. AVB 2.0",
          name: "Step 4 · Android Bootloader (ABL), AVB 2.0 & Rollback Check",
          badge: "ATTESTATION · 4/8",
          narrator: "ABL checks `vbmeta`, enforces anti-rollback counters, and seals the Verified Boot state into KeyMint before booting Linux!",
          cloud: "Step 4! **AVB 2.0** verifies the `vbmeta`, `boot`, and `init_boot` signatures, checks tamper-evident **rollback indices** to stop downgrade attacks, and locks the Root of Trust into KeyMint!",
          internals: "Using `libavb`, the Android Bootloader verifies the `vbmeta` struct and chained descriptors for every OS partition. If a rollback index is lower than the stored tamper-evident counter, boot aborts — preventing attackers from flashing an older signed kernel with a known CVE. Before jumping to Linux, ABL hands `verifiedBootKey`, `deviceLocked`, `verifiedBootState`, and `verifiedBootHash` to **KeyMint/StrongBox** and locks those fields until the next cold reboot.",
          specs: ["States: Green (Locked/OEM) | Yellow (Locked/Custom) | Orange (Unlocked)", "Anti-Downgrade: Rollback indices stored in RPMB / StrongBox"],
          flow: ["Read vbmeta", "Verify Signatures", "Check Rollback Index", "Seal RoT into KeyMint"],
          aospPaths: ["external/avb/libavb/avb_slot_verify.c"],
          adbCommands: [{ cmd: "adb shell getprop ro.boot.vbmeta.device_state", note: "Confirm bootloader lock state (`locked` vs `unlocked`)" }],
          terms: ["AVB 2.0", "vbmeta", "Rollback Index", "KeyMint RoT Handoff"],
          proTip: "Because ABL locks the Root of Trust in KeyMint BEFORE Linux starts, even root access inside Android cannot spoof `verifiedBootState` in Hardware Key Attestation!"
        },
        {
          id: "boot-dmverity",
          shortLabel: "5. dm-verity",
          name: "Step 5 · GKI Kernel & Real-Time `dm-verity` Merkle Checking",
          badge: "ATTESTATION · 5/8",
          narrator: "Boot-time verification isn't enough — `dm-verity` verifies EVERY 4 KB read from `/system` and `/vendor` continuously at runtime!",
          cloud: "Step 5! The **GKI Linux Kernel** activates `dm-verity` using the root hash passed from `vbmeta`. Every read-only OS block is SHA-256 checked up the Merkle tree on every read!",
          internals: "Because checking gigabytes of `/system` and `/vendor` at boot would take minutes, Android uses **`dm-verity`** (a kernel device-mapper target) with a SHA-256 **Merkle hash tree** whose root hash is signed inside `vbmeta`. On every 4 KB block read, the kernel validates the block hash up to the trusted root — catching offline flash tampering or evil-maid modifications immediately.",
          specs: ["Granularity: 4 KB block SHA-256 Merkle tree", "Mode: `enforcing` (corrupted block triggers I/O error or reboot)"],
          flow: ["OS File Read", "dm-verity Target", "SHA-256 Merkle Path", "Match vbmeta Root Hash"],
          aospPaths: ["common/drivers/md/dm-verity-target.c"],
          adbCommands: [{ cmd: "adb shell getprop ro.boot.veritymode", note: "Verify `dm-verity` is in `enforcing` mode" }],
          terms: ["dm-verity", "Merkle Tree", "Evil-Maid Defense", "Read-Only Partitions"],
          proTip: "Running `adb disable-verity` is ONLY possible on unlocked `userdebug`/`eng` builds — on locked `user` retail devices, `dm-verity` cannot be turned off."
        },
        {
          id: "boot-selinux",
          shortLabel: "6. SELinux Init",
          name: "Step 6 · `init` (PID 1) Compiles & Enforces SELinux Policy",
          badge: "ATTESTATION · 6/8",
          narrator: "Before spawning any service or mounting user data, `init` loads the SELinux policy into the kernel and switches strictly to Enforcing mode!",
          cloud: "Step 6! First-stage `init` mounts system partitions, compiles platform + vendor CIL rules into `/sys/fs/selinux/load`, and locks **SELinux Enforcing** before any daemon starts!",
          internals: "During early userspace bringup (`system/core/init/selinux.cpp`), `init` combines verified platform and vendor CIL policies (or loads precompiled policy), pushes it to the kernel LSM, transitions itself from `kernel` to `u:r:init:s0`, and restores file labels. On `user` builds, `init` refuses to switch to permissive mode, ensuring mandatory access control governs every subsequent process.",
          specs: ["Timing: Enforced BEFORE `servicemanager`, `zygote`, or `system_server` launch", "Immutable on `user` builds: `setenforce 0` blocked by kernel config"],
          flow: ["First-Stage init", "Load Verified CIL Policy", "Switch to Enforcing", "Transition init -> u:r:init:s0"],
          aospPaths: ["system/core/init/selinux.cpp"],
          adbCommands: [{ cmd: "adb shell getenforce", note: "Confirm SELinux policy is strictly Enforcing" }],
          terms: ["First-Stage init", "SELinux CIL Load", "Enforcing Lock", "u:r:init:s0"],
          proTip: "Because `CONFIG_SECURITY_SELINUX_DEVELOP` is disabled on production `user` GKI kernels, not even a root shell can run `setenforce 0` without exploiting kernel memory!"
        },
        {
          id: "boot-fbe",
          shortLabel: "7. Weaver & FBE",
          name: "Step 7 · Gatekeeper / Weaver PIN & FBE CE Key Derivation",
          badge: "ATTESTATION · 7/8",
          narrator: "Your lockscreen PIN never compares against a plain hash — it unlocks a hardware-throttled Weaver secret inside StrongBox to derive your FBE keys!",
          cloud: "Step 7! In **BFU** state, only **DE** (Device-Encrypted) storage is mounted. Enter your PIN/biometric and **StrongBox Weaver** releases the synthetic password secret that unwraps your **CE (Credential-Encrypted)** user keys!",
          internals: "Android's `LockSettingsService` derives a **Synthetic Password (SP)** bound to both the user's PIN/password (stretched with Scrypt) and a high-entropy secret held in hardware **Weaver** (StrongBox) or **Gatekeeper** (TEE). Wrong guesses trigger hardware-enforced exponential delays inside StrongBox. Only upon valid unlock are the CE `fscrypt` keys unwrapped into the hardware Inline Crypto Engine (`vold`), transitioning the phone from BFU to AFU.",
          specs: ["BFU Protection: CE user keys do not exist in RAM before first unlock", "Synthetic Password: Binds Scrypt(PIN) + StrongBox Weaver hardware token"],
          flow: ["User Enters PIN", "Scrypt Stretch", "StrongBox Weaver Check", "Derive Synthetic Password", "Unwrap FBE CE Keys"],
          aospPaths: ["frameworks/base/services/core/java/com/android/server/locksettings/SyntheticPasswordManager.java", "system/vold/FsCrypt.cpp"],
          adbCommands: [{ cmd: "adb shell dumpsys lock_settings | head -n 25", note: "Inspect LockSettings / Synthetic Password configuration" }],
          terms: ["Synthetic Password", "Weaver Token", "BFU -> AFU", "DE vs CE Keys"],
          proTip: "Because Weaver enforces guess limits in StrongBox flash, cloning UFS storage cannot reset the PIN retry counter — defeating offline brute-force rigs!"
        },
        {
          id: "boot-attest",
          shortLabel: "8. Attestation",
          name: "Step 8 · Remote Key Attestation & Verified Claim Proof",
          badge: "ATTESTATION · 8/8",
          narrator: "The chain completes when StrongBox signs an X.509 certificate proving Steps 1-7 all succeeded cleanly — verifiable by any remote server!",
          cloud: "Step 8 — CHAIN COMPLETE!! When your app requests Key Attestation with a server nonce, **StrongBox** signs an X.509 certificate containing the locked Step 4 Verified Boot hash, patch level, and your app's exact signing cert!",
          internals: "Remote servers can cryptographically verify the entire 8-step chain without trusting the Android OS: StrongBox/KeyMint signs an attestation leaf certificate chaining to an RKP/factory-provisioned Google Hardware Root CA. The `KeyDescription` ASN.1 extension contains `RootOfTrust` (`verifiedBootKey`, `deviceLocked`, `verifiedBootState`, `verifiedBootHash`), `osVersion`, `osPatchLevel`, and `attestationApplicationId` (package name + APK signing certificate digest).",
          specs: ["Verifies: Bootloader Lock + Green AVB + Patch Level + Calling App Cert", "Zero Client Trust: Validated independently by backend server"],
          flow: ["Backend Nonce", "KeyMint Attestation", "X.509 Chain + ASN.1", "Verify Google Root CA", "Trusted Session!"],
          aospPaths: ["hardware/interfaces/security/keymint/"],
          adbCommands: [{ cmd: "adb shell getprop ro.build.version.security_patch", note: "Compare device patch level against `osPatchLevel` in attestation cert" }],
          terms: ["X.509 Attestation Chain", "KeyDescription Extension", "attestationApplicationId", "Google Hardware Root CA"],
          proTip: "Always check the official Google Attestation CRL (`https://android.googleapis.com/attestation/status`) on your backend to reject revoked or leaked keyboxes!"
        }
      ]
    },
    {
      id: "layer-hw",
      layerIndex: 1,
      tierCode: "L1",
      shortName: "01. Trust Silicon",
      title: "Deck 01 · Hardware Security Primitives",
      tag: "MTE · TEE · STRONGBOX · pKVM",
      modules: [
        {
          id: "sec-hw-mte",
          iconKey: "stack-hw-soc",
          shortLabel: "ARMv9 MTE",
          name: "ARMv9 Memory Tagging Extension (MTE) in Depth",
          badge: "DECK 01 · SILICON",
          narrator: "Lock-and-key memory safety built straight into silicon — turning silent heap corruption into deterministic crashes!",
          cloud: "I'm **ARMv9 MTE**! Every 16 bytes of RAM gets a 4-bit hardware tag (`lock`), and every pointer carries a 4-bit tag (`key`) in its top byte. Overrun a buffer or touch freed memory &rarr; instant hardware trap!",
          internals: "MTE operates in three modes on Android 14–16: **Sync (`SEGV_MTESERR`)** — halts on the exact offending instruction (ideal for security-critical apps, browsers, and Advanced Memory Protection); **Async (`SEGV_MTEAERR`)** — low-overhead asynchronous reporting on next kernel entry; and **Asymmetric** — Sync on reads, Async on writes. Because freed Scudo chunks immediately get a new random tag, temporal Use-After-Free bugs fail with ~93.75% probability on the first dereference (15/16 non-matching tags)!",
          specs: [
            "Granule: 16-byte aligned memory blocks with 4-bit hardware tags",
            "Modes: Sync (exact PC), Async (low overhead), Asymmetric (Sync read / Async write)",
            "Catches: Heap buffer overflow, stack overflow, and Use-After-Free",
            "App Opt-In: `android:memtagMode=\"sync\"` in `<application>`"
          ],
          flow: ["Allocate 16B Granule", "Assign 4-bit Tag", "Embed Tag in Pointer", "Free -> Re-Tag Memory", "Stale Access -> SIGSEGV!"],
          aospPaths: ["bionic/libc/bionic/malloc_tagged_pointers.h", "external/scudo/standalone/memtag.h"],
          adbCommands: [{ cmd: "adb shell am compat enable NATIVE_MEMTAG_SYNC <pkg>", note: "Enable synchronous ARMv9 MTE on a target app for bug hunting" }],
          terms: ["ARMv9 MTE", "16-Byte Granule", "SEGV_MTESERR", "Sync vs Async", "memtagMode"],
          proTip: "Enabling `NATIVE_MEMTAG_SYNC` while running Monkey or fuzzing harnesses on Pixel 8/9+ catches subtle native C++ heap bugs without rebuilding the APK with ASan!"
        },
        {
          id: "sec-hw-tz",
          iconKey: "sec-vault",
          shortLabel: "TrustZone TEE",
          name: "ARM TrustZone TEE & Trusted Applications (TAs)",
          badge: "DECK 01 · SECURE WORLD",
          narrator: "TrustZone splits one physical ARM CPU into two hardware-enforced worlds: Normal World (Android) and Secure World (TEE)!",
          cloud: "Think of me as a fortified vault sharing the CPU! Sensitive **Trusted Apps (TAs)** — KeyMint, Gatekeeper, Widevine DRM, Biometric matching — run in Secure World where Android's kernel cannot peek!",
          internals: "ARM TrustZone adds a hardware `NS` (Non-Secure) bit carried across bus transactions, caches, and MMU tables. Android runs in Normal World (`NS=1`); **Trusty / QSEE / Kinibi** runs in Secure World (`NS=0`). However, security researchers also study the **TEE attack surface**: Trusted Apps are often written in C/C++ and parse complex shared-memory commands from Normal World! That's why Android is moving critical TAs to **Rust** (Trusty Rust TAs) and offloading the highest-value keys to discrete **StrongBox** silicon.",
          specs: [
            "Hardware Bit: `NS=0` (Secure World) vs `NS=1` (Normal World Android)",
            "Gateway: `SMC` (Secure Monitor Call) handled by EL3 ARM TF-A",
            "Core TAs: KeyMint, Gatekeeper, Biometrics, Widevine L1 DRM",
            "Evolution: Trusty OS now supports Memory-Safe Rust Trusted Applications"
          ],
          flow: ["Android HAL", "TEE Driver (/dev/tee0)", "SMC -> EL3 TF-A", "TrustZone TEE TA", "Secure Result"],
          aospPaths: ["trusty/user/app/keymint/", "hardware/interfaces/security/keymint/"],
          adbCommands: [{ cmd: "adb shell ls -Z /dev/tee* /dev/trusty* 2>/dev/null", note: "Check TEE kernel communication device nodes and SELinux labels" }],
          terms: ["TrustZone TEE", "NS Hardware Bit", "SMC Instruction", "Trusted Application (TA)", "Trusty Rust"],
          proTip: "Always check which SELinux domains are allowed to open `/dev/tee*` or `/dev/qseecom` — only specific HALs (never `untrusted_app`) should ever speak directly to the TEE!"
        },
        {
          id: "sec-hw-strongbox",
          iconKey: "sec-key",
          shortLabel: "StrongBox HSM",
          name: "Discrete StrongBox Hardware Security Module",
          badge: "DECK 01 · HSM",
          narrator: "A completely independent security chip with its own processor, memory, flash, and tamper shields — Android's ultimate Root of Trust!",
          cloud: "Unlike TrustZone (which shares the main SoC die), **StrongBox** is an isolated security island! It protects KeyMint keys, Weaver PIN limits, and AVB rollback counters against both software AND physical attacks!",
          internals: "StrongBox (such as Google's **Titan M2** or Samsung's **Knox Vault** chip) fulfills the Android CDD StrongBox specification: discrete CPU, isolated SRAM/flash, hardware TRNG, side-channel resistant crypto accelerators, and active tamper/glitch sensors. Apps request StrongBox explicitly via `KeyGenParameterSpec.Builder(...).setIsStrongBoxBacked(true)` (supporting ECDSA P-256, RSA-2048, AES-128/256, HMAC-SHA256, and 3DES).",
          specs: [
            "Examples: Google Titan M2, Samsung Knox Vault, Qualcomm SPU",
            "Crypto Support: EC P-256, RSA-2048, AES-128/256, HMAC-SHA256, Key Attestation",
            "Tamper Resistance: Glitch detectors, EM shields, Insider Attack Resistance",
            "Fallback Rule: Always handle `StrongBoxUnavailableException` gracefully on older phones"
          ],
          flow: ["Keystore2", "StrongBox AIDL HAL", "SPI / I2C Bus", "Discrete HSM Chip", "Tamper-Proof Signature"],
          aospPaths: ["hardware/interfaces/security/keymint/aidl/"],
          adbCommands: [{ cmd: "adb shell pm list features | grep strongbox", note: "Verify StrongBox HSM feature version (e.g. version=300 for KeyMint 3)" }],
          terms: ["StrongBox", "Titan M2", "Knox Vault", "StrongBoxUnavailableException", "Hardware TRNG"],
          proTip: "StrongBox has tiny internal SRAM and slower SPI bus speed than the main SoC — use it to protect **master wrapping keys** and **attestation/signing keys**, not for bulk-encrypting 100 MB video files!"
        },
        {
          id: "sec-hw-pkvm",
          iconKey: "sec-shield",
          shortLabel: "pKVM & AVF",
          name: "pKVM & Android Virtualization Framework (AVF)",
          badge: "DECK 01 · HYPERVISOR",
          narrator: "Virtualization isn't just for cloud servers — Android uses EL2 pKVM to isolate high-security workloads even from its OWN kernel!",
          cloud: "What if the Android kernel itself gets pwned? **pKVM** runs above Linux at **ARM EL2**, carving out isolated **Microdroid** Protected VMs whose RAM Android can NEVER read!",
          internals: "The **Android Virtualization Framework (AVF)** pairs the EL2 **pKVM** hypervisor with **crosvm** (Rust VMM) and **Microdroid** (a minimal Android-derived guest OS) verified by **pvmfw** (Rust firmware). Each pVM receives its own **DICE (Device Identifier Composition Engine)** cryptographic attestation chain derived from hardware boot secrets. Real production uses include `Isolated Compilation` (`compd` running `dex2oat` on untrusted APKs inside a pVM) and confidential AI/cryptographic enclaves in Android 15–16!",
          specs: [
            "Hypervisor: pKVM at ARM EL2 enforces Stage-2 memory isolation against Android EL1",
            "Guest OS: Microdroid (minimal verified Linux + Rust/Native payload)",
            "DICE Attestation: Cryptographic measurement unique to the exact pVM payload",
            "Production Use: Isolated `dex2oat` compilation (`compd`) & Linux Terminal VM"
          ],
          flow: ["VirtualizationService", "crosvm (Rust VMM)", "pKVM EL2 Stage-2 Lock", "pvmfw Verifies Payload", "Isolated Microdroid pVM"],
          aospPaths: [
            "packages/modules/Virtualization/",
            "common/arch/arm64/kvm/hyp/nvhe/"
          ],
          adbCommands: [
            { cmd: "adb shell /apex/com.android.virt/bin/vm info 2>/dev/null || adb shell pm list features | grep virtualization", note: "Check AVF / pKVM protected VM support on the device" }
          ],
          terms: ["pKVM", "AVF", "Microdroid", "crosvm (Rust)", "DICE Attestation"],
          proTip: "AVF/pKVM is the future of Android confidential computing: security researchers should learn DICE certificate chains and `pvmfw`, as more sensitive workloads migrate out of legacy TrustZone TAs into open, auditable Rust pVMs!"
        }
      ]
    }
  ],

  /* ========================================================================
     CH.03: 5 LIVE SECURITY & DEFENSE SIGNAL TRACES
     ======================================================================== */
  traces: [
    {
      id: "trace-intent-hijack",
      title: "Intent Redirection Defense",
      budget: "Zero Privilege Escalation · Android 14-15 Safer Intents",
      summary: "Watch how an attacker's crafted nested Intent hits an exported proxy Activity — and how Safer Intents + strict validation block internal component hijacking!",
      adbCmd: "adb shell dumpsys package <pkg> | grep -E \"exported=|Activity\"",
      steps: [
        {
          deckId: "layer-apps",
          moduleId: "sec-app-ipc",
          layerName: "Deck 05 · Untrusted Caller",
          actor: "Co-resident malicious app builds an Intent containing a nested `next_intent` targeting a victim's non-exported Activity + `FLAG_GRANT_READ_URI_PERMISSION`.",
          sfx: "CRAFT!",
          cloudText: "A malicious app embeds a private target inside an Intent extra and fires it at an exported Activity!",
          techNote: "Classic Intent Redirection tries to abuse the victim's UID to access non-exported components or private FileProvider URIs.",
          aospPath: "frameworks/base/core/java/android/content/Intent.java"
        },
        {
          deckId: "layer-kernel",
          moduleId: "sec-kern-binder",
          layerName: "Deck 02 · Binder Driver",
          actor: "Kernel `/dev/binder` transfers the transaction to `system_server` and stamps the UNFORGEABLE caller UID (`u0_a215`) onto the Binder identity.",
          sfx: "STAMP!",
          cloudText: "Binder stamps the real caller's Linux UID in kernel space — the attacker CANNOT forge `getCallingUid()`!",
          techNote: "Even if the attacker spoofs extras, kernel-stamped `callingUid` always reveals the true origin.",
          aospPath: "common/drivers/android/binder.c"
        },
        {
          deckId: "layer-framework",
          moduleId: "sec-fw-ipc-guard",
          layerName: "Deck 04 · ATMS & Safer Intents",
          actor: "Android 15 **Safer Intents** checks `ActivityStarter` rules: implicit Intents cannot resolve non-exported components, and `FLAG_MUTABLE` implicit PendingIntents are rejected!",
          sfx: "GUARD!",
          cloudText: "Android 15 Safer Intents enforces strict IntentFilter matching right inside `ActivityTaskManagerService`!",
          techNote: "Target SDK 35+ blocks implicit Intents from matching non-exported components and drops mismatched actions.",
          aospPath: "frameworks/base/services/core/java/com/android/server/wm/ActivityStarter.java"
        },
        {
          deckId: "layer-apps",
          moduleId: "sec-app-manifest",
          layerName: "Deck 05 · Hardened Target App",
          actor: "Target Activity checks `getCallingActivity()`, strips `FLAG_GRANT_*_URI_PERMISSION`, and validates the nested component belongs to an explicit allowlist — blocking the redirect!",
          sfx: "BLOCKED!!",
          cloudText: "Defense complete! Never forward untrusted nested Intents without strict component allowlisting and flag stripping!",
          techNote: "Always strip `FLAG_GRANT_READ_URI_PERMISSION | FLAG_GRANT_WRITE_URI_PERMISSION` before any proxy launch.",
          aospPath: "frameworks/base/core/java/android/app/Activity.java"
        }
      ]
    },
    {
      id: "trace-selinux-block",
      title: "SELinux AVC Denial",
      budget: "Mandatory Access Control · Default-Deny Kernel LSM",
      summary: "Trace an untrusted app attempting to open a privileged `/dev` node or read another app's private file — stopped instantly by SELinux Enforcing MAC!",
      adbCmd: "adb shell dmesg 2>/dev/null | grep \"avc: denied\" | tail -n 10",
      steps: [
        {
          deckId: "layer-apps",
          moduleId: "sec-app-re",
          layerName: "Deck 05 · Compromised App",
          actor: "A compromised app running as `u:r:untrusted_app:s0:c100,c256` calls `open(\"/dev/block/by-name/boot\", O_RDWR)` via native JNI code.",
          sfx: "PROBE!",
          cloudText: "Even after a native RCE inside an app, the attacker is still trapped inside `u:r:untrusted_app:s0`!",
          techNote: "Linux DAC + SELinux MAC both guard every file, socket, and device node.",
          aospPath: "system/sepolicy/public/untrusted_app.te"
        },
        {
          deckId: "layer-kernel",
          moduleId: "sec-kern-seccomp",
          layerName: "Deck 02 · seccomp-bpf Filter",
          actor: "The `openat` syscall passes Zygote's `seccomp-bpf` allowlist (needed for normal file I/O) and enters Linux VFS.",
          sfx: "FILTER!",
          cloudText: "`seccomp-bpf` already blocked exotic syscalls like `io_uring` and `bpf()`; `openat` proceeds to the LSM hook!",
          techNote: "Defense-in-depth: seccomp filters syscall numbers; SELinux filters object labels.",
          aospPath: "bionic/libc/seccomp/seccomp_policy.cpp"
        },
        {
          deckId: "layer-kernel",
          moduleId: "sec-kern-selinux",
          layerName: "Deck 02 · SELinux LSM Hook",
          actor: "`selinux_inode_permission()` checks `scontext=untrusted_app` against `tcontext=block_device` (`tclass=blk_file`). No `allow` rule exists (forbidden by CTS `neverallow`)!",
          sfx: "DENIED!!",
          cloudText: "ACCESS DENIED! SELinux checks the AVC cache, finds zero matching `allow` rule, and returns `-EACCES`!",
          techNote: "Even if Unix file permissions were misconfigured as `0666`, SELinux Enforcing still blocks access!",
          aospPath: "common/security/selinux/hooks.c"
        },
        {
          deckId: "layer-framework",
          moduleId: "sec-fw-perms",
          layerName: "Deck 04 · Auditd Telemetry",
          actor: "Kernel emits `avc: denied { read write } scontext=u:r:untrusted_app:s0 tcontext=u:object_r:block_device:s0 tclass=blk_file permissive=0` to `auditd` / `dmesg`.",
          sfx: "LOGGED!",
          cloudText: "Security researchers read `avc: denied` logs to audit exact policy boundaries — and never weaken CTS `neverallow` rules!",
          techNote: "Always inspect `permissive=0` in AVC logs to confirm Enforcing mode actually blocked the call.",
          aospPath: "system/logging/logd/LogAudit.cpp"
        }
      ]
    },
    {
      id: "trace-mte-catch",
      title: "ARMv9 MTE Catches UAF",
      budget: "Hardware 4-Bit Tag Check · 0-Cycle Exploit Trap",
      summary: "Watch ARMv9 Memory Tagging Extension (MTE) + Scudo catch a native C++ Heap Use-After-Free in hardware before an attacker can hijack control flow!",
      adbCmd: "adb shell am compat enable NATIVE_MEMTAG_SYNC <pkg>",
      steps: [
        {
          deckId: "layer-hal",
          moduleId: "sec-hal-jni",
          layerName: "Deck 03 · Native C++ Parser",
          actor: "A JNI C++ parser allocates a 64-byte object via `malloc(64)` and stores a raw pointer inside a callback struct.",
          sfx: "ALLOC!",
          cloudText: "Scudo allocates 4x 16-byte granules and stamps BOTH the RAM and pointer top byte with hardware tag **`0x7`**!",
          techNote: "ARM64 Top-Byte-Ignore (TBI) lets pointer bits `[59:56]` carry the 4-bit MTE tag transparently.",
          aospPath: "external/scudo/standalone/memtag.h"
        },
        {
          deckId: "layer-hal",
          moduleId: "sec-hal-scudo",
          layerName: "Deck 03 · Scudo Free & Re-Tag",
          actor: "An error path calls `free(obj)` early — leaving a dangling pointer with tag `0x7`. Scudo immediately executes ARMv9 `STG` to change RAM's tag to **`0xC`**!",
          sfx: "RE-TAG!",
          cloudText: "On `free()`, Scudo flips the RAM granules from tag `0x7` to `0xC` — invalidating every dangling pointer instantly!",
          techNote: "Re-tagging on free catches temporal Use-After-Free deterministically without ASan's 2x RAM overhead.",
          aospPath: "external/scudo/standalone/combined.h"
        },
        {
          deckId: "layer-hw",
          moduleId: "sec-hw-mte",
          layerName: "Deck 01 · ARMv9 CPU Load/Store",
          actor: "Stale code dereferences the dangling pointer (key `0x7`) against RAM (lock `0xC`). CPU hardware tag comparator detects `0x7 != 0xC` on that exact instruction!",
          sfx: "TRAP!!",
          cloudText: "TAG MISMATCH (`0x7 != 0xC`)!! ARMv9 silicon raises a synchronous Data Abort BEFORE the corrupted value can be used!",
          techNote: "Hardware check catches both spatial OOB overflows and temporal UAF bugs in silicon.",
          aospPath: "common/arch/arm64/kernel/mte.c"
        },
        {
          deckId: "layer-kernel",
          moduleId: "sec-kern-cfi",
          layerName: "Deck 02 · SIGSEGV Tombstone",
          actor: "GKI kernel delivers `SIGSEGV (SEGV_MTESERR)` and `tombstoned` writes a crystal-clear fault report pinpointing the exact allocation, free, and UAF stack traces!",
          sfx: "SAFE!!",
          cloudText: "Exploit killed cleanly! Developers get exact alloc + free + UAF stacks in `/data/tombstones/` to patch the root bug!",
          techNote: "Even in Async mode, telemetry reveals real-world UAF bugs across millions of devices.",
          aospPath: "system/core/debuggerd/tombstoned/"
        }
      ]
    },
    {
      id: "trace-key-attest",
      title: "StrongBox Key Attestation",
      budget: "Hardware-Backed X.509 Chain · Server-Verified Integrity",
      summary: "Trace how a high-assurance app proves to its backend server that the device has a locked bootloader, Green Verified Boot, and unmodified APK!",
      adbCmd: "adb shell pm list features | grep strongbox",
      steps: [
        {
          deckId: "layer-apps",
          moduleId: "sec-app-storage",
          layerName: "Deck 05 · App Receives Nonce",
          actor: "App fetches a fresh random 32-byte **challenge nonce** from its backend server and calls `KeyPairGenerator` with `setAttestationChallenge(nonce)` + `setIsStrongBoxBacked(true)`.",
          sfx: "NONCE!",
          cloudText: "First rule of attestation: ALWAYS use a fresh single-use nonce from the backend server to prevent replay attacks!",
          techNote: "Never generate the attestation challenge locally on the client.",
          aospPath: "frameworks/base/keystore/java/android/security/keystore/KeyGenParameterSpec.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "sec-fw-keystore",
          layerName: "Deck 04 · Keystore2 (Rust)",
          actor: "`keystore2` verifies the caller's Binder UID, fetches the app's package name + APK signing certificate SHA-256 from PMS, and forwards the request to StrongBox KeyMint.",
          sfx: "BIND!",
          cloudText: "`keystore2` (in Rust) binds the calling app's exact package name and signing cert digest into the attestation payload!",
          techNote: "A repackaged/tampered APK will have a completely different signing cert digest.",
          aospPath: "system/security/keystore2/src/security_level.rs"
        },
        {
          deckId: "layer-hw",
          moduleId: "sec-hw-strongbox",
          layerName: "Deck 01 · StrongBox HSM",
          actor: "Discrete **StrongBox** chip generates an EC P-256 keypair inside hardware and signs an X.509 leaf certificate embedding `verifiedBootState=Verified`, `deviceLocked=true`, `osPatchLevel`, and the nonce!",
          sfx: "SIGN!!",
          cloudText: "StrongBox seals the boot state locked by ABL at boot time into a tamper-proof X.509 certificate!",
          techNote: "Keys are chained to Google's Hardware Attestation Root CA (via RKP or factory keybox).",
          aospPath: "hardware/interfaces/security/keymint/aidl/"
        },
        {
          deckId: "layer-framework",
          moduleId: "sec-fw-integrity",
          layerName: "Deck 04 · Backend Verification",
          actor: "App sends the X.509 cert chain to the backend server, which validates the signature up to Google's Root CA, checks CRL revocation, and confirms every security claim!",
          sfx: "VERIFIED!!",
          cloudText: "Cryptographic proof! Even if the client binary were hooked, a tampered bootloader cannot forge StrongBox's signature!",
          techNote: "Combine Key Attestation with Play Integrity API for defense-in-depth.",
          aospPath: "hardware/interfaces/security/keymint/"
        }
      ]
    },
    {
      id: "trace-tls-pin",
      title: "TLS Pinning & MITM Block",
      budget: "TLS 1.3 · System CA + SPKI Pin + Cert Transparency",
      summary: "Trace how Android's Conscrypt TLS stack and `network_security_config.xml` block an unauthorized MITM proxy certificate in milliseconds!",
      adbCmd: "adb shell ls /apex/com.android.conscrypt/cacerts | wc -l",
      steps: [
        {
          deckId: "layer-apps",
          moduleId: "sec-app-storage",
          layerName: "Deck 05 · HTTPS Request",
          actor: "App initiates a TLS 1.3 connection to `api.example.com` using OkHttp / Cronet backed by Android's `NetworkSecurityConfig`.",
          sfx: "HELLO!",
          cloudText: "TLS ClientHello goes out — let's see what happens when an untrusted proxy tries to intercept the handshake!",
          techNote: "Cleartext HTTP is already blocked at the socket layer when `cleartextTrafficPermitted=\"false\"`.",
          aospPath: "frameworks/base/core/java/android/security/net/config/ManifestConfigSource.java"
        },
        {
          deckId: "layer-framework",
          moduleId: "sec-fw-netsec",
          layerName: "Deck 04 · NetworkSecurityTrustManager",
          actor: "Proxy presents a leaf cert signed by a **User-installed CA**. Because release builds trust ONLY **System CAs** from Conscrypt APEX, trust evaluation immediately rejects it!",
          sfx: "REJECT!",
          cloudText: "API 24+ default defense: User-installed CAs are ignored in release builds unless explicitly misconfigured!",
          techNote: "Even if a compromised system CA were present, SPKI certificate pinning adds a second wall.",
          aospPath: "frameworks/base/core/java/android/security/net/config/NetworkSecurityTrustManager.java"
        },
        {
          deckId: "layer-hal",
          moduleId: "sec-hal-rust",
          layerName: "Deck 03 · Conscrypt / BoringSSL",
          actor: "Conscrypt hashes the server's Subject Public Key Info (SPKI) with SHA-256 and compares it against `<pin-set>` (plus verifies Certificate Transparency SCTs on Android 16+).",
          sfx: "PIN CHECK!",
          cloudText: "SPKI SHA-256 hash mismatch! BoringSSL aborts the TLS handshake with `SSLPeerUnverifiedException`!",
          techNote: "Pinning SPKI (public key) instead of leaf cert allows seamless cert renewals with the same keypair.",
          aospPath: "external/conscrypt/common/src/main/java/org/conscrypt/TrustManagerImpl.java"
        },
        {
          deckId: "layer-apps",
          moduleId: "sec-app-re",
          layerName: "Deck 05 · Connection Aborted",
          actor: "Zero auth headers or session cookies are transmitted over the intercepted socket — the app fails closed and surfaces a clean security warning!",
          sfx: "SEALED!!",
          cloudText: "Fail closed! Remember to always ship a **backup pin** and an expiration date so you never lock out users during key rotation!",
          techNote: "In authorized pentests, testers use `<debug-overrides>` or controlled instrumentation to audit API endpoints.",
          aospPath: "frameworks/base/core/java/android/security/net/config/PinSet.java"
        }
      ]
    }
  ],

  /* ========================================================================
     12 DEEP SECURITY RESEARCH MASTERY QUIZZES (3 PER CHAPTER)
     ======================================================================== */
  quizzes: {
    device: [
      {
        question: "Why is a `BiometricPrompt` flow WITHOUT a `CryptoObject` considered weaker during an Android security audit?",
        options: [
          "Because `BiometricPrompt` cannot read fingerprints without `CryptoObject`",
          "Because a plain boolean `onAuthenticationSucceeded()` callback can be bypassed via dynamic instrumentation without unlocking any hardware-backed key",
          "Because Android 15 removes `BiometricPrompt` callbacks completely"
        ],
        answerIndex: 1,
        explain: "Binding a Keystore key (`CryptoObject`) ensures TEE/StrongBox hardware actually gates the cryptographic operation — not just a Java boolean callback!"
      },
      {
        question: "What is the critical security difference between **BFU (Before First Unlock)** and **AFU (After First Unlock)**?",
        options: [
          "In BFU, Credential-Encrypted (CE) user data keys have not yet been derived into RAM/ICE, making offline extraction infeasible",
          "In BFU, `dm-verity` is turned off until the user enters a PIN",
          "AFU disables SELinux Enforcing mode for user apps"
        ],
        answerIndex: 0,
        explain: "Before First Unlock (BFU), only Device-Encrypted (DE) storage is accessible; CE user keys remain sealed behind StrongBox Weaver + your PIN."
      },
      {
        question: "Which two platform defenses stop a malicious app from drawing an invisible tapjacking overlay over a sensitive confirmation screen?",
        options: [
          "`allowBackup=false` and `usesCleartextTraffic=false`",
          "InputFlinger's `BLOCK_UNTRUSTED_TOUCHES` plus `Window.setHideOverlayWindows(true)` / `filterTouchesWhenObscured`",
          "Setting `minSdk=21` and disabling Hardware Acceleration"
        ],
        answerIndex: 1,
        explain: "Android 12+ blocks untrusted pass-through touches globally in `InputDispatcher`, and `HIDE_NON_SYSTEM_OVERLAY_WINDOWS` hides non-system overlays over sensitive activities."
      }
    ],
    hardware: [
      {
        question: "How does **ARMv9 MTE (Memory Tagging Extension)** detect a native heap Use-After-Free (UAF) in hardware?",
        options: [
          "By running a Java Garbage Collector on C++ code",
          "By re-tagging the freed 16-byte RAM granules with a new 4-bit tag so dereferencing the old dangling pointer triggers a tag-mismatch `SIGSEGV`",
          "By encrypting every RAM page with RSA-2048"
        ],
        answerIndex: 1,
        explain: "MTE acts as a hardware lock-and-key: Scudo assigns a new 4-bit tag on `free()`, so stale pointers carrying the old tag in bits `[59:56]` trap immediately!"
      },
      {
        question: "Why can't an attacker with a physical UFS flash dump brute-force a strong 6-digit Android PIN offline?",
        options: [
          "Because UFS flash chips erase themselves after 5 reads",
          "Because the Synthetic Password depends on a hardware secret inside **StrongBox Weaver**, which enforces exponential retry delays inside the tamper-resistant chip",
          "Because Android stores the PIN only in Google Cloud"
        ],
        answerIndex: 1,
        explain: "Weaver rate-limiting lives inside StrongBox's dedicated silicon flash — copying the UFS chip does not copy or reset StrongBox's retry counter!"
      },
      {
        question: "What protects Android's main RAM if a zero-click memory corruption bug compromises the **5G Baseband RTOS**?",
        options: [
          "The hardware **SMMU / IOMMU** firewall restricting modem DMA strictly to isolated IPC ring buffers",
          "The app's `AndroidManifest.xml` permissions",
          "Android's `WebView` origin allowlist"
        ],
        answerIndex: 0,
        explain: "The System MMU (SMMU) enforces hardware DMA address translation so a rogue baseband cannot read or write arbitrary Android Application Processor RAM."
      }
    ],
    stack: [
      {
        question: "Why is calling `enforceCallingOrSelfPermission()` inside a `system_server` Binder method a classic Confused Deputy trap?",
        options: [
          "Because it throws an exception on every valid call",
          "Because if `system_server` itself holds that permission (or after `clearCallingIdentity()`), the `OrSelf` check can pass for an unprivileged caller!",
          "Because it only checks normal permissions, never dangerous ones"
        ],
        answerIndex: 1,
        explain: "Use `enforceCallingPermission()` (without `OrSelf`) and always validate `Binder.getCallingUid()` BEFORE calling `clearCallingIdentity()`!"
      },
      {
        question: "How does Android's **SELinux** stop App A (`untrusted_app`) from reading App B's (`untrusted_app`) private files even though both share the same SELinux domain?",
        options: [
          "Via **MCS (Multi-Category Security)** categories (`c100,c256`) assigned uniquely per app UID alongside Linux DAC ownership",
          "By giving every app its own custom compiled Linux kernel",
          "By encrypting every filename with `android:exported=\"false\"`"
        ],
        answerIndex: 0,
        explain: "SELinux combines Type Enforcement (`untrusted_app`) with per-UID MCS category pairs (`s0:cX,cY`), strictly isolating apps from one another."
      },
      {
        question: "Which Android sandbox gives an untrusted binary parser ZERO permissions, ZERO filesystem access, and ZERO network access?",
        options: [
          "`android:sharedUserId`",
          "`android:isolatedProcess=\"true\"` (`u0_i*` ephemeral UID in `isolated_app` SELinux domain)",
          "`android:debuggable=\"true\"`"
        ],
        answerIndex: 1,
        explain: "`isolatedProcess` runs under an ephemeral `u0_i*` UID in the ultra-minimal `isolated_app` SELinux domain — the same architecture Chrome and WebView rely on!"
      }
    ],
    tracer: [
      {
        question: "What happens in Android 14+ if an app creates a `FLAG_MUTABLE` `PendingIntent` wrapping an **implicit** base `Intent`?",
        options: [
          "Android silently converts it into an explicit broadcast",
          "Android throws an `IllegalArgumentException` to block PendingIntent hijacking!",
          "Android strips all extras and grants root privileges"
        ],
        answerIndex: 1,
        explain: "Mutable implicit PendingIntents were a notorious privilege-escalation vector; Android 14+ blocks creating them outright — always prefer `FLAG_IMMUTABLE`!"
      },
      {
        question: "Where MUST **Android Hardware Key Attestation** certificates be verified to prevent trivial dynamic-hooking bypasses?",
        options: [
          "Inside the Android app's `MainActivity.onCreate()`",
          "On a trusted **backend server** validating the single-use challenge nonce, CRL revocation, and X.509 chain up to the Google Hardware Attestation Root CA",
          "Inside `SharedPreferences`"
        ],
        answerIndex: 1,
        explain: "Client-side checks can always be patched or hooked; cryptographic verification MUST happen on your server using a fresh single-use nonce."
      },
      {
        question: "Why does Android's `seccomp-bpf` filter block `userfaultfd` and `io_uring` in `untrusted_app` processes?",
        options: [
          "Because they consume too much display refresh bandwidth",
          "Because attackers frequently abuse `io_uring` vulnerabilities and `userfaultfd` thread-stalling to win kernel race conditions during sandbox escapes",
          "Because Kotlin does not support Linux file descriptors"
        ],
        answerIndex: 1,
        explain: "Blocking high-risk kernel exploitation primitives via `seccomp-bpf` dramatically shrinks the kernel attack surface reachable from an app!"
      }
    ]
  }
};
