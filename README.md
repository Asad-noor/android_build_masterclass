# 🤖 Android Build System — Complete Masterclass

> An interactive, self-contained guide to understanding everything about the Android build system: Gradle, AGP, JDK versions, compatibility, common errors, and how it all connects.

## 📖 What's Inside

9 interactive sections you can navigate from the sidebar:

| # | Section | What you learn |
|---|---------|---------------|
| 1 | 🏗️ **Big Picture** | Visual build pipeline: Source → Gradle → AGP → JDK → SDK → APK |
| 2 | 📁 **Project File Structure** | Click any file in the tree to see its purpose explained line-by-line |
| 3 | ⚡ **Gradle Deep Dive** | How `gradlew` works, caching, tasks, the 3-phase build lifecycle |
| 4 | 🔌 **AGP (Android Gradle Plugin)** | What AGP adds to Gradle, version history, namespace changes |
| 5 | ☕ **JDK Versions** | Why JDK 1.8 = JDK 8, LTS versions, `sourceCompatibility` vs `jvmTarget` vs `JAVA_HOME` |
| 6 | 🔗 **Compatibility Matrix** | AGP × Gradle × JDK × compileSdk — the version table that prevents 90% of build errors |
| 7 | 🔥 **Error Lab** | 6 real build errors: what causes them, how to trigger them, how to fix them |
| 8 | 🔍 **Post-Mortem** | Walk through a broken project with 5 hidden bugs — find and fix them all |
| 9 | 📋 **Cheat Sheet** | Diagnostic checklist, essential commands, quick reference for new projects |

---

## ⚡ The Golden Rule (why this guide exists)

Every Android build error traces back to a broken link in this chain:

```
JDK  →  Gradle  →  AGP  →  compileSdk
```

| AGP Version | Min Gradle | Min JDK | compileSdk |
|-------------|------------|---------|------------|
| 3.x – 4.x  | 4.x – 6.x | JDK 8   | ≤ 30       |
| 7.0 – 7.4  | 7.0+       | JDK 11  | ≤ 33       |
| 8.0 – 8.1  | 8.0+       | **JDK 17** | 34      |
| 8.3 – 8.5  | 8.4+       | **JDK 17** | 35      |

> Break any single link = build fails. The interactive guide shows you exactly how and why.

---

## 🔥 Error Lab Preview

The guide covers 6 real build errors with **exact error messages**, root cause, how to deliberately trigger them, and the fix:

1. `Unsupported class file major version 61` → JDK mismatch
2. `Minimum supported Gradle version is 8.0` → AGP/Gradle version mismatch
3. `minCompileSdk (34) > compileSdk (33)` → compileSdk too low for dependency
4. `JAVA_HOME is set to an invalid directory` → environment misconfiguration
5. `Could not find com.android.tools.build:gradle:x.x.x` → missing `google()` repository
6. `kotlin-stdlib-jdk8 is now part of kotlin-stdlib` → deprecated Kotlin dependency

---

## 🙌 Contributing

Found an error in the compatibility matrix? Know a build error that should be in the Error Lab? PRs welcome.

---

*Built with [Claude](https://claude.ai) · Covers AGP 8.x · Gradle 8.x · JDK 17 · Android 14/15*
