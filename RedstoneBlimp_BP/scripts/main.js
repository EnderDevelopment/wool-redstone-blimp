import { world, system } from "@minecraft/server";

const BLIMP_ID = "blimp:redstone_blimp";
const SPAWN_HEIGHT = 10; // blimp spawns 10 blocks above the powered wool block
const HATCH_OPEN_TICKS = 100; // trapdoor stays open 5 seconds for jumping in

// Opens the trapdoor hatch right under the blimp so players can jump into the seat.
function openHatch(blimp) {
  const blimpLoc = blimp.location;
  const hatchLoc = { x: Math.floor(blimpLoc.x), y: Math.floor(blimpLoc.y) - 1, z: Math.floor(blimpLoc.z) };
  try {
    const dim = blimp.dimension;
    const below = dim.getBlock(hatchLoc);
    if (below && below.typeId === "minecraft:trapdoor") {
      below.setPermutation(below.permutation.withProperty("open_bit", true));
      system.runTimeout(() => {
        try {
          const t = dim.getBlock(hatchLoc);
          if (t && t.typeId === "minecraft:trapdoor") {
            t.setPermutation(t.permutation.withProperty("open_bit", false));
          }
        } catch (e) { }
      }, HATCH_OPEN_TICKS);
    }
  } catch (e) { }
}

// Powers the blimp up: opens the hatch and speeds it via the powered component group.
function powerBlimp(blimp) {
  try {
    blimp.triggerEvent(      "blimp:power_up");
    openHatch(blimp);
  } catch (e) { }
}

// Placing a redstone block on or next to wool spawns a blimp 10 blocks above it.
world.afterEvents.playerPlaceBlock.subscribe((ev) => {
  system.run(() => {
    try {
      const block = ev.block;
      const dim = block.dimension;
      if (block.typeId !== "minecraft:redstone_block") return;
      // look for wool in the neighbors
      const dirs = [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
      let wool = null;
      for (const [dx, dy, dz] of dirs) {
        try {
          const b = dim.getBlock({ x: block.location.x + dx, y: block.location.y + dy, z: block.location.z + dz });
          if (b && b.typeId.endsWith("_wool")) { wool = b; break; }
        } catch (e) { }
      }
      if (!wool) return;
      const spawnLoc = {
        x: wool.location.x + 0.5,
        y: wool.location.y + SPAWN_HEIGHT,
        z: wool.location.z + 0.5
      };
      dim.spawnEntity(BLIMP_ID, spawnLoc);
    } catch (e) { }
  });
});

// Clear stray spawn helper (kept no-op to avoid extra mobs)
// When a lever/button/button-like signal is applied, players can power the blimp
// by interacting: sneaking + use on the blimp toggles powered state and opens hatch.
world.afterEvents.playerInteractWithEntity.subscribe((ev) => {
  system.run(() => {
    try {
      const { target: blimp, player } = ev;
      if (!blimp || blimp.typeId !== BLIMP_ID) return;
      if (player.isSneaking) {
        powerBlimp(blimp);
        player.onScreenDisplay.setActionBar("Blimp powered: hatch open for 5s!");
      } else {
        openHatch(blimp);
        player.onScreenDisplay.setActionBar("Hatch open: jump into the blimp!");
      }
    } catch (e) { }
  });
});

// Watch for redstone power: any pressure plate/lever/button the player uses near wool
// also powers nearby blimps within 6 blocks.
world.beforeEvents.playerInteractWithBlock.subscribe((ev) => {
  const bl = ev.block;
  if (!bl) return;
  const id = bl.typeId;
  if (id !== "minecraft:lever" && !id.endsWith("button") && !id.includes("pressure_plate")) return;
  system.run(() => {
    try {
      const dim = bl.dimension;
      const blimps = dim.getEntities({ type: BLIMP_ID });
      for (const blimp of blimps) {
        const l = blimp.location;
        const d = Math.hypot(l.x - bl.location.x, l.y - bl.location.y, l.z - bl.location.z);
        if (d <= 6) powerBlimp(blimp);
      }
    } catch (e) { }
  });
});
