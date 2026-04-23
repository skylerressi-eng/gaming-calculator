// Game recipe data.
//
// Schema:
//   items:    { id: { name, emoji? } }
//   recipes:  [{ id, output_item, outputs:[{item,qty}], inputs:[{item,qty}], building, time_s }]
//     For `rate` games: time_s is seconds per craft and calculator reports per-minute rates.
//     For `craft` games: time_s is ignored; calculator reports total craft counts.
//   raw:      item ids that have no recipe (mined/gathered directly)
//   buildings: { name: { power } }  (power in MW for rate games)

const satisfactory = {
  id: 'satisfactory',
  name: 'Satisfactory',
  emoji: '🏭',
  tagline: 'Automate factories on an alien planet',
  tags: ['factory', 'rate-based', 'power matters'],
  type: 'rate',
  rateUnit: '/min',
  powerUnit: 'MW',

  items: {
    iron_ore:      { name: 'Iron Ore',           emoji: '⛰' },
    copper_ore:    { name: 'Copper Ore',         emoji: '⛰' },
    limestone:     { name: 'Limestone',          emoji: '⛰' },
    coal:          { name: 'Coal',               emoji: '⛰' },
    caterium_ore:  { name: 'Caterium Ore',       emoji: '⛰' },
    crude_oil:     { name: 'Crude Oil',          emoji: '🛢' },
    water:         { name: 'Water',              emoji: '💧' },

    iron_ingot:    { name: 'Iron Ingot',         emoji: '🧱' },
    copper_ingot:  { name: 'Copper Ingot',       emoji: '🧱' },
    caterium_ingot:{ name: 'Caterium Ingot',     emoji: '🧱' },
    steel_ingot:   { name: 'Steel Ingot',        emoji: '🧱' },

    iron_plate:    { name: 'Iron Plate',         emoji: '▭' },
    iron_rod:      { name: 'Iron Rod',           emoji: '▬' },
    screw:         { name: 'Screw',              emoji: '🔩' },
    reinforced_iron_plate: { name: 'Reinforced Iron Plate', emoji: '🛡' },

    wire:          { name: 'Wire',               emoji: '⚡' },
    cable:         { name: 'Cable',              emoji: '⚡' },

    concrete:      { name: 'Concrete',           emoji: '🧊' },

    steel_beam:    { name: 'Steel Beam',         emoji: '▮' },
    steel_pipe:    { name: 'Steel Pipe',         emoji: '▯' },

    plastic:       { name: 'Plastic',            emoji: '🟦' },
    rubber:        { name: 'Rubber',             emoji: '⚫' },
    heavy_oil_residue: { name: 'Heavy Oil Residue', emoji: '🛢' },
    fuel:          { name: 'Fuel',               emoji: '⛽' },

    rotor:         { name: 'Rotor',              emoji: '🌀' },
    modular_frame: { name: 'Modular Frame',      emoji: '🟫' },
    smart_plating: { name: 'Smart Plating',      emoji: '🔷' },

    motor:         { name: 'Motor',              emoji: '🌀' },
    stator:        { name: 'Stator',             emoji: '⚙' },
    versatile_framework: { name: 'Versatile Framework', emoji: '🟫' },
    automated_wiring: { name: 'Automated Wiring', emoji: '🔌' },

    circuit_board: { name: 'Circuit Board',      emoji: '💻' },
    quickwire:     { name: 'Quickwire',          emoji: '⚡' },
  },

  raw: ['iron_ore', 'copper_ore', 'limestone', 'coal', 'caterium_ore', 'crude_oil', 'water'],

  buildings: {
    'Miner':      { power: 5 },
    'Water Extractor': { power: 20 },
    'Oil Extractor': { power: 40 },
    'Smelter':    { power: 4 },
    'Foundry':    { power: 16 },
    'Constructor':{ power: 4 },
    'Assembler':  { power: 15 },
    'Manufacturer':{ power: 55 },
    'Refinery':   { power: 30 },
  },

  recipes: [
    { id: 'iron_ingot',   output_item: 'iron_ingot',   building: 'Smelter',    time_s: 2,  outputs: [{item:'iron_ingot',qty:1}],   inputs: [{item:'iron_ore',qty:1}] },
    { id: 'copper_ingot', output_item: 'copper_ingot', building: 'Smelter',    time_s: 2,  outputs: [{item:'copper_ingot',qty:1}], inputs: [{item:'copper_ore',qty:1}] },
    { id: 'caterium_ingot',output_item:'caterium_ingot',building:'Smelter',    time_s: 4,  outputs: [{item:'caterium_ingot',qty:1}],inputs:[{item:'caterium_ore',qty:3}] },
    { id: 'steel_ingot',  output_item: 'steel_ingot',  building: 'Foundry',    time_s: 4,  outputs: [{item:'steel_ingot',qty:3}],   inputs: [{item:'iron_ore',qty:3},{item:'coal',qty:3}] },

    { id: 'iron_plate',   output_item: 'iron_plate',   building: 'Constructor',time_s: 6,  outputs: [{item:'iron_plate',qty:2}],    inputs: [{item:'iron_ingot',qty:3}] },
    { id: 'iron_rod',     output_item: 'iron_rod',     building: 'Constructor',time_s: 4,  outputs: [{item:'iron_rod',qty:1}],      inputs: [{item:'iron_ingot',qty:1}] },
    { id: 'screw',        output_item: 'screw',        building: 'Constructor',time_s: 6,  outputs: [{item:'screw',qty:4}],         inputs: [{item:'iron_rod',qty:1}] },
    { id: 'reinforced_iron_plate', output_item:'reinforced_iron_plate', building:'Assembler', time_s:12, outputs:[{item:'reinforced_iron_plate',qty:1}], inputs:[{item:'iron_plate',qty:6},{item:'screw',qty:12}] },

    { id: 'wire',         output_item: 'wire',         building: 'Constructor',time_s: 4,  outputs: [{item:'wire',qty:2}],          inputs: [{item:'copper_ingot',qty:1}] },
    { id: 'cable',        output_item: 'cable',        building: 'Constructor',time_s: 2,  outputs: [{item:'cable',qty:1}],         inputs: [{item:'wire',qty:2}] },
    { id: 'quickwire',    output_item: 'quickwire',    building: 'Constructor',time_s: 5,  outputs: [{item:'quickwire',qty:5}],     inputs: [{item:'caterium_ingot',qty:1}] },

    { id: 'concrete',     output_item: 'concrete',     building: 'Constructor',time_s: 4,  outputs: [{item:'concrete',qty:1}],      inputs: [{item:'limestone',qty:3}] },

    { id: 'steel_beam',   output_item: 'steel_beam',   building: 'Constructor',time_s: 4,  outputs: [{item:'steel_beam',qty:1}],    inputs: [{item:'steel_ingot',qty:4}] },
    { id: 'steel_pipe',   output_item: 'steel_pipe',   building: 'Constructor',time_s: 6,  outputs: [{item:'steel_pipe',qty:2}],    inputs: [{item:'steel_ingot',qty:3}] },

    { id: 'plastic',      output_item: 'plastic',      building: 'Refinery',   time_s: 6,  outputs: [{item:'plastic',qty:2},{item:'heavy_oil_residue',qty:1}], inputs:[{item:'crude_oil',qty:3}] },
    { id: 'rubber',       output_item: 'rubber',       building: 'Refinery',   time_s: 6,  outputs: [{item:'rubber',qty:2},{item:'heavy_oil_residue',qty:2}], inputs:[{item:'crude_oil',qty:3}] },
    { id: 'fuel',         output_item: 'fuel',         building: 'Refinery',   time_s: 6,  outputs: [{item:'fuel',qty:4}],          inputs: [{item:'crude_oil',qty:6}] },

    { id: 'rotor',        output_item: 'rotor',        building: 'Assembler',  time_s:15,  outputs: [{item:'rotor',qty:1}],         inputs: [{item:'iron_rod',qty:5},{item:'screw',qty:25}] },
    { id: 'modular_frame',output_item: 'modular_frame',building: 'Assembler',  time_s:60,  outputs: [{item:'modular_frame',qty:2}], inputs: [{item:'reinforced_iron_plate',qty:3},{item:'iron_rod',qty:12}] },
    { id: 'smart_plating',output_item: 'smart_plating',building: 'Assembler',  time_s:30,  outputs: [{item:'smart_plating',qty:1}], inputs: [{item:'reinforced_iron_plate',qty:1},{item:'rotor',qty:1}] },

    { id: 'stator',       output_item: 'stator',       building: 'Assembler',  time_s:12,  outputs: [{item:'stator',qty:1}],        inputs: [{item:'steel_pipe',qty:3},{item:'wire',qty:8}] },
    { id: 'motor',        output_item: 'motor',        building: 'Assembler',  time_s:12,  outputs: [{item:'motor',qty:1}],         inputs: [{item:'rotor',qty:2},{item:'stator',qty:2}] },
    { id: 'versatile_framework',output_item:'versatile_framework',building:'Assembler',time_s:24,outputs:[{item:'versatile_framework',qty:2}],inputs:[{item:'modular_frame',qty:1},{item:'steel_beam',qty:12}] },
    { id: 'automated_wiring',output_item:'automated_wiring',building:'Assembler',time_s:24,outputs:[{item:'automated_wiring',qty:1}],inputs:[{item:'stator',qty:1},{item:'cable',qty:20}] },

    { id: 'circuit_board',output_item: 'circuit_board',building: 'Assembler',  time_s: 8,  outputs: [{item:'circuit_board',qty:1}], inputs: [{item:'copper_ingot',qty:2},{item:'plastic',qty:4}] },
  ],
};

