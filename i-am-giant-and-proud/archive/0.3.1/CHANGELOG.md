# I Am Giant and Proud 0.3.1

Minecraft Java 1.20.1 · Forge 47.4.10+ (47.x) · Java 17

## 0.3.1 | Four new titans and 12 moves for Cthulhu

When Xingtian raises his shield, hold your fire and flank him. When white smoke pours out of the Living Apartment’s back, dodge sideways. Even Cthulhu’s Deep Sea Gaze takes fresh aim before the second shot.

### New content

Use a crafted summoning item on the ground. Summoning is disabled on Peaceful. All four titans also have spawn eggs.

- **Boiler Valve → Paddlewheel Rat**. Its Steam Whistle can strip every shield charge from your mecha.
- **Many-Eyed Wheel → Ophanim**. Choir of Light strikes the center first, then the sides.
- **Bronze War Seal → Xingtian**. If Belly Bite catches you, follow the prompt and tap Attack repeatedly to break free.
- **Demolition Order → Living Apartment**. Watch for the crane hook, flying cars and falling wall panels.

Cthulhu can take more punishment. At 66% health, Ink Tide and Abyssal Vortex join the fight. At 33%, watch out for Wing Rush and Tsunami. After Tidal Crush, your mecha deals extra damage for 0.65 seconds.

### Improvements

- Each of the 11 returning summonable titans has new moves. Attacks are classed as light, medium or heavy. Heavy attacks wind up for at least 1.2 seconds. Watch the animation first. The move name appears on the boss bar once the attack becomes active.
- If there’s too little room to summon a titan, check the item tooltip for terrain tips. An open plain is a good choice for all four newcomers.
- The Field Support Trailer and Franken-Frame Rig are larger. All five mobile chassis and the Mecha Engineering Wrench have new models.

### Fixes

- Xingtian’s hands now stay on the axe handle during Two-Handed Splitter.
- Fixed missiles and some melee attacks passing through the upper bodies of giant mechas.
- Slime Tsunami now deals damage only once per target per wave.

### Balance

- Mecha PvP no longer caps total damage per second by default. A hit that costs you less than 1% of your maximum health won’t interrupt your move. Other mechas can stagger you at most once every 3 seconds. Players on foot keep their existing protection.
- Against mechas, Core Reflux gets the full bonus from the first hit absorbed. Each additional hit adds 70% of the previous hit’s bonus.

### Known limitations

Mecha PvP balance hasn’t been proven in live matches yet. Expect changes based on your feedback.

### Upgrading

Close the game and stop the server. Back up your world and settings, remove the old version, then install 0.3.1 on the server and every client.

Look for the new `[pvp]` section in `serverconfig/iamgiantandproud-server.toml` inside your world folder.

- `mechaPvPBurstCapEnabled = false`. Set this to `true` to restore the old damage cap and hit reactions.
- `mechaPvPInterruptFraction = 0.01`. With the old cap off, this sets the interruption threshold as a fraction of maximum health.
