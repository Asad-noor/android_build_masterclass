import { useState } from "react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bg: "#0d1117", surface: "#161b22", surface2: "#1c2333",
  border: "#30363d", accent: "#3ddc84", accentDim: "#1a4a32",
  blue: "#58a6ff", blueDim: "#1a2d4a", yellow: "#e3b341", yellowDim: "#3d3010",
  red: "#f85149", redDim: "#3d1010", purple: "#bc8cff", purpleDim: "#2d1a4a",
  orange: "#ffa657", orangeDim: "#3d2210",
  text: "#e6edf3", textMuted: "#8b949e", textDim: "#6e7681",
};

// ─── Shared components ────────────────────────────────────────────────────────
const Code = ({ children, inline = false }) => (
  <code style={{
    background: C.surface2, color: C.accent, fontFamily: "monospace",
    padding: inline ? "2px 6px" : "16px", borderRadius: "6px",
    display: inline ? "inline" : "block", fontSize: inline ? "12px" : "13px",
    lineHeight: "1.7", overflowX: "auto", whiteSpace: "pre",
  }}>{children}</code>
);

const Badge = ({ children, color = C.accent, bg }) => (
  <span style={{
    background: bg || `${color}22`, color, border: `1px solid ${color}44`,
    padding: "2px 8px", borderRadius: "12px", fontSize: "11px", fontWeight: 700,
    letterSpacing: "0.5px", display: "inline-block",
  }}>{children}</span>
);

const Card = ({ children, accent, style = {} }) => (
  <div style={{
    background: C.surface, border: `1px solid ${accent || C.border}44`,
    borderLeft: `3px solid ${accent || C.border}`, borderRadius: "8px",
    padding: "16px", marginBottom: "16px", ...style,
  }}>{children}</div>
);

const H2 = ({ children }) => (
  <h2 style={{ color: C.text, fontSize: "22px", fontWeight: 700, margin: "0 0 4px 0", fontFamily: "monospace" }}>{children}</h2>
);
const H3 = ({ children, color = C.accent }) => (
  <h3 style={{ color, fontSize: "15px", fontWeight: 700, margin: "20px 0 8px 0" }}>{children}</h3>
);
const P = ({ children, style = {} }) => (
  <p style={{ color: C.textMuted, lineHeight: "1.8", margin: "0 0 12px 0", fontSize: "14px", ...style }}>{children}</p>
);
const Divider = () => <div style={{ borderTop: `1px solid ${C.border}`, margin: "24px 0" }} />;

// ─── Section 0: Big Picture ───────────────────────────────────────────────────
function BigPicture() {
  return (
    <div>
      <H2>🏗️ The Android Build System — Big Picture</H2>
      <P style={{ color: C.textMuted, marginBottom: "24px" }}>
        Before diving into files and errors, you need a mental model of how code becomes an APK. Every tool has its role.
      </P>

      {/* Pipeline visualization */}
      <Card accent={C.accent}>
        <div style={{ fontFamily: "monospace", fontSize: "13px", color: C.text, lineHeight: "2.2" }}>
          <div style={{ textAlign: "center", marginBottom: "12px", color: C.textMuted, fontSize: "11px", letterSpacing: "2px" }}>THE ANDROID BUILD PIPELINE</div>
          {[
            { icon: "📝", label: "Your Code", sub: ".kt / .java / .xml / resources", color: C.blue },
            { icon: "⬇️", label: "", sub: "Gradle reads build.gradle files", color: C.textDim },
            { icon: "⚡", label: "Gradle", sub: "Task orchestrator — runs everything in order", color: C.yellow },
            { icon: "⬇️", label: "", sub: "Gradle calls AGP tasks", color: C.textDim },
            { icon: "🔌", label: "Android Gradle Plugin (AGP)", sub: "Defines Android-specific build tasks", color: C.orange },
            { icon: "⬇️", label: "", sub: "AGP uses Java/Kotlin compilers", color: C.textDim },
            { icon: "☕", label: "JDK (javac / kotlinc)", sub: "Compiles .java/.kt → .class bytecode", color: C.purple },
            { icon: "⬇️", label: "", sub: "d8/r8 converts .class → .dex", color: C.textDim },
            { icon: "📦", label: "Android SDK Build Tools", sub: "aapt2 (resources), d8/r8 (dex), zipalign, apksigner", color: C.accent },
            { icon: "⬇️", label: "", sub: "", color: C.textDim },
            { icon: "📱", label: "APK / AAB", sub: "Your final installable app!", color: C.red },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "4px 0" }}>
              <span style={{ fontSize: "18px", width: "24px", textAlign: "center" }}>{item.icon}</span>
              {item.label ? (
                <div style={{ background: `${item.color}22`, border: `1px solid ${item.color}44`, borderRadius: "6px", padding: "6px 14px", flex: 1 }}>
                  <span style={{ color: item.color, fontWeight: 700 }}>{item.label}</span>
                  {item.sub && <span style={{ color: C.textMuted, fontSize: "12px", marginLeft: "12px" }}>{item.sub}</span>}
                </div>
              ) : (
                <span style={{ color: C.textDim, fontSize: "12px" }}>{item.sub}</span>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Key relationships */}
      <H3>🔗 The Critical Relationship Chain</H3>
      <P>Every build problem you'll ever see comes from a mismatch in this chain:</P>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {[
          { title: "JDK", desc: "Java Development Kit. Runs Gradle itself AND compiles your code. Must be compatible with both.", color: C.purple, emoji: "☕" },
          { title: "Gradle", desc: "The build tool engine. Orchestrates all tasks. Version must match what AGP requires.", color: C.yellow, emoji: "⚡" },
          { title: "AGP", desc: "Android Gradle Plugin. Adds Android build steps to Gradle. Has strict JDK + Gradle requirements.", color: C.orange, emoji: "🔌" },
          { title: "SDK Build Tools", desc: "compileSdk, minSdk, targetSdk. Used by AGP to know which Android APIs to build against.", color: C.blue, emoji: "🛠️" },
        ].map(({ title, desc, color, emoji }) => (
          <Card key={title} accent={color} style={{ marginBottom: 0 }}>
            <div style={{ color, fontWeight: 700, fontSize: "14px", marginBottom: "6px" }}>{emoji} {title}</div>
            <div style={{ color: C.textMuted, fontSize: "13px", lineHeight: "1.6" }}>{desc}</div>
          </Card>
        ))}
      </div>

      <Divider />
      <H3 color={C.yellow}>💡 The Golden Rule</H3>
      <Card accent={C.yellow}>
        <div style={{ fontFamily: "monospace", fontSize: "13px", color: C.text, textAlign: "center", lineHeight: "2.5" }}>
          <span style={{ color: C.purple }}>JDK version</span>
          <span style={{ color: C.textMuted }}> → must support → </span>
          <span style={{ color: C.yellow }}>Gradle version</span>
          <span style={{ color: C.textMuted }}> → must match → </span>
          <span style={{ color: C.orange }}>AGP version</span>
          <span style={{ color: C.textMuted }}> → must work with → </span>
          <span style={{ color: C.blue }}>compileSdk</span>
        </div>
        <P style={{ textAlign: "center", marginBottom: 0, marginTop: "8px", fontSize: "13px" }}>
          Break any link in this chain → build fails. Learn this chain → you can fix any build error.
        </P>
      </Card>
    </div>
  );
}

