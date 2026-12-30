# CurseForge Manual Downloads (1.21.1 NeoForge)

These 11 JARs are hosted on CurseForge rather than Modrinth's public API.
Download **only** files tagged **Minecraft `1.21.1`** and **Loader `NeoForge`**, then place them in your `mods\` folder.

| Mod | Category | URL | Notes |
| --- | --- | --- | --- |
| **MineUpdate - Backport** | Backports | https://www.curseforge.com/minecraft/mc-mods/mineupdate-backport | Adds Sulfur Caves, Sulfur Cubes, Ice Caves (Deep Freeze), Dappled Forest, Pale Garden, Creaking, Happy Ghast, Copper Age, Spring to Life, and Mounts of Mayhem in one mod. |
| **The Twilight Forest** | Dimension | https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest | Progression-based dimension required by `Spellbooks Of Twilight`. |
| **IceAndFire Community Edition** | Bosses & Mobs | https://www.curseforge.com/minecraft/mc-mods/iceandfire-ce | Fire, Ice, and Lightning dragons. Block destruction is disabled by `overrides/config/iceandfire-common.toml` (`"Dragon Griefing" = 2`). |
| **Uranus** | Library | https://www.curseforge.com/minecraft/mc-mods/uranus | Required dependency for `IceAndFire Community Edition`. |
| **Jupiter** | Library | https://www.curseforge.com/minecraft/mc-mods/jupiter | Required config framework for `IceAndFire Community Edition`. |
| **Advent of Ascension (AoA3)** | Dimensions (20+) | https://www.curseforge.com/minecraft/mc-mods/advent-of-ascension-nevermine | Adds 20+ dimensions, bosses, skills, and gear. Uses `GeckoLib` (auto-installed from Modrinth). |
| **DivineRPG (Official)** | Dimensions (8+) | https://www.curseforge.com/minecraft/mc-mods/official-divinerpg | Adds Eden, Wildwood, Apalachia, Skythern, Mortum, Iceika, Vethea, bosses, and gear. No extra required library deps. |
| **FTB Quests (NeoForge)** | Story | https://www.curseforge.com/minecraft/mc-mods/ftb-quests-neoforge | Loads the 8-Act "Seven Seals" campaign from `overrides/config/ftbquests/quests/`. |
| **FTB Library (NeoForge)** | Library | https://www.curseforge.com/minecraft/mc-mods/ftb-library-neoforge | Required dependency for `FTB Quests` and `FTB Teams`. |
| **FTB Teams (NeoForge)** | Library | https://www.curseforge.com/minecraft/mc-mods/ftb-teams-neoforge | Required dependency for `FTB Quests` team progression. |
| **AllTheLeaks** | Performance | https://www.curseforge.com/minecraft/mc-mods/alltheleaks | Fixes `1.21.1 NeoForge` memory leaks so RAM stays flat over long sessions. |

## Quick Rules
- Do **not** download `Fabric` or `Forge` builds — select **NeoForge** + **`1.21.1`**.
- Do **not** install separate Pale Garden / Sulfur Caves / Deep Freeze backports alongside `MineUpdate - Backport`.
- After dropping all 11 JARs into your `mods\` folder, run:

```powershell
.\verify-pack.ps1 -TargetDir "$env:APPDATA\.minecraft" -Strict
```
