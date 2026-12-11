# Boost Block — v0.2.0 prototype

**Target:** PolyTrack `0.6.3` (the user's reported `0.6.3-3` build)  
**Mod ID:** `zacharyboostblock`

## What changed in v0.2.0

- Corrected the package to the documented PML repository layout: root `manifest.json`, version folder, and version-level `version.json`.
- Updated the PolyMod API import to the lowercase `polytrackmods` owner and the `0.6.3` API path.
- Uses the documented `PolyMod` subclass and named `polyMod` export.
- Added safe lifecycle logging so a successful mod initialization can be distinguished from an actual in-game feature.

## Current status

This is a **loadable mod scaffold**, not a finished Boost Block. It does not add a block category, placeable pad, or speed boost yet.

The PolyModLoader `0.6.3` type declarations document main-bundle mixins (`registerFuncMixin`, `registerClassMixin`, `registerGlobalMixin`) and simulation-worker mixins (`registerSimWorkerMixin`). They do not expose a ready-made custom-block registration API. The editor's internal registration path and the correct simulation data/force hook still need to be identified from the exact `0.6.3` game bundle before any mixin can be safely written.

No obfuscated function names, token strings, worker message fields, or physics offsets are guessed in this prototype.

## PML repository layout

Upload the **contents** of this folder to a dedicated mod repository root, or to a folder served as a PML repository:

```text
boost-block/
  manifest.json
  0.2.0/
    version.json
    main.mod.js
```

The root manifest maps game version `0.6.3` to mod version `0.2.0`.

## Original project only

This package contains only the original Boost Block mod scaffold. It does not bundle or import any community mods or public mod libraries.