// ─── Section 1: Project Structure ────────────────────────────────────────────
function ProjectStructure() {
  const [selected, setSelected] = useState("gradle-wrapper.properties");

  const files = {
    "settings.gradle": {
      color: C.blue, emoji: "⚙️",
      desc: "First file Gradle reads. Defines the project name and which modules (subprojects) exist.",
      content: `// settings.gradle (Groovy) OR settings.gradle.kts (Kotlin)
pluginManagement {
    repositories {
        google()          // Google's Maven repo (AGP lives here)
        mavenCentral()    // Maven Central (most libraries)
        gradlePluginPortal() // Gradle's own plugin repo
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "MyAwesomeApp"  // Project name
include(":app")                     // Module named "app"
include(":mylibrary")              // Another module (optional)`,
      notes: [
        "📌 Gradle reads this file FIRST before anything else",
        "📌 Each include(':name') → looks for a folder named 'name' with its own build.gradle",
        "📌 Repositories here = where to download plugins AND dependencies",
      ]
    },
    "build.gradle (root)": {
      color: C.orange, emoji: "🌐",
      desc: "Project-level build config. Declares plugins available to ALL modules. Does NOT apply them yet.",
      content: `// build.gradle (root) — Groovy DSL
plugins {
    // id + version  →  downloads the plugin but doesn't apply it
    id 'com.android.application' version '8.1.0' apply false
    id 'com.android.library' version '8.1.0' apply false
    id 'org.jetbrains.kotlin.android' version '1.9.0' apply false
}
// Nothing else goes here in modern Android projects!
// ─────────────────────────────────────────────────
// OLDER STYLE (you'll still see this in legacy projects):
buildscript {
    ext.kotlin_version = '1.8.0'
    repositories { google(); mavenCentral() }
    dependencies {
        classpath 'com.android.tools.build:gradle:7.4.2'
        classpath "org.jetbrains.kotlin:kotlin-gradle-plugin:\${kotlin_version}"
    }
}`,
      notes: [
        "📌 'apply false' = download plugin but don't activate it yet",
        "📌 Modules 'apply' it themselves (see app/build.gradle)",
        "📌 The AGP version ('8.1.0') is declared RIGHT HERE — this is your AGP",
      ]
    },
    "app/build.gradle": {
      color: C.accent, emoji: "📱",
      desc: "Module-level build config. This is where Android-specific settings live. The most important file for your app.",
      content: `// app/build.gradle — this is the HEART of your build config
plugins {
    id 'com.android.application'   // Apply the Android app plugin (declared in root)
    id 'org.jetbrains.kotlin.android'
}

android {
    namespace 'com.example.myapp'
    compileSdk 34   // ← Which Android API to COMPILE against (SDK must be installed)
    
    defaultConfig {
        applicationId "com.example.myapp"
        minSdk 24       // ← Minimum Android version to INSTALL on
        targetSdk 34    // ← Tells Android "we tested on this version"
        versionCode 1
        versionName "1.0"
    }
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17  // ← Java syntax version
        targetCompatibility JavaVersion.VERSION_17  // ← JVM bytecode target version
    }
    
    kotlinOptions {
        jvmTarget = '17'  // ← Kotlin → JVM target (must match above)
    }
    
    buildTypes {
        release {
            minifyEnabled true   // Enable R8/ProGuard
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt')
        }
    }
}

dependencies {
    implementation 'androidx.core:core-ktx:1.12.0'
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.11.0'
    
    testImplementation 'junit:junit:4.13.2'
    androidTestImplementation 'androidx.test.ext:junit:1.1.5'
}`,
      notes: [
        "📌 compileSdk ≠ minSdk ≠ targetSdk — these are 3 DIFFERENT things",
        "📌 sourceCompatibility & targetCompatibility must match your JDK capability",
        "📌 'implementation' = compile + runtime dependency",
        "📌 'testImplementation' = only for local JVM tests",
      ]
    },
    "gradle-wrapper.properties": {
      color: C.yellow, emoji: "⚡",
      desc: "Defines WHICH exact Gradle version this project uses. The gradlew script downloads and uses this exact version.",
      content: `# gradle/wrapper/gradle-wrapper.properties

distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists

# THIS IS THE KEY LINE — exact Gradle version pinned here
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.2.1-bin.zip

zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists

# ─── What the URL parts mean ───────────────────────────────────
# gradle-8.2.1   →  Gradle version (must be compatible with AGP)
# -bin.zip       →  binary only (use -all.zip for sources + docs)
#
# ─── Gradle is cached at ───────────────────────────────────────
# macOS/Linux: ~/.gradle/wrapper/dists/
# Windows:     C:\\Users\\<you>\\.gradle\\wrapper\\dists\\
#
# First time? It downloads automatically. Second time? Uses cache.`,
      notes: [
        "📌 gradlew / gradlew.bat reads this file — they DON'T use system Gradle",
        "📌 Changing the version here = changing your Gradle version",
        "📌 Commit this file! Everyone on the team uses the same Gradle version",
        "📌 AGP 8.x requires Gradle 8.x — wrong version here = immediate error",
      ]
    },
    "gradle.properties": {
      color: C.purple, emoji: "🔧",
      desc: "JVM args for Gradle daemon, feature flags, and project-wide properties.",
      content: `# gradle.properties — Gradle & project settings

# ── JVM memory for Gradle (increase if builds are slow or OOM) ──
org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8

# ── Parallel builds (use multiple CPU cores) ──
org.gradle.parallel=true

# ── Configuration cache (big speed boost, requires compatible plugins) ──
org.gradle.configuration-cache=true

# ── Android-specific flags ──
android.useAndroidX=true      # Use AndroidX (not old support library)

# ── Kotlin compiler options ──
kotlin.code.style=official

# ── Custom properties (accessible in build.gradle) ──
MY_API_KEY=abc123   # Access via: project.property('MY_API_KEY')
APP_VERSION_NAME=2.0.0`,
      notes: [
        "📌 org.gradle.jvmargs controls memory for the Gradle process itself",
        "📌 Parallel=true can significantly speed up multi-module projects",
        "📌 android.useAndroidX must be true for modern Android development",
      ]
    },
    "local.properties": {
      color: C.red, emoji: "🔒",
      desc: "Machine-specific paths. NEVER commit to git — each developer's SDK is in a different location.",
      content: `# local.properties — MACHINE SPECIFIC, NOT IN GIT!

# Path to Android SDK on THIS machine
sdk.dir=/Users/johndoe/Library/Android/sdk

# Path to Android NDK (only needed for C/C++ projects)
# ndk.dir=/Users/johndoe/Library/Android/sdk/ndk/25.1.8937393

# ─── Common SDK locations ────────────────────────────────────
# macOS:   /Users/<you>/Library/Android/sdk
# Linux:   /home/<you>/Android/Sdk
# Windows: C:\\Users\\<you>\\AppData\\Local\\Android\\Sdk
#
# Android Studio sets this automatically.
# Without it, ANDROID_HOME env variable is used as fallback.`,
      notes: [
        "📌 This file is in .gitignore by default — never commit it",
        "📌 If deleted, Android Studio recreates it automatically",
        "📌 Alternatively set ANDROID_HOME environment variable",
      ]
    },
  };

  const tree = [
    { name: "MyApp/", depth: 0, type: "folder" },
    { name: ".gradle/", depth: 1, type: "folder", note: "auto-generated cache" },
    { name: "app/", depth: 1, type: "folder" },
    { name: "src/main/java/...", depth: 2, type: "folder" },
    { name: "src/main/res/", depth: 2, type: "folder" },
    { name: "src/main/AndroidManifest.xml", depth: 2, type: "file" },
    { name: "build/", depth: 2, type: "folder", note: "auto-generated" },
    { name: "app/build.gradle", depth: 2, type: "key", key: "app/build.gradle" },
    { name: "gradle/wrapper/", depth: 1, type: "folder" },
    { name: "gradle-wrapper.jar", depth: 2, type: "file" },
    { name: "gradle-wrapper.properties", depth: 2, type: "key", key: "gradle-wrapper.properties" },
    { name: "build.gradle (root)", depth: 1, type: "key", key: "build.gradle (root)" },
    { name: "gradle.properties", depth: 1, type: "key", key: "gradle.properties" },
    { name: "gradlew", depth: 1, type: "file", note: "Unix wrapper script" },
    { name: "gradlew.bat", depth: 1, type: "file", note: "Windows wrapper script" },
    { name: "local.properties", depth: 1, type: "key", key: "local.properties" },
    { name: "settings.gradle", depth: 1, type: "key", key: "settings.gradle" },
  ];

  const sel = files[selected];

  return (
    <div>
      <H2>📁 Project File Structure</H2>
      <P>Click any highlighted file in the tree to see exactly what it does and why it matters.</P>
      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "16px" }}>
        {/* File tree */}
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: "8px", padding: "12px", fontFamily: "monospace", fontSize: "12px" }}>
          {tree.map((item, i) => {
            const isKey = item.type === "key";
            const isSelected = item.key === selected;
            const fileData = isKey ? files[item.key] : null;
            return (
              <div key={i}
                style={{
                  paddingLeft: `${item.depth * 16}px`, lineHeight: "2",
                  cursor: isKey ? "pointer" : "default",
                  background: isSelected ? `${fileData?.color}22` : "transparent",
                  borderRadius: "4px", padding: `0 8px 0 ${item.depth * 16}px`,
                  color: isKey ? fileData?.color : item.type === "folder" ? C.blue : C.textMuted,
                  fontWeight: isSelected ? 700 : isKey ? 600 : 400,
                }}
                onClick={() => isKey && setSelected(item.key)}
              >
                {item.type === "folder" ? "📂 " : item.type === "key" ? (fileData?.emoji + " ") : "  "}
                {item.name}
                {item.note && <span style={{ color: C.textDim, fontSize: "10px", marginLeft: "6px" }}>({item.note})</span>}
              </div>
            );
          })}
        </div>

        {/* File details */}
        <div>
          {sel && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <span style={{ fontSize: "20px" }}>{sel.emoji}</span>
                <div>
                  <div style={{ color: sel.color, fontWeight: 700, fontSize: "16px", fontFamily: "monospace" }}>{selected}</div>
                  <div style={{ color: C.textMuted, fontSize: "13px" }}>{sel.desc}</div>
                </div>
              </div>
              <Code>{sel.content}</Code>
              <div style={{ marginTop: "12px" }}>
                {sel.notes.map((n, i) => (
                  <div key={i} style={{ color: C.textMuted, fontSize: "13px", padding: "4px 0", display: "flex", gap: "8px" }}>
                    <span>{n}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Section 2: Gradle Deep Dive ─────────────────────────────────────────────
function GradleDive() {
  const [tab, setTab] = useState(0);
  const tabs = ["What is Gradle?", "Gradle Wrapper", "Tasks", "Lifecycle"];

  return (
    <div>
      <H2>⚡ Gradle Deep Dive</H2>
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{
            background: tab === i ? C.yellow : C.surface, color: tab === i ? "#000" : C.textMuted,
            border: `1px solid ${tab === i ? C.yellow : C.border}`, borderRadius: "6px",
            padding: "6px 14px", cursor: "pointer", fontSize: "13px", fontWeight: 600,
          }}>{t}</button>
        ))}
      </div>

      {tab === 0 && (
        <div>
          <P>Gradle is a <strong style={{ color: C.yellow }}>general-purpose build automation tool</strong>. It's NOT Android-specific — it can build Java, Kotlin, Scala, C++, etc. Android uses it because it's flexible and has a rich plugin ecosystem.</P>
          <Card accent={C.yellow}>
            <H3 color={C.yellow}>Gradle is a Task Runner</H3>
            <P>Everything in Gradle is a <strong style={{ color: C.text }}>Task</strong>. When you build an app, Gradle runs a chain of tasks in order:</P>
            <Code>{`./gradlew assembleDebug

# Gradle runs these tasks (simplified):
> Task :app:preBuild
> Task :app:generateDebugResValues
> Task :app:compileDebugKotlin       ← kotlinc compiles .kt files
> Task :app:compileDebugJavaWithJavac ← javac compiles .java files
> Task :app:mergeDebugResources       ← aapt2 merges XML resources
> Task :app:processDebugMainManifest  ← merges AndroidManifest.xml
> Task :app:dexBuilderDebug           ← d8 converts .class → .dex
> Task :app:packageDebug              ← zips everything into APK
> Task :app:assembleDebug             ← final task!

BUILD SUCCESSFUL in 12s
32 actionable tasks: 32 executed`}</Code>
          </Card>
          <Card accent={C.blue}>
            <H3 color={C.blue}>Useful Gradle Commands</H3>
            <Code>{`# Build debug APK
./gradlew assembleDebug

# Build release APK  
./gradlew assembleRelease

# Install debug APK on connected device
./gradlew installDebug

# Run unit tests
./gradlew test

# Run Android instrumented tests
./gradlew connectedAndroidTest

# Clean build outputs
./gradlew clean

# List ALL available tasks
./gradlew tasks

# Build with detailed output (great for debugging!)
./gradlew assembleDebug --info
./gradlew assembleDebug --debug   # Even more verbose

# Check dependency tree
./gradlew :app:dependencies`}</Code>
          </Card>
        </div>
      )}

      {tab === 1 && (
        <div>
          <P>The Gradle <strong style={{ color: C.accent }}>Wrapper</strong> (gradlew) is the smart solution to "but it works on my machine" — it pins and auto-downloads the exact Gradle version your project needs.</P>
          <Card accent={C.accent}>
            <H3>How gradlew Works</H3>
            <Code>{`# When you run:
./gradlew assembleDebug

# gradlew script does this:
# 1. Reads gradle/wrapper/gradle-wrapper.properties
# 2. Finds: distributionUrl=.../gradle-8.2.1-bin.zip
# 3. Checks cache: ~/.gradle/wrapper/dists/gradle-8.2.1-bin/
# 4. If NOT cached → downloads from URL (internet required first time)
# 5. Uses THAT exact Gradle version to run your build
# 6. Never uses your system's installed Gradle!

# Cache location:
# macOS/Linux: ~/.gradle/wrapper/dists/
# Windows:     C:\\Users\\<you>\\.gradle\\wrapper\\dists\\`}</Code>
          </Card>
          <Card accent={C.yellow}>
            <H3 color={C.yellow}>Changing Gradle Version</H3>
            <P>Two ways to update Gradle version:</P>
            <Code>{`# Method 1: Edit gradle-wrapper.properties manually
# Change this line:
distributionUrl=https\\://services.gradle.org/distributions/gradle-7.6.3-bin.zip
# To:
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.2.1-bin.zip

# Method 2: Use the wrapper task
./gradlew wrapper --gradle-version 8.2.1

# Then run any gradle command — it auto-downloads the new version
./gradlew --version    # Verify the new version`}</Code>
          </Card>
          <Card accent={C.red}>
            <H3 color={C.red}>⚠️ gradlew vs gradle — BIG Difference!</H3>
            <Code>{`# ✅ CORRECT — uses the project's pinned Gradle version
./gradlew assembleDebug    # macOS/Linux
gradlew.bat assembleDebug  # Windows

# ❌ WRONG — uses your system Gradle (may be different version!)
gradle assembleDebug

# Always use ./gradlew in Android projects!`}</Code>
          </Card>
        </div>
      )}

      {tab === 2 && (
        <div>
          <Card accent={C.purple}>
            <H3 color={C.purple}>Key Gradle Tasks for Android</H3>
            <Code>{`# ─── Build Tasks ────────────────────────────────────────
assemble           → Builds all variants (debug + release)
assembleDebug      → Debug APK only
assembleRelease    → Release APK only (needs signing config)
bundle             → AAB (App Bundle) for Play Store
bundleRelease      → Release AAB

# ─── Test Tasks ──────────────────────────────────────────
test               → Unit tests (JVM, fast)
testDebugUnitTest  → Unit tests for debug variant
connectedCheck     → Instrumented tests (needs device/emulator)

# ─── Utility Tasks ───────────────────────────────────────
clean              → Delete build/ directories
dependencies       → Show all dependency trees
:app:dependencies  → Show app module's dependencies only
lint               → Run Android lint checks
lintDebug          → Lint for debug variant

# ─── Info Tasks ──────────────────────────────────────────
tasks              → List all available tasks
properties         → Show all project properties
buildEnvironment   → Show build script dependencies`}</Code>
          </Card>
        </div>
      )}

      {tab === 3 && (
        <div>
          <P>Gradle has a strict <strong style={{ color: C.text }}>3-phase lifecycle</strong> for every build:</P>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
            {[
              { phase: "1. Initialization", color: C.blue, desc: "Reads settings.gradle. Decides which projects (modules) are part of this build.", code: "settings.gradle is read here\nProject objects are created" },
              { phase: "2. Configuration", color: C.yellow, desc: "Reads ALL build.gradle files. Builds the task dependency graph. No tasks run yet.", code: "build.gradle files are evaluated\nTask graph is built\nThis is why changes to\nbuild.gradle need a sync" },
              { phase: "3. Execution", color: C.accent, desc: "Runs the tasks you requested (and their dependencies) in the correct order.", code: "> Task :app:compileKotlin\n> Task :app:compileJava\n> Task :app:packageDebug" },
            ].map(({ phase, color, desc, code }) => (
              <Card key={phase} accent={color} style={{ marginBottom: 0 }}>
                <div style={{ color, fontWeight: 700, marginBottom: "8px", fontSize: "13px" }}>{phase}</div>
                <div style={{ color: C.textMuted, fontSize: "12px", marginBottom: "10px", lineHeight: "1.6" }}>{desc}</div>
                <Code>{code}</Code>
              </Card>
            ))}
          </div>
          <Card accent={C.orange} style={{ marginTop: "16px" }}>
            <H3 color={C.orange}>Why This Matters for Debugging</H3>
            <P>If your build.gradle has a syntax error → fails in <strong>Configuration phase</strong>, before any code compiles. If your Kotlin has a compile error → fails in <strong>Execution phase</strong>.</P>
            <Code>{`# Configuration error example (build.gradle syntax error):
FAILURE: Build failed with an exception.
* Where: Build file '.../app/build.gradle' line: 15
* What went wrong: Could not compile build file
# ↑ This happens BEFORE any task runs

# Execution error (actual code error):
> Task :app:compileDebugKotlin FAILED
e: .../MainActivity.kt: (25, 5): Unresolved reference: 'doesNotExist'
# ↑ This happens DURING task execution`}</Code>
          </Card>
        </div>
      )}
    </div>
  );
}

