// Ashen Lantern — every card, enemy, relic, potion and event in the Sunken Spire.
// Cards are data: the engine in main.js reads the effect fields (dmg, block, draw, ...),
// so a new card is one row here plus a line of art in art.js. `up` is the upgraded form
// a rest site's forge applies; rarity drives the frame colour and reward odds.

export const CARDS = {
  strike:    { name: 'Lantern Strike', cost: 1, type: 'Attack', rarity: 'starter', art: 'sword',  dmg: 6,  text: 'Deal 6 damage.', up: { dmg: 9, text: 'Deal 9 damage.' } },
  guard:     { name: 'Ashen Guard', cost: 1, type: 'Skill', rarity: 'starter', art: 'shield', block: 5, text: 'Gain 5 Block.', up: { block: 8, text: 'Gain 8 Block.' } },
  heavy:     { name: 'Bell Toll', cost: 2, type: 'Attack', rarity: 'common', art: 'bell', dmg: 14, text: 'Deal 14 damage.', up: { dmg: 19, text: 'Deal 19 damage.' } },
  twin:      { name: 'Twin Fangs', cost: 1, type: 'Attack', rarity: 'common', art: 'fangs', dmg: 4, hits: 2, text: 'Deal 4 damage twice.', up: { dmg: 6, text: 'Deal 6 damage twice.' } },
  ember:     { name: 'Ember Bolt', cost: 1, type: 'Attack', rarity: 'common', art: 'ember', dmg: 5, burn: 3, text: 'Deal 5 damage. Apply 3 Burn.', up: { dmg: 7, burn: 4, text: 'Deal 7 damage. Apply 4 Burn.' } },
  sidestep:  { name: 'Smoke Sidestep', cost: 1, type: 'Skill', rarity: 'common', art: 'smoke', block: 6, draw: 1, text: 'Gain 6 Block. Draw 1 card.', up: { block: 9, text: 'Gain 9 Block. Draw 1 card.' } },
  wall:      { name: 'Iron Portcullis', cost: 2, type: 'Skill', rarity: 'common', art: 'gate', block: 14, text: 'Gain 14 Block.', up: { block: 19, text: 'Gain 19 Block.' } },
  pommel:    { name: 'Pommel Jab', cost: 1, type: 'Attack', rarity: 'common', art: 'pommel', dmg: 7, draw: 1, text: 'Deal 7 damage. Draw 1 card.', up: { dmg: 9, draw: 2, text: 'Deal 9 damage. Draw 2 cards.' } },
  cleave:    { name: 'Spire Cleave', cost: 1, type: 'Attack', rarity: 'common', art: 'cleave', dmg: 7, all: true, text: 'Deal 7 damage to ALL enemies.', up: { dmg: 10, text: 'Deal 10 damage to ALL enemies.' } },
  kindle:    { name: 'Kindle', cost: 0, type: 'Skill', rarity: 'common', art: 'kindle', energy: 1, exhaust: true, text: 'Gain 1 Energy. Exhaust.', up: { energy: 2, text: 'Gain 2 Energy. Exhaust.' } },
  focus:     { name: 'Deep Breath', cost: 1, type: 'Skill', rarity: 'common', art: 'breath', draw: 3, text: 'Draw 3 cards.', up: { draw: 4, text: 'Draw 4 cards.' } },
  shatter:   { name: 'Shatter Ward', cost: 1, type: 'Attack', rarity: 'uncommon', art: 'shatter', dmg: 8, vuln: 2, text: 'Deal 8 damage. Apply 2 Vulnerable.', up: { dmg: 11, vuln: 3, text: 'Deal 11 damage. Apply 3 Vulnerable.' } },
  lance:     { name: 'Moonlit Lance', cost: 2, type: 'Attack', rarity: 'uncommon', art: 'lance', dmg: 16, pierce: true, text: 'Deal 16 damage. Ignores Block.', up: { dmg: 22, text: 'Deal 22 damage. Ignores Block.' } },
  drain:     { name: 'Soul Wick', cost: 1, type: 'Attack', rarity: 'uncommon', art: 'wick', dmg: 7, heal: 4, text: 'Deal 7 damage. Heal 4 HP.', up: { dmg: 10, heal: 6, text: 'Deal 10 damage. Heal 6 HP.' } },
  hymn:      { name: 'Battle Hymn', cost: 1, type: 'Power', rarity: 'uncommon', art: 'hymn', str: 2, text: 'Gain 2 Strength.', up: { str: 3, text: 'Gain 3 Strength.' } },
  ward:      { name: 'Flame Ward', cost: 1, type: 'Skill', rarity: 'uncommon', art: 'ward', block: 7, burnAll: 2, text: 'Gain 7 Block. Apply 2 Burn to ALL enemies.', up: { block: 10, burnAll: 3, text: 'Gain 10 Block. Apply 3 Burn to ALL enemies.' } },
  whirl:     { name: 'Lantern Whirl', cost: 2, type: 'Attack', rarity: 'uncommon', art: 'whirl', dmg: 5, hits: 2, all: true, text: 'Deal 5 damage to ALL enemies twice.', up: { dmg: 7, text: 'Deal 7 damage to ALL enemies twice.' } },
  weaken:    { name: 'Gloom Hex', cost: 1, type: 'Skill', rarity: 'uncommon', art: 'hex', weak: 3, draw: 1, text: 'Apply 3 Weak. Draw 1 card.', up: { weak: 4, text: 'Apply 4 Weak. Draw 1 card.' } },
  bulwark:   { name: 'Tide Bulwark', cost: 1, type: 'Skill', rarity: 'uncommon', art: 'tide', block: 8, dex: 1, text: 'Gain 8 Block. Gain 1 Dexterity.', up: { block: 11, text: 'Gain 11 Block. Gain 1 Dexterity.' } },
  pyre:      { name: 'Pyre Offering', cost: 2, type: 'Attack', rarity: 'rare', art: 'pyre', dmg: 10, burn: 6, text: 'Deal 10 damage. Apply 6 Burn.', up: { dmg: 14, burn: 8, text: 'Deal 14 damage. Apply 8 Burn.' } },
  execution: { name: 'Final Toll', cost: 3, type: 'Attack', rarity: 'rare', art: 'toll', dmg: 30, text: 'Deal 30 damage.', up: { dmg: 40, text: 'Deal 40 damage.' } },
  phoenix:   { name: 'Phoenix Mantle', cost: 2, type: 'Power', rarity: 'rare', art: 'phoenix', str: 2, dex: 2, text: 'Gain 2 Strength and 2 Dexterity.', up: { str: 3, dex: 3, text: 'Gain 3 Strength and 3 Dexterity.' } },
  avalanche: { name: 'Stone Avalanche', cost: 3, type: 'Attack', rarity: 'rare', art: 'stones', dmg: 18, all: true, vuln: 1, text: 'Deal 18 damage to ALL enemies. Apply 1 Vulnerable.', up: { dmg: 24, text: 'Deal 24 damage to ALL enemies. Apply 1 Vulnerable.' } },
  sanctuary: { name: 'Sanctuary', cost: 2, type: 'Skill', rarity: 'rare', art: 'sanctuary', block: 16, heal: 6, text: 'Gain 16 Block. Heal 6 HP.', up: { block: 22, heal: 9, text: 'Gain 22 Block. Heal 9 HP.' } },
  flare:     { name: 'Starflare', cost: 0, type: 'Attack', rarity: 'rare', art: 'star', dmg: 9, exhaust: true, text: 'Deal 9 damage. Exhaust.', up: { dmg: 13, text: 'Deal 13 damage. Exhaust.' } },
  veil:      { name: 'Mothwing Veil', cost: 1, type: 'Skill', rarity: 'common', art: 'veil', block: 4, weak: 1, text: 'Gain 4 Block. Apply 1 Weak.', up: { block: 7, weak: 2, text: 'Gain 7 Block. Apply 2 Weak.' } },
  lash:      { name: 'Cinder Lash', cost: 1, type: 'Attack', rarity: 'common', art: 'lash', dmg: 3, hits: 3, text: 'Deal 3 damage three times.', up: { dmg: 4, text: 'Deal 4 damage three times.' } },
  oil:       { name: 'Lantern Oil', cost: 0, type: 'Skill', rarity: 'uncommon', art: 'oil', energy: 1, draw: 1, exhaust: true, text: 'Gain 1 Energy. Draw 1 card. Exhaust.', up: { energy: 2, text: 'Gain 2 Energy. Draw 1 card. Exhaust.' } },
  gravetoll: { name: 'Grave Toll', cost: 2, type: 'Attack', rarity: 'uncommon', art: 'gravetoll', dmg: 9, vuln: 2, weak: 1, text: 'Deal 9 damage. Apply 2 Vulnerable and 1 Weak.', up: { dmg: 12, vuln: 3, text: 'Deal 12 damage. Apply 3 Vulnerable and 1 Weak.' } },
  dawn:      { name: 'Dawn Procession', cost: 2, type: 'Power', rarity: 'rare', art: 'dawn', str: 1, dex: 1, heal: 6, text: 'Gain 1 Strength and 1 Dexterity. Heal 6 HP.', up: { str: 2, dex: 2, heal: 8, text: 'Gain 2 Strength and 2 Dexterity. Heal 8 HP.' } },
};

