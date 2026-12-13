// Ashen Lantern — a roguelike deckbuilder up the Sunken Spire.
// Climb a branching map of rooms, fight with a hand of cards against enemies whose
// intents are telegraphed, spend energy, and build your deck until the Lantern King
// falls or your lantern goes out. Mouse and keyboard; ?seed=N fixes the run,
// ?shot=combat|map|boss|reward stages a real mid-run frame for screenshots.

import { CARDS, STARTER_DECK, ENEMIES, ENCOUNTERS, RELICS, POTIONS, EVENTS, NODE_META } from './data.js';
import { heroArt, enemyArt, cardArt, icon, sceneBg } from './art.js';
import { sfx, setMuted, isMuted } from './audio.js';

const params = new URLSearchParams(location.search);
let seed = Number(params.get('seed')) || (Date.now() % 100000);
function rng() { // mulberry32, seeded so a run (and a screenshot) is reproducible
  seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const ri = (n) => Math.floor(rng() * n);
const pick = (arr) => arr[ri(arr.length)];
const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = ri(i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const S = {
  screen: 'title', overlay: null, log: '', toast: '',
  hp: 80, maxHp: 80, gold: 99, deck: [], relics: [], potions: [null, null],
  map: [], pos: { row: -1, idx: 0 }, floor: 0, nodeType: null,
  combat: null, reward: null, shop: null, event: null, treasure: null,
  stats: { kills: 0, cards: 0, turns: 0, rooms: 0 },
  runSeed: seed,
};

function cardDef(card) {
  const base = CARDS[card.id];
  return card.up ? { ...base, ...base.up, name: `${base.name}+` } : base;
}
function hasRelic(id) { return S.relics.includes(id); }
function gainRelic(id) {
  if (!id || hasRelic(id)) return;
  S.relics.push(id);
  if (id === 'heart') { S.maxHp += 12; S.hp = Math.min(S.maxHp, S.hp + 12); }
  toast(`Relic gained: ${RELICS[id].name}`);
}
function randomRelic() {
  const left = Object.keys(RELICS).filter((id) => !hasRelic(id));
  return left.length ? pick(left) : null;
}
function randomCardId(minRarity = 0) {
  const pool = Object.entries(CARDS).filter(([, c]) => c.rarity !== 'starter');
  const roll = rng();
  const want = roll < 0.08 + minRarity ? 'rare' : roll < 0.38 + minRarity ? 'uncommon' : 'common';
  const ofRarity = pool.filter(([, c]) => c.rarity === want);
  return pick(ofRarity.length ? ofRarity : pool)[0];
}

// ---------------- map ----------------
function genMap() {
  const rows = [];
  const typeFor = (row) => {
    if (row === 0) return 'battle';
    if (row === 8) return pick(['rest', 'rest', 'shop']);
    if (row === 4 && rng() < 0.7) return 'treasure';
    const r = rng();
    if (row >= 3 && r < 0.16) return 'elite';
    if (r < 0.30) return 'event';
    if (r < 0.42) return 'rest';
    if (r < 0.52) return 'shop';
    return 'battle';
  };
  for (let row = 0; row < 9; row++) {
    const count = row === 0 ? 3 : 2 + ri(2);
    rows.push(Array.from({ length: count }, (_, idx) => ({
      type: typeFor(row), x: count === 1 ? 0.5 : idx / (count - 1), next: [], done: false,
    })));
  }
  rows.push([{ type: 'boss', x: 0.5, next: [], done: false }]);
  for (let row = 0; row < rows.length - 1; row++) {
    for (const node of rows[row]) {
      const sorted = rows[row + 1].map((n, i) => [Math.abs(n.x - node.x), i]).sort((a, b) => a[0] - b[0]);
      node.next = [sorted[0][1]];
      if (sorted[1] && rng() < 0.55) node.next.push(sorted[1][1]);
    }
    rows[row + 1].forEach((n, i) => {
      if (!rows[row].some((p) => p.next.includes(i))) {
        const nearest = rows[row].map((p, pi) => [Math.abs(p.x - n.x), pi]).sort((a, b) => a[0] - b[0])[0][1];
        rows[row][nearest].next.push(i);
      }
    });
  }
  return rows;
}
function reachable() {
  if (S.pos.row < 0) return S.map[0].map((_, i) => i);
  return S.map[S.pos.row][S.pos.idx].next;
}

function newRun() {
  S.hp = 80; S.maxHp = 80; S.gold = 99;
  S.deck = STARTER_DECK.map((id) => ({ id, up: false }));
  S.relics = []; S.potions = ['heal', null];
  S.map = genMap(); S.pos = { row: -1, idx: 0 }; S.floor = 0;
  S.combat = null; S.stats = { kills: 0, cards: 0, turns: 0, rooms: 0 };
  S.runSeed = seed;
  S.screen = 'map';
  S.log = 'The spire door sighs open. Choose your first room, keeper.';
}

function enterNode(row, idx) {
  const node = S.map[row][idx];
  node.done = true;
  S.pos = { row, idx }; S.floor = row + 1; S.nodeType = node.type; S.stats.rooms++;
  sfx.click();
  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') startCombat(node.type);
  else if (node.type === 'rest') { S.screen = 'rest'; S.log = 'A quiet landing. The lantern rests, and so may you.'; }
  else if (node.type === 'shop') openShop();
  else if (node.type === 'treasure') {
    S.treasure = { relic: randomRelic(), gold: 40 + ri(41) };
    S.screen = 'treasure'; S.log = 'A gilded chest, still warm from the tide.';
  } else if (node.type === 'event') {
    S.event = { ...pick(EVENTS), result: null };
    S.screen = 'event'; S.log = S.event.title;
  }
  render();
}

// ---------------- combat ----------------
function spawnEnemy(kind) {
  const def = ENEMIES[kind];
  const scale = def.boss || def.elite ? 1 : 1 + Math.max(0, S.floor - 2) * 0.03;
  const hp = Math.round(def.hp * scale * (0.94 + rng() * 0.12));
  return { kind, name: def.name, hp, maxHp: hp, block: 0, str: 0, vuln: 0, weak: 0, burn: 0,
    moveIdx: ri(def.moves.length), elite: !!def.elite, boss: !!def.boss, dead: false, hitFlash: false };
}
function intentOf(e) { return ENEMIES[e.kind].moves[e.moveIdx % ENEMIES[e.kind].moves.length]; }
function intentText(e) {
  const m = intentOf(e);
  const dmg = Math.max(0, Math.floor((m.dmg + e.str) * (e.weak > 0 ? 0.75 : 1)));
  if (m.kind === 'attack') return { icon: 'sword', cls: 'atk', main: `${dmg}`, sub: m.label };
  if (m.kind === 'attack2') return { icon: 'swords', cls: 'atk', main: `${dmg}×2`, sub: m.label };
  if (m.kind === 'defend') return { icon: 'shield', cls: '', main: `${m.n}`, sub: m.label };
  if (m.kind === 'buff') return { icon: 'buff', cls: '', main: `+${m.n} STR`, sub: m.label };
  if (m.kind === 'debuff') return { icon: 'debuff', cls: '', main: 'HEX', sub: m.label };
  return { icon: 'flame', cls: 'atk', main: `${m.n} BURN`, sub: m.label };
}

function startCombat(kind) {
  const table = kind === 'boss' ? ENCOUNTERS.boss : kind === 'elite' ? ENCOUNTERS.elite
    : S.floor <= 3 ? ENCOUNTERS.early : S.floor <= 6 ? ENCOUNTERS.mid : ENCOUNTERS.late;
  const enemies = pick(table).map(spawnEnemy);
  S.combat = {
    kind, enemies, turn: 0, energy: 3, maxEnergy: 3, block: 0,
    str: hasRelic('lens') ? 1 : 0, dex: hasRelic('boots') ? 1 : 0, weak: 0, burn: 0,
    drawPile: shuffle(S.deck.map((c) => ({ ...c }))), hand: [], discard: [], exhausted: [],
    selected: -1, target: 0, busy: false, over: false,
  };
  if (hasRelic('anchor')) S.combat.block += 8;
  if (hasRelic('bell')) enemies.forEach((e) => { e.burn += 2; });
  S.screen = 'combat';
  S.log = kind === 'boss' ? 'The Lantern King rises from his throne of coals.'
    : kind === 'elite' ? `An elite bars the stair: ${enemies[0].name}!`
    : `${enemies.map((e) => e.name).join(' and ')} ${enemies.length > 1 ? 'circle' : 'circles'} your lantern light.`;
  startPlayerTurn(true);
}

function drawCards(n) {
  const c = S.combat;
  for (let i = 0; i < n; i++) {
    if (!c.drawPile.length) {
      if (!c.discard.length) return;
      c.drawPile = shuffle(c.discard); c.discard = [];
    }
    if (c.hand.length < 10) c.hand.push(c.drawPile.pop());
  }
}
function startPlayerTurn(first = false) {
  const c = S.combat;
  c.turn++; S.stats.turns++;
  if (c.burn > 0) { hurtPlayer(c.burn, true); c.burn = Math.max(0, c.burn - 1); if (S.hp <= 0) return; }
  c.block = first ? c.block : 0;
  c.energy = c.maxEnergy + (first && hasRelic('kettle') ? 1 : 0);
  c.selected = -1;
  drawCards(5 + (first && hasRelic('quill') ? 1 : 0));
  if (!first) sfx.turn();
}

function aliveEnemies() { return S.combat.enemies.filter((e) => !e.dead); }
function damageEnemy(e, raw, pierce = false) {
  if (e.dead) return 0;
  let dmg = raw;
  if (e.vuln > 0) dmg = Math.floor(dmg * 1.5);
  let dealt = dmg;
  if (!pierce && e.block > 0) { const absorbed = Math.min(e.block, dmg); e.block -= absorbed; dealt = dmg - absorbed; }
  e.hp -= dealt; e.hitFlash = true;
  floater(`enemy-${S.combat.enemies.indexOf(e)}`, dealt > 0 ? `-${dealt}` : 'BLOCKED', dealt > 0 ? '' : 'info');
  if (e.hp <= 0 && !e.dead) { e.dead = true; e.hp = 0; S.stats.kills++; sfx.death(); }
  return dealt;
}
function hurtPlayer(raw, ignoreBlock = false) {
  const c = S.combat;
  let dmg = raw;
  if (c && !ignoreBlock && c.block > 0) { const absorbed = Math.min(c.block, dmg); c.block -= absorbed; dmg -= absorbed; }
  S.hp -= dmg;
  floater('hero', dmg > 0 ? `-${dmg}` : 'BLOCKED', dmg > 0 ? '' : 'info');
  if (dmg > 0) sfx.hurt();
  if (S.hp <= 0) { S.hp = 0; S.screen = 'death'; sfx.lose(); }
  return dmg;
}

function playCard(handIdx) {
  const c = S.combat;
  if (!c || c.busy || c.over) return;
  const card = c.hand[handIdx];
  if (!card) return;
  const def = cardDef(card);
  if (def.cost > c.energy) { toast(`Not enough Energy — ${def.name} costs ${def.cost}`); return; }
  const needsTarget = (def.dmg || def.burn || def.vuln || def.weak) && !def.all && !def.burnAll;
  if (needsTarget && aliveEnemies().length > 1 && c.selected !== handIdx) {
    c.selected = handIdx;
    S.log = `${def.name}: choose a target.`;
    sfx.click(); render(); return;
  }
  c.energy -= def.cost;
  c.hand.splice(handIdx, 1);
  c.selected = -1;
  S.stats.cards++;
  sfx.card();
  const target = c.enemies[c.target]?.dead ? aliveEnemies()[0] : c.enemies[c.target];
  const targets = def.all || def.burnAll ? aliveEnemies() : target ? [target] : [];
  if (def.block) { c.block += def.block + c.dex; sfx.block(); floater('hero', `+${def.block + c.dex} Block`, 'info'); }
  if (def.str) { c.str += def.str; sfx.power(); floater('hero', `+${def.str} Strength`, 'good'); }
  if (def.dex) { c.dex += def.dex; sfx.power(); floater('hero', `+${def.dex} Dexterity`, 'good'); }
  if (def.energy) { c.energy += def.energy; floater('hero', `+${def.energy} Energy`, 'good'); }
  if (def.heal) { S.hp = Math.min(S.maxHp, S.hp + def.heal); sfx.heal(); floater('hero', `+${def.heal} HP`, 'good'); }
  if (def.dmg) {
    const per = Math.max(0, Math.floor((def.dmg + c.str) * (c.weak > 0 ? 0.75 : 1)));
    for (const e of targets) for (let h = 0; h < (def.hits || 1); h++) damageEnemy(e, per, def.pierce);
    sfx.hit();
  }
  for (const e of targets) {
    if (def.burn) { e.burn += def.burn; floater(`enemy-${c.enemies.indexOf(e)}`, `${def.burn} Burn`, 'info'); }
    if (def.vuln) e.vuln += def.vuln;
    if (def.weak) e.weak += def.weak;
  }
  if (def.burnAll) { aliveEnemies().forEach((e) => { e.burn += def.burnAll; }); sfx.burn(); }
  if (def.draw) drawCards(def.draw);
  if (def.type === 'Power' || def.exhaust) c.exhausted.push(card); else c.discard.push(card);
  S.log = `You play ${def.name}.`;
  render();
  checkCombatEnd();
}

function checkCombatEnd() {
  const c = S.combat;
  if (!c || c.over || aliveEnemies().length) return;
  c.over = true;
  setTimeout(() => {
    S.hp = Math.min(S.maxHp, S.hp + 3 + (hasRelic('chalice') ? 6 : 0)); // lantern warmth after a won fight
    if (c.kind === 'boss') { S.screen = 'victory'; sfx.win(); render(); return; }
    let gold = c.kind === 'elite' ? 55 + ri(36) : 18 + ri(22) + S.floor * 2;
    if (hasRelic('purse')) gold = Math.round(gold * 1.4);
    S.gold += gold; sfx.coin();
    const choices = [...new Set([randomCardId(c.kind === 'elite' ? 0.25 : 0),
      randomCardId(c.kind === 'elite' ? 0.25 : 0), randomCardId(c.kind === 'elite' ? 0.25 : 0)])];
    S.reward = { gold, choices, relic: c.kind === 'elite' ? randomRelic() : null,
      potion: rng() < 0.35 ? pick(Object.keys(POTIONS)) : null, picked: false };
    S.screen = 'reward';
    S.log = 'The room exhales. Spoils glitter in the lantern light.';
    render();
  }, 650);
}

function endTurn() {
  const c = S.combat;
  if (!c || c.busy || c.over) return;
  c.busy = true; c.selected = -1;
  c.discard.push(...c.hand); c.hand = [];
  if (c.weak > 0) c.weak--;
  S.log = 'The spire moves…';
  render();
  const queue = aliveEnemies();
  let i = 0;
  const step = () => {
    if (S.screen !== 'combat') return;
    if (i >= queue.length) {
      aliveEnemies().forEach((e) => { if (e.vuln > 0) e.vuln--; if (e.weak > 0) e.weak--; e.block = 0; });
      c.busy = false;
      startPlayerTurn();
      if (S.screen === 'combat') { S.log = `Turn ${c.turn}. Your move, keeper.`; render(); }
      return;
    }
    const e = queue[i++];
    if (e.dead) { step(); return; }
    if (e.burn > 0) {
      e.hp -= e.burn; e.hitFlash = true;
      floater(`enemy-${c.enemies.indexOf(e)}`, `-${e.burn} Burn`, '');
      e.burn = Math.max(0, e.burn - 1); sfx.burn(); render();
      if (e.hp <= 0) { e.dead = true; e.hp = 0; S.stats.kills++; render(); checkCombatEnd(); setTimeout(step, 420); return; }
    }
    const m = intentOf(e);
    e.moveIdx++;
    const dmg = Math.max(0, Math.floor((m.dmg + e.str) * (e.weak > 0 ? 0.75 : 1)));
    if (m.kind === 'attack' || m.kind === 'attack2') {
      const hits = m.kind === 'attack2' ? 2 : 1;
      for (let h = 0; h < hits; h++) hurtPlayer(dmg);
      if (hasRelic('thorn') && !e.dead) damageEnemy(e, 3, true);
      S.log = `${e.name} uses ${m.label}!`;
    } else if (m.kind === 'defend') { e.block += m.n; S.log = `${e.name} braces — ${m.label}.`; sfx.block(); }
    else if (m.kind === 'buff') { e.str += m.n; S.log = `${e.name} grows stronger — ${m.label}.`; sfx.power(); }
    else if (m.kind === 'debuff') { c.weak += 2; S.log = `${e.name} hexes you — ${m.label}. You are Weak.`; sfx.burn(); }
    else if (m.kind === 'burn') { c.burn += m.n; S.log = `${e.name}: ${m.label}. You catch ${m.n} Burn.`; sfx.burn(); }
    render();
    if (S.hp <= 0) return;
    checkCombatEnd();
    setTimeout(step, 720);
  };
  setTimeout(step, 480);
}

function usePotion(idx) {
  const id = S.potions[idx];
  if (!id || S.screen !== 'combat' || S.combat.busy) return;
  S.potions[idx] = null;
  const c = S.combat;
  if (id === 'heal') { S.hp = Math.min(S.maxHp, S.hp + 18); sfx.heal(); floater('hero', '+18 HP', 'good'); }
  if (id === 'energy') { c.energy += 2; sfx.power(); floater('hero', '+2 Energy', 'good'); }
  if (id === 'stone') { c.block += 16; sfx.block(); floater('hero', '+16 Block', 'info'); }
  if (id === 'bomb') { aliveEnemies().forEach((e) => damageEnemy(e, 18)); sfx.burn(); }
  S.log = `You drink the ${POTIONS[id].name}.`;
  render(); checkCombatEnd();
}

// ---------------- rooms ----------------
function openShop() {
  S.shop = {
    cards: [randomCardId(), randomCardId(0.15), randomCardId(0.3)].map((id) => ({
      id, price: CARDS[id].rarity === 'rare' ? 145 : CARDS[id].rarity === 'uncommon' ? 95 : 55, sold: false })),
    relic: randomRelic(), potion: pick(Object.keys(POTIONS)), removed: false,
  };
  S.screen = 'shop';
  S.log = 'A moth merchant polishes her wares. "Gold for glory, keeper?"';
}
function applyEvent(choice) {
  const ev = S.event;
  let result = 'You walk on, lantern high.';
  if (choice.gold && S.gold + choice.gold < 0) { toast('Not enough gold'); return; }
  if (choice.gold) { S.gold += choice.gold; result = choice.gold > 0 ? `You gain ${choice.gold} gold.` : `You pay ${-choice.gold} gold.`; sfx.coin(); }
  if (choice.heal) { S.hp = Math.min(S.maxHp, S.hp + choice.heal); result += ` Healed ${choice.heal} HP.`; sfx.heal(); }
  if (choice.hp) { S.hp = Math.max(1, S.hp + choice.hp); result += ` It costs you ${-choice.hp} HP.`; }
  if (choice.relic) { const r = randomRelic(); if (r) { gainRelic(r); result += ` The ${RELICS[r].name} is yours.`; } }
  if (choice.potion) {
    const slot = S.potions.indexOf(null);
    if (slot >= 0) { S.potions[slot] = pick(Object.keys(POTIONS)); result += ' A potion joins your belt.'; }
    else result += ' Your belt is full.';
  }
  if (choice.upgradeRandom) {
    const plain = S.deck.filter((c) => !c.up);
    if (plain.length) { const c = pick(plain); c.up = true; result = `The ghost-smiths temper your ${CARDS[c.id].name} into ${CARDS[c.id].name}+.`; sfx.power(); }
    else result = 'Every card already gleams. The smiths bow.';
  }
  if (choice.rareCard) {
    const rares = Object.keys(CARDS).filter((id) => CARDS[id].rarity === 'rare');
    const id = pick(rares); S.deck.push({ id, up: false });
    result = `The warm book teaches you ${CARDS[id].name}. It joins your deck.`; sfx.power();
  }
  if (choice.gamble) {
    if (rng() < 0.5) { S.gold += 90; result = 'The moth laughs with delight — 90 gold spills across the table!'; sfx.coin(); }
    else { S.hp = Math.max(1, S.hp - 10); result = 'The card is a tiny guillotine. You lose 10 HP and your dignity.'; sfx.hurt(); }
  }
  ev.result = result;
  render();
}

// ---------------- rendering ----------------
const app = document.getElementById('app');
let toastTimer = null;
function toast(msg) {
  S.toast = msg;
  const el = document.getElementById('toast');
  if (el) { el.textContent = msg; el.classList.add('show'); }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => document.getElementById('toast')?.classList.remove('show'), 2400);
}
function floater(anchor, text, cls) {
  requestAnimationFrame(() => {
    const host = document.querySelector(`[data-anchor="${anchor}"]`);
    if (!host) return;
    const el = document.createElement('div');
    el.className = `floater ${cls}`; el.textContent = text;
    el.style.left = `${38 + Math.random() * 24}%`;
    host.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  });
}

function statusesHtml(list) {
  return `<div class="statuses">${list.filter(Boolean).map(([cls, label]) =>
    `<span class="status st-${cls}">${label}</span>`).join('')}</div>`;
}
function cardHtml(card, attrs = '', extraCls = '') {
  const def = cardDef(card);
  return `<div class="card ${def.rarity} ${extraCls}" ${attrs} title="${esc(def.name)} — ${esc(def.text)}">
    <div class="cost">${def.cost}</div>
    <div class="cname2">${esc(def.name.replace(/\+$/, ''))}${card.up ? '<span class="upgraded">+</span>' : ''}</div>
    <div class="art">${cardArt(def.art)}</div>
    <div class="ctype">${def.type.toUpperCase()}</div>
    <div class="ctext">${esc(def.text)}</div>
  </div>`;
}
function topbarHtml() {
  return `<div id="topbar">
    <div class="brand">ASHEN LANTERN<small>THE SUNKEN SPIRE</small></div>
    <div class="stat" style="color:#ff9a8a">${icon('heart', 19)}
      <div class="hp-wrap"><div class="bar"><i style="width:${(S.hp / S.maxHp) * 100}%"></i>
      <span>${S.hp} / ${S.maxHp} HP</span></div></div></div>
    <div class="stat" style="color:#ffd97a">${icon('coin', 19)} ${S.gold}</div>
    <div class="stat" style="color:#9fd8cf">${icon('moon', 18)} Floor ${S.floor || '—'} / 10</div>
    <button class="top-btn" data-action="deck" title="View your deck (D)">${icon('deck', 16)} Deck ${S.deck.length}</button>
    <div id="relics">${S.relics.map((id) =>
      `<div class="relic-chip" title="${esc(RELICS[id].name)} — ${esc(RELICS[id].text)}">${icon(RELICS[id].icon, 20)}</div>`).join('')}</div>
    <button class="top-btn" data-action="mute" title="Sound on/off (M)">${isMuted() ? '🔇' : '🔊'}</button>
  </div>`;
}
function mapRailHtml() {
  const rows = [...S.map].reverse();
  return `<aside id="maprail"><h3>SPIRE MAP</h3>${rows.map((row, ri2) => {
    const r = S.map.length - 1 - ri2;
    return `<div class="rail-row">${row.map((node, i) => {
      const meta = NODE_META[node.type];
      const cls = S.pos.row === r && S.pos.idx === i ? 'now' : node.done ? 'done' : '';
      return `<div class="rail-node ${cls} ${node.type === 'boss' ? 'boss' : ''}" title="Floor ${r + 1}: ${meta.label}"
        style="color:${cls === 'now' ? '' : meta.color}">${icon(meta.icon, node.type === 'boss' ? 22 : 16)}</div>`;
    }).join('')}</div>`;
  }).join('')}</aside>`;
}
function heroHtml() {
  const c = S.combat;
  const inCombat = S.screen === 'combat' && c;
  return `<div class="combatant" data-anchor="hero">
    <div class="bob">${heroArt()}</div>
    <div class="nameplate"><div class="cname">The Lantern Keeper</div>
      <div class="bar"><i style="width:${(S.hp / S.maxHp) * 100}%"></i><span>${S.hp} / ${S.maxHp}</span></div>
      ${inCombat && c.block > 0 ? `<div class="bar blockbar"><i style="width:100%"></i><span>🛡 ${c.block} BLOCK</span></div>` : ''}
      ${inCombat ? statusesHtml([
        c.block > 0 && ['block', `🛡 ${c.block} Block`],
        c.str > 0 && ['str', `⚔ ${c.str} Strength`],
        c.dex > 0 && ['dex', `🍃 ${c.dex} Dexterity`],
        c.weak > 0 && ['weak', `↓ ${c.weak} Weak`],
        c.burn > 0 && ['burn', `🔥 ${c.burn} Burn`],
      ]) : statusesHtml([[ 'str', `Deck of ${S.deck.length} cards` ]])}
    </div></div>`;
}
function enemyHtml(e, i) {
  const c = S.combat;
  const intent = intentText(e);
  const targeted = c.target === i && !e.dead;
  return `<div class="combatant enemy ${e.boss ? 'boss' : e.elite ? 'elite' : ''} ${e.dead ? 'dead' : ''}
      ${targeted ? 'targeted' : ''} ${c.selected >= 0 ? 'targetable' : ''} ${e.hitFlash ? 'hit' : ''}"
      data-anchor="enemy-${i}" data-action="target" data-i="${i}" title="Click to target ${esc(e.name)}">
    ${e.dead ? '' : `<div class="intent ${intent.cls}" title="Intent: ${esc(intent.sub)}">${icon(intent.icon, 19)} ${intent.main} <small>${esc(intent.sub)}</small></div>`}
    <div class="bob" style="animation-delay:${i * 0.7}s">${enemyArt(e.kind)}</div>
    <div class="nameplate"><div class="cname">${esc(e.name)}${e.elite ? ' ★' : ''}</div>
      <div class="bar enemy"><i style="width:${(e.hp / e.maxHp) * 100}%"></i><span>${e.hp} / ${e.maxHp}</span></div>
      ${e.block > 0 ? `<div class="bar blockbar"><i style="width:100%"></i><span>🛡 ${e.block} BLOCK</span></div>` : ''}
      ${statusesHtml([
        e.block > 0 && ['block', `🛡 ${e.block} Block`],
        e.str > 0 && ['str', `⚔ ${e.str} Strength`],
        e.vuln > 0 && ['vuln', `✦ ${e.vuln} Vulnerable`],
        e.weak > 0 && ['weak', `↓ ${e.weak} Weak`],
        e.burn > 0 && ['burn', `🔥 ${e.burn} Burn`],
      ])}
    </div></div>`;
}
function dockHtml() {
  const c = S.combat;
  if (S.screen !== 'combat' || !c) {
    return `<div id="dock" style="min-height:86px;align-items:center;justify-content:center">
      <div style="font-size:15.5px;color:#ffeec2;text-shadow:0 2px 6px #000;text-align:center">
      🃏 Deck <b>${S.deck.length}</b> cards &nbsp;·&nbsp; ${icon('heart', 15)} ${S.hp}/${S.maxHp} HP &nbsp;·&nbsp;
      ${icon('coin', 15)} ${S.gold} gold &nbsp;·&nbsp; Relics <b>${S.relics.length}</b> &nbsp;·&nbsp;
      Keys: <b>1–7</b> play card · <b>←→</b> target · <b>E</b> end turn · <b>D</b> deck · <b>M</b> mute</div></div>`;
  }
  const n = c.hand.length;
  return `<div id="dock">
    <div>
      <div id="energy"><div class="energy-orb"><div><b>${c.energy}/${c.maxEnergy}</b><small>ENERGY</small></div></div></div>
      <div id="potions">${S.potions.map((p, i) => p
        ? `<button class="potion" data-action="potion" data-i="${i}" title="${esc(POTIONS[p].name)} — ${esc(POTIONS[p].text)}">${icon(POTIONS[p].icon, 24)}</button>`
        : '<div class="potion empty" title="Empty potion slot"></div>').join('')}</div>
    </div>
    <div class="pile"><div class="pile-card">${c.drawPile.length}</div><span>DRAW PILE</span></div>
    <div id="hand">${c.hand.map((card, i) => {
      const def = cardDef(card);
      const rot = n > 1 ? (i - (n - 1) / 2) * 3.4 : 0;
      const lift = n > 1 ? Math.abs(i - (n - 1) / 2) * 6 - 18 : -10;
      const html = cardHtml(card, `data-action="card" data-i="${i}" style="transform:rotate(${rot}deg) translateY(${lift}px)"`,
        `${def.cost > c.energy ? 'unplayable' : ''} ${c.selected === i ? 'selected' : ''}`);
      return html.replace(/<\/div>$/, `<div class="key">key ${i + 1}</div></div>`);
    }).join('') || '<div style="font-style:italic;color:#ffeec2;text-shadow:0 2px 6px #000;padding-bottom:70px">No cards in hand — end your turn.</div>'}</div>
    <div class="pile"><div class="pile-card" style="background:repeating-linear-gradient(-45deg,#5e2a3a 0 9px,#3d1a26 9px 18px)">${c.discard.length}</div><span>DISCARD</span></div>
    <button id="endturn" data-action="endturn" ${c.busy || c.over ? 'disabled' : ''}>END TURN ▸</button>
  </div>`;
}

function fullMapHtml() {
  const reach = S.screen === 'map' ? reachable() : [];
  const reachRow = S.pos.row + 1;
  // stage coordinates (680x500): floor 1 at the bottom, the King at the top;
  // each row is centred with fixed spacing so paths slope like a spire stair.
  const at = (r, i) => ({ x: 340 + (i - (S.map[r].length - 1) / 2) * 150, y: 466 - r * 49 });
  let paths = '';
  S.map.forEach((row, r) => row.forEach((node, i) => {
    const a = at(r, i);
    for (const j of node.next) {
      const b = at(r + 1, j);
      const active = S.pos.row === r && S.pos.idx === i; // paths out of the room you stand in
      const walked = node.done && S.map[r + 1][j].done;
      const stroke = active ? '#ffd97a' : walked ? '#57c785' : '#b8862e';
      const width = active ? 5 : 3.2;
      const opacity = active ? 1 : walked ? 0.85 : 0.5;
      paths += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}"
        stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
    }
  }));
  const nodes = S.map.map((row, r) => row.map((node, i) => {
    const meta = NODE_META[node.type];
    const isReach = r === reachRow && reach.includes(i);
    const cls = S.pos.row === r && S.pos.idx === i ? 'now' : node.done ? 'done' : isReach ? 'reachable' : '';
    const p = at(r, i);
    return `<div class="map-node ${cls} ${node.type === 'boss' ? 'boss' : ''}"
      ${isReach ? `data-action="node" data-row="${r}" data-i="${i}"` : ''}
      title="Floor ${r + 1}: ${meta.label}"
      style="left:${p.x}px;top:${p.y}px;color:${cls === 'now' ? '' : meta.color}">
      ${icon(meta.icon, node.type === 'boss' ? 32 : 24)}<small>${meta.label}</small></div>`;
  }).join('')).join('');
  return `<div class="fullmap"><svg class="map-paths" viewBox="0 0 680 500" aria-hidden="true">${paths}</svg>${nodes}</div>`;
}

