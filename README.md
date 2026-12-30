# Seals of Malakor — Minecraft 1.21.1 NeoForge RPG Modpack

**Seals of Malakor** is an open-source, conflict-free **Minecraft `1.21.1` NeoForge** RPG modpack featuring **147+ unique mods**, **45+ dimensions**, **110+ bosses**, an **8-Act gated story campaign**, **cult & demon summoning magic**, a **custom Final Boss dimension**, **unified 2025/2026 vanilla backports (including Sulfur Caves & Deep Freeze)**, **low-RAM optimization**, and a **one-click TLauncher installer**.

## Quick Facts

| Property | Value |
| --- | --- |
| **Minecraft Version** | `1.21.1` (Java Edition) |
| **Mod Loader** | `NeoForge 21.1.269` (`FML 4.0.46`) |
| **Verified Mods** | `149 JARs` (`147` unique mod IDs; 0 duplicates, 0 clashes) |
| **Dimensions** | `45+` (vanilla + modded + custom `mythic_realms:throne_of_seals`) |
| **Bosses** | `~110–130+` named bosses (`15` custom) + unlimited `Champions` mini-bosses |
| **New Mobs & Animals** | `~500–650+` creatures across biomes and realms |
| **RAM Allocation** | `5.5–6 GB` (8 GB PC) · `8–10 GB` (16+ GB PC) |
| **Launcher Support** | TLauncher (isolated profile + TL skins) · Manual NeoForge `1.21.1` |
| **Multiplayer** | Supported (`Lootr`, `FTB Teams`, 64-block co-op boss credit, `Chunky`) |
| **License** | [MIT License](LICENSE) (pack scripts/configs; third-party mods keep their own licenses) |

## What Is Included

### Story, Custom Bosses & Final Boss Dimension
- **8-Act "Seven Seals" Campaign:** `FTB Quests` chapter book + `KubeJS` hard dimension gates (`overrides/kubejs/server_scripts/story_gates.js`). Every dimension and major boss is mandatory to break the next Seal.
- **15 Custom Bosses with Mythic Relics:** 14 Realm Guardians across `The Bumblezone`, `Tropicraft`, `Voidscape`, `The Lost Cities`, and all 5 `Ad Astra` planets, plus **3-phase Final Boss `Malakor, Architect of the Fracture`** inside the custom void dimension **`mythic_realms:throne_of_seals`**.
- **In-Game Tutorial Book:** Auto-delivered **Seals of Malakor Field Guide** (`Patchouli`) covering first 15 minutes, the story chronicle, portals, combat, cults, magic, commands, and lag fixes.
- **End Progression:** `End Remastered` (12 unique Eyes required to open The End) + `Boss Checklist` + `Gateways to Eternity` + guaranteed bonus boss loot rolls.

### Latest Minecraft Features (Unified Backport)
- **`MineUpdate - Backport`** *(single unified mod — no overlapping backport clashes)* adds **Sulfur Caves**, **Sulfur Cubes**, **Ice Caves (Deep Freeze)**, **Dappled Forest**, **Pale Garden**, **Creaking**, **Happy Ghast**, **Copper Age**, **Spring to Life**, and **Mounts of Mayhem** to `1.21.1`.

### 45+ Dimensions & Underground Ecosystems
- **Core Realms:** `The Twilight Forest`, `The Aether` + `Deep Aether`, `The Undergarden`, `Deeper and Darker` (*The Otherside* / Warden dimension), `Eternal Starlight`, `The Bumblezone`, `Tropicraft`, `Voidscape`, and `The Lost Cities` (*RLCraft*-style ruined skyscraper realm).
- **Space (5 Planets):** `Ad Astra` (*Moon, Mars, Venus, Mercury, Glacio* + orbit stations).
- **Mega RPG Realms:** `Advent of Ascension (AoA3)` (20+ dimensions) and `DivineRPG` (8+ dimensions).
- **Overhauls & Caves:** `BetterNether: New Dawn`, `BetterEnd: New Dawn`, `Terralith`, `Biomes O' Plenty`, `Alex's Caves Continued` (*Primordial Caves* with dinosaurs & sunlit trees + 5 other cave ecosystems), and `YUNG's Cave Biomes`.