export const STARTER_DECK = ['strike', 'strike', 'strike', 'strike', 'guard', 'guard', 'guard', 'guard', 'ember', 'sidestep'];

// Enemy move sets: each move is an intent the player can read before it lands.
// kind: attack | attack2 (two hits) | defend | buff | debuff | burn
export const ENEMIES = {
  imp:     { name: 'Ash Imp', hp: 30, art: 'imp', moves: [
    { kind: 'attack', dmg: 7, label: 'Claw' }, { kind: 'burn', n: 2, label: 'Cinder Spit' },
    { kind: 'attack', dmg: 9, label: 'Lunge' }, { kind: 'defend', n: 6, label: 'Soot Veil' }] },
  bat:     { name: 'Gloom Bat', hp: 24, art: 'bat', moves: [
    { kind: 'attack2', dmg: 3, label: 'Twin Bite' }, { kind: 'attack', dmg: 6, label: 'Swoop' },
    { kind: 'debuff', label: 'Shriek' }] },
  hound:   { name: 'Cinder Hound', hp: 38, art: 'hound', moves: [
    { kind: 'attack', dmg: 10, label: 'Maul' }, { kind: 'buff', n: 2, label: 'Stoke Fury' },
    { kind: 'attack2', dmg: 4, label: 'Snap Snap' }] },
  archer:  { name: 'Bone Archer', hp: 34, art: 'archer', moves: [
    { kind: 'attack', dmg: 9, label: 'Bone Arrow' }, { kind: 'attack', dmg: 12, label: 'Dead Aim' },
    { kind: 'defend', n: 8, label: 'Rib Cage' }] },
  witch:   { name: 'Thorn Witch', hp: 42, art: 'witch', moves: [
    { kind: 'debuff', label: 'Bramble Curse' }, { kind: 'attack', dmg: 8, label: 'Thorn Volley' },
    { kind: 'buff', n: 2, label: 'Root Pact' }, { kind: 'attack', dmg: 11, label: 'Vine Lash' }] },
  golem:   { name: 'Drowned Golem', hp: 62, art: 'golem', moves: [
    { kind: 'attack', dmg: 13, label: 'Tide Slam' }, { kind: 'defend', n: 12, label: 'Barnacle Shell' },
    { kind: 'attack', dmg: 16, label: 'Undertow Crush' }] },
  knight:  { name: 'Drowned Knight', hp: 55, art: 'knight', moves: [
    { kind: 'attack', dmg: 11, label: 'Rusty Blade' }, { kind: 'defend', n: 10, label: 'Tower Shield' },
    { kind: 'attack2', dmg: 5, label: 'Oathbreaker' }] },
  wraith:  { name: 'Mirror Wraith', hp: 46, art: 'wraith', moves: [
    { kind: 'attack', dmg: 10, label: 'Glass Shard' }, { kind: 'debuff', label: 'Hollow Gaze' },
    { kind: 'attack', dmg: 14, label: 'Shattering Wail' }] },
  moth:    { name: 'Moth Acolyte', hp: 36, art: 'moth', moves: [
    { kind: 'attack', dmg: 8, label: 'Dust Wing' }, { kind: 'debuff', label: 'Powder Hex' },
    { kind: 'buff', n: 2, label: 'Candle Prayer' }, { kind: 'attack', dmg: 11, label: 'Pilgrim Sting' }] },
  crab:    { name: 'Kiln Crab', hp: 52, art: 'crab', moves: [
    { kind: 'attack', dmg: 12, label: 'Kiln Claw' }, { kind: 'defend', n: 10, label: 'Fired Shell' },
    { kind: 'attack2', dmg: 5, label: 'Snap & Scuttle' }, { kind: 'burn', n: 2, label: 'Ember Vent' }] },
  minotaur:{ name: 'Brass Minotaur', hp: 95, art: 'minotaur', elite: true, moves: [
    { kind: 'attack', dmg: 16, label: 'Gore Charge' }, { kind: 'buff', n: 3, label: 'Bellowing Rage' },
    { kind: 'attack2', dmg: 7, label: 'Twin Hooves' }, { kind: 'defend', n: 14, label: 'Brass Hide' }] },
  serpent: { name: 'Lantern Serpent', hp: 86, art: 'serpent', elite: true, moves: [
    { kind: 'burn', n: 3, label: 'Oil Breath' }, { kind: 'attack', dmg: 15, label: 'Coil Crush' },
    { kind: 'attack2', dmg: 6, label: 'Fang & Flame' }] },
  king:    { name: 'The Lantern King', hp: 172, art: 'king', boss: true, moves: [
    { kind: 'attack', dmg: 16, label: 'Scepter of Cinders' }, { kind: 'burn', n: 3, label: 'Kindle the Court' },
    { kind: 'attack2', dmg: 8, label: 'Twin Decrees' }, { kind: 'buff', n: 2, label: 'Crown of Coals' },
    { kind: 'attack', dmg: 22, label: 'FINAL TOLL' }, { kind: 'defend', n: 18, label: 'Throne Aegis' }] },
};

