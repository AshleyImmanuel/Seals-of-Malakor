# Seals of Malakor (1.21.1 NeoForge)

Conflict-free RPG modpack targeting **Minecraft `1.21.1` + `NeoForge`**.
Delivers **45+ dimensions** (including RLCraft's `The Lost Cities`, `AoA3`, `DivineRPG`, `Ad Astra`, `Twilight Forest`, `Aether` + `Deep Aether`, `Undergarden`, `Deeper and Darker`, `Eternal Starlight`, `Bumblezone`, `Tropicraft`, `Voidscape`), multi-phase bosses, dragons (griefing disabled), magic schools, combat overhaul, biomes, structures, and **all 2025/2026 vanilla features** via a single unified backport mod (`MineUpdate - Backport`).

*(Underground ecosystems: `Alex's Caves Continued` adds 6 giant Hollow-Earth-style cave worlds — including **Primordial Caves** with sunlit trees and dinosaurs — plus `YUNG's Cave Biomes`, `The Undergarden`, `Sulfur Caves`, and `Ice Caves`.)*

## Tradeoffs Already Fixed
- **Backport clashes fixed:** single unified `MineUpdate - Backport` instead of stacked overlapping backports.
- **Dragon griefing fixed:** `overrides/config/iceandfire-common.toml` sets `"Dragon Griefing" = 2` and pushes dragon roosts 800 blocks from spawn.
- **Structure crowding fixed:** `Sparse Structures` (`spreadFactor: 1.8`) + `Structure Layout Optimizer` keep dungeons cleanly spaced across `Terralith` + `Biomes O' Plenty`.
- **Lag & RAM load fixed:** `Sodium`, `Lithium`, `FerriteCore`, `ModernFix` (`dynamic_resources=true` saves 1–2 GB RAM), `AllTheLeaks`, `Entity Culling`, `MoreCulling`, `ImmediatelyFast`, `BadOptimizations`, `Dynamic FPS`, `Noisiumed`, `Clumps`, `AI Improvements`, and `Chunky`.
- **Renderer/combat/biome clashes prevented:** `verify-pack.ps1` rejects `OptiFine`, `Embeddium`, `Oculus`, `Epic Fight`, `Sinytra Connector`, and `Oh The Biomes We've Gone`.
- **Missing dependency crashes prevented:** `install-pack.ps1` recursively fetches every required Modrinth dependency and checks SHA-512 hashes.

## Step 1: Install NeoForge 1.21.1 in TLauncher
1. Open **TLauncher**.
2. In the version selector, choose **`NeoForge 1.21.1`** (latest stable build).
3. Click **Install / Enter the game** once on an empty profile so TLauncher creates `.minecraft\mods` and `.minecraft\config`, then close the game.
4. *(Tip: keep this pack separate from other worlds by backing up any old `.minecraft\mods` folder first.)*

## Step 2: Run the Automated Modrinth Installer
From `c:\Users\USER\Desktop\MY_MODPACK` in PowerShell:

Preview first (no downloads):
```powershell
.\install-pack.ps1 -TargetDir "$env:APPDATA\.minecraft" -DryRun
```

Download all Modrinth JARs + dependencies + starter configs:
```powershell
.\install-pack.ps1 -TargetDir "$env:APPDATA\.minecraft"
```

Add optional shaders (`Iris`) too:
```powershell
.\install-pack.ps1 -TargetDir "$env:APPDATA\.minecraft" -IncludeShaders
```

## Step 3: Add the 11 CurseForge-Only JARs
Follow [CURSEFORGE_CHECKLIST.md](CURSEFORGE_CHECKLIST.md) and drop those 11 `1.21.1 NeoForge` JARs into `%APPDATA%\.minecraft\mods`.

## Step 4: Verify Zero Clashes or Missing Dependencies
```powershell
.\verify-pack.ps1 -TargetDir "$env:APPDATA\.minecraft" -Strict
```
Wait for **`[PASS]`** before launching.

## Step 5: TLauncher Memory & JVM Settings
- **Low-RAM PC (8 GB total PC RAM):** allocate **`5632–6144 MB` (5.5–6 GB)** *(leaves ~2 GB for Windows; lower render/sim distance below)*.
- **Standard PC (16+ GB total PC RAM):** allocate **`8192–10240 MB` (8–10 GB)**.
- **Honest floor:** with 88 top-level mods (`AoA3` + `DivineRPG` + `Alex's Caves` + `IceAndFire`), 2–4 GB PCs will crash with `OutOfMemoryError` unless you drop `AoA3` and `DivineRPG`.
- **Low-RAM in-game Video Settings:** `Render Distance: 8`, `Simulation Distance: 6`, `Entity Distance: 75%`, `Graphics: Fast`, `Clouds: Fast/Off`, `Shaders: Off`.
- **TLauncher Settings -> Java arguments (low-RAM G1GC):**
```text
-XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1
```
*(Removed `-XX:+AlwaysPreTouch` so low-RAM PCs don't stall/spike immediately on launch.)*

## Step 6: First-Launch Smoke Test & Chunk Pre-Gen
1. Create a **Creative** test world first.
2. Check that **Sulfur Caves**, **Ice Caves**, **Pale Garden**, and **Happy Ghast** appear (via `/locate biome` or Creative spawn eggs).
3. Run `/dumpstructuresets` if you want to fine-tune any single structure's rarity in `config/sparsestructures.json5`.
4. Use **only `1.21.1` resource packs and shaders** (`26.4.1` packs are incompatible).
5. On your real survival world, pre-generate spawn chunks to eliminate exploration lag spikes:
```text
/chunky radius 2000
/chunky start
```

## 8-Act Story Campaign ("The Seven Seals")
Every dimension is mandatory — you cannot skip straight to endgame realms.
- Open the **FTB Quests** book in-game (keybind or top-left inventory button) to follow **Acts I–VIII**.
- **KubeJS** (`kubejs/server_scripts/story_gates.js`) hard-locks future dimensions until each Act's bosses and realms are conquered.
- Useful commands:
  - `/story guide` — receive/re-claim the **Mythic Realms Field Guide** (Patchouli tutorial book, auto-given on first spawn).
  - `/story status` — show open vs sealed Acts.
  - `/story next` — list remaining bosses and dimensions for your current Act.
  - `/story summon <key>` — summon any of the **15 custom bosses** inside its realm: `swarm`, `amber` (`Bumblezone`), `reef`, `tide` (`Tropicraft`), `hollow`, `void` (`Voidscape`), `ashen`, `sniper`, `ruin` (`Lost Cities`), `lunar` (`Moon`), `mars`, `venus`, `mercury`, `starforge` (`Glacio`), and **`malakor`** (`Throne of Seals`).
  - `/story final` — teleport into the **Final Boss dimension (`mythic_realms:throne_of_seals`)** after breaking Seal VII.
  - `/story unlock seal_1` .. `seal_7` — admin/op override if you ever need to bypass a gate.
  - `/story gate off` / `on` — toggle hard dimension gating for free-roam mode.
  - `/kubejs errors` — check script health after first launch.

## Power Creep Note
`Apotheosis` + `Simply Swords` + `Relics` + `Artifacts` + `Iron's Spells` can outscale early bosses.
After first launch, open `.minecraft\config\apotheosis\` if you want to lower world-tier loot rates or affix stats.

## Troubleshooting
- **Missing dependency crash:** run `.\verify-pack.ps1 -TargetDir "$env:APPDATA\.minecraft" -Strict`.
- **Worldgen lag:** pause exploration, wait for `/chunky` pre-gen to finish.
- **Ice and Fire config keys differ on a newer CE build:** open `.minecraft\config\iceandfire-common.toml` (or `.minecraft\config\iceandfire\`) after first launch and confirm `"Dragon Griefing" = 2`.
- **Need to remove a problematic mob port:** delete `alexsmobs*.jar` from `mods\`; `Naturalist`, `Born in Chaos`, and `Ice and Fire CE` continue working independently.