### Cults, Demons, Magic & Dragons
- **Cults & Dark Arts:** `Goety`, `Goety Cataclysm`, `Cult of Azazel`, `Sons of Sins`, `Malum`, `EvilCraft`, `Forbidden and Arcanus`, `Occultism`, and `The Graveyard`.
- **Arcane & Spellcasting:** `Iron's Spells 'n Spellbooks` (`Cataclysm: Spellbooks` + `Spellbooks Of Twilight`), `Ars Nouveau`.
- **Dragons (Base-Safe):** `IceAndFire Community Edition` configured with **`"Dragon Griefing" = 2`** (no block destruction) and roost spawn distance `800` blocks from spawn.

### Weapons, Armor, Loot & Dungeons
- **Combat & Gear:** `Better Combat`, `Simply Swords`, `Simply More`, `Epic Knights`, `Artifacts`, `Relics`, `Curios API`, `Apotheosis`.
- **Structures (16 Mods):** `Dungeons and Taverns`, `When Dungeons Arise` + `Seven Seas`, `Towns and Towers`, `Structory`, `Explorify`, `Repurposed Structures`, and full `YUNG's Better` suite, cleanly spaced by `Sparse Structures` (`spreadFactor: 1.8`).
- **Mobs & Mini-Bosses:** `Alex's Mobs Continued`, `Naturalist`, `Born in Chaos`, and `Champions-Unofficial`.

### Performance, Low-RAM & OptiFine Replacement
- **Performance Stack:** `Sodium`, `Lithium`, `FerriteCore`, `ModernFix` (`dynamic_resources=true` saves 1–2 GB RAM), `AllTheLeaks`, `Entity Culling`, `MoreCulling`, `ImmediatelyFast`, `BadOptimizations`, `Dynamic FPS`, `Noisiumed`, `Clumps`, `AI Improvements`, `Structure Layout Optimizer`, and `Chunky`.
- **OptiFine Replacement (Crash-Free with Sodium):** `Iris Shaders`, `[EMF]`, `[ETF]`, `Just Zoom` (`C`), `RyoamicLights`, and `Fusion` connected textures.

## Quick Install

