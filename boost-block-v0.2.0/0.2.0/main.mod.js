import { PolyMod } from "https://cdn.polymodloader.com/cb/polytrackmods/PolyModLoader/0.6.3/PolyTypes.js";

/**
 * Boost Block — PolyTrack 0.6.3
 *
 * Verified PML entry-point scaffold. The editor and simulation integration is
 * deliberately not enabled until the exact 0.6.3 game hooks are identified.
 */
class BoostBlockMod extends PolyMod {
    preInit = (pml) => {
        this.pml = pml;
    };

    init = (pml) => {
        this.pml = pml;
        console.info("[Boost Block] Mod initialized for PolyTrack 0.6.3.");
        console.info("[Boost Block] Editor/boost behavior is not installed yet.");
    };

    postInit = () => {
        console.info("[Boost Block] Post-initialization complete.");
    };
}

export let polyMod = new BoostBlockMod();
