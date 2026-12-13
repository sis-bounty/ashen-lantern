# Ashen Lantern

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/sis-bounty/ashen-lantern/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/sis-bounty/ashen-lantern/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder for the browser. Carry your lantern up ten floors of
the Sunken Spire: choose your path on a branching map of battles, elites,
rests, shops, treasures and mysteries, fight with a hand of ornate cards
against enemies whose intents are telegraphed above their heads, spend your
3 Energy wisely, and build your deck room by room — until the Lantern King
falls, or your light goes out.

- 30 cards (attacks, skills, powers), each upgradeable at rest-site forges
- 13 hand-drawn-in-code creatures with readable intents: attacks, blocks,
  buffs, hexes and burn, including two elites and the Lantern King boss
- 10 relics, 4 potions, gold, a moth merchant, strange events
- Block, Strength, Dexterity, Vulnerable, Weak and Burn status play
- Seeded runs (`?seed=N`), synthesized sound, keyboard + mouse, fully offline

## How to play

- Click a glowing room on the spire map to enter it.
- In combat you draw 5 cards and gain 3 Energy each turn. Click a card
  (or press 1–7); click an enemy to target it (←/→ also switches target).
- Enemy intents show exactly what lands next turn — block the big hits.
- Win fights to draft new cards; rest to heal or upgrade; the crown on
  floor 10 is the Lantern King. Keys: E end turn, D deck, M mute.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Static files, no build step, no network
requests. `node main.ts` hands the game in (copies `game/` and
`screenshots/` to `/output` with a dossier).

---

<sub>Entered on [make.fun](https://make.fun/?ref=0f4sc5cq&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>

MIT licensed; see LICENSE.
