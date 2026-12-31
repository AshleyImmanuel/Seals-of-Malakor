@echo off
title Seals of Malakor - Low-Heat Dedicated Server (NeoForge 1.21.1)
REM Default 6G RAM works cleanly for 5-10 players with view-distance=6 / simulation-distance=4.
REM Lower to 4G if your PC only has 8G total RAM, or raise to 8G on a 16G+ PC.
set RAM=6G

echo Starting Seals of Malakor Server with %RAM% RAM (Aikar G1GC flags)...
echo Tip: Pre-generate once inside the console with:
echo   chunky radius 1500
echo   chunky start
echo.

REM Replace the @libraries arg path with your installed NeoForge 21.1.269 unix_args/win_args.txt if different.
if exist "libraries\net\neoforged\neoforge\21.1.269\win_args.txt" (
    java -Xms%RAM% -Xmx%RAM% ^
      -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 ^
      -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch ^
      -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M ^
      -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 ^
      -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 ^
      -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 ^
      -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1 ^
      -Dusing.aikars.flags=https://mcflags.emc.gs -Daikars.new.flags=true ^
      @libraries\net\neoforged\neoforge\21.1.269\win_args.txt nogui
) else (
    echo [ERROR] NeoForge 21.1.269 server files not found in this folder.
    echo Run the official NeoForge 21.1.269 installer ("Install Server") here first.
    echo See server\README_SERVER.md for step-by-step instructions.
)
pause
