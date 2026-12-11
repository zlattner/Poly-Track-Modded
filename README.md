# Poly Track Mod Loader

A custom GitHub Pages dashboard for your personal PolyTrack mod collection.

## Publish on GitHub Pages

1. Download and extract this project ZIP.
2. Open your `Poly-Track-Modded` repository.
3. Upload the **contents** of this folder to the repository root (not the enclosing folder).
4. Replace the old `index.html` when GitHub asks.
5. Commit the changes.
6. Open **Settings → Pages** and make sure it deploys from `main` and `/(root)`.
7. Visit `https://zlattner.github.io/Poly-Track-Modded/`.

## What this version does

- Custom Poly Track Mod Loader dashboard.
- Personal mod library: add, remove, and mark entries enabled/disabled.
- Local browser storage.
- Export/import a JSON backup of your library.
- Launches PolyTrack from Kodub's official game page.

## Important limitation

This is version 0.1 of the **library interface**, not yet an in-game mod injector. The enabled/disabled control records your preference in the browser; it does not inject code into PolyTrack. A compatible game-side mod API/loader integration must be implemented and tested before claiming that mods actually load in-game.

The site does not bundle or redistribute PolyTrack game files. PolyTrack is created by Kodub. Follow the game's current terms and preserve required attribution and notices when creating or distributing mods.