// ─── Section 3: AGP ───────────────────────────────────────────────────────────
function AGPSection() {
  return (
    <div>
      <H2>🔌 Android Gradle Plugin (AGP)</H2>
      <P>Gradle alone knows nothing about Android. The Android Gradle Plugin teaches Gradle all the Android-specific build steps.</P>

      <Card accent={C.orange}>
        <H3 color={C.orange}>What AGP Actually Does</H3>
        <Code>{`# Without AGP, Gradle doesn't know about:
# ✗ AndroidManifest.xml
# ✗ R.java (resource IDs)
# ✗ .dex files (Dalvik bytecode for Android)
# ✗ APK packaging
# ✗ Build variants (debug/release/flavors)
# ✗ Android SDK integration
# ✗ aapt2 (resource compiler)
# ✗ ProGuard/R8 (code shrinking)

# AGP adds all of this by defining Android-specific Gradle tasks!`}</Code>
      </Card>

      <H3>How AGP is Declared</H3>
      <Code>{`// root build.gradle — AGP version declared here
plugins {
    id 'com.android.application' version '8.1.0' apply false
    //                                   ^^^^^^^
    //                          THIS is your AGP version
}

// app/build.gradle — AGP applied here
plugins {
    id 'com.android.application'   // No version — inherits from root
}

// Older style (still common in legacy projects):
// buildscript { dependencies { classpath 'com.android.tools.build:gradle:7.4.2' } }`}</Code>

      <H3>AGP Version History & What Changed</H3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", fontFamily: "monospace" }}>
          <thead>
            <tr style={{ background: C.surface2 }}>
              {["AGP Version", "Released", "Key Changes", "Min JDK", "Min Gradle"].map(h => (
                <th key={h} style={{ padding: "10px 12px", textAlign: "left", color: C.textMuted, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["3.x", "2018", "Stable foundation", "JDK 8", "Gradle 4.x"],
              ["4.x", "2020", "Build config caching", "JDK 8", "Gradle 6.x"],
              ["7.0", "2021", "Requires JDK 11", "JDK 11", "Gradle 7.0"],
              ["7.4", "2022", "namespace required", "JDK 11", "Gradle 7.5"],
              ["8.0", "2023", "Requires JDK 17", "JDK 17", "Gradle 8.0"],
              ["8.1", "2023", "Config cache stable", "JDK 17", "Gradle 8.1"],
              ["8.2", "2023", "declarative builds", "JDK 17", "Gradle 8.2"],
              ["8.3–8.5", "2024", "Kotlin DSL default", "JDK 17", "Gradle 8.4+"],
            ].map(([v, r, k, j, g], i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}22` }}>
                <td style={{ padding: "8px 12px", color: C.orange, fontWeight: 700 }}>{v}</td>
                <td style={{ padding: "8px 12px", color: C.textMuted }}>{r}</td>
                <td style={{ padding: "8px 12px", color: C.text }}>{k}</td>
                <td style={{ padding: "8px 12px", color: v.startsWith("8") ? C.red : v.startsWith("7") ? C.yellow : C.textMuted }}>{j}</td>
                <td style={{ padding: "8px 12px", color: C.blue }}>{g}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Divider />
      <H3>AGP Namespace Requirement (AGP 7.3+)</H3>
      <Card accent={C.red}>
        <P>Starting AGP 7.3, you MUST declare <Code inline>namespace</Code> in your module's build.gradle. This replaces the package attribute in AndroidManifest.xml for R class generation.</P>
        <Code>{`// app/build.gradle — REQUIRED in AGP 7.3+
android {
    namespace 'com.example.myapp'  // ← Must add this!
    compileSdk 34
    ...
}

// In AndroidManifest.xml, you can now REMOVE package attribute:
<manifest xmlns:android="...">  // package="" no longer needed
    <application ...>`}</Code>
      </Card>
    </div>
  );
}

// ─── Section 4: JDK Versions ─────────────────────────────────────────────────
function JDKSection() {
  const [active, setActive] = useState("overview");

  const jdks = {
    overview: null,
    "jdk8": { label: "JDK 8 (1.8)", color: C.textMuted, year: "2014", lts: true },
    "jdk11": { label: "JDK 11", color: C.blue, year: "2018", lts: true },
    "jdk17": { label: "JDK 17", color: C.accent, year: "2021", lts: true },
    "jdk21": { label: "JDK 21", color: C.purple, year: "2023", lts: true },
  };

  return (
    <div>
      <H2>☕ JDK Versions Explained</H2>
      <P>Why are there so many JDK versions? Why does it matter which one you use? Let's demystify this completely.</P>

      {/* JDK version selector */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
        {[
          ["overview", C.orange, "Overview"],
          ["jdk8", C.textMuted, "JDK 8 / 1.8"],
          ["jdk11", C.blue, "JDK 11"],
          ["jdk17", C.accent, "JDK 17 ⭐"],
          ["jdk21", C.purple, "JDK 21"],
        ].map(([key, color, label]) => (
          <button key={key} onClick={() => setActive(key)} style={{
            background: active === key ? `${color}22` : C.surface,
            color: active === key ? color : C.textMuted,
            border: `1px solid ${active === key ? color : C.border}`,
            borderRadius: "6px", padding: "6px 14px", cursor: "pointer",
            fontSize: "13px", fontWeight: active === key ? 700 : 400,
          }}>{label}</button>
        ))}
      </div>

      {active === "overview" && (
        <div>
          <Card accent={C.orange}>
            <H3 color={C.orange}>JDK 1.8 = JDK 8 (Same Thing!)</H3>
            <P>Java used to use a different numbering scheme. <Code inline>1.8</Code> IS <Code inline>8</Code>. This confuses everyone. Java stopped this scheme after Java 8 — so it went 1.8 → 9 → 10 → 11 (skipping the "1.x" prefix).</P>
            <Code>{`JDK 1.0  = JDK 1    (1996)
JDK 1.4  = JDK 4    (2002)
JDK 1.7  = JDK 7    (2011)
JDK 1.8  = JDK 8    (2014) ← Most Android projects used this for years
# After Java 8, they dropped the "1." prefix:
JDK 9              (2017) — non-LTS
JDK 11             (2018) ← LTS — AGP 7.x requires this minimum
JDK 17             (2021) ← LTS — AGP 8.x requires this minimum
JDK 21             (2023) ← LTS — Latest`}</Code>
          </Card>
          <Card accent={C.blue}>
            <H3 color={C.blue}>LTS = Long Term Support</H3>
            <P>Only <strong style={{ color: C.text }}>LTS versions (8, 11, 17, 21)</strong> get long-term security updates. That's why Android uses these specific versions — they're stable for years. Non-LTS versions (9, 10, 12-16, 18-20) are short-lived.</P>
          </Card>

          <H3>The Three JDK-related Settings in Android</H3>
          <P>People confuse these three settings constantly. They are DIFFERENT:</P>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "12px" }}>
            {[
              {
                setting: "sourceCompatibility", file: "app/build.gradle", color: C.blue,
                desc: "Which Java language SYNTAX you can use in your code. Set to 17 → you can use Java 17 features like records, sealed classes, etc.",
                code: `android {
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
    }
}`
              },
              {
                setting: "targetCompatibility", file: "app/build.gradle", color: C.yellow,
                desc: "Which JVM bytecode FORMAT to output. This is about the .class file format version, not the runtime. Usually matches sourceCompatibility.",
                code: `android {
    compileOptions {
        targetCompatibility JavaVersion.VERSION_17
        // Class file major version will be 61 (Java 17)
    }
}`
              },
              {
                setting: "jvmTarget", file: "app/build.gradle (Kotlin)", color: C.purple,
                desc: "Same concept as targetCompatibility but for the Kotlin compiler (kotlinc). MUST match targetCompatibility or you get weird errors.",
                code: `android {
    kotlinOptions {
        jvmTarget = '17'   // Must match targetCompatibility!
    }
}`
              },
            ].map(({ setting, file, color, desc, code }) => (
              <Card key={setting} accent={color} style={{ marginBottom: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ color, fontFamily: "monospace", fontWeight: 700 }}>{setting}</span>
                  <Badge color={color}>{file}</Badge>
                </div>
                <P style={{ marginBottom: "10px" }}>{desc}</P>
                <Code>{code}</Code>
              </Card>
            ))}
          </div>
        </div>
      )}

      {active === "jdk8" && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <span style={{ fontSize: "32px" }}>☕</span>
            <div>
              <div style={{ color: C.text, fontSize: "18px", fontWeight: 700 }}>JDK 8 / 1.8</div>
              <div style={{ color: C.textMuted, fontSize: "13px" }}>Released 2014 • LTS until 2030 • The "old faithful" of Android</div>
            </div>
          </div>
          <Card accent={C.textMuted}>
            <H3 color={C.textMuted}>When was JDK 8 used?</H3>
            <P>JDK 8 was the <strong style={{ color: C.text }}>standard for Android development for ~7 years</strong>. Most legacy projects still target Java 8 bytecode even if they're compiled with newer JDK, because Android's runtime (ART) originally only fully supported Java 8 APIs.</P>
          </Card>
          <Card accent={C.yellow}>
            <H3 color={C.yellow}>Key JDK 8 Features in Android</H3>
            <Code>{`// Java 8 features supported in Android (via desugaring):
interface MyCallback {
    void onResult(String result);
}

// Lambda expressions (Java 8)
button.setOnClickListener(v -> doSomething());

// Method references (Java 8)
items.forEach(this::processItem);

// Default interface methods (Java 8)
interface Drawable {
    void draw();
    default void drawTwice() { draw(); draw(); }
}

// Streams API (Java 8) — requires minSdk 24+ OR desugaring
list.stream().filter(s -> s.startsWith("A")).collect(Collectors.toList());`}</Code>
          </Card>
          <Card accent={C.red}>
            <H3 color={C.red}>JDK 8 Limitation: Class File Major Version 52</H3>
            <Code>{`# Every Java version has a "class file major version"
# JDK 8 produces class files with major version: 52
# If you compile WITH JDK 8, the .class files have version 52
# This means: requires Java 8+ runtime to run

# Android Studio old default:
sourceCompatibility JavaVersion.VERSION_1_8  // still JDK 8!
targetCompatibility JavaVersion.VERSION_1_8`}</Code>
          </Card>
        </div>
      )}

      {active === "jdk11" && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <span style={{ fontSize: "32px" }}>☕</span>
            <div>
              <div style={{ color: C.blue, fontSize: "18px", fontWeight: 700 }}>JDK 11</div>
              <div style={{ color: C.textMuted, fontSize: "13px" }}>Released 2018 • LTS • Required by AGP 7.x</div>
            </div>
          </div>
          <Card accent={C.blue}>
            <H3 color={C.blue}>Why AGP 7.x needs JDK 11</H3>
            <P>AGP 7.0 was rewritten with modern Java 11 APIs. The build tool itself uses Java 11 features — so you need JDK 11 just to RUN the build, even if your app targets Java 8.</P>
            <Code>{`# AGP 7.x requirement:
# AGP 7.x itself is compiled with Java 11
# So your build environment JDK must be 11+

# In Android Studio: File → Project Structure → SDK Location → JDK
# Or set JAVA_HOME=/path/to/jdk-11

# Common JDK 11 project config:
android {
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_11
        targetCompatibility JavaVersion.VERSION_11
    }
    kotlinOptions {
        jvmTarget = '11'
    }
}`}</Code>
          </Card>
          <Card accent={C.yellow}>
            <H3 color={C.yellow}>New Java 11 Features</H3>
            <Code>{`// String methods added in Java 11
" hello ".strip()       // Better than trim() — Unicode-aware
"".isBlank()            // true if empty or whitespace only
"hello\nworld".lines()  // Stream<String> of lines
"ha".repeat(3)          // "hahaha"

// var keyword (Java 10, usable from Java 11 config)
var list = new ArrayList<String>();  // Type inferred
for (var item : list) { ... }`}</Code>
          </Card>
        </div>
      )}

      {active === "jdk17" && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <span style={{ fontSize: "32px" }}>⭐</span>
            <div>
              <div style={{ color: C.accent, fontSize: "18px", fontWeight: 700 }}>JDK 17 — The Current Standard</div>
              <div style={{ color: C.textMuted, fontSize: "13px" }}>Released 2021 • LTS until 2029 • Required by AGP 8.x • Use this for new projects</div>
            </div>
          </div>
          <Card accent={C.accent}>
            <H3>Why JDK 17 is the current recommendation</H3>
            <P>AGP 8.0+ requires JDK 17. Android Studio Hedgehog+ bundles JDK 17. Most new projects should use JDK 17.</P>
            <Code>{`# Android Studio bundles its own JDK 17 at:
# macOS:  /Applications/Android Studio.app/Contents/jbr/
# Linux:  ~/android-studio/jbr/
# Windows: C:\Program Files\Android Studio\jbr\

# IMPORTANT: Android Studio's bundled JDK is the one used for builds
# by default — not your system JAVA_HOME!
# You can change it: File → Project Structure → SDK Location → Gradle JDK

# Check which JDK Android Studio is using:
# File → Project Structure → SDK Location → Gradle JDK`}</Code>
          </Card>
          <Card accent={C.purple}>
            <H3 color={C.purple}>JDK 17 Features (Available in Android via minSdk/desugaring)</H3>
            <Code>{`// Records (Java 16+)
record Point(int x, int y) {}  // Immutable data class
// Kotlin data classes are similar but records are Java's version

// Sealed classes (Java 17)
sealed class Shape permits Circle, Rectangle, Triangle {}
final class Circle extends Shape { ... }

// Pattern matching for instanceof (Java 16)
if (obj instanceof String s) {  // Cast AND bind in one line
    System.out.println(s.length());
}

// Text blocks (Java 15)
String json = """
    {
        "name": "test",
        "value": 42
    }
    """;  // No escape chars needed!

// Switch expressions (Java 14)
int days = switch (month) {
    case JANUARY, MARCH -> 31;
    case FEBRUARY -> 28;
    default -> 30;
};`}</Code>
          </Card>
        </div>
      )}

      {active === "jdk21" && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <span style={{ fontSize: "32px" }}>🚀</span>
            <div>
              <div style={{ color: C.purple, fontSize: "18px", fontWeight: 700 }}>JDK 21 — The Future</div>
              <div style={{ color: C.textMuted, fontSize: "13px" }}>Released 2023 • LTS • Not yet required by AGP but coming</div>
            </div>
          </div>
          <Card accent={C.purple}>
            <H3 color={C.purple}>JDK 21 Status in Android</H3>
            <P>JDK 21 is the latest LTS. AGP doesn't REQUIRE it yet (JDK 17 is still the minimum for AGP 8.x), but you CAN use JDK 21 with AGP 8.x — Gradle 8.5+ officially supports JDK 21.</P>
            <Code>{`# Using JDK 21 with AGP 8.x (supported!):
# gradle-wrapper.properties
distributionUrl=.../gradle-8.5-bin.zip  # Gradle 8.5+ for JDK 21 support

# app/build.gradle (you can still target JDK 17 bytecode)
android {
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17  // Still safe
        targetCompatibility JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = '17'
    }
}

# OR target Java 21:
android {
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_21
        targetCompatibility JavaVersion.VERSION_21
    }
}`}</Code>
          </Card>
          <Card accent={C.yellow}>
            <H3 color={C.yellow}>JDK 21 Key Features</H3>
            <Code>{`// Virtual Threads (Java 21) — massive concurrency improvement
Thread.ofVirtual().start(() -> {
    // Runs as a lightweight virtual thread
    // Millions of these can run simultaneously!
});

// Pattern matching for switch (Java 21)
Object obj = ...;
String result = switch (obj) {
    case Integer i -> "int: " + i;
    case String s -> "string: " + s;
    case null -> "null value";
    default -> "something else";
};

// Sequenced Collections (Java 21)
list.getFirst()  // Better than list.get(0)
list.getLast()   // Better than list.get(list.size()-1)`}</Code>
          </Card>
        </div>
      )}

      <Divider />
      <H3>JAVA_HOME — The Environment Variable</H3>
      <Card accent={C.orange}>
        <Code>{`# JAVA_HOME tells tools WHERE your JDK is installed

# Check current JAVA_HOME:
echo $JAVA_HOME                    # macOS/Linux
echo %JAVA_HOME%                   # Windows CMD
$env:JAVA_HOME                     # Windows PowerShell

# Set it temporarily:
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk   # Linux
export JAVA_HOME=$(/usr/libexec/java_home -v 17) # macOS

# Set permanently (add to ~/.zshrc or ~/.bashrc):
export JAVA_HOME=$(/usr/libexec/java_home -v 17)

# Multiple JDKs? Switch between them:
export JAVA_HOME=$(/usr/libexec/java_home -v 11)  # Switch to 11
export JAVA_HOME=$(/usr/libexec/java_home -v 17)  # Switch to 17

# BUT in Android projects, Android Studio manages this for you!
# File → Project Structure → SDK Location → Gradle JDK
# This OVERRIDES your system JAVA_HOME for the project.`}</Code>
      </Card>
    </div>
  );
}

