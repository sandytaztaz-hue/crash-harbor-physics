# Crash Harbor

[![make.fun · best-physics-sandbox-game-20261129-0300](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/sandytaztaz-hue/crash-harbor-physics/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/sandytaztaz-hue/crash-harbor-physics/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)

Crash Harbor — "The Tide-Breaker Salvage Crew". A harbor salvage crew demolishes
derelict ships, wrecks piers and salvages cargo across five harbor venues. Build
physics contraptions from 14 priced parts, run the verlet simulation, and score
the wreck with SALVAGE-SCORE: wrecked %, airtime, chain-reaction combos and rescued
cargo. TIDE-SIGHT colours every joint green, amber or red by strain so you see what
will snap before it snaps. Eight scored challenges, a shop with six upgrades,
storms, quakes and festival nights, and a named crew — Bram "Breaker" Kade, Lila Rig,
Old Tug and the hidden critic Inspector Nara — who react to everything you do.

## Run it

Serve the `game/` directory on localhost and open `index.html`:

```sh
cd game
python3 -m http.server 8123
# open http://127.0.0.1:8123/index.html
```

No build step, no network requests, no external files. All art is drawn with
canvas vector shapes; all sound is synthesized with WebAudio.

## Controls

Click a part in the bottom toolbar, then click the yard to place it. Space runs or
pauses the simulation. T toggles Tide-Sight. P pauses, M mutes, H help, S shop,
L crew log, R clears the yard. Click TNT to light its fuse.

## Screenshots

`?shot=cover`, `?shot=collapse`, `?shot=build`, `?shot=results` (with `&seed=20261129`)
render deterministic mid-action frames for the four competition screenshots.