function overlayHtml() {
  if (S.overlay === 'deck') {
    return `<div id="overlay"><div class="panel"><h2>YOUR DECK · ${S.deck.length} CARDS</h2>
      <p class="sub">Every card you have gathered on the climb. Upgraded cards carry a green +.</p>
      <div class="deck-grid">${S.deck.map((c) => cardHtml(c)).join('')}</div>
      <button class="big-btn" data-action="close-overlay">BACK</button></div></div>`;
  }
  if (S.overlay === 'upgrade' || S.overlay === 'remove') {
    const upgrade = S.overlay === 'upgrade';
    return `<div id="overlay"><div class="panel"><h2>${upgrade ? 'CHOOSE A CARD TO UPGRADE' : 'CHOOSE A CARD TO REMOVE'}</h2>
      <p class="sub">${upgrade ? 'The forge-fire makes one card stronger, forever.' : 'The merchant feeds one card to her moths.'}</p>
      <div class="deck-grid">${S.deck.map((c, i) =>
        cardHtml(c, `data-action="${upgrade ? 'do-upgrade' : 'do-remove'}" data-i="${i}"`, 'pickable')).join('')}</div>
      <button class="ghost-btn" data-action="close-overlay">CANCEL</button></div></div>`;
  }
  switch (S.screen) {
    case 'title': return `<div id="overlay"><div class="panel">
      <h1>ASHEN LANTERN</h1>
      <p class="sub">A roguelike deckbuilder. Ten floors of the Sunken Spire, one lantern, and a deck
      you build room by room — until the Lantern King falls, or your light goes out.</p>
      <div class="title-figures"><div>${heroArt()}</div><div class="boss-fig">${enemyArt('king')}</div></div>
      <div class="howto">
        <div><b>🃏 PLAY YOUR HAND</b>Each turn: 3 Energy, 5 cards. Click a card (or press 1–7), click an enemy to target it.</div>
        <div><b>👁 READ INTENTS</b>Every enemy telegraphs its next move above its head. Block the big hits, burn the rest.</div>
        <div><b>🗺 CLIMB THE MAP</b>Choose battles, elites, rests, shops and mysteries. Rewards grow your deck; the King waits on floor 10.</div>
      </div>
      <button class="big-btn" data-action="start">🏮 BEGIN THE CLIMB</button>
      <p class="sub" style="margin-top:10px;font-size:13.5px">Seed ${S.runSeed} · keyboard + mouse · sound on first click (M to mute)</p>
    </div></div>`;
    case 'map': return `<div id="overlay"><div class="panel map-panel">
      <h2>THE SUNKEN SPIRE</h2>
      <p class="sub">${esc(S.log)}<br>Glowing rooms are within reach — click one to enter. The crown is the Lantern King.</p>
      ${fullMapHtml()}
    </div></div>`;
    case 'reward': {
      const r = S.reward;
      return `<div id="overlay"><div class="panel"><h2>VICTORY — SPOILS</h2>
        <p class="sub">You gain <b style="color:#ffd97a">${r.gold} gold</b>${r.potion ? ` and find a <b>${POTIONS[r.potion].name}</b>` : ''}.
        ${r.relic ? `The elite drops the <b style="color:#ffd97a">${RELICS[r.relic].name}</b>!` : ''}
        Choose a card for your deck, or skip to keep it lean.</p>
        <div class="choice-row">${r.choices.map((id) =>
          cardHtml({ id, up: false }, `data-action="reward-card" data-id="${id}"`)).join('')}</div>
        <button class="ghost-btn" data-action="reward-skip">SKIP — KEEP DECK LEAN</button></div></div>`;
    }
    case 'rest': return `<div id="overlay"><div class="panel"><h2>REST SITE</h2>
      <p class="sub">Embers, quiet water, a moment to breathe. HP ${S.hp}/${S.maxHp}.</p>
      <div class="title-figures"><div>${heroArt()}</div></div>
      <button class="big-btn" data-action="rest-heal">🔥 REST — HEAL ${Math.round(S.maxHp * 0.3)} HP</button>
      <button class="big-btn" data-action="rest-upgrade">🔨 FORGE — UPGRADE A CARD</button></div></div>`;
    case 'treasure': {
      const t = S.treasure;
      return `<div id="overlay"><div class="panel"><h2>TREASURE</h2>
        <p class="sub">Inside: <b style="color:#ffd97a">${t.gold} gold</b>${t.relic ? ` and the <b style="color:#ffd97a">${RELICS[t.relic].name}</b> — ${RELICS[t.relic].text}` : ''}.</p>
        <div class="choice-row">${t.relic ? `<div class="relic-card" data-action="treasure-claim">
          <div class="ricon">${icon(RELICS[t.relic].icon, 62)}</div><b>${RELICS[t.relic].name}</b><p>${RELICS[t.relic].text}</p></div>` : ''}</div>
        <button class="big-btn" data-action="treasure-claim">CLAIM THE SPOILS</button></div></div>`;
    }
    case 'event': {
      const ev = S.event;
      return `<div id="overlay"><div class="panel"><h2>${esc(ev.title).toUpperCase()}</h2>
        <p class="sub">${esc(ev.text)}</p>
        ${ev.result ? `<p class="sub" style="color:#ffd97a;font-size:18px">${esc(ev.result)}</p>
          <button class="big-btn" data-action="to-map">CLIMB ON ▸</button>`
        : ev.choices.map((ch, i) => `<button class="big-btn" data-action="event-choice" data-i="${i}"
            style="font-size:17px">${esc(ch.label)}<br><small style="font-weight:normal">${esc(ch.hint)}</small></button>`).join('')}
      </div></div>`;
    }
    case 'shop': {
      const sh = S.shop;
      return `<div id="overlay"><div class="panel"><h2>THE MOTH MERCHANT</h2>
        <p class="sub">"Gold for glory, keeper?" You carry <b style="color:#ffd97a">${S.gold} gold</b>.</p>
        <div class="shop-grid">
          ${sh.cards.map((item, i) => `<div class="shop-item ${item.sold ? 'sold' : ''}">
            ${cardHtml({ id: item.id, up: false }, `data-action="buy-card" data-i="${i}" style="cursor:pointer"`)}
            <div class="price">${icon('coin', 16)} ${item.price}</div></div>`).join('')}
          ${sh.relic ? `<div class="shop-item"><div class="relic-card" data-action="buy-relic">
            <div class="ricon">${icon(RELICS[sh.relic].icon, 56)}</div><b>${RELICS[sh.relic].name}</b>
            <p>${RELICS[sh.relic].text}</p></div><div class="price">${icon('coin', 16)} ${RELICS[sh.relic].price}</div></div>` : ''}
          ${sh.potion ? `<div class="shop-item"><div class="relic-card" data-action="buy-potion">
            <div class="ricon">${icon(POTIONS[sh.potion].icon, 56)}</div><b>${POTIONS[sh.potion].name}</b>
            <p>${POTIONS[sh.potion].text}</p></div><div class="price">${icon('coin', 16)} ${POTIONS[sh.potion].price}</div></div>` : ''}
        </div>
        <button class="ghost-btn" data-action="buy-remove" ${sh.removed ? 'disabled style="opacity:.4"' : ''}>
          ✂ REMOVE A CARD FROM YOUR DECK — 75 GOLD</button>
        <button class="big-btn" data-action="to-map">LEAVE THE SHOP ▸</button></div></div>`;
    }
    case 'victory': return `<div id="overlay"><div class="panel">
      <h1 style="font-size:46px">THE LANTERN KING FALLS</h1>
      <p class="sub">His crown of coals cools to ash. Dawn pours down the spire stair, and your lantern —
      small, stubborn, yours — burns on. <b style="color:#ffd97a">You win the run!</b></p>
      <div class="title-figures"><div>${heroArt()}</div></div>
      <div class="stats-row"><div><b>${S.stats.rooms}</b>ROOMS</div><div><b>${S.stats.kills}</b>KILLS</div>
      <div><b>${S.stats.cards}</b>CARDS PLAYED</div><div><b>${S.hp}/${S.maxHp}</b>HP LEFT</div>
      <div><b>${S.deck.length}</b>FINAL DECK</div><div><b>${S.relics.length}</b>RELICS</div></div>
      <button class="big-btn" data-action="start">🏮 CLIMB AGAIN</button></div></div>`;
    case 'death': return `<div id="overlay"><div class="panel">
      <h1 style="font-size:46px;color:#ff9a8a">THE LANTERN GOES OUT</h1>
      <p class="sub">On floor ${S.floor} of the Sunken Spire, the dark closes over a brave little light.
      The spire keeps your deck — for the next keeper.</p>
      <div class="stats-row"><div><b>${S.floor}/10</b>FLOOR REACHED</div><div><b>${S.stats.kills}</b>KILLS</div>
      <div><b>${S.stats.cards}</b>CARDS PLAYED</div><div><b>${S.deck.length}</b>DECK SIZE</div></div>
      <button class="big-btn" data-action="start">🏮 LIGHT IT AGAIN</button></div></div>`;
    default: return '';
  }
}