// ─── Section 5: Compatibility Matrix ─────────────────────────────────────────
function CompatMatrix() {
  const matrix = [
    { agp: "3.x", gradle: "4.x – 5.6.x", jdk: "JDK 8", compileSdk: "≤ 29", kotlin: "1.3.x", status: "legacy" },
    { agp: "4.0 – 4.1", gradle: "6.1.1 – 6.7.x", jdk: "JDK 8", compileSdk: "≤ 30", kotlin: "1.4.x", status: "legacy" },
    { agp: "4.2", gradle: "6.7.1+", jdk: "JDK 8", compileSdk: "≤ 31", kotlin: "1.5.x", status: "legacy" },
    { agp: "7.0", gradle: "7.0+", jdk: "JDK 11", compileSdk: "≤ 32", kotlin: "1.5.x", status: "old" },
    { agp: "7.1 – 7.2", gradle: "7.2+", jdk: "JDK 11", compileSdk: "≤ 32", kotlin: "1.6.x", status: "old" },
    { agp: "7.3 – 7.4", gradle: "7.4+", jdk: "JDK 11", compileSdk: "≤ 33", kotlin: "1.7.x", status: "old" },
    { agp: "8.0 – 8.1", gradle: "8.0+", jdk: "JDK 17", compileSdk: "34", kotlin: "1.8.x", status: "current" },
    { agp: "8.2 – 8.3", gradle: "8.2+", jdk: "JDK 17", compileSdk: "34", kotlin: "1.9.x", status: "current" },
    { agp: "8.4 – 8.5", gradle: "8.6+", jdk: "JDK 17", compileSdk: "35", kotlin: "1.9.x+", status: "latest" },
  ];

  const statusColor = { legacy: C.textDim, old: C.textMuted, current: C.blue, latest: C.accent };
  const statusLabel = { legacy: "Legacy", old: "Old", current: "Current", latest: "Latest" };

  return (
    <div>
      <H2>🔗 Compatibility Matrix</H2>
      <P>This is your single reference for which versions work together. A mismatch in ANY column causes a build failure.</P>
      <Card accent={C.red}>
        <P style={{ margin: 0, color: C.red }}>⚡ <strong>The #1 cause of build errors:</strong> upgrading AGP without updating Gradle (or vice versa), or having the wrong JDK installed.</P>
      </Card>

      <div style={{ overflowX: "auto", marginTop: "16px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", fontFamily: "monospace" }}>
          <thead>
            <tr style={{ background: C.surface2 }}>
              {["Status", "AGP Version", "Min Gradle", "Min JDK", "compileSdk", "Kotlin"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: C.textMuted, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : `${C.surface2}66`, borderBottom: `1px solid ${C.border}22` }}>
                <td style={{ padding: "8px 14px" }}><Badge color={statusColor[row.status]}>{statusLabel[row.status]}</Badge></td>
                <td style={{ padding: "8px 14px", color: C.orange, fontWeight: 700 }}>{row.agp}</td>
                <td style={{ padding: "8px 14px", color: C.yellow }}>{row.gradle}</td>
                <td style={{ padding: "8px 14px", color: row.jdk === "JDK 17" ? C.accent : C.blue }}>{row.jdk}</td>
                <td style={{ padding: "8px 14px", color: C.text }}>{row.compileSdk}</td>
                <td style={{ padding: "8px 14px", color: C.purple }}>{row.kotlin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Divider />
      <H3>SDK Version Glossary</H3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {[
          { term: "compileSdk", color: C.blue, desc: "Which Android API level to COMPILE against. Must have this SDK installed in Android SDK Manager. Doesn't affect minimum device requirement. Use latest stable.", example: "compileSdk 34  // Android 14" },
          { term: "minSdk", color: C.red, desc: "Minimum Android OS version your app supports. Setting too low means more devices but you can't use newer APIs without checks. Setting too high means fewer compatible devices.", example: "minSdk 24  // Android 7.0 Nougat\n// ~98% of active Android devices" },
          { term: "targetSdk", color: C.yellow, desc: "Android version you've TESTED against. This unlocks new behavior for that version on newer Android. Google Play requires targetSdk to be recent (currently 34+).", example: "targetSdk 34  // Must match compileSdk\n// or be lower" },
          { term: "Build Tools", color: C.purple, desc: "The actual SDK build tools version (aapt2, d8, zipalign). Separate from compileSdk. Usually AGP picks this automatically — don't set it manually unless forced.", example: "buildToolsVersion '34.0.0'  // Usually auto" },
        ].map(({ term, color, desc, example }) => (
          <Card key={term} accent={color} style={{ marginBottom: 0 }}>
            <div style={{ color, fontFamily: "monospace", fontWeight: 700, fontSize: "14px", marginBottom: "6px" }}>{term}</div>
            <div style={{ color: C.textMuted, fontSize: "12px", lineHeight: "1.7", marginBottom: "10px" }}>{desc}</div>
            <Code>{example}</Code>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── Section 6: Error Lab ─────────────────────────────────────────────────────
function ErrorLab() {
  const [selected, setSelected] = useState(0);
  const [showFix, setShowFix] = useState(false);

  const errors = [
    {
      id: 1, title: "Unsupported class file major version",
      badge: "JDK Mismatch", color: C.red,
      symptom: `FAILURE: Build failed with an exception.
* What went wrong:
  Execution failed for task ':app:compileDebugKotlin'.
> Could not resolve kotlin-stdlib
  OR
  java.lang.UnsupportedClassVersionError: 
  com/android/build/gradle/AppPlugin has been compiled by 
  a more recent version of the Java Runtime (class file 
  version 61.0), this version of the Java Runtime only 
  recognizes class file versions up to 55.0`,
      explanation: "Class file major version 61 = Java 17. Version 55 = Java 11. This means AGP was compiled with Java 17, but you're running it with Java 11. The runtime can't read newer class files.",
      classVersionMap: "Java 8=52, Java 11=55, Java 17=61, Java 21=65",
      howToBreak: `# 1. Check AGP version in root build.gradle
plugins { id 'com.android.application' version '8.0.0' apply false }
# AGP 8.x requires JDK 17

# 2. Force older JDK in Android Studio:
# File → Project Structure → SDK Location → Gradle JDK → JDK 11
# This BREAKS the build because AGP 8.x needs JDK 17

# 3. Or set JAVA_HOME to an older JDK:
export JAVA_HOME=/path/to/jdk-11
./gradlew assembleDebug  # Will fail!`,
      fix: `# Solution: Use the correct JDK for your AGP version
# AGP 8.x → JDK 17+
# AGP 7.x → JDK 11+

# Fix 1: In Android Studio
# File → Project Structure → SDK Location
# Gradle JDK → Embedded JDK (17.x) ← use this!

# Fix 2: Update JAVA_HOME
export JAVA_HOME=$(/usr/libexec/java_home -v 17)  # macOS
# Then verify:
java -version  # Should show 17.x

# Fix 3: Or downgrade AGP to match your JDK
# root build.gradle:
plugins {
    id 'com.android.application' version '7.4.2' apply false
    # AGP 7.x works with JDK 11
}`,
    },
    {
      id: 2, title: "Minimum supported Gradle version",
      badge: "AGP/Gradle Mismatch", color: C.orange,
      symptom: `FAILURE: Build failed with an exception.
* What went wrong:
  An exception occurred applying plugin request [id: 
  'com.android.application', version: '8.0.0']
> Failed to apply plugin 'com.android.internal.application'.
  > Minimum supported Gradle version is 8.0.
    Current version is 7.6.3.
    If using the gradle wrapper, try editing the
    distributionUrl in
    .../gradle/wrapper/gradle-wrapper.properties
    to gradle-8.0-bin.zip`,
      explanation: "You upgraded AGP (in build.gradle) but didn't upgrade Gradle (in gradle-wrapper.properties). AGP 8.x requires Gradle 8.x minimum.",
      howToBreak: `# 1. Set AGP 8.0 in root build.gradle:
plugins {
    id 'com.android.application' version '8.0.0' apply false
}

# 2. Keep OLD Gradle in gradle-wrapper.properties:
distributionUrl=.../gradle-7.6.3-bin.zip
#                         ↑ Too old! AGP 8.x needs 8.x

# Run build → instant failure!`,
      fix: `# Fix: Update Gradle version in gradle-wrapper.properties
# Match this table:
# AGP 8.0 → Gradle 8.0+
# AGP 8.1 → Gradle 8.1+  
# AGP 8.2 → Gradle 8.2+

# Edit gradle/wrapper/gradle-wrapper.properties:
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.2.1-bin.zip
#                                                                  ↑ Updated!

# OR use the wrapper task:
./gradlew wrapper --gradle-version 8.2.1

# Verify the fix:
./gradlew --version  # Should show 8.2.1`,
    },
    {
      id: 3, title: "compileSdk too low for dependency",
      badge: "SDK Version", color: C.yellow,
      symptom: `FAILURE: Build failed with an exception.
* What went wrong:
  Execution failed for task ':app:checkDebugAarMetadata'.
> A failure occurred while executing com.android...AarMetadataTask
  > The minCompileSdk (34) specified in a
    dependency's AAR metadata
    (androidx.activity:activity:1.8.0) is greater
    than this module's compileSdk (33).
    Recommended action: Update this module's
    compileSdk to be at least 34.`,
      explanation: "A library you're using (like activity:1.8.0) was compiled against Android 14 (API 34). Your project's compileSdk is 33. You need to compile against at least 34 to include this library.",
      howToBreak: `# 1. Add latest AndroidX Activity to app/build.gradle:
dependencies {
    implementation 'androidx.activity:activity-ktx:1.8.0'
    # This library requires compileSdk 34
}

# 2. Keep compileSdk at 33:
android {
    compileSdk 33   # Too low!
}

# Build → fails with the above error`,
      fix: `# Fix: Update compileSdk in app/build.gradle
android {
    compileSdk 34   # Updated to match dependency requirement
    
    defaultConfig {
        targetSdk 34   # Also update targetSdk
    }
}

# Also make sure Android API 34 is installed:
# Android Studio → SDK Manager → Android 14 (API 34) → Install`,
    },
    {
      id: 4, title: "JAVA_HOME not set / wrong path",
      badge: "Environment", color: C.purple,
      symptom: `FAILURE: Build failed with an exception.
* What went wrong:
  Could not determine java version from ''.
  
  OR:
  
  ERROR: JAVA_HOME is set to an invalid directory: 
  /usr/lib/jvm/java-11  (no longer exists)

  Please set the JAVA_HOME variable in your
  environment to match the location of your
  Java installation.`,
      explanation: "JAVA_HOME points to a JDK that doesn't exist, was uninstalled, or the path is wrong. Gradle can't start without a valid JDK.",
      howToBreak: `# Set JAVA_HOME to a non-existent path:
export JAVA_HOME=/nonexistent/jdk/path
./gradlew assembleDebug  # Will fail

# Or on macOS, delete the symlink:
# (Don't actually do this!) But this is why it breaks:
# JAVA_HOME=/Library/Java/JavaVirtualMachines/jdk-11.jdk/Contents/Home
# If that directory was deleted → error`,
      fix: `# Fix 1: Find installed JDKs
# macOS:
/usr/libexec/java_home -V   # Lists all installed JDKs
# Output:
# 17.0.9 (x86_64) "Amazon.com Inc." - "Amazon Corretto 17"
#   /Library/Java/JavaVirtualMachines/amazon-corretto-17.jdk/...
# 11.0.21 (x86_64) "Amazon.com Inc." - "Amazon Corretto 11"
#   /Library/Java/JavaVirtualMachines/amazon-corretto-11.jdk/...

# macOS — set to JDK 17:
export JAVA_HOME=$(/usr/libexec/java_home -v 17)

# Linux:
update-alternatives --list java  # Find installed JDKs
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64

# Windows:
# System Properties → Environment Variables → JAVA_HOME
# Set to: C:\\Program Files\\Java\\jdk-17

# Fix 2 (Best!): Use Android Studio's bundled JDK
# File → Project Structure → SDK Location
# Gradle JDK: Embedded JDK (points to AS's own JDK 17)`,
    },
    {
      id: 5, title: "Could not resolve AGP dependency",
      badge: "Network / Repository", color: C.blue,
      symptom: `FAILURE: Build failed with an exception.
* What went wrong:
  A problem occurred configuring root project 'MyApp'.
> Could not resolve all artifacts for configuration
  ':classpath'.
  > Could not find 
    com.android.tools.build:gradle:8.5.0
    Searched in the following locations:
    - https://jcenter.bintray.com/...  (DEPRECATED!)
    - file:/.../local/.m2/...
  > Required by: project :`,
      explanation: "AGP can't be downloaded. Either: (1) internet is blocked, (2) wrong repository — JCenter is dead since 2021, you must use google(), (3) the AGP version doesn't exist, or (4) a typo.",
      howToBreak: `# Remove google() repository from settings.gradle:
pluginManagement {
    repositories {
        // google()   ← REMOVED! AGP lives here
        mavenCentral()
    }
}
# Without google(), AGP can't be found → error

# OR use a non-existent AGP version:
plugins {
    id 'com.android.application' version '99.99.99' apply false
    # This version doesn't exist → error
}`,
      fix: `# Fix 1: Ensure google() is in repositories
# settings.gradle:
pluginManagement {
    repositories {
        google()          // ← Must have this!
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositories {
        google()          // ← And here too
        mavenCentral()
    }
}

# Fix 2: Check AGP version actually exists
# Latest AGP: https://developer.android.com/build/releases/gradle-plugin

# Fix 3: If behind corporate proxy:
# gradle.properties:
systemProp.http.proxyHost=your.proxy.host
systemProp.http.proxyPort=8080
systemProp.https.proxyHost=your.proxy.host
systemProp.https.proxyPort=8080`,
    },
    {
      id: 6, title: "Kotlin version incompatible with AGP",
      badge: "Kotlin / AGP", color: C.accent,
      symptom: `FAILURE: Build failed with an exception.
* What went wrong:
  A problem occurred configuring project ':app'.
> Failed to notify project evaluation listener.
   > The Kotlin Gradle plugin 1.6.10 requires Kotlin 
     stdlib 1.6.10.
     Please update kotlin-stdlib version 
     to 1.6.10.
  OR:
  > 'kotlin-stdlib-jdk7' and 'kotlin-stdlib-jdk8' 
    are now part of 'kotlin-stdlib'.
    You should not add explicit dependencies 
    on them.`,
      explanation: "Kotlin plugin version and Kotlin stdlib version must match. Also, newer Kotlin versions merged jdk7/jdk8 stdlib into the main artifact — old projects adding these manually break with newer Kotlin.",
      howToBreak: `# Mismatch: declare different Kotlin versions
# root build.gradle:
plugins {
    id 'org.jetbrains.kotlin.android' version '1.9.0' apply false
}

# app/build.gradle dependencies:
dependencies {
    implementation 'org.jetbrains.kotlin:kotlin-stdlib:1.8.0'
    # ↑ Different version than plugin! → error
    
    # OR add deprecated artifacts with new Kotlin:
    implementation 'org.jetbrains.kotlin:kotlin-stdlib-jdk8:1.9.0'
    # ↑ Merged into kotlin-stdlib in 1.9 → warning/error
}`,
      fix: `# Fix 1: Remove explicit kotlin-stdlib dependency
# (Kotlin plugin adds it automatically since 1.4)
# app/build.gradle:
dependencies {
    // REMOVE these lines:
    // implementation 'org.jetbrains.kotlin:kotlin-stdlib:...'
    // implementation 'org.jetbrains.kotlin:kotlin-stdlib-jdk8:...'
    // Let the Kotlin plugin handle stdlib automatically!
}

# Fix 2: Or use BOM to align all Kotlin versions
dependencies {
    implementation platform('org.jetbrains.kotlin:kotlin-bom:1.9.0')
    // BOM manages all kotlin-* versions automatically
}`,
    },
  ];

  const err = errors[selected];

  return (
    <div>
      <H2>🔥 Error Lab — Break It & Fix It</H2>
      <P>Each error below shows you: the exact error message, WHY it happens, HOW to force the error, and HOW to fix it. Learn by doing!</P>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
        {errors.map((e, i) => (
          <button key={i} onClick={() => { setSelected(i); setShowFix(false); }} style={{
            background: selected === i ? `${e.color}22` : C.surface,
            color: selected === i ? e.color : C.textMuted,
            border: `1px solid ${selected === i ? e.color : C.border}`,
            borderRadius: "6px", padding: "6px 12px", cursor: "pointer", fontSize: "12px", fontWeight: 600,
          }}>Error #{e.id}</button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
        <Badge color={err.color}>{err.badge}</Badge>
        <span style={{ color: err.color, fontWeight: 700, fontSize: "16px" }}>{err.title}</span>
      </div>

      <Card accent={err.color}>
        <div style={{ color: C.textMuted, fontSize: "11px", marginBottom: "8px", letterSpacing: "1px" }}>ERROR MESSAGE</div>
        <Code>{err.symptom}</Code>
      </Card>

      <Card accent={C.blue} style={{ marginTop: "12px" }}>
        <div style={{ color: C.textMuted, fontSize: "11px", marginBottom: "8px", letterSpacing: "1px" }}>WHY THIS HAPPENS</div>
        <P style={{ margin: 0, color: C.text }}>{err.explanation}</P>
        {err.classVersionMap && (
          <div style={{ marginTop: "10px" }}>
            <Code>{`# Class File Major Version Reference:
# ${err.classVersionMap}`}</Code>
          </div>
        )}
      </Card>

      <Card accent={C.orange} style={{ marginTop: "12px" }}>
        <div style={{ color: C.textMuted, fontSize: "11px", marginBottom: "8px", letterSpacing: "1px" }}>🔨 HOW TO DELIBERATELY TRIGGER THIS ERROR</div>
        <Code>{err.howToBreak}</Code>
      </Card>

      <div style={{ marginTop: "12px" }}>
        <button onClick={() => setShowFix(!showFix)} style={{
          background: showFix ? `${C.accent}22` : C.surface2, color: showFix ? C.accent : C.textMuted,
          border: `1px solid ${showFix ? C.accent : C.border}`, borderRadius: "6px",
          padding: "8px 18px", cursor: "pointer", fontSize: "13px", fontWeight: 700,
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          {showFix ? "✅ Showing Fix" : "🔍 Reveal the Fix"}
        </button>

        {showFix && (
          <Card accent={C.accent} style={{ marginTop: "12px" }}>
            <div style={{ color: C.textMuted, fontSize: "11px", marginBottom: "8px", letterSpacing: "1px" }}>✅ THE FIX</div>
            <Code>{err.fix}</Code>
          </Card>
        )}
      </div>
    </div>
  );
}

// ─── Section 7: Post-Mortem ───────────────────────────────────────────────────
function PostMortem() {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "The Scene: A Broken Project", color: C.red,
      desc: "A colleague hands you a project that \"used to work\". Let's do a systematic post-mortem to diagnose ALL the issues.",
      content: `# The project builds fail with multiple errors.
# Your job: read the files, find ALL the problems.
# Hint: there are 5 issues hidden across the config files.

# Error 1 (first thing you see):
FAILURE: Build failed with an exception.
* What went wrong:
  Minimum supported Gradle version is 8.0. Current version is 7.5.1.

# Let's start reading the files one by one...`,
    },
    {
      title: "File 1: root build.gradle", color: C.orange,
      desc: "First file to check — this declares AGP and plugin versions.",
      content: `// root build.gradle — READ THIS FIRST
plugins {
    id 'com.android.application' version '8.1.0' apply false   // ← AGP 8.1.0
    id 'org.jetbrains.kotlin.android' version '1.9.0' apply false
}

// 🔍 FINDING #1:
// AGP 8.1.0 requires Gradle 8.1+
// Let's check gradle-wrapper.properties next...`,
    },
    {
      title: "File 2: gradle-wrapper.properties", color: C.yellow,
      desc: "Defines which Gradle version the project uses.",
      content: `# gradle/wrapper/gradle-wrapper.properties
distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-7.5.1-bin.zip
#                                                                    ^^^^^^^
# 🚨 PROBLEM FOUND! Gradle 7.5.1 is too old for AGP 8.1.0
# AGP 8.1.0 requires Gradle 8.1+
# 
# FIX: Change to:
# distributionUrl=.../gradle-8.1.1-bin.zip
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists`,
    },
    {
      title: "File 3: app/build.gradle", color: C.accent,
      desc: "The main config file. Let's read every line carefully.",
      content: `// app/build.gradle — MULTIPLE ISSUES HERE
plugins {
    id 'com.android.application'
    id 'org.jetbrains.kotlin.android'
}

android {
    compileSdk 31   // ← 🚨 PROBLEM #2! AGP 8.1 needs compileSdk 31 minimum
                    //   but we're using Compose 1.5.x which needs 34!
    
    defaultConfig {
        applicationId "com.example.crashingapp"
        minSdk 21
        targetSdk 31  // ← 🚨 PROBLEM #3! Google Play requires targetSdk 34+
        versionCode 1
        versionName "1.0"
    }
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_11   // ← 🚨 PROBLEM #4!
        targetCompatibility JavaVersion.VERSION_11   //   AGP 8.x needs JDK 17
    }
    
    kotlinOptions {
        jvmTarget = '11'  // ← Matches compileOptions, but still wrong!
    }
    
    buildFeatures {
        compose true
    }
    
    composeOptions {
        kotlinCompilerExtensionVersion '1.5.1'  // Compose 1.5.1
    }
}

dependencies {
    implementation 'androidx.compose.ui:ui:1.5.1'
    implementation 'androidx.activity:activity-compose:1.8.0'
    //                                                  ↑ 🚨 PROBLEM #5!
    //  activity 1.8.0 requires compileSdk 34, but we have 31!
    
    implementation 'org.jetbrains.kotlin:kotlin-stdlib-jdk8:1.9.0'
    //                                    ↑ Deprecated in Kotlin 1.9!
}`,
    },
    {
      title: "File 4: local.properties", color: C.purple,
      desc: "Check the SDK path — this is often wrong on new machines.",
      content: `# local.properties
sdk.dir=/Users/previousDeveloper/Library/Android/sdk
#        ^^^^^^^^^^^^^^^^^^^^^^^^^^^
# This path is hardcoded to the PREVIOUS developer's machine!
# On YOUR machine, this directory doesn't exist.
#
# This is WHY local.properties is in .gitignore
# Each developer needs their OWN local.properties
#
# FIX: Android Studio recreates this automatically
# OR manually set to your SDK path:
# sdk.dir=/Users/YOUR_NAME/Library/Android/sdk`,
    },
    {
      title: "Full Diagnosis & Fix Plan", color: C.accent,
      desc: "All 5 problems found. Here's the complete fix.",
      content: `# ═══════════════════════════════════════════════════
#  POST-MORTEM REPORT: All 5 Issues Found & Fixed
# ═══════════════════════════════════════════════════

# ISSUE #1: Gradle too old for AGP
# File: gradle/wrapper/gradle-wrapper.properties
# Change:
distributionUrl=.../gradle-7.5.1-bin.zip
# To:
distributionUrl=.../gradle-8.1.1-bin.zip

# ───────────────────────────────────────────────────

# ISSUE #2: compileSdk too low
# File: app/build.gradle
# Change:
compileSdk 31
# To:
compileSdk 34   # Satisfies activity:1.8.0 requirement

# ───────────────────────────────────────────────────

# ISSUE #3: targetSdk outdated (Play Store rejects)
# File: app/build.gradle
# Change:
targetSdk 31
# To:
targetSdk 34   # Google Play requires 34 as of Aug 2024

# ───────────────────────────────────────────────────

# ISSUE #4: Wrong Java compatibility for AGP 8.x
# File: app/build.gradle
# Change:
sourceCompatibility JavaVersion.VERSION_11
targetCompatibility JavaVersion.VERSION_11
jvmTarget = '11'
# To:
sourceCompatibility JavaVersion.VERSION_17
targetCompatibility JavaVersion.VERSION_17
jvmTarget = '17'
# Also: Ensure JDK 17 is set in Android Studio:
# File → Project Structure → SDK Location → Gradle JDK → JDK 17

# ───────────────────────────────────────────────────

# ISSUE #5: Deprecated Kotlin stdlib dependency
# File: app/build.gradle
# Remove:
implementation 'org.jetbrains.kotlin:kotlin-stdlib-jdk8:1.9.0'
# Kotlin plugin handles this automatically since 1.4
# No replacement needed — just delete this line

# ───────────────────────────────────────────────────
# local.properties: Handled automatically by Android Studio

# ═══════════════════════════════════════════════════
#  CORRECTED app/build.gradle:
# ═══════════════════════════════════════════════════
android {
    compileSdk 34          // ✅ Fixed #2
    defaultConfig {
        targetSdk 34       // ✅ Fixed #3
        minSdk 21
    }
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17   // ✅ Fixed #4
        targetCompatibility JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = '17' }              // ✅ Fixed #4
}
dependencies {
    // kotlin-stdlib-jdk8 removed                   // ✅ Fixed #5
    implementation 'androidx.activity:activity-compose:1.8.0'
}`,
    },
  ];

  const s = steps[step];
  return (
    <div>
      <H2>🔍 Post-Mortem Analysis</H2>
      <P>Walk through a real broken project file by file, like a detective finding clues. {steps.length - 1} files to examine, 5 problems to find.</P>

      {/* Step progress */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "20px", alignItems: "center" }}>
        {steps.map((st, i) => (
          <div key={i} onClick={() => setStep(i)} style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <div style={{
              width: i === step ? "28px" : "24px", height: i === step ? "28px" : "24px",
              borderRadius: "50%", background: i <= step ? st.color : C.surface2,
              border: `2px solid ${i === step ? st.color : C.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: i <= step ? "#000" : C.textDim, fontSize: "11px", fontWeight: 700,
              transition: "all 0.2s",
            }}>{i + 1}</div>
            {i < steps.length - 1 && (
              <div style={{ width: "24px", height: "2px", background: i < step ? C.accent : C.border }} />
            )}
          </div>
        ))}
        <span style={{ color: C.textMuted, fontSize: "12px", marginLeft: "12px" }}>Step {step + 1}/{steps.length}</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
        <Badge color={s.color}>{step === 0 ? "SCENE" : step === steps.length - 1 ? "SOLUTION" : `FILE ${step}`}</Badge>
        <span style={{ color: s.color, fontWeight: 700, fontSize: "16px" }}>{s.title}</span>
      </div>
      <P>{s.desc}</P>
      <Code>{s.content}</Code>

      <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} style={{
          background: C.surface2, color: step === 0 ? C.textDim : C.text,
          border: `1px solid ${C.border}`, borderRadius: "6px", padding: "8px 16px",
          cursor: step === 0 ? "default" : "pointer", fontSize: "13px",
        }}>← Previous</button>
        <button onClick={() => setStep(Math.min(steps.length - 1, step + 1))} disabled={step === steps.length - 1} style={{
          background: step === steps.length - 1 ? C.surface2 : s.color,
          color: step === steps.length - 1 ? C.textDim : "#000",
          border: "none", borderRadius: "6px", padding: "8px 16px",
          cursor: step === steps.length - 1 ? "default" : "pointer", fontSize: "13px", fontWeight: 700,
        }}>Next →</button>
      </div>
    </div>
  );
}

// ─── Section 8: Cheat Sheet ───────────────────────────────────────────────────
function CheatSheet() {
  return (
    <div>
      <H2>📋 Quick Reference Cheat Sheet</H2>
      <P>Everything you need on one page. Bookmark this section.</P>

      <H3>🔧 When Something Breaks — Diagnostic Checklist</H3>
      <Card accent={C.accent}>
        <Code>{`# Step 1: Read the FULL error message
./gradlew assembleDebug --stacktrace  # More details
./gradlew assembleDebug --info        # Even more details

# Step 2: Which phase failed?
# "Could not compile build file" → Configuration error → fix build.gradle syntax
# "Task :app:compile... FAILED" → Execution error → fix your code or versions

# Step 3: Check the compatibility chain
# AGP version (root build.gradle) 
#   → matches Gradle? (gradle-wrapper.properties)
#   → matches JDK? (File → Project Structure → Gradle JDK)
#   → compileSdk installed? (SDK Manager)

# Step 4: Try clean build
./gradlew clean assembleDebug

# Step 5: Invalidate caches (Android Studio)
# File → Invalidate Caches / Restart → Invalidate and Restart`}</Code>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "16px" }}>
        <Card accent={C.blue} style={{ marginBottom: 0 }}>
          <H3 color={C.blue}>New Project Defaults (2024)</H3>
          <Code>{`AGP:         8.3+ or 8.4+
Gradle:      8.4+
JDK:         17 (embedded)
compileSdk:  35
targetSdk:   35
minSdk:      24 (recommended)
Kotlin:      1.9.x+
sourceCompat: VERSION_17
jvmTarget:   '17'`}</Code>
        </Card>
        <Card accent={C.orange} style={{ marginBottom: 0 }}>
          <H3 color={C.orange}>Android SDK Versions</H3>
          <Code>{`API 34 = Android 14  (2023)
API 33 = Android 13  (2022)
API 32 = Android 12L (2022)
API 31 = Android 12  (2021)
API 30 = Android 11  (2020)
API 29 = Android 10  (2019)
API 28 = Android 9   (2018)
API 26 = Android 8.0 (2017)
API 24 = Android 7.0 (2016)`}</Code>
        </Card>
      </div>

      <H3>🔗 Quick Compatibility Lookup</H3>
      <Code>{`# If using AGP 8.x → Need:
# ✅ JDK 17+ in Gradle JDK setting
# ✅ Gradle 8.x in gradle-wrapper.properties
# ✅ compileSdk 34+ in app/build.gradle
# ✅ JavaVersion.VERSION_17 in compileOptions
# ✅ jvmTarget = '17' in kotlinOptions

# If using AGP 7.x → Need:  
# ✅ JDK 11+ in Gradle JDK setting
# ✅ Gradle 7.x in gradle-wrapper.properties
# ✅ compileSdk 33+ in app/build.gradle

# If error says "class file version XX":
# 52 = Java 8,  55 = Java 11,  61 = Java 17,  65 = Java 21
# "class file version 61, this runtime recognizes up to 55"
# → Build used JDK 17, but Gradle running on JDK 11 → fix JDK`}</Code>

      <H3>💻 Essential Commands</H3>
      <Code>{`./gradlew assembleDebug            # Build debug APK
./gradlew clean assembleDebug      # Clean then build
./gradlew :app:dependencies        # Show dependency tree
./gradlew --version                # Show Gradle version
java -version                      # Show active JDK version
./gradlew assembleDebug --info     # Verbose output (debug builds)
./gradlew assembleDebug --dry-run  # See tasks without running them
./gradlew tasks --all              # List every available task`}</Code>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
const SECTIONS = [
  { id: 0, label: "Big Picture", emoji: "🏗️", Component: BigPicture },
  { id: 1, label: "Project Structure", emoji: "📁", Component: ProjectStructure },
  { id: 2, label: "Gradle Deep Dive", emoji: "⚡", Component: GradleDive },
  { id: 3, label: "AGP Plugin", emoji: "🔌", Component: AGPSection },
  { id: 4, label: "JDK Versions", emoji: "☕", Component: JDKSection },
  { id: 5, label: "Compatibility", emoji: "🔗", Component: CompatMatrix },
  { id: 6, label: "Error Lab 🔥", emoji: "🔥", Component: ErrorLab },
  { id: 7, label: "Post-Mortem", emoji: "🔍", Component: PostMortem },
  { id: 8, label: "Cheat Sheet", emoji: "📋", Component: CheatSheet },
];

export default function AndroidBuildMasterclass() {
  const [active, setActive] = useState(0);
  const Section = SECTIONS[active].Component;

  return (
    <div style={{ display: "flex", height: "100vh", background: C.bg, color: C.text, fontFamily: "system-ui, sans-serif", overflow: "hidden" }}>
      {/* Sidebar */}
      <aside style={{
        width: "220px", background: C.surface, borderRight: `1px solid ${C.border}`,
        padding: "16px 8px", display: "flex", flexDirection: "column", flexShrink: 0, overflowY: "auto",
      }}>
        <div style={{ padding: "8px 10px 20px", borderBottom: `1px solid ${C.border}`, marginBottom: "12px" }}>
          <div style={{ color: C.accent, fontWeight: 800, fontSize: "13px", fontFamily: "monospace", letterSpacing: "0.5px" }}>🤖 ANDROID BUILD</div>
          <div style={{ color: C.textDim, fontSize: "11px", marginTop: "2px" }}>Complete Masterclass</div>
        </div>
        {SECTIONS.map(({ id, label, emoji }) => (
          <button key={id} onClick={() => setActive(id)} style={{
            display: "flex", alignItems: "center", gap: "8px",
            background: active === id ? `${C.accent}18` : "transparent",
            color: active === id ? C.accent : C.textMuted,
            border: `1px solid ${active === id ? C.accent + "44" : "transparent"}`,
            borderRadius: "6px", padding: "8px 10px", cursor: "pointer",
            fontSize: "13px", fontWeight: active === id ? 700 : 400, textAlign: "left",
            marginBottom: "2px", transition: "all 0.15s",
          }}>
            <span>{emoji}</span>
            <span>{label}</span>
          </button>
        ))}
        <div style={{ marginTop: "auto", padding: "12px 10px", borderTop: `1px solid ${C.border}`, color: C.textDim, fontSize: "11px", lineHeight: "1.5" }}>
          AGP 8.x · Gradle 8.x<br />JDK 17 · Android 14
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
        <Section />
        {/* Next section button */}
        {active < SECTIONS.length - 1 && (
          <div style={{ marginTop: "32px", paddingTop: "20px", borderTop: `1px solid ${C.border}` }}>
            <button onClick={() => setActive(active + 1)} style={{
              background: `${C.accent}22`, color: C.accent,
              border: `1px solid ${C.accent}44`, borderRadius: "8px",
              padding: "10px 20px", cursor: "pointer", fontSize: "13px", fontWeight: 700,
            }}>
              Next: {SECTIONS[active + 1].emoji} {SECTIONS[active + 1].label} →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
