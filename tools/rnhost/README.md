# Running the real CrownCards bundle

The APK's `index.android.bundle` is Hermes bytecode v99, built with Hermes
commit `68040db82` (2026-03-07). Newer/older commits mis-decode it (builtin table differs).
Build: checkout that commit, add `tools/rnhost` (rnhost.cpp + `add_hermes_tool(rnhost rnhost.cpp LINK_LIBS hermesvm_a jsi)`),
needs libicu-dev, build with ninja. Run: `rnhost prelude.js index.android.bundle`.
Status: the real app runs "main" (expo-router mounts: ExpoRoot > ContextNavigator). Fabric UIManager mock records the tree; remaining stubs: worklets WeakMap key, expo-router ErrorBoundary context. Run: rnhost prelude.js bundle post.js
