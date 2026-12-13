import {random,pick,shuffle} from './rng.js';
import {CARDS,cardData,starter,RELICS} from './cards.js';
import {makeEnemy,setIntent,ENCOUNTERS} from './enemies.js';
export {cardData};
export const has = (s,id) => s.relics.includes(id);
export function generateMap(seed) {
 const r={rng:seed^0x319fade}; const nodes=[];
 const types=[['battle','battle','battle'],['event','battle','shop'],['battle','elite','event'],['rest','shop','battle'],['elite','battle','event'],['event','battle','shop'],['rest','rest','rest'],['boss']];
 for(let row=0;row<8;row++) { const choices=row===0||row===6||row===7?types[row]:shuffle(r,types[row]); for(let col=0;col<choices.length;col++) nodes.push({id:`${row}-${col}`,row,col,type:choices[col],x:choices.length===1?50:24+col*26+(random(r)-.5)*7,y:88-row*10.5,links:[],visited:false}); }
 for(const n of nodes) { const next=nodes.filter(m=>m.row===n.row+1); n.links=next.filter(m=>next.length===1||Math.abs(m.col-n.col)<=1).map(m=>m.id); }
 return nodes;
}
export function newRun(seed=7) {
 seed=Number(seed)>>>0;return {version:1,seed,rng:seed,screen:'map',hp:72,maxHp:72,gold:85,block:0,energy:3,maxEnergy:3,deck:starter(),nextUid:11,relics:['coal'],potions:['ember',null,null],map:generateMap(seed),current:null,floor:0,hand:[],draw:[],discard:[],exhaust:[],enemies:[],weak:0,vulnerable:0,burn:0,strength:0,dexterity:0,powers:{},stats:{rooms:0,drafted:0,damage:0,turns:0},log:[],fx:[],turn:0,selected:null,reward:null,shop:null,event:null,roomDone:false};
}
export function reachable(s) { return s.current?s.map.find(n=>n.id===s.current).links:s.map.filter(n=>n.row===0).map(n=>n.id); }
export function travel(s,id) {
 if(s.screen!=='map'||!reachable(s).includes(id)) return false;
 const n=s.map.find(n=>n.id===id); n.visited=true;s.current=id;s.floor=n.row+1;s.roomDone=false;
 if(['battle','elite','boss'].includes(n.type)) startBattle(s,n.type);
 else if(n.type==='shop') {s.screen='shop';s.shop={cards:rewardCards(s).map((c,i)=>({ref:c,price:[45,60,75][i],sold:false})),relic:pick(s,RELICS.filter(r=>!has(s,r.id)))?.id,relicSold:false,potion:pick(s,['ember','ward','tide']),potionSold:false,removed:false};}
 else if(n.type==='event') {s.screen='event';s.event=pick(s,['well','ledger','ferryman','choir']);s.eventResult=null;}
 else s.screen='rest';
 return true;
}
export function finishRoom(s) {if(!s.roomDone){s.stats.rooms++;s.roomDone=true;}s.screen='map';s.selected=null;}
export function addCard(s,id,plus=false) {const ref={id,plus,uid:s.nextUid++};s.deck.push(ref);return ref;}
export function addRelic(s,id) {if(!id||has(s,id))return; s.relics.push(id);if(id==='glass'){s.maxHp+=12;s.hp=Math.min(s.maxHp,s.hp+12);}}
export function heal(s,n){s.hp=Math.min(s.maxHp,s.hp+n);}
export function record(s,message){s.log.push(message);s.log=s.log.slice(-6);}
export function float(s,target,text,kind='damage'){s.fx.push({target,text,kind});}
export function drawCards(s,n) {
 for(let i=0;i<n&&s.hand.length<10;i++) { if(!s.draw.length) {if(!s.discard.length)break;s.draw=shuffle(s,s.discard);s.discard=[];record(s,'The tide returns your discarded cards.');} s.hand.push(s.draw.pop()); }
}
export function startBattle(s,kind='battle',ids=null) {
 s.screen='battle';s.battleKind=kind;s.turn=0;s.block=0;s.energy=0;s.weak=0;s.vulnerable=0;s.burn=0;s.strength=has(s,'coal')?1:0;s.dexterity=has(s,'ribbon')?1:0;s.powers={};s.hand=[];s.discard=[];s.exhaust=[];s.draw=shuffle(s,s.deck.map(c=>({...c})));s.selected=null;s.log=[];s.fx=[];
 const encounter=ids||(kind==='boss'?['archivist']:kind==='elite'?[pick(s,['bellkeeper','widow'])]:pick(s,ENCOUNTERS.slice(0,Math.min(ENCOUNTERS.length,2+s.floor))));
 s.enemies=encounter.map((id,i)=>makeEnemy(id,`enemy-${i}`,kind==='battle'?Math.max(0,s.floor-2)*2:0));
 beginTurn(s);if(has(s,'shell'))s.block+=6;
 record(s,kind==='boss'?'The final page opens. The Archivist remembers you.':'The drowned stir. Read their intent before you act.');
}
export function damageAmount(attacker,target,base) {return Math.max(0,Math.floor((base+(attacker.strength||0))*(attacker.weak>0?.75:1)*(target.vulnerable>0?1.5:1)));}
export function hurt(s,target,amount,ignoreBlock=false) {
 const blocked=ignoreBlock?0:Math.min(target.block||0,amount);if(!ignoreBlock)target.block=Math.max(0,(target.block||0)-amount);
 const loss=Math.min(target.hp,Math.max(0,amount-blocked));target.hp-=loss;if(target!==s)s.stats.damage+=loss;
 float(s,target===s?'player':target.uid,loss?`−${loss}`:`${blocked} blocked`,loss?'damage':'block');return loss;
}
export function gainBlock(s,n) {const v=n+s.dexterity;s.block+=v;float(s,'player',`+${v}`,'block');}
function tickBurn(s,target){if(target.burn>0){hurt(s,target,target.burn,true);target.burn--;}}
export function beginTurn(s) {
 s.turn++;s.stats.turns++;s.block=0;s.energy=3+(s.turn===1&&has(s,'bell')?1:0);
 if(has(s,'anchor'))s.block+=2;
 if(s.powers.regenBlock)s.block+=s.powers.regenBlock;
 if(s.powers.regen)heal(s,s.powers.regen);
 if(s.powers.aura)for(const e of s.enemies.filter(e=>e.hp>0))e.burn+=s.powers.aura;
 drawCards(s,5+(has(s,'compass')?1:0));
}
function discardOne(s,ref){s.discard.push(ref);if(s.powers.scavenge)s.block+=s.powers.scavenge;}
export function playable(s,index){const ref=s.hand[index];return s.screen==='battle'&&!!ref&&cardData(ref).cost<=s.energy;}
export function playCard(s,index,targetIndex=0) {
 if(!playable(s,index))return false;
 const ref=s.hand[index],c=cardData(ref),v=c.effects;
 const targeted=c.type==='attack'||(!c.aoe&&(v.burn||v.weak||v.vulnerable));
 const target=s.enemies[targetIndex]; if(targeted&&!c.aoe&&(!target||target.hp<=0))return false;
 s.hand.splice(index,1);s.energy-=c.cost;s.selected=null;
 const targets=c.aoe?s.enemies.filter(e=>e.hp>0):(targeted?[target]:[]);
 for(const e of targets) {
 if(v.damage)for(let h=0;h<(v.hits||1)&&e.hp>0;h++)hurt(s,e,damageAmount(s,e,v.damage+(v.harvest?e.burn*v.harvest:0)));
 for(const status of ['burn','weak','vulnerable'])if(v[status]&&e.hp>0)e[status]+=v[status];
 if(has(s,'quill')&&c.type==='attack'&&e.hp>0)e.burn++;
 }
 if(v.block)gainBlock(s,v.block);
 if(v.strength)s.strength+=v.strength;
 if(v.dexterity)s.dexterity+=v.dexterity;
 if(v.heal)heal(s,v.heal);
 if(v.energy)s.energy+=v.energy;
 for(const k of ['aura','scavenge','regen','regenBlock'])if(v[k])s.powers[k]=(s.powers[k]||0)+v[k];
 if(v.discard&&s.hand.length){const discarded=s.hand.shift();discardOne(s,discarded);record(s,`${cardData(discarded).name} returned to the tide.`);}
 if(v.draw)drawCards(s,v.draw);
 if(v.losehp)hurt(s,s,v.losehp,true);
 if(c.exhaust||c.type==='power')s.exhaust.push(ref);else s.discard.push(ref);
 record(s,`${c.name} played.`);checkOutcome(s);return true;
}
export function executeIntent(s,e) {
 if(e.hp<=0)return;const i=e.intent;
 if(i.type==='attack')for(let h=0;h<(i.hits||1)&&s.hp>0;h++)hurt(s,s,damageAmount(e,s,i.value));
 else if(i.type==='defend')e.block+=i.value;
 else if(i.type==='buff')e.strength+=i.value;
 else if(i.type==='debuff') {s[i.status]+=i.value;float(s,'player',`${i.status} +${i.value}`,'status');}
 record(s,`${e.name}: ${i.type==='attack'?`${i.value} × ${i.hits||1} attack`:i.type}.`);
}
export function endTurn(s) {
 if(s.screen!=='battle')return false;s.selected=null;
 const retained=[];for(const ref of s.hand) {if(cardData(ref).retain)retained.push(ref);else discardOne(s,ref);}s.hand=retained;
 tickBurn(s,s);if(s.hp<=0){checkOutcome(s);return true;}
 const previousVulnerable=s.vulnerable;
 s.weak=Math.max(0,s.weak-1);
 // Newly applied player debuffs must survive into the following player turn.
 for(const e of s.enemies){if(e.hp<=0)continue;e.block=0;tickBurn(s,e);if(e.hp<=0)continue;executeIntent(s,e);for(const k of ['weak','vulnerable'])e[k]=Math.max(0,e[k]-1);e.step++;setIntent(e);if(s.hp<=0)break;}
 if(previousVulnerable>0)s.vulnerable=Math.max(0,s.vulnerable-1);
 if(!checkOutcome(s))beginTurn(s);return true;
}
export function rewardCards(s) {return shuffle(s,CARDS.filter(c=>!['saltcut','brace'].includes(c.id))).slice(0,3).map(c=>({id:c.id,plus:false,uid:s.nextUid++}));}
export function checkOutcome(s) {
 if(s.hp<=0){s.screen='defeat';s.selected=null;return true;}
 if(s.enemies.every(e=>e.hp<=0)) {
 if(s.battleKind==='boss'){s.stats.rooms++;s.screen='victory';return true;}
 const gold=23+Math.floor(random(s)*15)+(s.battleKind==='elite'?20:0)+(has(s,'coin')?15:0);s.gold+=gold;
 if(has(s,'pearl'))heal(s,4);
 const relic=s.battleKind==='elite'?pick(s,RELICS.filter(r=>!has(s,r.id)))?.id:null;if(relic)addRelic(s,relic);
 const potion=random(s)<.38?pick(s,['ember','ward','tide']):null;if(potion){const slot=s.potions.indexOf(null);if(slot>=0)s.potions[slot]=potion;}
 s.reward={gold,cards:rewardCards(s),relic,potion,taken:false};s.screen='reward';s.selected=null;return true;
 }return false;
}
export function draftReward(s,index) {if(s.screen!=='reward'||s.reward.taken)return false;if(index!==null){const c=s.reward.cards[index];if(!c)return false;addCard(s,c.id,c.plus);s.stats.drafted++;}s.reward.taken=true;finishRoom(s);return true;}
export function usePotion(s,slot) {if(s.screen!=='battle'||!s.potions[slot])return false;const p=s.potions[slot];s.potions[slot]=null;if(p==='ember')for(const e of s.enemies.filter(e=>e.hp>0))hurt(s,e,18);if(p==='ward')gainBlock(s,16);if(p==='tide'){heal(s,15);drawCards(s,2);}record(s,'The bottle breaks. A small mercy.');checkOutcome(s);return true;}
export function restHeal(s){if(s.screen!=='rest')return false;heal(s,Math.ceil(s.maxHp*.3));finishRoom(s);return true;}
export function upgrade(s,uid){if(s.screen!=='rest')return false;const c=s.deck.find(c=>c.uid===uid);if(!c||c.plus)return false;c.plus=true;finishRoom(s);return true;}
export function shopBuy(s,kind,index=0) {
 if(s.screen!=='shop')return false;const shop=s.shop;
 if(kind==='card'){const item=shop.cards[index];if(!item||item.sold||s.gold<item.price)return false;s.gold-=item.price;addCard(s,item.ref.id);item.sold=true;}
 else if(kind==='relic'){if(!shop.relic||shop.relicSold||s.gold<95)return false;s.gold-=95;addRelic(s,shop.relic);shop.relicSold=true;}
 else if(kind==='potion'){const slot=s.potions.indexOf(null);if(shop.potionSold||s.gold<28||slot<0)return false;s.gold-=28;s.potions[slot]=shop.potion;shop.potionSold=true;}
 else if(kind==='remove'){if(shop.removed||s.gold<40||s.deck.length<=1)return false;const pos=s.deck.findIndex(c=>c.uid===index);if(pos<0)return false;s.gold-=40;s.deck.splice(pos,1);shop.removed=true;}
 else return false;return true;
}
export const EVENTS={
 well:{name:'The Well of Small Mercies',line:'A voice below the water offers to stitch your wounds. It asks for something warm.',choices:['Pay 30 gold · heal 24 HP','Offer 8 HP · gain a rare card','Leave the well in silence']},
 ledger:{name:'A Debt Written in Salt',line:'A ledger floats open. Your name is already inside. A single blank line waits beneath it.',choices:['Lose 7 maximum HP · gain 80 gold','Pay 40 gold · upgrade two cards','Close the ledger']},
 ferryman:{name:'The Last Ferryman',line:'“No boat,” he says. “But I still collect.” A relic glows beneath his coat.',choices:['Pay 50 gold · gain a relic','Lose 12 HP · gain a relic','Walk the flooded causeway']},
 choir:{name:'Choir of Empty Shells',line:'The shells remember a song you have never heard. The melody could become a weapon.',choices:['Take Scalding Tide · lose 6 HP','Rest in the song · heal 12 HP','Listen, then leave']}
};
export function eventChoice(s,index) {
 if(s.screen!=='event'||s.eventResult)return false;
 let text='You leave with your memories intact.';
 if(index<2){
 if(s.event==='well'){if(index===0){if(s.gold<30)return false;s.gold-=30;heal(s,24);text='The water closes your wounds. Healed 24 HP.';}else{if(s.hp<=8)return false;hurt(s,s,8,true);const c=pick(s,CARDS.filter(c=>c.rarity==='rare'));addCard(s,c.id);text=`A memory becomes ${c.name}.`;}}
 if(s.event==='ledger'){if(index===0){s.maxHp=Math.max(10,s.maxHp-7);s.hp=Math.min(s.hp,s.maxHp);s.gold+=80;text='The ledger drinks seven years. Gained 80 gold.';}else{if(s.gold<40)return false;s.gold-=40;shuffle(s,s.deck.filter(c=>!c.plus)).slice(0,2).forEach(c=>c.plus=true);text='Two memories sharpened. Two cards upgraded.';}}
 if(s.event==='ferryman'){if(index===0){if(s.gold<50)return false;s.gold-=50;}else{if(s.hp<=12)return false;hurt(s,s,12,true);}const r=pick(s,RELICS.filter(r=>!has(s,r.id)));addRelic(s,r?.id);text=r?`${r.name} is yours. The ferryman nods.`:'The ferryman has nothing left to give.';}
 if(s.event==='choir'){if(index===0){if(s.hp<=6)return false;hurt(s,s,6,true);addCard(s,'wave');text='Scalding Tide joins your deck.';}else{heal(s,12);text='For a moment, the sea is kind. Healed 12 HP.';}}
 }s.eventResult=text;return true;
}
