# Seals of Malakor — Low-Heat Local Server Guide (5-10 Players)

Hosting with a **separate headless server** keeps frame rates smooth and heat low compared to Open-to-LAN.

## Setup (one-time)
1. Create a folder `C:\MalakorServer` and copy these files into it:
   - `server/server.properties`
   - `server/start-server.bat`
2. Run the official **NeoForge `21.1.269` installer**, choose **Install server**, and point it to `C:\MalakorServer`.
3. Copy these folders from your `Seals of Malakor` client instance into `C:\MalakorServer`:
   - `mods\` (remove client-only mods if any warn on dedicated startup: `sodium`, `iris`, `entity_model_features`, `entity_texture_features`, `justzoom`, `RyoamicLights`, `ObsidianUI`, `dynamic-fps`, `moreculling`, `ImmediatelyFast`, `BadOptimizations`, `entityculling`, `fusion`)
   - `config\`
   - `kubejs\`
   - `patchouli_books\`
4. Run `start-server.bat`. Type `stop` once `server.properties` loads and EULA generates; set `eula=true` in `eula.txt`, then run `start-server.bat` again.

## Pre-Generate Chunks (BIGGEST Lag & Heat Fix)
Before your 5-10 friends explore, run in the server console once:
```
chunky radius 1500
chunky start
```
Wait for completion. Exploring pre-generated chunks cuts CPU spikes and heat dramatically.

## Recommended Tuning
- `RAM=6G` in `start-server.bat` (4G if hosting on an 8 GB PC; 8G on 16 GB+ PC).
- `view-distance=6` and `simulation-distance=4` are pre-set in `server.properties`.
- Keep client FPS capped at `60` (already set in `overrides/options.txt`) and shaders **OFF** while hosting.
- Use **Playit.gg** or **ZeroTier / Tailscale** if friends join over the internet without port forwarding.
- Note: `online-mode=false` is set only for trusted TLauncher friends. Keep your server private or enable `white-list=true`.