// Encounter tables by depth: [enemy ids] picked by the seeded rng.
export const ENCOUNTERS = {
  early: [['imp'], ['bat', 'bat'], ['imp', 'bat'], ['hound'], ['archer']],
  mid:   [['hound', 'bat'], ['witch'], ['archer', 'imp'], ['knight'], ['golem'], ['wraith', 'bat'],
          ['moth', 'bat'], ['crab']],
  late:  [['knight', 'witch'], ['golem', 'imp'], ['wraith', 'archer'], ['knight', 'hound'], ['golem', 'witch'],
          ['crab', 'archer'], ['moth', 'knight']],
  elite: [['minotaur'], ['serpent']],
  boss:  [['king']],
};

export const RELICS = {
  heart:   { name: 'Ember Heart', icon: 'heart', text: '+12 Max HP. Heal 12 now.', price: 150 },
  anchor:  { name: 'Brass Anchor', icon: 'anchor', text: 'Start each combat with 8 Block.', price: 120 },
  quill:   { name: 'Swift Quill', icon: 'quill', text: 'Draw 1 extra card on turn 1.', price: 130 },
  kettle:  { name: 'War Kettle', icon: 'kettle', text: '+1 Energy on turn 1.', price: 140 },
  thorn:   { name: 'Thorn Crown', icon: 'crown', text: 'Attackers take 3 damage back.', price: 125 },
  chalice: { name: 'Dawn Chalice', icon: 'chalice', text: 'Heal 6 HP after each combat.', price: 115 },
  lens:    { name: 'Moon Lens', icon: 'lens', text: '+1 Strength in every combat.', price: 135 },
  purse:   { name: 'Gilded Purse', icon: 'purse', text: '+40% gold from combats.', price: 110 },
  bell:    { name: 'Pocket Bell', icon: 'bell', text: 'Start each combat: apply 2 Burn to all.', price: 145 },
  boots:   { name: 'Tide Boots', icon: 'boots', text: '+1 Dexterity in every combat.', price: 135 },
};

