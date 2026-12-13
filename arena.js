(function () {
  "use strict";

  const DATA = window.ANDROID_MANGA_DATA;
  const API = window.ANDROID_MANGA_API;
  if (!DATA || !API) return;

  const esc = API.esc;
  const VOL = DATA.volumeConfig || {};
  const VOL_KEY = VOL.volumeKey || "vol1";
  const ARENA_STORAGE_KEY = `android_uth_arena_${VOL_KEY}_v1`;

  const VOL_META = {
    vol1: {
      num: "VOL. 01",
      title: "ANDROID INTERNALS ATLAS",
      badge: "VOL.01 TRIAGE ARENA",
      subtitle: "Click the broken line in real ANR traces, Binder IPC logs, LMKD dumps, and FrameTimeline captures — then pick the production AOSP fix!"
    },
    vol2: {
      num: "VOL. 02",
      title: "ANDROID SECURITY RESEARCH ATLAS",
      badge: "VOL.02 BUG-HUNT CTF",
      subtitle: "Audit real AndroidManifest.xml, Kotlin IPC/WebView handlers, network_security_config.xml, and SELinux AVC logs — spot the vulnerable line and pick the secure patch!"
    },
    vol3: {
      num: "VOL. 03",
      title: "ANDROID PERFORMANCE & PERFETTO ATLAS",
      badge: "VOL.03 PERF TRIAGE ARENA",
      subtitle: "Diagnose real Cold-Start traces, RenderThread GPU overdraw, WakeLock leaks, EAS/uclamp starvation, Baseline Profile misses, and Thermal throttling!"
    }
  };

  const CHALLENGES_BY_VOL = {
    vol1: [
      {
        id: "v1-anr",
        short: "1. 5s Input ANR",
        tag: "ANR TRACES.TXT",
        title: "Main-Thread Looper Stall & 5,000 ms InputDispatcher Timeout",
        focusId: "fw-ams",
        scenario: "Users report a 'Process isn't responding' dialog when tapping Save. Inspect the main thread stack trace from /data/anr/traces.txt and click the root-cause line!",
        lines: [
          "\"main\" prio=5 tid=1 Runnable",
          "  at android.os.BinderProxy.transactNative(Native Method)",
          "  at android.database.sqlite.SQLiteConnection.nativeExecuteForCursorWindow(Native)",
          "  at com.example.notes.NoteRepo.loadAllNotesBlocking(NoteRepo.kt:44) // 5,410 ms",
          "  at com.example.notes.EditorActivity.onSaveClicked(EditorActivity.kt:118)",
          "  at android.view.View.performClick(View.java:7892)",
          "  at android.os.Looper.loopOnce(Looper.java:232)"
        ],
        bugLine: 3,
        hint: "Look for the synchronous app-layer call stalling the main UI thread for > 5,000 ms!",
        options: [
          {
            label: "Move NoteRepo.loadAllNotesBlocking() off the main Looper onto Dispatchers.IO / Room suspend DAO",
            correct: true,
            explain: "InputDispatcher aborts after 5,000 ms if the main Looper fails to drain the InputChannel event. Offloading SQLite/disk I/O to Dispatchers.IO keeps main-thread Looper turns under 8.33 ms."
          },
          {
            label: "Increase InputDispatcher's global ANR timeout to 30 seconds in AndroidManifest.xml",
            correct: false,
            explain: "Apps cannot override InputDispatcher's 5-second ANR threshold in the manifest — it is enforced by system_server."
          },
          {
            label: "Call Looper.prepare() a second time inside EditorActivity.onSaveClicked()",
            correct: false,
            explain: "Calling Looper.prepare() on a thread that already has a Looper throws a RuntimeException and does not unblock SQLite I/O."
          }
        ],
        adbVerify: "adb shell dumpsys activity anr && adb bugreport"
      },
      {
        id: "v1-binder",
        short: "2. 1 MB Binder Cap",
        tag: "BINDER IPC",
        title: "TransactionTooLargeException Passing Raw Bitmap Over Intent",
        focusId: "kern-binder",
        scenario: "Launching PreviewActivity crashes immediately with TransactionTooLargeException. Click the line violating the process-wide 1 MB Binder mmap buffer!",
        lines: [
          "fun openPreview(context: Context, photo: Bitmap) {",
          "  val out = ByteArrayOutputStream()",
          "  photo.compress(Bitmap.CompressFormat.PNG, 100, out)",
          "  val intent = Intent(context, PreviewActivity::class.java)",
          "  intent.putExtra(\"raw_png_bytes\", out.toByteArray()) // 1.48 MB!",
          "  context.startActivity(intent)",
          "}"
        ],
        bugLine: 4,
        hint: "Which line serializes a 1.48 MB byte array directly into a Binder Parcel?",
        options: [
          {
            label: "Pass a ContentProvider content:// URI (FileProvider) or SharedMemory / ashmem File Descriptor instead of raw bytes",
            correct: true,
            explain: "Every app process shares a ~1,016 KB Binder mmap buffer (half for async). Passing a FileProvider URI or SharedMemory FD transfers only a tiny kernel descriptor — zero copy!"
          },
          {
            label: "Switch startActivity() to startActivityForResult() so Binder allocates a 16 MB buffer",
            correct: false,
            explain: "All Binder IPC calls in the process share the same ~1 MB mmap limit regardless of which Activity start API is used."
          },
          {
            label: "Split the 1.48 MB array into two 740 KB extras on the same Intent",
            correct: false,
            explain: "The entire Intent Parcel is still serialized into a single 1.48 MB Binder transaction and will still throw TransactionTooLargeException."
          }
        ],
        adbVerify: "adb shell dumpsys binder_calls_stats --work-source-uid"
      },
      {
        id: "v1-lmkd",
        short: "3. LMKD RAM Leak",
        tag: "OOM_SCORE_ADJ",
        title: "Static Activity Leak Driving PSI Thrashing & LMKD Kills",
        focusId: "kern-sched",
        scenario: "After rotating the device 10 times, background apps get killed rapidly by lmkd and heap usage climbs to 480 MB. Click the leaking line!",
        lines: [
          "object AnalyticsSession {",
          "  private val events = mutableListOf<String>()",
          "  var currentScreen: Activity? = null // Held forever across rotations!",
          "  fun trackOpen(act: Activity, name: String) {",
          "    currentScreen = act",
          "    events.add(name)",
          "  }",
          "}"
        ],
        bugLine: 2,
        hint: "Spot the singleton field retaining an entire Activity + View hierarchy after destroy!",
        options: [
          {
            label: "Remove the strong Activity reference (store only applicationContext or screen name String / LifecycleObserver)",
            correct: true,
            explain: "A static/object reference to an Activity pins its entire View tree, Bitmaps, and Window in ART heap, driving Linux PSI memory pressure until lmkd reaps cached processes by oom_score_adj."
          },
          {
            label: "Add android:largeHeap=\"true\" so lmkd ignores the process completely",
            correct: false,
            explain: "largeHeap only raises the ART Dalvik heap ceiling — it does not fix leaks and actually makes lmkd more likely to kill your bloated process under RAM pressure."
          },
          {
            label: "Call System.gc() inside onDestroy() while keeping currentScreen assigned",
            correct: false,
            explain: "ART GC cannot collect objects reachable from a GC root (singleton object AnalyticsSession)."
          }
        ],
        adbVerify: "adb shell dumpsys meminfo <pkg> && adb logcat -d | grep lowmemorykiller"
      },
      {
        id: "v1-jank",
        short: "4. 120 Hz Jank",
        tag: "FRAMETIMELINE",
        title: "Per-Frame Allocations Inside View.onDraw() Causing BufferStuffing",
        focusId: "hal-surfaceflinger",
        scenario: "Scrolling drops from 120 fps (8.33 ms budget) to 45 fps with frequent GC pauses in Perfetto FrameTimeline. Click the jank-inducing line!",
        lines: [
          "class BadgeView(ctx: Context) : View(ctx) {",
          "  override fun onDraw(canvas: Canvas) {",
          "    super.onDraw(canvas)",
          "    val glowPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.RED }",
          "    canvas.drawCircle(width / 2f, height / 2f, 24f, glowPaint)",
          "  }",
          "}"
        ],
        bugLine: 3,
        hint: "Which line allocates a fresh object on every single 8.33 ms VSync draw pass?",
        options: [
          {
            label: "Pre-allocate glowPaint once as a class property outside onDraw()",
            correct: true,
            explain: "Allocating objects inside onDraw() churns ART's TLAB/young generation at 120 Hz, triggering GC pauses that miss SurfaceFlinger's VSync deadline and cause BufferStuffing."
          },
          {
            label: "Disable hardware acceleration on the entire Window",
            correct: false,
            explain: "Turning off RenderThread/GPU hardware acceleration forces slow software rasterization on the CPU and worsens frame jank."
          },
          {
            label: "Call invalidate() at the end of onDraw() to keep frames warm",
            correct: false,
            explain: "Calling invalidate() inside onDraw() creates an infinite 120 Hz redraw loop that burns battery and CPU."
          }
        ],
        adbVerify: "adb shell dumpsys gfxinfo <pkg> framestats"
      },
      {
        id: "v1-broadcast",
        short: "5. Broadcast ANR",
        tag: "BROADCASTRECEIVER",
        title: "Blocking Synchronous Work Inside BroadcastReceiver.onReceive()",
        focusId: "app-components",
        scenario: "ActivityManager kills the app with 'Broadcast of Intent { act=SYNC_NOW } took 14s'. Click the offending line!",
        lines: [
          "class SyncReceiver : BroadcastReceiver() {",
          "  override fun onReceive(context: Context, intent: Intent) {",
          "    val token = intent.getStringExtra(\"sync_id\") ?: return",
          "    val response = httpClient.newCall(buildReq(token)).execute() // Blocking!",
          "    Log.i(\"Sync\", \"Status: \" + response.code)",
          "  }",
          "}"
        ],
        bugLine: 3,
        hint: "BroadcastReceiver.onReceive() runs on the main thread with a strict 10s foreground timeout!",
        options: [
          {
            label: "Enqueue a WorkManager OneTimeWorkRequest (or use goAsync() + background dispatcher for short work)",
            correct: true,
            explain: "BroadcastReceiver.onReceive() executes on the main thread and is killed if it stalls (>10s). Handing off network sync to WorkManager safely survives process lifecycle and Doze constraints."
          },
          {
            label: "Wrap httpClient.execute() in try/catch(NetworkOnMainThreadException)",
            correct: false,
            explain: "Catching the exception still leaves the blocking network architecture broken and does not execute the sync."
          },
          {
            label: "Call StrictMode.allowThreadDiskReads() inside onReceive()",
            correct: false,
            explain: "Weakening StrictMode hides warnings while still blocking the main Looper and triggering Broadcast ANRs."
          }
        ],
        adbVerify: "adb shell dumpsys activity broadcasts"
      },
      {
        id: "v1-zygote",
        short: "6. Startup Stall",
        tag: "ART & ZYGOTE",
        title: "Heavy Synchronous Disk Parsing in Application.onCreate()",
        focusId: "art-runtime",
        scenario: "Cold start Time-to-Initial-Display (TTID) regressed from 310 ms to 1,420 ms right after a release. Click the startup bottleneck line!",
        lines: [
          "class MyApp : Application() {",
          "  override fun onCreate() {",
          "    super.onCreate()",
          "    val catalog = assets.open(\"40mb_rules.json\").bufferedReader().readText()",
          "    RuleEngine.parseAllBlocking(catalog)",
          "  }",
          "}"
        ],
        bugLine: 3,
        hint: "Which line blocks bindApplication() before MainActivity.onCreate() can even draw frame 1?",
        options: [
          {
            label: "Defer 40 MB JSON parsing lazily onto Dispatchers.Default (or pre-compile into compact binary/SQLite)",
            correct: true,
            explain: "Application.onCreate() runs synchronously on the main thread right after Zygote fork. Deferring heavy asset parsing until needed lets the first frame render immediately."
          },
          {
            label: "Move assets.open() into MainActivity.onResume() on the main thread",
            correct: false,
            explain: "onResume() still executes on the main thread before Choreographer draws the first interactive frame!"
          },
          {
            label: "Disable Zygote preloading in AndroidManifest.xml",
            correct: false,
            explain: "Apps cannot disable Zygote preloading — Zygote COW-shares framework classes to make cold starts faster."
          }
        ],
        adbVerify: "adb shell am start-activity -W -S com.example.app/.MainActivity"
      }
    ],
    vol2: [
      {
        id: "v2-intent",
        short: "1. Intent Redirect",
        tag: "IPC AUDIT",
        title: "Exported Activity Blindly Forwarding Nested Parcelable Intent",
        focusId: "sec-app-ipc",
        scenario: "Any installed app can invoke ProxyActivity (android:exported=\"true\") and trick it into launching private non-exported Activities or reading private ContentProviders. Click the vulnerable line!",
        lines: [
          "class ProxyActivity : AppCompatActivity() {",
          "  override fun onCreate(savedInstanceState: Bundle?) {",
          "    super.onCreate(savedInstanceState)",
          "    val next: Intent? = intent.getParcelableExtra(\"redirect_intent\")",
          "    if (next != null) startActivity(next) // Unvalidated arbitrary Intent!",
          "    finish()",
          "  }",
          "}"
        ],
        bugLine: 4,
        hint: "Which line launches an attacker-controlled Intent with this app's own privileges & URI grants?",
        options: [
          {
            label: "Never forward untrusted nested Intents; restrict to an explicit allowlist of exported destinations or set exported=\"false\"",
            correct: true,
            explain: "Intent Redirection lets an unprivileged app reach your private non-exported Activities and leak internal FileProvider URIs via FLAG_GRANT_READ_URI_PERMISSION."
          },
          {
            label: "Check next.action != null before calling startActivity(next)",
            correct: false,
            explain: "An attacker can easily set an arbitrary action string while still targeting a private component via explicit ComponentName."
          },
          {
            label: "Use getParcelableExtra(\"redirect_intent\", Intent::class.java) without validating component",
            correct: false,
            explain: "Type-safe getParcelableExtra prevents deserialization crashes on API 33+, NOT Intent Redirection."
          }
        ],
        adbVerify: "adb shell dumpsys package <pkg> | grep -E 'exported=|Activity'"
      },
      {
        id: "v2-pending",
        short: "2. PendingIntent",
        tag: "PENDINGINTENT",
        title: "Mutable Implicit PendingIntent Hijack Surface",
        focusId: "sec-app-ipc",
        scenario: "This notification builds a PendingIntent that another app can intercept and mutate (injecting arbitrary ComponentName or clipData). Click the unsafe line!",
        lines: [
          "fun buildSyncPendingIntent(ctx: Context): PendingIntent {",
          "  val base = Intent(\"com.example.ACTION_INTERNAL_SYNC\")",
          "  base.putExtra(\"user_tier\", \"admin\")",
          "  return PendingIntent.getBroadcast(",
          "    ctx, 101, base, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE",
          "  )",
          "}"
        ],
        bugLine: 4,
        hint: "Check the combination of an implicit Intent (no setPackage/ComponentName) with FLAG_MUTABLE!",
        options: [
          {
            label: "Use an explicit ComponentName (Intent(ctx, SyncReceiver::class.java)) AND switch to PendingIntent.FLAG_IMMUTABLE",
            correct: true,
            explain: "An implicit + FLAG_MUTABLE PendingIntent lets a malicious receiver fill in empty fields (target component, clipData) and execute with your app's UID/permissions (blocked on API 34+)."
          },
          {
            label: "Change requestCode from 101 to a random UUID integer",
            correct: false,
            explain: "Request codes only distinguish PendingIntents within your own app — they do not prevent hijacking an implicit mutable intent."
          },
          {
            label: "Keep FLAG_MUTABLE and remove the user_tier extra",
            correct: false,
            explain: "The receiver can still inject arbitrary component/clipData fields as long as the Intent is implicit and mutable."
          }
        ],
        adbVerify: "adb shell dumpsys activity intents | grep -A3 <pkg>"
      },
      {
        id: "v2-traversal",
        short: "3. Path Traversal",
        tag: "CONTENTPROVIDER",
        title: "Exported ContentProvider.openFile() Directory Traversal",
        focusId: "sec-app-storage",
        scenario: "An exported ContentProvider serves attachments from /files/docs/ — but a caller passes ../shared_prefs/auth.xml! Click the vulnerable line!",
        lines: [
          "override fun openFile(uri: Uri, mode: String): ParcelFileDescriptor {",
          "  val docsDir = File(context!!.filesDir, \"docs\")",
          "  val name = uri.lastPathSegment ?: throw FileNotFoundException()",
          "  val target = File(docsDir, name) // Missing canonicalPath boundary check!",
          "  return ParcelFileDescriptor.open(target, ParcelFileDescriptor.MODE_READ_ONLY)",
          "}"
        ],
        bugLine: 3,
        hint: "URL-encoded '..%2F' decodes inside uri.lastPathSegment and escapes docsDir!",
        options: [
          {
            label: "Canonicalize both paths and assert target.canonicalPath.startsWith(docsDir.canonicalPath + File.separator) (or use FileProvider)",
            correct: true,
            explain: "Checking canonicalPath resolves symlinks and '../' segments before opening the file descriptor, preventing arbitrary private-data reads."
          },
          {
            label: "Replace '..' once using name.replace(\"..\", \"\")",
            correct: false,
            explain: "Single-pass string replacement is bypassed by nested patterns like '....//' and misses symlink attacks; always verify canonicalPath!"
          },
          {
            label: "Check mode == \"r\" before opening",
            correct: false,
            explain: "Read-only mode still leaks sensitive shared_prefs and SQLite databases!"
          }
        ],
        adbVerify: "adb shell dumpsys package <pkg> | grep -E 'Provider|grantUriPermissions'"
      },
      {
        id: "v2-webview",
        short: "4. WebView Bridge",
        tag: "WEBVIEW AUDIT",
        title: "Host Prefix Bypass Exposing @JavascriptInterface",
        focusId: "sec-app-webview",
        scenario: "This WebView injects a native bridge (AndroidBridge) only when loading trusted URLs — but an attacker registers https://app.example.com.evil.test! Click the flawed check!",
        lines: [
          "webView.settings.javaScriptEnabled = true",
          "webView.addJavascriptInterface(NativeAuthBridge(), \"AndroidBridge\")",
          "webView.webViewClient = object : WebViewClient() {",
          "  override fun shouldOverrideUrlLoading(v: WebView, req: WebResourceRequest): Boolean {",
          "    val u = req.url.toString()",
          "    return !u.startsWith(\"https://app.example.com\") // Bypassed by .evil.test!",
          "  }",
          "}"
        ],
        bugLine: 5,
        hint: "Look closely at how the URL host is validated — string prefix matching fails on subdomain spoofing!",
        options: [
          {
            label: "Parse Uri strictly (req.url.scheme == \"https\" && req.url.host == \"app.example.com\") and migrate to WebViewCompat.addWebMessageListener() with allowedOriginRules",
            correct: true,
            explain: "startsWith(\"https://app.example.com\") matches https://app.example.com.evil.test! Strict parsed scheme + exact host matching (and origin-scoped WebMessageListener) closes the bridge hijack."
          },
          {
            label: "Use u.contains(\"app.example.com\") instead of startsWith()",
            correct: false,
            explain: "contains() is even weaker — https://evil.test/?q=app.example.com passes!"
          },
          {
            label: "Disable cookies in CookieManager while keeping startsWith()",
            correct: false,
            explain: "The attacker page can still directly invoke window.AndroidBridge methods regardless of cookies."
          }
        ],
        adbVerify: "adb shell dumpsys webviewupdate"
      },
      {
        id: "v2-tls",
        short: "5. TLS User CA",
        tag: "NETWORK CONFIG",
        title: "Release Build Trusting User-Installed MITM Proxy Certificates",
        focusId: "sec-fw-netsec",
        scenario: "A developer enabled Burp/mitmproxy debugging and accidentally shipped it in production! Click the misconfigured XML line in res/xml/network_security_config.xml!",
        lines: [
          "<network-security-config>",
          "  <base-config cleartextTrafficPermitted=\"false\">",
          "    <trust-anchors>",
          "      <certificates src=\"system\" />",
          "      <certificates src=\"user\" /> <!-- Trusted in RELEASE builds! -->",
          "    </trust-anchors>",
          "  </base-config>",
          "</network-security-config>"
        ],
        bugLine: 4,
        hint: "Which trust anchor should NEVER live inside <base-config> for production builds?",
        options: [
          {
            label: "Remove <certificates src=\"user\"/> from <base-config> (place it only in <debug-overrides>) and add SPKI <pin-set> + backup pin",
            correct: true,
            explain: "Android API 24+ ignores user-installed CAs by default in release builds. Putting src=\"user\" inside <base-config> disables that protection for every production user."
          },
          {
            label: "Change cleartextTrafficPermitted to \"true\" so HTTPS pins are skipped",
            correct: false,
            explain: "Enabling cleartext HTTP exposes all traffic in plaintext on local Wi-Fi."
          },
          {
            label: "Remove <certificates src=\"system\"/> and keep only <certificates src=\"user\"/>",
            correct: false,
            explain: "Removing system CAs breaks normal HTTPS connections while still trusting rogue user CAs."
          }
        ],
        adbVerify: "adb shell dumpsys package <pkg> | grep -i networkSecurityConfig"
      },
      {
        id: "v2-selinux",
        short: "6. SELinux AVC",
        tag: "SELINUX MAC",
        title: "Untrusted App Hitting Vendor GPU ioctl & CTS neverallow Boundary",
        focusId: "sec-kern-selinux",
        scenario: "Inspect this kernel dmesg AVC denial. An OEM engineer proposed adding 'allow untrusted_app vendor_gpu_device:chr_file ioctl;' — click the exact field proving why broad ioctl access violates Android's hardening model!",
        lines: [
          "avc: denied { ioctl } for pid=4812 comm=\"RenderThread\"",
          "  path=\"/dev/kgsl-3d0\" dev=\"tmpfs\" ino=14209",
          "  ioctlcmd=0x093a",
          "  scontext=u:r:untrusted_app:s0:c100,c256",
          "  tcontext=u:object_r:gpu_device:s0 tclass=chr_file permissive=0"
        ],
        bugLine: 2,
        hint: "Notice the specific ioctl command number — Android uses extended permission filtering for ioctls!",
        options: [
          {
            label: "Audit whether ioctlcmd=0x093a is safe; restrict via granular SELinux allowxperm whitelist (never blanket ioctl) and keep Enforcing mode",
            correct: true,
            explain: "GPU/vendor drivers are top kernel attack surfaces. Android enforces ioctl command-level whitelisting via allowxperm so untrusted_app cannot reach debug/privileged ioctls."
          },
          {
            label: "Run setenforce 0 at boot so vendor GPU ioctls never fail",
            correct: false,
            explain: "Permissive SELinux disables Mandatory Access Control globally and fails Android CDD/CTS certification immediately."
          },
          {
            label: "Relabel /dev/kgsl-3d0 as app_data_file and grant full rwx permissions",
            correct: false,
            explain: "Relabeling a kernel character device as app_data_file breaks CTS neverallow rules and exposes kernel memory to every app."
          }
        ],
        adbVerify: "adb shell getenforce && adb shell dmesg 2>/dev/null | grep 'avc: denied'"
      }
    ],
    vol3: [
      {
        id: "v3-coldstart",
        short: "1. Cold-Start Stall",
        tag: "APP STARTUP",
        title: "Auto-Registered ContentProvider Blocking bindApplication (+620 ms)",
        focusId: "perf-app-startup",
        scenario: "Perfetto shows bindApplication() spending 620 ms BEFORE Application.onCreate() even begins! Click the manifest entry triggering eager main-thread SDK init!",
        lines: [
          "<application android:name=\".MainApp\">",
          "  <provider",
          "    android:name=\"com.heavy.sdk.AutoInitProvider\"",
          "    android:authorities=\"${applicationId}.heavy-init\"",
          "    android:exported=\"false\" /> <!-- Runs synchronously before App.onCreate! -->",
          "  <activity android:name=\".HomeActivity\" android:exported=\"true\" />",
          "</application>"
        ],
        bugLine: 2,
        hint: "Android initializes every declared ContentProvider synchronously on the main thread before Application.onCreate()!",
        options: [
          {
            label: "Remove the eager provider with tools:node=\"remove\" and initialize lazily via Jetpack App Startup (InitializationProvider) on demand",
            correct: true,
            explain: "ContentProviders instantiate synchronously during ActivityThread.installContentProviders(), inflating TTID. Switching to lazy Jetpack App Startup slashes cold start latency."
          },
          {
            label: "Set android:exported=\"true\" on AutoInitProvider so it runs in another process",
            correct: false,
            explain: "Exporting a provider exposes it to other apps (security bug!) and does not change which process initializes it at startup."
          },
          {
            label: "Add android:multiprocess=\"true\" to duplicate the SDK across every process",
            correct: false,
            explain: "Multiprocess duplicates initialization cost and RAM across processes rather than eliminating cold-start work."
          }
        ],
        adbVerify: "adb shell am start-activity -W -S com.example.app/.HomeActivity"
      },
      {
        id: "v3-overdraw",
        short: "2. GPU SaveLayer",
        tag: "RENDERTHREAD",
        title: "Offscreen canvas.saveLayer() Inside RecyclerView Scroll Pass",
        focusId: "perf-nat-render",
        scenario: "GPU completion time jumps to 14.2 ms during 120 Hz scrolling (budget 8.33 ms). Perfetto GPU track shows 18 offscreen FBO switches per frame. Click the expensive line!",
        lines: [
          "override fun dispatchDraw(canvas: Canvas) {",
          "  val bounds = RectF(0f, 0f, width.toFloat(), height.toFloat())",
          "  val count = canvas.saveLayer(bounds, alphaPaint) // Forces GPU offscreen FBO!",
          "  super.dispatchDraw(canvas)",
          "  canvas.restoreToCount(count)",
          "}"
        ],
        bugLine: 2,
        hint: "Which Canvas API forces Skia/Vulkan to allocate a temporary offscreen render target every frame?",
        options: [
          {
            label: "Avoid saveLayer() per frame; apply alpha directly to child paints or use View.setLayerType(LAYER_TYPE_HARDWARE) only during short animations",
            correct: true,
            explain: "canvas.saveLayer() forces an offscreen GPU render-target switch + extra blit every single frame, thrashing tiled mobile GPUs (Adreno/Mali) and blowing the 8.33 ms 120 Hz budget."
          },
          {
            label: "Call canvas.saveLayer() twice to double-buffer the FBO",
            correct: false,
            explain: "Nested saveLayer() calls double the offscreen GPU bandwidth cost!"
          },
          {
            label: "Force LAYER_TYPE_SOFTWARE on every RecyclerView item",
            correct: false,
            explain: "Software layers rasterize on CPU and upload bitmaps to GPU textures every frame, making scroll jank worse."
          }
        ],
        adbVerify: "adb shell dumpsys gfxinfo <pkg> framestats && adb shell setprop debug.hwui.overdraw show"
      },
      {
        id: "v3-wakelock",
        short: "3. WakeLock Leak",
        tag: "BATTERY & DOZE",
        title: "Partial WakeLock Acquired Without Timeout or finally Release",
        focusId: "perf-fw-doze",
        scenario: "Battery Historian / dumpsys batterystats shows 'PARTIAL_WAKE_LOCK SyncUpload' held for 4 hours overnight, draining 38% battery! Click the leaking line!",
        lines: [
          "fun uploadCrashLogs(pm: PowerManager) {",
          "  val wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, \"app:SyncUpload\")",
          "  wl.acquire() // No timeout, and never released if upload throws!",
          "  uploadBlockingToServer()",
          "  wl.release()",
          "}"
        ],
        bugLine: 2,
        hint: "What happens if uploadBlockingToServer() throws an IOException on line 4?",
        options: [
          {
            label: "Use WorkManager (which manages wake locks safely) or pass an explicit timeout wl.acquire(60_000L) with try { ... } finally { if (wl.isHeld) wl.release() }",
            correct: true,
            explain: "An untimed acquire() without a finally block keeps the AP CPU awake indefinitely after any exception, defeating Linux suspend and Android Doze."
          },
          {
            label: "Switch PARTIAL_WAKE_LOCK to FULL_WAKE_LOCK so the screen stays on too",
            correct: false,
            explain: "FULL_WAKE_LOCK is deprecated and keeps the display + backlight on, draining battery 5x faster."
          },
          {
            label: "Remove wl.release() so GC automatically releases the WakeLock immediately",
            correct: false,
            explain: "Relying on finalizers/GC holds the kernel wake lock for minutes or hours and is flagged as a critical Android Vitals excess wake-lock violation."
          }
        ],
        adbVerify: "adb shell dumpsys power | grep -A10 'Wake Locks' && adb shell dumpsys batterystats --charged"
      },
      {
        id: "v3-uclamp",
        short: "4. EAS / uclamp",
        tag: "CPU SCHEDULER",
        title: "UI/Game Render Thread Starved on LITTLE Core Without ADPF Hint",
        focusId: "perf-kern-eas",
        scenario: "Perfetto CPU scheduling tracks show the 120 Hz render thread stuck running on a 1.4 GHz LITTLE core with 11 ms frame times while Prime/Big cores sit idle! Click the missing integration point!",
        lines: [
          "class GameRenderer(private val hintMgr: PerformanceHintManager) {",
          "  private val targetNs = 8_333_333L // 120 Hz target",
          "  fun onFrameComplete(actualWorkNs: Long) {",
          "    // TODO: report actualWorkNs to PerformanceHintSession!",
          "    frameCounter++",
          "  }",
          "}"
        ],
        bugLine: 3,
        hint: "How does Android Dynamic Performance Framework (ADPF) tell EAS/uclamp to boost CPU capacity?",
        options: [
          {
            label: "Create a PerformanceHintManager.Session for the render TIDs and call session.reportActualWorkDuration(actualWorkNs) every frame",
            correct: true,
            explain: "ADPF feeds actual frame durations directly into PowerHAL -> kernel uclamp_min, letting EAS smoothly place the thread on Big/Prime cores and raise DVFS clocks only when needed."
          },
          {
            label: "Spin-wait in a busy while(true) loop on a second thread to trick schedutil into max frequency",
            correct: false,
            explain: "Artificial busy loops destroy battery life and trigger ThermalHAL throttling within seconds."
          },
          {
            label: "Hard-pin the thread to CPU 0 using sched_setaffinity()",
            correct: false,
            explain: "CPU 0 is almost always a low-power LITTLE core on mobile ARM SoCs — pinning to CPU 0 makes starvation permanent!"
          }
        ],
        adbVerify: "adb shell cat /proc/<pid>/task/<tid>/status | grep -E 'Cpus_allowed|voluntary'"
      },
      {
        id: "v3-baseline",
        short: "5. Baseline Profile",
        tag: "ART PGO / DEXOPT",
        title: "Release APK Running Uncompiled (status=verify) Causing First-Scroll Jank",
        focusId: "perf-nat-pgo",
        scenario: "Users experience choppy first-launch scrolling right after installing from Play Store. Inspect `adb shell dumpsys package dexopt` output and click the telltale diagnostic line!",
        lines: [
          "Dexopt state:",
          "  [com.example.shop]",
          "    path: /data/app/~~abc==/com.example.shop/base.apk",
          "      arm64: [status=verify] [reason=install] // Zero AOT hot methods!",
          "      used by: []"
        ],
        bugLine: 3,
        hint: "Look at the ART compilation filter right after install — why wasn't speed-profile used?",
        options: [
          {
            label: "Generate and bundle a Baseline Profile (baseline-prof.txt via Macrobenchmark + androidx.profileinstaller) so Play delivers speed-profile AOT at install",
            correct: true,
            explain: "status=verify means zero AOT machine code was compiled at install — ART must interpret & JIT hot startup/scroll methods on the fly! Baseline Profiles compile the critical ~30% hot path ahead of time."
          },
          {
            label: "Ship unoptimized debuggable=\"true\" builds so JIT warms up faster",
            correct: false,
            explain: "Debuggable builds disable ART optimizations, add JDWP overhead, and are rejected by Play Store."
          },
          {
            label: "Disable R8 shrinking so method counts stay high",
            correct: false,
            explain: "Disabling R8 bloats DEX size, slows class loading, and increases memory/JIT pressure."
          }
        ],
        adbVerify: "adb shell dumpsys package dexopt | grep -A4 <pkg>"
      },
      {
        id: "v3-thermal",
        short: "6. Thermal Throttle",
        tag: "THERMAL HAL",
        title: "Ignoring THERMAL_STATUS_SEVERE Until Hardware Hard-Throttle",
        focusId: "perf-hw-thermal",
        scenario: "After 4 minutes of 4K video effects, frame rate collapses from 60 fps to 18 fps as SoC skin temp hits 46 C. Click the missing thermal adaptation line!",
        lines: [
          "powerManager.addThermalStatusListener { status ->",
          "  Log.d(\"Thermal\", \"Status changed: $status\")",
          "  // No resolution/FPS scaling when status >= THERMAL_STATUS_MODERATE!",
          "  if (status == PowerManager.THERMAL_STATUS_SHUTDOWN) finish()",
          "}"
        ],
        bugLine: 2,
        hint: "Waiting until THERMAL_STATUS_SHUTDOWN is way too late — when should your app gracefully scale down?",
        options: [
          {
            label: "Proactively step down shader complexity / resolution / target FPS at THERMAL_STATUS_MODERATE & SEVERE (or query getThermalHeadroom(10))",
            correct: true,
            explain: "Using PowerManager.getThermalHeadroom() and reacting at MODERATE/SEVERE keeps skin temperature below the hard kernel/PMIC thermal cliff, delivering steady 45-60 fps instead of collapsing to 18 fps."
          },
          {
            label: "Unregister the ThermalStatusListener so Android stops throttling the SoC",
            correct: false,
            explain: "Thermal throttling is enforced by ThermalHAL, Linux thermal_zone governors, and PMIC hardware regardless of whether your app listens."
          },
          {
            label: "Spawn 8 extra GPU/CPU worker threads to push through throttling faster",
            correct: false,
            explain: "Adding more parallel work raises die temperature even faster and triggers CRITICAL throttling sooner."
          }
        ],
        adbVerify: "adb shell dumpsys thermalservice"
      }
    ]
  };

  const CHALLENGES = CHALLENGES_BY_VOL[VOL_KEY] || CHALLENGES_BY_VOL.vol1;
  const META = VOL_META[VOL_KEY] || VOL_META.vol1;

  const arenaState = {
    open: false,
    view: "challenge", // "challenge" | "cert"
    activeIdx: 0,
    clickedLine: null,
    lineFound: false,
    selectedOpt: null,
    wrongLineMsg: "",
    solvedIds: new Set(),
    certName: ""
  };

  function loadArenaState() {
    try {
      const raw = window.localStorage.getItem(ARENA_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.solvedIds)) {
        parsed.solvedIds.forEach((id) => {
          if (CHALLENGES.some((c) => c.id === id)) arenaState.solvedIds.add(id);
        });
      }
      if (typeof parsed.certName === "string") arenaState.certName = parsed.certName;
    } catch (_) { /* ignore */ }
  }

  function saveArenaState() {
    try {
      window.localStorage.setItem(ARENA_STORAGE_KEY, JSON.stringify({
        solvedIds: Array.from(arenaState.solvedIds),
        certName: arenaState.certName,
        total: CHALLENGES.length
      }));
    } catch (_) { /* ignore */ }
  }

  loadArenaState();

  const el = {
    btnArena: document.getElementById("btn-arena-lab"),
    arenaPanel: document.getElementById("arena-panel"),
    storyBar: document.getElementById("story-mode-bar"),
    breakPanel: document.getElementById("break-lab-panel")
  };

  if (!el.arenaPanel) return;

  function sync3DToChallenge(ch) {
    if (!ch || !ch.focusId) return;
    if (typeof API.focusPartById === "function") {
      API.focusPartById(ch.focusId, { sfx: "TARGET!" });
    }
  }

  function selectChallenge(idx, shouldSync = true) {
    arenaState.view = "challenge";
    arenaState.activeIdx = Math.max(0, Math.min(CHALLENGES.length - 1, idx));
    const ch = CHALLENGES[arenaState.activeIdx];
    const alreadySolved = arenaState.solvedIds.has(ch.id);
    arenaState.clickedLine = alreadySolved ? ch.bugLine : null;
    arenaState.lineFound = alreadySolved;
    arenaState.selectedOpt = alreadySolved ? ch.options.findIndex((o) => o.correct) : null;
    arenaState.wrongLineMsg = "";
    if (shouldSync) sync3DToChallenge(ch);
    renderArena();
  }

  function drawMangaCertificate(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const isColor = typeof API.getVisualTheme === "function" && API.getVisualTheme() === "color";
    const summary = API.getProgressSummary();
    const solvedCount = arenaState.solvedIds.size;
    const allSolved = solvedCount >= CHALLENGES.length;
    const name = (arenaState.certName || "").trim() || "ANDROID ENGINEER";
    const today = new Date().toISOString().slice(0, 10);

    // Background paper
    ctx.fillStyle = isColor ? "#FFFDF4" : "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    // Halftone dot border band
    ctx.fillStyle = isColor ? "rgba(37, 99, 235, 0.08)" : "rgba(13, 13, 13, 0.08)";
    for (let x = 22; x < W - 22; x += 14) {
      for (let y = 22; y < H - 22; y += 14) {
        if (x < 68 || x > W - 68 || y < 68 || y > H - 68) {
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Double manga ink frame
    ctx.strokeStyle = "#0D0D0D";
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, W - 40, H - 40);
    ctx.lineWidth = 3;
    ctx.strokeRect(34, 34, W - 68, H - 68);

    // Top banner
    ctx.fillStyle = "#0D0D0D";
    ctx.fillRect(56, 54, W - 112, 64);
    ctx.fillStyle = isColor ? "#2563EB" : "#D90429";
    ctx.fillRect(56, 54, 170, 64);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 26px Impact, 'Arial Black', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(META.num, 141, 96);

    ctx.textAlign = "left";
    ctx.font = "900 18px Impact, 'Arial Black', sans-serif";
    ctx.fillText("ANDROID: UNDER THE HOOD  ·  COMPLETION CERTIFICATE", 244, 94, W - 314);

    // Subtitle kicker
    ctx.fillStyle = isColor ? "#1D4ED8" : "#D90429";
    ctx.textAlign = "center";
    ctx.font = "900 17px 'Courier New', monospace";
    ctx.fillText(META.title + " — " + META.badge, W / 2, 162);

    // "THIS CERTIFIES THAT"
    ctx.fillStyle = "#444444";
    ctx.font = "700 16px system-ui, sans-serif";
    ctx.fillText("THIS CERTIFIES THAT", W / 2, 206);

    // Recipient name with manga shadow box
    ctx.fillStyle = "#0D0D0D";
    ctx.fillRect(156, 228, W - 312, 76);
    ctx.fillStyle = isColor ? "#FEF08A" : "#FFFFFF";
    ctx.fillRect(150, 222, W - 312, 76);
    ctx.strokeStyle = "#0D0D0D";
    ctx.lineWidth = 4;
    ctx.strokeRect(150, 222, W - 312, 76);

    ctx.fillStyle = "#0D0D0D";
    ctx.font = "900 38px Impact, 'Arial Black', sans-serif";
    ctx.fillText(name.toUpperCase().slice(0, 32), W / 2, 274);

    // Achievement sentence
    ctx.fillStyle = "#111111";
    ctx.font = "700 17px system-ui, sans-serif";
    const statusLine = allSolved
      ? "Cleared all " + CHALLENGES.length + " Spot-the-Bug & Triage Arena Challenges in " + META.num + "!"
      : "Completed " + solvedCount + " of " + CHALLENGES.length + " Spot-the-Bug & Triage Arena Challenges in " + META.num + ".";
    ctx.fillText(statusLine, W / 2, 344);

    // 3 Stat boxes
    const stats = [
      { k: "ARENA CHALLENGES", v: `${solvedCount} / ${CHALLENGES.length}` },
      { k: "3D MODULES AUDITED", v: `${summary.discovered} / ${summary.total}` },
      { k: "MASTERY QUIZZES", v: `${summary.quizCorrect} / ${summary.quizTotal}` }
    ];
    const boxW = 240;
    const gap = 28;
    const startX = (W - (boxW * 3 + gap * 2)) / 2;
    stats.forEach((st, i) => {
      const bx = startX + i * (boxW + gap);
      const by = 382;
      ctx.fillStyle = "#0D0D0D";
      ctx.fillRect(bx + 5, by + 5, boxW, 88);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(bx, by, boxW, 88);
      ctx.strokeStyle = "#0D0D0D";
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, by, boxW, 88);

      ctx.fillStyle = "#555555";
      ctx.font = "800 12px 'Courier New', monospace";
      ctx.fillText(st.k, bx + boxW / 2, by + 28);
      ctx.fillStyle = "#0D0D0D";
      ctx.font = "900 30px Impact, 'Arial Black', sans-serif";
      ctx.fillText(st.v, bx + boxW / 2, by + 68);
    });

    // Hanko / Stamp Seal on bottom-right
    const sx = W - 165;
    const sy = 562;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.14);
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.fillStyle = allSolved ? "#D90429" : "#0D0D0D";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 14px Impact, 'Arial Black', sans-serif";
    ctx.fillText(allSolved ? "VERIFIED" : "IN PROGRESS", 0, -6);
    ctx.font = "900 18px Impact, 'Arial Black', sans-serif";
    ctx.fillText(allSolved ? "MASTER!!" : `${solvedCount}/${CHALLENGES.length}`, 0, 18);
    ctx.restore();

    // Footer metadata
    ctx.textAlign = "left";
    ctx.fillStyle = "#222222";
    ctx.font = "800 14px 'Courier New', monospace";
    ctx.fillText(`RANK: ${summary.rank}  ·  ISSUED: ${today}`, 68, 548);
    ctx.fillStyle = "#555555";
    ctx.font = "700 13px 'Courier New', monospace";
    ctx.fillText("LIVE ATLAS: https://nighthawkk.github.io/android-under-the-hood/", 68, 576);
  }

  function renderChallengeBody() {
    const ch = CHALLENGES[arenaState.activeIdx];
    const isSolved = arenaState.solvedIds.has(ch.id);
    const chosenOpt = arenaState.selectedOpt !== null ? ch.options[arenaState.selectedOpt] : null;

    const codeHtml = ch.lines.map((line, idx) => {
      let cls = "arena-code-line";
      if (arenaState.lineFound && idx === ch.bugLine) cls += " is-bug-hit";
      else if (arenaState.clickedLine === idx && idx !== ch.bugLine) cls += " is-wrong-line";
      return `
        <button type="button" class="${cls}" data-arena-line="${idx}">
          <span class="arena-ln">${String(idx + 1).padStart(2, "0")}</span>
          <code class="arena-src">${esc(line)}</code>
        </button>
      `;
    }).join("");

    const step2Html = arenaState.lineFound
      ? `
        <div class="arena-step-box">
          <div class="arena-step-kicker">STEP 2 &middot; CHOOSE THE PRODUCTION FIX</div>
          <div class="arena-opt-list">
            ${ch.options.map((opt, idx) => {
              let oCls = "arena-opt-btn";
              if (arenaState.selectedOpt === idx) {
                oCls += opt.correct ? " is-correct" : " is-wrong";
              } else if (isSolved && opt.correct) {
                oCls += " is-correct";
              }
              return `
                <button type="button" class="${oCls}" data-arena-opt="${idx}">
                  <span class="arena-opt-letter">${String.fromCharCode(65 + idx)}</span>
                  <span>${esc(opt.label)}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${chosenOpt ? `
            <div class="sim-callout ${chosenOpt.correct ? "sim-status-ok" : "sim-status-crit"}" style="margin-top:8px;">
              <strong>${chosenOpt.correct ? "PATCH VERIFIED!!" : "NOT QUITE:"}</strong> ${esc(chosenOpt.explain)}
              ${chosenOpt.correct ? `<div class="arena-adb-row"><code>${esc(ch.adbVerify)}</code> <button type="button" class="mini-pill" data-arena-copy-adb="1">Copy ADB</button></div>` : ""}
            </div>
          ` : ""}
        </div>
      `
      : `
        <div class="arena-step-box">
          <div class="arena-step-kicker">STEP 1 &middot; CLICK THE BUGGY / BOTTLENECK LINE</div>
          <p class="arena-step-note">Inspect the snippet on the left and click the exact line causing the issue. The affected 3D layer is highlighted below!</p>
          ${arenaState.wrongLineMsg ? `<div class="sim-callout sim-status-warn"><strong>HINT:</strong> ${esc(arenaState.wrongLineMsg)}</div>` : ""}
        </div>
      `;

    return `
      <div class="arena-grid">
        <div class="arena-code-col">
          <div class="sim-head-row">
            <h3 class="sim-title">${esc(ch.title)}</h3>
            <span class="sim-status ${isSolved ? "sim-status-ok" : "sim-status-warn"}">${isSolved ? "CLEARED" : esc(ch.tag)}</span>
          </div>
          <p class="sim-desc">${esc(ch.scenario)}</p>
          <div class="arena-code-frame" role="group" aria-label="Interactive code snippet — click the faulty line">
            ${codeHtml}
          </div>
        </div>
        <div class="arena-fix-col">
          ${step2Html}
          <div class="arena-nav-row">
            <button type="button" class="mini-pill" data-arena-sync="1">Highlight Affected 3D Layer</button>
            ${arenaState.activeIdx < CHALLENGES.length - 1 ? `<button type="button" class="mini-pill is-active" data-arena-next="1">Next Case &rarr;</button>` : `<button type="button" class="mini-pill is-active" data-arena-view="cert">Claim Certificate &rarr;</button>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderCertBody() {
    const solved = arenaState.solvedIds.size;
    return `
      <div class="arena-cert-wrap">
        <div class="arena-cert-controls">
          <div>
            <h3 class="sim-title">Manga-Style Completion Certificate (${META.num})</h3>
            <p class="sim-desc">
              Cleared <strong>${solved}/${CHALLENGES.length}</strong> Arena Challenges.
              ${solved >= CHALLENGES.length ? "All cases cleared — VERIFIED MASTER seal unlocked!" : "Solve all 6 cases to unlock the crimson VERIFIED MASTER seal (you can still preview & download anytime)."}
            </p>
          </div>
          <div class="arena-cert-input-row">
            <input type="text" id="arena-cert-name" class="index-search-input" value="${esc(arenaState.certName)}" placeholder="Your Name or Handle (e.g. Alex · Android Researcher)" maxlength="36" />
            <button type="button" class="manga-btn manga-btn-sm manga-btn-cta" id="btn-arena-download-cert">Download PNG Certificate</button>
            <button type="button" class="manga-btn manga-btn-sm manga-btn-spot" id="btn-arena-share-x">Share on X &rarr;</button>
            <button type="button" class="manga-btn manga-btn-sm" id="btn-arena-copy-share">Copy Share Post</button>
          </div>
        </div>
        <div class="arena-cert-canvas-box">
          <canvas id="arena-cert-canvas" width="960" height="640" aria-label="Manga completion certificate preview"></canvas>
        </div>
      </div>
    `;
  }

  function renderArena() {
    if (el.btnArena) {
      el.btnArena.classList.toggle("is-active-tool", arenaState.open);
      const countSpan = el.btnArena.querySelector("[data-arena-badge]");
      if (countSpan) countSpan.textContent = `${arenaState.solvedIds.size}/${CHALLENGES.length}`;
    }
    if (!arenaState.open) {
      el.arenaPanel.hidden = true;
      el.arenaPanel.innerHTML = "";
      return;
    }

    el.arenaPanel.hidden = false;
    el.arenaPanel.innerHTML = `
      <div class="break-lab-head">
        <div class="story-meta-left">
          <span class="story-badge break-badge">${esc(META.badge)} &middot; ${arenaState.solvedIds.size}/${CHALLENGES.length}</span>
          <div class="break-sim-tabs" role="tablist" aria-label="Spot-the-Bug Arena Challenges">
            ${CHALLENGES.map((c, idx) => `
              <button type="button" class="mini-pill ${arenaState.view === "challenge" && arenaState.activeIdx === idx ? "is-active" : ""} ${arenaState.solvedIds.has(c.id) ? "arena-pill-solved" : ""}" data-arena-idx="${idx}">
                ${arenaState.solvedIds.has(c.id) ? "&#10003; " : ""}${esc(c.short)}
              </button>
            `).join("")}
            <button type="button" class="mini-pill ${arenaState.view === "cert" ? "is-active" : ""}" data-arena-view="cert">
              Certificate
            </button>
          </div>
        </div>
        <button type="button" class="manga-btn manga-btn-sm" id="btn-arena-close">Close Arena &times;</button>
      </div>
      <div class="break-lab-body">
        ${arenaState.view === "cert" ? renderCertBody() : renderChallengeBody()}
      </div>
    `;

    if (arenaState.view === "cert") {
      const canvas = document.getElementById("arena-cert-canvas");
      drawMangaCertificate(canvas);
    }
  }

  function toggleArena(forceOpen) {
    const next = typeof forceOpen === "boolean" ? forceOpen : !arenaState.open;
    arenaState.open = next;
    if (arenaState.open) {
      if (el.storyBar && !el.storyBar.hidden) {
        const storyClose = document.getElementById("btn-story-close");
        if (storyClose) storyClose.click();
      }
      if (el.breakPanel && !el.breakPanel.hidden) {
        const breakClose = document.getElementById("btn-break-close");
        if (breakClose) breakClose.click();
      }
      selectChallenge(arenaState.activeIdx, true);
    } else {
      renderArena();
    }
  }

  if (el.btnArena) {
    el.btnArena.addEventListener("click", () => toggleArena());
  }

  el.arenaPanel.addEventListener("click", (e) => {
    if (e.target.closest("#btn-arena-close")) {
      toggleArena(false);
      return;
    }

    const idxBtn = e.target.closest("[data-arena-idx]");
    if (idxBtn) {
      selectChallenge(Number(idxBtn.getAttribute("data-arena-idx")), true);
      return;
    }

    const viewBtn = e.target.closest("[data-arena-view]");
    if (viewBtn) {
      arenaState.view = viewBtn.getAttribute("data-arena-view");
      renderArena();
      return;
    }

    const lineBtn = e.target.closest("[data-arena-line]");
    if (lineBtn) {
      const ch = CHALLENGES[arenaState.activeIdx];
      const clicked = Number(lineBtn.getAttribute("data-arena-line"));
      arenaState.clickedLine = clicked;
      if (clicked === ch.bugLine) {
        arenaState.lineFound = true;
        arenaState.wrongLineMsg = "";
        API.triggerSfx("BUG SPOTTED!!");
      } else {
        arenaState.wrongLineMsg = `Line ${clicked + 1} isn't the root cause. ${ch.hint}`;
        API.triggerSfx("MISS!");
      }
      renderArena();
      return;
    }

    const optBtn = e.target.closest("[data-arena-opt]");
    if (optBtn) {
      const ch = CHALLENGES[arenaState.activeIdx];
      const optIdx = Number(optBtn.getAttribute("data-arena-opt"));
      arenaState.selectedOpt = optIdx;
      const opt = ch.options[optIdx];
      if (opt && opt.correct) {
        arenaState.solvedIds.add(ch.id);
        saveArenaState();
        API.triggerSfx("PATCHED!!");
      } else {
        API.triggerSfx("TRY AGAIN!");
      }
      renderArena();
      return;
    }

    if (e.target.closest("[data-arena-sync]")) {
      sync3DToChallenge(CHALLENGES[arenaState.activeIdx]);
      return;
    }

    if (e.target.closest("[data-arena-next]")) {
      selectChallenge(arenaState.activeIdx + 1, true);
      return;
    }

    if (e.target.closest("[data-arena-copy-adb]")) {
      const ch = CHALLENGES[arenaState.activeIdx];
      const btn = e.target.closest("[data-arena-copy-adb]");
      API.copyToClipboard(ch.adbVerify).then((ok) => {
        if (ok && btn) {
          btn.textContent = "Copied!";
          setTimeout(() => { btn.textContent = "Copy ADB"; }, 1400);
        }
      });
      return;
    }

    if (e.target.closest("#btn-arena-download-cert")) {
      const canvas = document.getElementById("arena-cert-canvas");
      if (!canvas) return;
      drawMangaCertificate(canvas);
      const a = document.createElement("a");
      a.download = `android-under-the-hood-${VOL_KEY}-certificate.png`;
      a.href = canvas.toDataURL("image/png");
      document.body.appendChild(a);
      a.click();
      a.remove();
      API.triggerSfx("CERT SAVED!!");
      return;
    }

    if (e.target.closest("#btn-arena-share-x") || e.target.closest("#btn-arena-copy-share")) {
      const solved = arenaState.solvedIds.size;
      const volUrl = VOL_KEY === "vol2"
        ? "https://nighthawkk.github.io/android-under-the-hood/vol2/?arena=1"
        : VOL_KEY === "vol3"
          ? "https://nighthawkk.github.io/android-under-the-hood/vol3/?arena=1"
          : "https://nighthawkk.github.io/android-under-the-hood/?arena=1";
      const shareMsg = `Just cleared ${solved}/${CHALLENGES.length} cases in the ${META.num} ${META.badge} on Android: Under the Hood (interactive 3D manga Android 14-16 atlas)! Try beating my score: ${volUrl}`;
      if (e.target.closest("#btn-arena-share-x")) {
        const intentUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareMsg)}`;
        window.open(intentUrl, "_blank", "noopener,noreferrer");
        API.triggerSfx("SHARED!!");
      } else {
        const btn = e.target.closest("#btn-arena-copy-share");
        API.copyToClipboard(shareMsg).then((ok) => {
          if (ok && btn) {
            btn.textContent = "Copied Post!";
            setTimeout(() => { btn.textContent = "Copy Share Post"; }, 1600);
          }
        });
      }
    }
  });

  el.arenaPanel.addEventListener("input", (e) => {
    if (e.target && e.target.id === "arena-cert-name") {
      arenaState.certName = e.target.value || "";
      saveArenaState();
      const canvas = document.getElementById("arena-cert-canvas");
      drawMangaCertificate(canvas);
    }
  });

  // Update badge count on init + support ?arena=1 deep-link
  renderArena();
  try {
    const params = new URLSearchParams(window.location.search || "");
    if (params.get("arena") === "1") {
      toggleArena(true);
    }
  } catch (_) { /* ignore */ }
})();
