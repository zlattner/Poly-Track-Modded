import { PolyMod } from "https://cdn.polymodloader.com/cb/polytrackmods/PolyModLoader/0.6.3/PolyTypes.js";

const BLOCK_ID = "zacharyboostpad";
const CATEGORY_ID = "zacharyboostblocks";
const MODEL_URL = "https://raw.githubusercontent.com/zlattner/Poly-Track-Modded/main/mods/boost-block-v0.3.0/0.3.0/boost-pad.glb";
const MODEL_CHECKSUM = "b990d78e4ac51f001fa5612cd5746cbe1e004bc45e7a9a6f36302a0a9b2c8a17";

class BoostBlockMod extends PolyMod {
  init = (pml) => {
    const pmlapi = pml.getMod("pmlapi");
    const editorExtras = pmlapi?.editorExtras;

    if (!editorExtras) {
      console.error("[Boost Block] PML API EditorExtras was not found. Check that PML API is installed and loaded.");
      return;
    }

    try {
      editorExtras.registerModel(MODEL_URL);
      editorExtras.registerCategory(CATEGORY_ID, BLOCK_ID);
      editorExtras.registerBlock(
        BLOCK_ID,
        CATEGORY_ID,
        MODEL_CHECKSUM,
        "BoostBlockScene",
        "BoostPad",
        [[[-1, 0, -1], [1, 0.22, 1]]]
      );
      console.info("[Boost Block] Boost Pad registered in the editor.");
      console.warn("[Boost Block] This build adds the placeable pad model only. The speed-boost physics hook is not connected yet.");
    } catch (error) {
      console.error("[Boost Block] Block registration failed:", error);
    }
  };
}

export let polyMod = new BoostBlockMod();