const anno117 = {
  id: 'anno117',
  name: 'Anno 117: Pax Romana',
  emoji: '🏛',
  tagline: 'Build a Roman province — farms, forges, trade',
  tags: ['city builder', 'rate-based', 'community data'],
  type: 'rate',
  rateUnit: '/min',
  powerUnit: 'workers',

  items: {
    // raw / farms
    hemp:        { name: 'Hemp',         emoji: '🌿' },
    grain:       { name: 'Grain',        emoji: '🌾' },
    olives:      { name: 'Olives',       emoji: '🫒' },
    grapes:      { name: 'Grapes',       emoji: '🍇' },
    clay:        { name: 'Clay',         emoji: '🟤' },
    wool:        { name: 'Wool',         emoji: '☁' },
    iron_ore:    { name: 'Iron Ore',     emoji: '⛰' },
    wood:        { name: 'Wood',         emoji: '🪵' },
    fish:        { name: 'Fish',         emoji: '🐟' },
    // processed
    rope:        { name: 'Rope',         emoji: '🪢' },
    linen:       { name: 'Linen',        emoji: '🧵' },
    sail:        { name: 'Sail',         emoji: '⛵' },
    garments:    { name: 'Woollen Garments', emoji: '👕' },
    flour:       { name: 'Flour',        emoji: '🌾' },
    bread:       { name: 'Bread',        emoji: '🍞' },
    olive_oil:   { name: 'Olive Oil',    emoji: '🫗' },
    wine:        { name: 'Wine',         emoji: '🍷' },
    bricks:      { name: 'Bricks',       emoji: '🧱' },
    pottery:     { name: 'Pottery',      emoji: '🏺' },
    iron_bars:   { name: 'Iron Bars',    emoji: '🧱' },
    tools:       { name: 'Tools',        emoji: '🔨' },
    planks:      { name: 'Planks',       emoji: '🪵' },
  },

  raw: ['hemp','grain','olives','grapes','clay','wool','iron_ore','wood','fish'],

  buildings: {
    'Hemp Farm':      { power: 20 },
    'Grain Farm':     { power: 20 },
    'Olive Grove':    { power: 20 },
    'Vineyard':       { power: 20 },
    'Clay Pit':       { power: 15 },
    'Sheep Farm':     { power: 20 },
    'Iron Mine':      { power: 30 },
    'Lumberjack':     { power: 15 },
    'Fishery':        { power: 20 },
    'Rope Yard':      { power: 25 },
    'Weaving Mill':   { power: 25 },
    'Sail Maker':     { power: 30 },
    'Tailor':         { power: 25 },
    'Flour Mill':     { power: 25 },
    'Bakery':         { power: 25 },
    'Oil Press':      { power: 25 },
    'Winery':         { power: 25 },
    'Brick Kiln':     { power: 30 },
    'Pottery Workshop':{ power: 25 },
    'Smeltery':       { power: 35 },
    'Toolmaker':      { power: 30 },
    'Sawmill':        { power: 20 },
  },

  recipes: [
    { id: 'hemp',     output_item: 'hemp',     building: 'Hemp Farm',    time_s: 30, outputs: [{item:'hemp',qty:1}],     inputs: [] },
    { id: 'grain',    output_item: 'grain',    building: 'Grain Farm',   time_s: 60, outputs: [{item:'grain',qty:1}],    inputs: [] },
    { id: 'olives',   output_item: 'olives',   building: 'Olive Grove',  time_s: 60, outputs: [{item:'olives',qty:1}],   inputs: [] },
    { id: 'grapes',   output_item: 'grapes',   building: 'Vineyard',     time_s: 60, outputs: [{item:'grapes',qty:1}],   inputs: [] },
    { id: 'clay',     output_item: 'clay',     building: 'Clay Pit',     time_s: 30, outputs: [{item:'clay',qty:1}],     inputs: [] },
    { id: 'wool',     output_item: 'wool',     building: 'Sheep Farm',   time_s: 60, outputs: [{item:'wool',qty:1}],     inputs: [] },
    { id: 'iron_ore', output_item: 'iron_ore', building: 'Iron Mine',    time_s: 30, outputs: [{item:'iron_ore',qty:1}], inputs: [] },
    { id: 'wood',     output_item: 'wood',     building: 'Lumberjack',   time_s: 30, outputs: [{item:'wood',qty:1}],     inputs: [] },
    { id: 'fish',     output_item: 'fish',     building: 'Fishery',      time_s: 30, outputs: [{item:'fish',qty:1}],     inputs: [] },

    { id: 'rope',     output_item: 'rope',     building: 'Rope Yard',    time_s: 60, outputs: [{item:'rope',qty:1}],     inputs: [{item:'hemp',qty:2}] },
    { id: 'linen',    output_item: 'linen',    building: 'Weaving Mill', time_s: 60, outputs: [{item:'linen',qty:1}],    inputs: [{item:'hemp',qty:2}] },
    { id: 'sail',     output_item: 'sail',     building: 'Sail Maker',   time_s: 90, outputs: [{item:'sail',qty:1}],     inputs: [{item:'linen',qty:1},{item:'rope',qty:1}] },
    { id: 'garments', output_item: 'garments', building: 'Tailor',       time_s: 60, outputs: [{item:'garments',qty:1}], inputs: [{item:'wool',qty:2}] },
    { id: 'flour',    output_item: 'flour',    building: 'Flour Mill',   time_s: 30, outputs: [{item:'flour',qty:1}],    inputs: [{item:'grain',qty:1}] },
    { id: 'bread',    output_item: 'bread',    building: 'Bakery',       time_s: 30, outputs: [{item:'bread',qty:1}],    inputs: [{item:'flour',qty:1}] },
    { id: 'olive_oil',output_item: 'olive_oil',building: 'Oil Press',    time_s: 60, outputs: [{item:'olive_oil',qty:1}],inputs: [{item:'olives',qty:2}] },
    { id: 'wine',     output_item: 'wine',     building: 'Winery',       time_s: 60, outputs: [{item:'wine',qty:1}],     inputs: [{item:'grapes',qty:2}] },
    { id: 'bricks',   output_item: 'bricks',   building: 'Brick Kiln',   time_s: 30, outputs: [{item:'bricks',qty:1}],   inputs: [{item:'clay',qty:1},{item:'wood',qty:1}] },
    { id: 'pottery',  output_item: 'pottery',  building: 'Pottery Workshop', time_s: 45, outputs: [{item:'pottery',qty:1}], inputs: [{item:'clay',qty:2}] },
    { id: 'iron_bars',output_item: 'iron_bars',building: 'Smeltery',     time_s: 60, outputs: [{item:'iron_bars',qty:1}],inputs: [{item:'iron_ore',qty:2}] },
    { id: 'tools',    output_item: 'tools',    building: 'Toolmaker',    time_s: 60, outputs: [{item:'tools',qty:1}],    inputs: [{item:'iron_bars',qty:1},{item:'wood',qty:1}] },
    { id: 'planks',   output_item: 'planks',   building: 'Sawmill',      time_s: 15, outputs: [{item:'planks',qty:1}],   inputs: [{item:'wood',qty:1}] },
  ],

  notice: 'Anno 117 data is community-estimated. Building names and ratios follow Anno-series conventions; tune values once you confirm in-game numbers.',
};

