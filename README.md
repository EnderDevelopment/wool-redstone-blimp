# Redstone Blimp (Minecraft Bedrock Add-on)

A Minecraft Bedrock add-on that adds a wool-covered redstone blimp: a floating custom mob that spawns 10 blocks above a powered wool block, runs on vanilla redstone with no new blocks, and features a trapdoor hatch underneath that opens so you can jump in and ride it.

## What it does
- Adds a custom mob, `blimp:redstone_blimp`, via a behavior pack entity file. It floats (no gravity), has 40 health, knockback resistance, and one rideable seat for a player.
- Spawn it by placing a redstone block on or next to any wool block; the blimp appears 10 blocks above the wool.
- Trapdoor hatch: when the blimp is powered or a player interacts with it, a vanilla trapdoor directly below the blimp opens for 5 seconds (100 ticks), letting you jump into the seat, then closes automatically.
- Redstone control: using a lever, button, or pressure plate within 6 blocks of a blimp powers it up (faster movement). Interacting with the blimp (sneak + use) also toggles the powered state and opens the hatch; a normal use opens the hatch.
- No new blocks, textures, or sounds are added — only vanilla blocks are used, so no resource pack is needed.

## Install
1. Build the project, which produces `RedstoneBlimp.mcaddon`.
2. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition; it imports automatically.
3. In your world settings, enable the **Redstone Blimp** behavior pack. A resource pack is not required.

## Use
1. Place any wool block on the ground.
2. Place a redstone block on or next to the wool — the blimp spawns 10 blocks above the wool.
3. Use a lever, button, or pressure plate within 6 blocks of the blimp to power it up; the hatch below opens for 5 seconds.
4. Jump into the blimp (or interact with it directly) to ride it. Sneak + use on the blimp toggles power and opens the hatch.

## Notes
- The exact in-game behavior of redstone detection and the trapdoor hatch could not be verified inside Minecraft; test it in a flat world first: place wool, attach a redstone block, and confirm the blimp appears 10 blocks up with the hatch opening.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/bcddecce-fae7-43f4-ae63-ea0d7ac54277?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=bcddecce-fae7-43f4-ae63-ea0d7ac54277