### Option 1: One-Click Installer for Friends (Recommended)
1. Download/clone this repository (`Code` → **Download ZIP**) and extract it.
2. **Close TLauncher** *(if you have never launched Minecraft `1.21.1` before, launch it once first, then close it)*.
3. Double-click **[setup-friend.bat](setup-friend.bat)** and wait for **`READY TO PLAY!`**.
   - Installs official `NeoForge 21.1.269`, creates isolated `versions\Seals of Malakor\`, downloads all 149 JARs, enables TL skins, applies safe `options.txt` (`renderDistance:8`, `simulationDistance:6`), auto-sets TLauncher RAM, and runs `verify-pack.ps1 -Strict`.
4. Open **TLauncher** and click **Enter the game** on **`Release Seals of Malakor`**.

### Option 2: Manual / PowerShell Installer
```powershell
.\install-pack.ps1 -TargetDir "$env:APPDATA\.minecraft\versions\Seals of Malakor" -IncludeShaders
```
Then add the 11 CurseForge/FTB JARs listed in [CURSEFORGE_CHECKLIST.md](CURSEFORGE_CHECKLIST.md) and run:
```powershell
.\verify-pack.ps1 -TargetDir "$env:APPDATA\.minecraft\versions\Seals of Malakor" -Strict
```

## Recommended RAM, Video Settings & JVM Flags
- **8 GB PC (low-RAM):** allocate `5632–6144 MB` (`5.5–6 GB`), `Render Distance: 8`, `Simulation Distance: 6`, `Entity Distance: 75%`, `Graphics: Fast`, shaders off.
- **16+ GB PC:** allocate `8192–10240 MB` (`8–10 GB`).
- **Pre-generate spawn chunks** on survival/servers to remove exploration lag:
  ```text
  /chunky radius 2000
  /chunky start
  ```
- **JVM flags (TLauncher Settings → Java arguments):**
  ```text
  -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1
  ```

## Story & Utility Commands
| Command | Purpose |
| --- | --- |
| `/story guide` | Receive or re-claim the **Seals of Malakor Field Guide** |
| `/story status` | Show all 7 Seals (`[OPEN]` vs `[SEALED]`) and Final Boss status |
| `/story next` | List exact remaining bosses and dimensions for your current Act |
| `/story summon <key>` | Summon custom bosses (`swarm`, `amber`, `reef`, `tide`, `hollow`, `void`, `ashen`, `sniper`, `ruin`, `lunar`, `mars`, `venus`, `mercury`, `starforge`, `malakor`) |
| `/story final` | Enter `mythic_realms:throne_of_seals` after breaking Seal VII |
| `/story unlock seal_1`..`seal_7` | Operator override to prevent softlocks |
| `/story gate on\|off` | Toggle hard dimension gating for free-roam mode |
| `/kubejs errors` | Verify script health after first launch |

## Multiplayer / Self-Hosted Server
- **Do not** copy client-only mods onto a dedicated server (`sodium`, `iris`, `entityculling`, `immediatelyfast`, `badoptimizations`, `dynamic-fps`, `moreculling`, `entity-model-features`, `entitytexturefeatures`, `just-zoom`, `ryoamiclights`, `fusion-connected-textures`, `xaeros-minimap`, `xaeros-world-map`).
- Keep `Lootr`, `FTB Teams`, `FTB Quests`, `KubeJS`, `Patchouli`, `Waystones`, `Corpse`, `Chunky`, and all server optimization mods.
- Recommended `server.properties`: `view-distance=8`, `simulation-distance=6`, `max-tick-time=120000`, and `online-mode=false` + `white-list=true` when playing via TLauncher over `Playit.gg`, `Tailscale`, or `Radmin VPN`.

## Frequently Asked Questions (FAQ)

### Does Seals of Malakor include Sulfur Caves and the latest Minecraft features?
Yes. It uses one unified backport mod (`MineUpdate - Backport`) for `1.21.1 NeoForge`, adding **Sulfur Caves**, **Sulfur Cubes**, **Ice Caves (Deep Freeze)**, **Dappled Forest**, **Pale Garden**, **Creaking**, **Happy Ghast**, **Copper Age**, **Spring to Life**, and **Mounts of Mayhem**.

### Does it include OptiFine?
No. OptiFine breaks `NeoForge 1.21.1` and crashes alongside `Sodium`. **Seals of Malakor** replaces every OptiFine feature with faster, clash-free alternatives: `Sodium`, `Iris Shaders`, `[EMF]`, `[ETF]`, `Just Zoom`, `RyoamicLights`, and `Fusion`.

### Can Ice and Fire dragons destroy my house?
No. `overrides/config/iceandfire-common.toml` sets `"Dragon Griefing" = 2` (block destruction disabled) and keeps dragon roosts at least `800` blocks from world spawn.

### How much RAM does Seals of Malakor need?
Minimum `5.5–6 GB` allocated on an `8 GB` PC (with `Render Distance: 8`). Recommended `8–10 GB` on a `16+ GB` PC. Do **not** raise Render Distance to `32` chunks on 16 GB PCs.

### Does Seals of Malakor work with TLauncher skins?
Yes. `setup-friend.ps1` enables `activateSkinCapeForUserVersion` and `skinVersion` inside `TLauncherAdditional.json`.

### Are third-party mod JARs included in this repository?
No. This repository only distributes original manifests, scripts, configs, quests, guide book entries, and custom dimension definitions. All third-party mods are downloaded directly from official Modrinth, CurseForge, and FTB Maven endpoints.

## Project Documentation & AI Index
- [llms.txt](llms.txt) — concise machine-readable overview for AI assistants and search agents
- [CURSEFORGE_CHECKLIST.md](CURSEFORGE_CHECKLIST.md) — 11 CurseForge/FTB mod reference links
- [GITHUB_METADATA.md](GITHUB_METADATA.md) — repository description and topics
- [CONTRIBUTING.md](CONTRIBUTING.md) — contribution rules and verification checklist
- [LICENSE](LICENSE) — MIT license