function render() {
  const boss = S.screen === 'combat' && S.combat?.kind === 'boss';
  const enemies = S.screen === 'combat' && S.combat
    ? `<div id="enemies">${S.combat.enemies.map(enemyHtml).join('')}</div>`
    : `<div id="enemies"><div class="combatant enemy boss" style="opacity:.9">
        <div class="bob">${enemyArt('king')}</div>
        <div class="nameplate"><div class="cname">The Lantern King awaits · Floor 10</div></div></div></div>`;
  app.innerHTML = `${sceneBg(boss)}<div class="vignette"></div>
    ${topbarHtml()}
    <div id="arena"><div id="stage">
      <div id="log">${esc(S.log)}</div>
      ${heroHtml()}${enemies}
    </div>${S.map.length ? mapRailHtml() : ''}</div>
    ${dockHtml()}
    <div id="toast"></div>
    ${overlayHtml()}`;
  if (S.combat) S.combat.enemies.forEach((e) => { e.hitFlash = false; });
}

// ---------------- input ----------------
app.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  if (a === 'start') { seed = (Date.now() % 100000) + 1; newRun(); sfx.power(); }
  else if (a === 'mute') setMuted(!isMuted());
  else if (a === 'deck') { S.overlay = 'deck'; sfx.click(); }
  else if (a === 'close-overlay') S.overlay = null;
  else if (a === 'node') { enterNode(Number(el.dataset.row), Number(el.dataset.i)); return; }
  else if (a === 'card') { playCard(Number(el.dataset.i)); return; }
  else if (a === 'target') {
    const i = Number(el.dataset.i);
    if (S.combat && !S.combat.enemies[i].dead) {
      S.combat.target = i;
      if (S.combat.selected >= 0) { playCard(S.combat.selected); return; }
      sfx.click();
    }
  }
  else if (a === 'endturn') { endTurn(); return; }
  else if (a === 'potion') { usePotion(Number(el.dataset.i)); return; }
  else if (a === 'reward-card' || a === 'reward-skip') {
    if (a === 'reward-card') { S.deck.push({ id: el.dataset.id, up: false }); toast(`${CARDS[el.dataset.id].name} added to your deck`); }
    if (S.reward.relic) gainRelic(S.reward.relic);
    if (S.reward.potion) {
      const slot = S.potions.indexOf(null);
      if (slot >= 0) S.potions[slot] = S.reward.potion;
    }
    S.screen = 'map'; S.log = 'Spoils gathered. The stair winds on.';
    sfx.coin();
  }
  else if (a === 'rest-heal') {
    const heal = Math.round(S.maxHp * 0.3);
    S.hp = Math.min(S.maxHp, S.hp + heal); sfx.heal();
    S.screen = 'map'; S.log = `You rest by the embers and recover ${heal} HP.`;
  }
  else if (a === 'rest-upgrade') { S.overlay = 'upgrade'; }
  else if (a === 'do-upgrade') {
    const c = S.deck[Number(el.dataset.i)];
    if (c.up) { toast('Already upgraded — pick another'); return; }
    c.up = true; S.overlay = null; sfx.power();
    S.screen = 'map'; S.log = `The forge-fire tempers ${CARDS[c.id].name} into ${CARDS[c.id].name}+.`;
  }
  else if (a === 'treasure-claim') {
    S.gold += S.treasure.gold; if (S.treasure.relic) gainRelic(S.treasure.relic);
    sfx.coin(); S.screen = 'map'; S.log = 'The chest sighs shut, lighter now.';
  }
  else if (a === 'event-choice') { applyEvent(S.event.choices[Number(el.dataset.i)]); return; }
  else if (a === 'to-map') { S.screen = 'map'; S.log = 'The stair winds on. Choose the next room.'; sfx.click(); }
  else if (a === 'buy-card') {
    const item = S.shop.cards[Number(el.dataset.i)];
    if (item.sold) return;
    if (S.gold < item.price) { toast('Not enough gold'); return; }
    S.gold -= item.price; item.sold = true;
    S.deck.push({ id: item.id, up: false }); sfx.coin();
    toast(`${CARDS[item.id].name} added to your deck`);
  }
  else if (a === 'buy-relic') {
    const id = S.shop.relic;
    if (S.gold < RELICS[id].price) { toast('Not enough gold'); return; }
    S.gold -= RELICS[id].price; S.shop.relic = null; gainRelic(id); sfx.power();
  }
  else if (a === 'buy-potion') {
    const id = S.shop.potion;
    const slot = S.potions.indexOf(null);
    if (slot < 0) { toast('Potion belt is full'); return; }
    if (S.gold < POTIONS[id].price) { toast('Not enough gold'); return; }
    S.gold -= POTIONS[id].price; S.potions[slot] = id; S.shop.potion = null; sfx.coin();
  }
  else if (a === 'buy-remove') {
    if (S.shop.removed) return;
    if (S.gold < 75) { toast('Not enough gold'); return; }
    S.overlay = 'remove';
  }
  else if (a === 'do-remove') {
    const [gone] = S.deck.splice(Number(el.dataset.i), 1);
    S.gold -= 75; S.shop.removed = true; S.overlay = null; sfx.burn();
    toast(`${CARDS[gone.id].name} removed from your deck`);
  }
  render();
});