export const POTIONS = {
  heal:   { name: 'Ember Tonic', icon: 'tonic', text: 'Heal 18 HP.', price: 50 },
  energy: { name: 'Spark Draught', icon: 'spark', text: 'Gain 2 Energy.', price: 50 },
  bomb:   { name: 'Oil Flask', icon: 'flask', text: 'Deal 18 damage to ALL enemies.', price: 55 },
  stone:  { name: 'Stone Skin', icon: 'stone', text: 'Gain 16 Block.', price: 45 },
};

export const EVENTS = [
  { id: 'shrine', title: 'The Weeping Shrine', art: 'shrine',
    text: 'A stone saint weeps warm oil into a brass bowl. The spire hums, waiting for an offering.',
    choices: [
      { label: 'Offer 40 gold', hint: 'Heal 25 HP', gold: -40, heal: 25 },
      { label: 'Drink the oil', hint: 'Gain a random relic, lose 8 HP', relic: true, hp: -8 },
      { label: 'Walk away', hint: 'Nothing happens' }] },
  { id: 'forge', title: 'The Drowned Forge', art: 'forge',
    text: 'Ghost-smiths hammer at anvils under black water. One looks up and points at your deck.',
    choices: [
      { label: 'Let them forge', hint: 'Upgrade a random card', upgradeRandom: true },
      { label: 'Sell scrap', hint: 'Gain 70 gold, lose 5 HP', gold: 70, hp: -5 },
      { label: 'Walk away', hint: 'Nothing happens' }] },
  { id: 'gambler', title: 'The Lantern Gambler', art: 'gambler',
    text: 'A moth in a velvet coat shuffles glowing cards. "One draw, keeper. The house is kind tonight."',
    choices: [
      { label: 'Draw a card', hint: '50%: gain 90 gold · 50%: lose 10 HP', gamble: true },
      { label: 'Buy a tonic', hint: 'Pay 30 gold, gain a potion', gold: -30, potion: true },
      { label: 'Walk away', hint: 'Nothing happens' }] },
  { id: 'library', title: 'The Sunken Library', art: 'library',
    text: 'Shelves spiral down into green dark. One book is warm, and its pages turn themselves.',
    choices: [
      { label: 'Read the warm book', hint: 'Add a rare card to your deck', rareCard: true },
      { label: 'Study quietly', hint: 'Heal 12 HP', heal: 12 },
      { label: 'Walk away', hint: 'Nothing happens' }] },
];

export const NODE_META = {
  battle:   { icon: 'swords', label: 'Battle', color: '#e8b34b' },
  elite:    { icon: 'skull', label: 'Elite', color: '#e4572e' },
  event:    { icon: 'moon', label: 'Mystery', color: '#9b7ede' },
  rest:     { icon: 'camp', label: 'Rest Site', color: '#57c785' },
  shop:     { icon: 'coin', label: 'Merchant', color: '#f2d06b' },
  treasure: { icon: 'chest', label: 'Treasure', color: '#ffd97a' },
  boss:     { icon: 'crown', label: 'THE LANTERN KING', color: '#ff5a3c' },
};
