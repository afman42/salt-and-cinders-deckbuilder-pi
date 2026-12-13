// Effects are data. Upgrades add the indicated amounts, never modify the base definition.
const make = (id, name, type, rarity, cost, family, text, effects, up = {}, extra = {}) => ({ id, name, type, rarity, cost, family, text, effects, up, ...extra });
export const CARDS = [
 make('saltcut','Saltcut','attack','common',1,'blade','Deal {damage} damage.',{damage:7},{damage:3}),
 make('brace','Breakwater','skill','common',1,'ward','Gain {block} Block.',{block:6},{block:3}),
 make('spark','Cinder Needle','attack','common',1,'fire','Deal {damage} damage. Apply {burn} Burn.',{damage:5,burn:3},{damage:2,burn:2}),
 make('sound','Sound the Deep','skill','common',0,'tide','Draw {draw} cards. Exhaust.',{draw:2},{draw:1},{exhaust:true}),
 make('rake','Coral Rake','attack','common',1,'blade','Deal {damage} damage twice.',{damage:4,hits:2},{damage:2}),
 make('undertow','Undertow','attack','common',1,'tide','Deal {damage} damage. Apply {weak} Weak.',{damage:6,weak:2},{damage:3,weak:1}),
 make('crack','Cracked Seal','attack','common',1,'ink','Deal {damage} damage. Apply {vulnerable} Vulnerable.',{damage:6,vulnerable:2},{damage:3,vulnerable:1}),
 make('shelter','Shell Shelter','skill','common',1,'ward','Gain {block} Block. Draw {draw} card.',{block:5,draw:1},{block:3}),
 make('kindle','Kindle','skill','common',0,'fire','Gain {energy} energy. Exhaust.',{energy:1},{energy:1},{exhaust:true}),
 make('anchor','Anchorfall','attack','uncommon',2,'blade','Deal {damage} damage. Gain {block} Block.',{damage:15,block:7},{damage:5,block:3}),
 make('wave','Scalding Tide','attack','uncommon',2,'tide','ALL foes: {damage} damage and {burn} Burn.',{damage:9,burn:3},{damage:3,burn:2},{aoe:true}),
 make('ash','Ashen Vow','power','uncommon',1,'fire','Gain {strength} Strength for this battle.',{strength:2},{strength:1}),
 make('weave','Pearlweave','power','uncommon',1,'ward','Gain {dexterity} Dexterity for this battle.',{dexterity:2},{dexterity:1}),
 make('salvage','Salvage','skill','common',0,'ink','Discard your oldest other card. Draw {draw}.', {discard:1,draw:2},{draw:1}),
 make('shard','Glass Testament','attack','uncommon',0,'blade','Deal {damage} damage. Exhaust.',{damage:10},{damage:5},{exhaust:true}),
 make('lantern','Lantern Guard','skill','uncommon',2,'ward','Gain {block} Block. Retain this card.',{block:16},{block:5},{retain:true}),
 make('mend','Saltstitch','skill','uncommon',1,'tide','Heal {heal} HP. Exhaust.',{heal:6},{heal:3},{exhaust:true}),
 make('furnace','Pocket Furnace','power','rare',2,'fire','At turn start, apply {aura} Burn to ALL foes.',{aura:3},{aura:2}),
 make('echo','Echo of Embers','attack','uncommon',1,'fire','Deal {damage} damage three times.',{damage:3,hits:3},{damage:1}),
 make('page','Unwritten Page','skill','uncommon',1,'ink','Gain {block} Block. Gain {energy} energy. Draw {draw}.',{block:4,energy:1,draw:1},{block:3,draw:1}),
 make('drown','Drown the Sun','attack','rare',3,'tide','Deal {damage} damage to ALL foes. Apply {weak} Weak.',{damage:25,weak:2},{damage:7},{aoe:true}),
 make('harvest','Cinder Harvest','attack','uncommon',1,'fire','Deal {damage} damage + 2 per Burn on target.',{damage:7,harvest:2},{damage:4}),
 make('memory','Shed a Memory','skill','uncommon',0,'ink','Discard oldest other card. Gain {block} Block.',{discard:1,block:8},{block:4}),
 make('scavenger','Wreckpicker','power','rare',1,'ink','Whenever you discard a card, gain {scavenge} Block.',{scavenge:3},{scavenge:2}),
 make('oath','Last Lighthouse','power','rare',3,'ward','At turn start, gain {regenBlock} Block and heal {regen} HP.',{regenBlock:5,regen:2},{regenBlock:3,regen:1}),
 make('tithe','Blood Tithe','skill','uncommon',0,'fire','Lose 3 HP. Gain {energy} energy. Draw {draw}.',{losehp:3,energy:2,draw:1},{draw:1},{exhaust:true}),
 make('harpoon','Widow’s Harpoon','attack','uncommon',2,'blade','Deal {damage} damage. Apply {vulnerable} Vulnerable.',{damage:18,vulnerable:2},{damage:6}),
 make('mist','Merciful Fog','skill','uncommon',1,'tide','Gain {block} Block. ALL foes: {weak} Weak.',{block:7,weak:2},{block:3,weak:1},{aoe:true}),
 make('star','Star Beneath','attack','rare',2,'ink','Deal {damage} damage. Draw {draw}. Retain.',{damage:18,draw:2},{damage:6},{retain:true}),
 make('shells','Nine White Shells','skill','rare',2,'ward','Gain {block} Block. ALL foes: {vulnerable} Vulnerable.',{block:18,vulnerable:2},{block:6},{aoe:true}),
 make('wake','Funeral Wake','attack','rare',2,'fire','ALL foes: {damage} damage and {burn} Burn. Exhaust.',{damage:16,burn:6},{damage:4,burn:3},{aoe:true,exhaust:true}),
 make('drift','Driftwood Knife','attack','common',0,'blade','Deal {damage} damage. Draw {draw}. Exhaust.',{damage:4,draw:1},{damage:3},{exhaust:true})
];
export const CARD_BY_ID = Object.fromEntries(CARDS.map(c=>[c.id,c]));
export function cardData(ref) { const c = CARD_BY_ID[ref.id]; const effects = {...c.effects}; if (ref.plus) for (const [k,v] of Object.entries(c.up)) effects[k] = (effects[k]||0)+v; return {...c,effects,name:c.name+(ref.plus?'+':''),text:c.text.replace(/\{(\w+)\}/g,(_,k)=>effects[k])}; }
export const starter = () => ['saltcut','saltcut','saltcut','saltcut','brace','brace','brace','spark','undertow','sound'].map((id,i)=>({id,uid:i+1,plus:false}));
export const RELICS = [
 {id:'coal',name:'Undying Coal',icon:'fire',text:'Begin every battle with +1 Strength.'},
 {id:'shell',name:'Pilgrim’s Shell',icon:'ward',text:'Begin every battle with 6 Block.'},
 {id:'compass',name:'Drowned Compass',icon:'compass',text:'Draw 1 extra card at the start of each turn.'},
 {id:'pearl',name:'Living Pearl',icon:'tide',text:'Heal 4 HP after each victory.'},
 {id:'coin',name:'Ferryman’s Toll',icon:'coin',text:'Earn 15 extra gold after each victory.'},
 {id:'quill',name:'Ember Quill',icon:'ink',text:'Your attacks apply 1 extra Burn.'},
 {id:'glass',name:'Sea Glass Heart',icon:'heart',text:'Gain 12 maximum HP and heal 12 when acquired.'},
 {id:'bell',name:'Last Bell',icon:'bell',text:'Gain 1 additional energy on your first turn.'},
 {id:'ribbon',name:'Mourning Ribbon',icon:'blade',text:'Gain 1 Dexterity at the start of battle.'},
 {id:'anchor',name:'Tiny Anchor',icon:'anchor',text:'Gain 2 Block at the start of every turn.'}
];
export const POTIONS = {
 ember:{name:'Bottled Dawn',icon:'fire',text:'Deal 18 damage to ALL foes.'},
 ward:{name:'Liquid Glass',icon:'ward',text:'Gain 16 Block.'},
 tide:{name:'Second Breath',icon:'tide',text:'Heal 15 HP and draw 2 cards.'}
};
