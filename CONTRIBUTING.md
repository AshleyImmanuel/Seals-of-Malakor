# Contributing to Seals of Malakor

Thank you for helping improve **Seals of Malakor** (`1.21.1 NeoForge`).

## Rules
- **Never commit `.jar` files.** Only commit manifests, scripts, configs, quests, guide entries, and docs.
- **Keep it conflict-free.** Do not propose banned mods listed in `modpack-manifest.json` (`OptiFine`, `Embeddium`, `Oculus`, `Epic Fight`, `Sinytra Connector`, `Oh The Biomes We've Gone`, `Incendium`).
- **Keep native `1.21.1 NeoForge` only.**

## How to Add or Change a Mod
1. Edit `modpack-manifest.json` with the exact Modrinth slug (or CurseForge URL under `curseforgeManual`).
2. Run `.\install-pack.ps1 -TargetDir ".\dist\instance" -IncludeShaders` to test downloads and SHA-512 verification.
3. Run `.\verify-pack.ps1 -TargetDir ".\dist\instance" -Strict` and confirm `[PASS]`.
4. If you change quests, custom bosses, or commands, update:
   - `overrides/kubejs/server_scripts/story_gates.js`
   - `overrides/config/ftbquests/quests/`
   - `overrides/kubejs/assets/mythic_realms/patchouli_books/field_guide/`

## Pull Request Checklist
- `modpack-manifest.json` parses cleanly with no duplicate slugs.
- `install-pack.ps1`, `verify-pack.ps1`, and `setup-friend.ps1` have no PowerShell syntax errors.
- `overrides/kubejs/server_scripts/story_gates.js` passes `node --check`.
- Tested in-game with `/kubejs errors` and `/story status`.
