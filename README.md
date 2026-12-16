# Twinlight — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/shenquan88/twinlight-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/shenquan88/twinlight-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

**A hand-drawn spot-the-difference stroll through four little worlds.** Two pictures sit side by side, almost identical. Somewhere between them hide 5 to 8 tiny differences — a missing cat, a flag that changed colour, a stripe that vanished from a lighthouse. Find them all before the clock runs out.

Built for the make.fun bounty [*Make the best spot the difference game*](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400). The whole game is plain static files: HTML, CSS and ES modules, with every picture painted procedurally on a 2D canvas. No libraries, no image files, no fonts, no network requests — it opens from disk and plays offline.

![Twinlight cover — Lantern Harbor, mid-play](screenshots/1-cover.jpg)

## Play

```bash
node serve.ts            # serves game/ on http://localhost:8080
```

Open <http://localhost:8080> in a desktop browser. Any static file server pointed at `game/` works just as well.

### How to play

- **Spot a difference** in either picture and **click or tap it**. A yellow ring with a green check marks it on both panels.
- **Wrong click:** −10 points and −5 seconds. The panel gives a red ripple so you know it registered.
- **Hint** (`H` or the Hint button): a pulsing viewfinder ring shrinks onto one unfound difference in picture A. Costs 5 seconds and halves that find's points. Three hints per chapter.
- **Timer:** each chapter has its own countdown; the bar turns red under 10 seconds.
- **Finish** a chapter by finding every difference to bank a time bonus and up to three stars (three stars need 35% of the clock left, no hints and at most two wrong clicks).
- **Keys:** `Enter` / `Space` confirm · `H` hint · `P` or `Esc` pause · `R` restart chapter · `M` mute.

### The four chapters

| # | Chapter | Setting | Differences | Clock | Difficulty |
|---|---------|---------|-------------|-------|------------|
| 1 | Sunrise Bakery | Meadow Lane, 7:05 AM | 5 | 1:30 | Gentle |
| 2 | Lantern Harbor | Quay No. 3, 7:40 PM | 6 | 1:25 | Easy |
| 3 | Skywhistle Fair | Kite Hill, 3:20 PM | 7 | 1:20 | Tricky |
| 4 | Coral Parade | Rainbow Reef, 11:15 AM | 8 | 1:15 | Expert |

Twenty-six differences in all. Each chapter mixes difference kinds — something missing, a colour swapped, a count changed, a shape flipped — and each one is hidden inside an object worth looking at rather than floating in empty space.

| Hint ring in Sunrise Bakery | Low-time rush in Coral Parade |
|---|---|
| ![Hint in the bakery](screenshots/2-hint-bakery.jpg) | ![Coral Parade with the clock in the red](screenshots/3-coral-rush.jpg) |

![Final results card](screenshots/4-finale.jpg)

## Hand in (make.fun program/v1)

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored `buildDossier`. It uses the Node 22 standard library only and is deterministic: two runs write identical bytes.

## Repository layout

```
game/                    the playable game, served as the site root
  index.html             page shell: header, HUD strip, two canvases, overlay root
  styles.css             dark ink-blue stage, cream type, amber and mint accents
  src/
    main.js              boot, pointer + keyboard input, frame loop, overlay sync
    game.js              rules: chapters, countdown, hit judging, hints, scoring, stars
    renderer.js          scene layers, found markers, hint ring, ripples, bursts, HUD sync
    overlay.js           title, intro, pause, chapter clear, time-up and finale cards
    screenshots.js       staged mid-play states for ?shot=cover|bakery|hard|finale
    audio.js             tiny Web Audio synth for finds, misses, hints and fanfares
    config.js            scoring, timer and marker constants
    random.js            seeded PRNG so star fields and pebbles never move
    art/primitives.js    canvas helpers: rounded shapes, gradients, clouds, birds, flowers
    scenes/
      index.js           chapter registry
      bakery.js          Chapter 1 — Sunrise Bakery
      harbor.js          Chapter 2 — Lantern Harbor
      skywhistle.js      Chapter 3 — Skywhistle Fair
      reef.js            Chapter 4 — Coral Parade
screenshots/             four 1280x720 JPEG renders of the game itself
main.ts                  hand-in program: copies game/ and screenshots/, writes dossier.json
vendor/makefun-game.ts   make.fun's dossier builder, copied unchanged from the kit
serve.ts                 tiny static server for local play
shots.json               how each screenshot was staged
```

## Design notes

- **Screenshots are renders, not mock-ups.** Each `?shot=` preset only fills the game state with a real mid-play position (chapter, found set, clock, score); the normal renderer paints it, so every image is the game's own output.
- **Art is code.** Every scene is a `draw(ctx, changed)` function: the left panel passes an empty set, the right panel passes every difference id. Differences are conditionals inside the same painter, so the two panels can never drift apart.
- **No network, no storage of secrets.** `localStorage` holds only the personal best score and the mute preference. Nothing else leaves the page.

## License

MIT — see [LICENSE](LICENSE). Art, names, sounds and code are original to this project.