document.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'm') { setMuted(!isMuted()); render(); return; }
  if (k === 'escape') { S.overlay = null; render(); return; }
  if (k === 'd' && S.screen !== 'title') { S.overlay = S.overlay === 'deck' ? null : 'deck'; render(); return; }
  if (S.overlay) return;
  if (S.screen === 'title' && (k === 'enter' || k === ' ')) { newRun(); render(); return; }
  if (S.screen !== 'combat' || !S.combat) return;
  if (/^[1-9]$/.test(k)) { playCard(Number(k) - 1); return; }
  if (k === 'e' || k === ' ') { ev.preventDefault(); endTurn(); return; }
  if (k === 'arrowleft' || k === 'arrowright') {
    const alive = S.combat.enemies.map((e, i) => [e, i]).filter(([e]) => !e.dead).map(([, i]) => i);
    const at = alive.indexOf(S.combat.target);
    const next = alive[(at + (k === 'arrowright' ? 1 : alive.length - 1)) % alive.length];
    S.combat.target = next; sfx.click(); render();
  }
  if (k === 'enter' && S.combat.selected >= 0) playCard(S.combat.selected);
});

// ---------------- screenshot staging: real states, played forward ----------------
function stageShot(name) {
  newRun();
  if (name === 'map') {
    // climb three rooms honestly, then show the branching map mid-run
    S.deck.push({ id: 'pyre', up: false }, { id: 'hymn', up: true }, { id: 'cleave', up: false });
    gainRelic('anchor'); gainRelic('chalice');
    S.gold = 164; S.hp = 58;
    S.map[0][1].done = true; S.map[1][0].done = true; S.map[2][1].done = true;
    S.pos = { row: 2, idx: 1 }; S.floor = 3;
    S.screen = 'map';
    S.log = 'Three rooms behind you, the King above. Choose the next door, keeper.';
  } else if (name === 'boss') {
    S.deck.push({ id: 'execution', up: true }, { id: 'phoenix', up: false }, { id: 'pyre', up: true },
      { id: 'sanctuary', up: false }, { id: 'whirl', up: false }, { id: 'lance', up: true });
    gainRelic('heart'); gainRelic('lens'); gainRelic('thorn'); gainRelic('kettle');
    S.gold = 212; S.hp = 64; S.floor = 10; S.pos = { row: 9, idx: 0 }; S.map[9][0].done = true;
    S.potions = ['bomb', 'heal'];
    startCombat('boss');
    const king = S.combat.enemies[0];
    king.hp = 118; king.burn = 4; king.vuln = 2; king.moveIdx = 4; // FINAL TOLL
    S.combat.block = 14; S.combat.str = 3;
    S.combat.hand = [{ id: 'execution', up: true }, { id: 'pyre', up: true }, { id: 'sanctuary', up: false },
      { id: 'whirl', up: false }, { id: 'kindle', up: true }];
    S.log = 'Floor 10. The Lantern King telegraphs FINAL TOLL — answer it.';
  } else if (name === 'reward') {
    S.deck.push({ id: 'cleave', up: false }, { id: 'ward', up: false });
    gainRelic('quill');
    S.gold = 141; S.hp = 61; S.floor = 4; S.pos = { row: 3, idx: 0 }; S.map[3][0].done = true;
    S.reward = { gold: 87, choices: ['pyre', 'dawn', 'phoenix'], relic: 'bell', potion: 'bomb' };
    S.screen = 'reward';
    S.log = 'The Brass Minotaur falls. Spoils glitter in the lantern light.';
  } else { // combat, the cover: a real first fight with a rich hand
    S.deck.push({ id: 'ember', up: false }, { id: 'cleave', up: false }, { id: 'hymn', up: false });
    gainRelic('anchor');
    S.gold = 126; S.floor = 2; S.pos = { row: 1, idx: 1 }; S.map[0][1].done = true; S.map[1][1].done = true;
    S.potions = ['heal', 'energy'];
    startCombat('battle');
    S.combat.enemies = [spawnEnemy('witch'), spawnEnemy('moth')];
    S.combat.enemies[0].hp = 34; S.combat.enemies[0].burn = 3;
    S.combat.enemies[1].hp = 27; S.combat.enemies[1].vuln = 2;
    S.combat.enemies[0].moveIdx = 3; // Vine Lash, 11
    S.combat.enemies[1].moveIdx = 0; // Dust Wing, 8
    S.combat.block = 8; S.combat.str = 1;
    S.combat.hand = [{ id: 'ember', up: false }, { id: 'cleave', up: false }, { id: 'guard', up: true },
      { id: 'hymn', up: false }, { id: 'lash', up: false }];
    S.combat.target = 0;
    S.log = 'Thorn Witch and Moth Acolyte circle your lantern light. Read their intents!';
  }
  render();
  window.__shotReady = true;
}

const shot = params.get('shot');
if (shot) stageShot(shot);
else { S.deck = STARTER_DECK.map((id) => ({ id, up: false })); S.map = genMap(); render(); }