const minecraft = {
  id: 'minecraft',
  name: 'Minecraft',
  emoji: '⛏',
  tagline: 'Classic survival crafting — what do I need to mine?',
  tags: ['crafting', 'per-item'],
  type: 'craft',
  rateUnit: 'items',
  powerUnit: null,

  items: {
    // raw
    oak_log:     { name: 'Oak Log',      emoji: '🪵' },
    cobblestone: { name: 'Cobblestone',  emoji: '🪨' },
    iron_ore:    { name: 'Iron Ore',     emoji: '⛰' },
    gold_ore:    { name: 'Gold Ore',     emoji: '⛰' },
    diamond:     { name: 'Diamond',      emoji: '💎' },
    redstone:    { name: 'Redstone Dust',emoji: '🔴' },
    coal:        { name: 'Coal',         emoji: '⬛' },
    string:      { name: 'String',       emoji: '🧵' },
    // processed
    oak_planks:  { name: 'Oak Planks',   emoji: '🟫' },
    stick:       { name: 'Stick',        emoji: '|' },
    iron_ingot:  { name: 'Iron Ingot',   emoji: '🧱' },
    gold_ingot:  { name: 'Gold Ingot',   emoji: '🟡' },
    torch:       { name: 'Torch',        emoji: '🔦' },
    crafting_table:{ name: 'Crafting Table', emoji: '🟫' },
    furnace:     { name: 'Furnace',      emoji: '🔥' },
    chest:       { name: 'Chest',        emoji: '🗄' },
    iron_pickaxe:{ name: 'Iron Pickaxe', emoji: '⛏' },
    iron_sword:  { name: 'Iron Sword',   emoji: '🗡' },
    bucket:      { name: 'Bucket',       emoji: '🪣' },
    hopper:      { name: 'Hopper',       emoji: '🔻' },
    piston:      { name: 'Piston',       emoji: '🟫' },
    rail:        { name: 'Rail',         emoji: '🟰' },
    bow:         { name: 'Bow',          emoji: '🏹' },
    shield:      { name: 'Shield',       emoji: '🛡' },
  },

  raw: ['oak_log','cobblestone','iron_ore','gold_ore','diamond','redstone','coal','string'],

  buildings: {
    'Crafting Table': { power: 0 },
    'Furnace':        { power: 0 },
  },

  recipes: [
    { id: 'oak_planks', output_item: 'oak_planks', building: 'Crafting Table', time_s: 0, outputs:[{item:'oak_planks',qty:4}], inputs:[{item:'oak_log',qty:1}] },
    { id: 'stick',      output_item: 'stick',      building: 'Crafting Table', time_s: 0, outputs:[{item:'stick',qty:4}],       inputs:[{item:'oak_planks',qty:2}] },
    { id: 'iron_ingot', output_item: 'iron_ingot', building: 'Furnace',        time_s: 0, outputs:[{item:'iron_ingot',qty:1}],  inputs:[{item:'iron_ore',qty:1},{item:'coal',qty:1}] },
    { id: 'gold_ingot', output_item: 'gold_ingot', building: 'Furnace',        time_s: 0, outputs:[{item:'gold_ingot',qty:1}],  inputs:[{item:'gold_ore',qty:1},{item:'coal',qty:1}] },
    { id: 'torch',      output_item: 'torch',      building: 'Crafting Table', time_s: 0, outputs:[{item:'torch',qty:4}],       inputs:[{item:'stick',qty:1},{item:'coal',qty:1}] },
    { id: 'crafting_table', output_item: 'crafting_table', building: 'Crafting Table', time_s: 0, outputs:[{item:'crafting_table',qty:1}], inputs:[{item:'oak_planks',qty:4}] },
    { id: 'furnace',    output_item: 'furnace',    building: 'Crafting Table', time_s: 0, outputs:[{item:'furnace',qty:1}],     inputs:[{item:'cobblestone',qty:8}] },
    { id: 'chest',      output_item: 'chest',      building: 'Crafting Table', time_s: 0, outputs:[{item:'chest',qty:1}],       inputs:[{item:'oak_planks',qty:8}] },
    { id: 'iron_pickaxe', output_item: 'iron_pickaxe', building: 'Crafting Table', time_s: 0, outputs:[{item:'iron_pickaxe',qty:1}], inputs:[{item:'iron_ingot',qty:3},{item:'stick',qty:2}] },
    { id: 'iron_sword', output_item: 'iron_sword', building: 'Crafting Table', time_s: 0, outputs:[{item:'iron_sword',qty:1}],  inputs:[{item:'iron_ingot',qty:2},{item:'stick',qty:1}] },
    { id: 'bucket',     output_item: 'bucket',     building: 'Crafting Table', time_s: 0, outputs:[{item:'bucket',qty:1}],      inputs:[{item:'iron_ingot',qty:3}] },
    { id: 'hopper',     output_item: 'hopper',     building: 'Crafting Table', time_s: 0, outputs:[{item:'hopper',qty:1}],      inputs:[{item:'iron_ingot',qty:5},{item:'chest',qty:1}] },
    { id: 'piston',     output_item: 'piston',     building: 'Crafting Table', time_s: 0, outputs:[{item:'piston',qty:1}],      inputs:[{item:'oak_planks',qty:3},{item:'cobblestone',qty:4},{item:'iron_ingot',qty:1},{item:'redstone',qty:1}] },
    { id: 'rail',       output_item: 'rail',       building: 'Crafting Table', time_s: 0, outputs:[{item:'rail',qty:16}],       inputs:[{item:'iron_ingot',qty:6},{item:'stick',qty:1}] },
    { id: 'bow',        output_item: 'bow',        building: 'Crafting Table', time_s: 0, outputs:[{item:'bow',qty:1}],         inputs:[{item:'stick',qty:3},{item:'string',qty:3}] },
    { id: 'shield',     output_item: 'shield',     building: 'Crafting Table', time_s: 0, outputs:[{item:'shield',qty:1}],      inputs:[{item:'oak_planks',qty:6},{item:'iron_ingot',qty:1}] },
  ],
};

export const GAMES = {
  [satisfactory.id]: satisfactory,
  [anno117.id]:      anno117,
  [minecraft.id]:    minecraft,
};

export const GAME_LIST = [satisfactory, anno117, minecraft];
