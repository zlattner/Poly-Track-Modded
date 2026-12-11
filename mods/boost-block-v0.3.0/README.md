# Boost Block v0.3.0

Target: PolyTrack 0.6.3 / reported build 0.6.3-3

This version uses the documented PML API `EditorExtras` methods to register a custom editor category, a GLB model, and a placeable Boost Pad block. PML API is a required dependency (`pmlapi` `^0.2.0`).

## Important status

This release is the **editor block prototype**: it is intended to make the pad appear in the editor palette and allow it to be placed. It does **not yet apply a speed boost** when a car drives over it. The documented PML mixin guide describes simulation-worker mixins as currently unimplemented, so no guessed physics hook is included.

## Files

- `manifest.json` — maps PolyTrack 0.6.3 to mod 0.3.0
- `0.3.0/version.json` — declares PML API dependency
- `0.3.0/main.mod.js` — registers category, model, and block
- `0.3.0/boost-pad.glb` — original 3D pad model

All assets and code in this package are original to this project.
