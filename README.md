# lentera-kunci-01

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/dikafebrianyanto-a11y/lentera-kunci-01/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/dikafebrianyanto-a11y/lentera-kunci-01/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**Lentera Kunci** — a six-room escape-room campaign. You wake locked inside a
strange house; every room's door has three locks, and your lantern is the
timer. Search the room's furniture to find the tool each door mechanism
needs, read the dotted-symbol clue to crack the 4-digit keypad code, and
press the colored levers in the order the room shows you — all before the
lantern dies.

Between rooms, spend the coins you found in the Lantern Keeper's shop:
cheaper hints, a bigger hourglass (+30s per room), a coin magnet, a room
map that marks searchable objects, warm tea that pauses the timer while you
work a lock, and spare keys that skip the item lock. Every escape earns a
grade from S to E and up to 3 stars per room (18 total); clear the final
bell tower for the campaign grade and win screen. A 100-second Rush mode
drops you into a random unlocked room. Progress saves in the browser.

Rooms: Perpustakaan Senja (library), Dapur Kereta Malam (night-train
kitchen), Observatorium Bukit (observatory), Bengkel Jam Tua (clock
workshop), Rumah Kaca Hujan (rainy greenhouse), and Menara Lonceng Terakhir
(the final bell tower) — each with its own illustrated scene, hidden
objects, code symbols, and lever sequence. Wrong codes cost 10 seconds,
wrong levers 5. Fully playable by mouse or touch, phone-width friendly,
with sound effects and a hint system.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

The game is plain static files under `game/` (`index.html` plus ES modules
in `game/src/`), no library and no network requests. `main.ts` is the
make.fun entrypoint: it copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` with the vendored make.fun library.
Screenshot scenes: `?shot=cover`, `?shot=room`, `?shot=shop`, `?shot=win`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) for the “Make the best escape room game” bounty.</sub>
