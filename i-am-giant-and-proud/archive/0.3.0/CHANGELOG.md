# I Am Giant and Proud 0.3.0

Minecraft Java 1.20.1 · Forge 47.4.10+ for 1.20.1 · Java 17

Back up your world before upgrading from 0.2.11. Replace all earlier builds, including any 0.3.0 previews, with the same JAR on the server and every client. Try the upgrade on a copy and check deployed mechs, cores, modules and stored items after reopening the world.

## Highlights

- Hatch a living carrier, move your mechs with the crane and park them in 12 berths. Parked frames still count toward deployment limits.
- Face 11 titans and craft 12 new modules from boss trophies, bringing the total to 66.
- Basic combos and automatic close attacks restore 24 energy when the attack comes out, even on a miss. Charged, aerial and dash attacks still cost energy. Chain active skills as soon as your current action allows it and you have enough energy.
- See the weapons deploy from the cockpit across all 12 frames. Updated 32 skill effects and adjusted third-person framing to keep beam paths and impacts visible. Aim beams at your target and move within reach for melee slams.
- Explore the new interiors and facilities, with updated models, animations and sound effects.

## Fixes

- Reduced repeated model loading during startup and first casts.
- Walking and steering a mount on a carrier share a server-side travel allowance. Motion of the carrier itself is excluded.
- Preserve valid but unavailable module IDs across saves without activating them. Replacing or clearing the slot discards the old ID.
- Fixed duplicate recovery from stale wrecks, inventory access during mobile facility dismantling, and traps landing underground when aiming down.
