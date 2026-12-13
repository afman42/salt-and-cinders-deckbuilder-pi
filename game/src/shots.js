import {newRun,startBattle,addCard,addRelic,cardData} from './engine.js';
export function shotScene(mode,seed){const s=newRun(seed);if(mode==='title'){s.screen='title';return s;}
 ['shell','quill','compass'].forEach(r=>addRelic(s,r));s.gold=138;s.hp=54;s.stats={rooms:3,drafted:3,damage:147,turns:11};
 ['wave','lantern','harvest','ash','page','crack','mend'].forEach(id=>addCard(s,id));
 const route=['0-1','1-1','2-1'];route.forEach(id=>s.map.find(n=>n.id===id).visited=true);s.current='2-1';s.floor=3;
 if(mode==='map'){s.screen='map';return s;}
 startBattle(s,'battle',['crab','scribe']);s.turn=3;s.energy=2;s.block=11;s.hp=54;s.potions=['ember','ward','tide'];s.enemies[0].hp=23;s.enemies[0].burn=4;s.enemies[0].vulnerable=2;s.enemies[0].intent={type:'attack',value:5,hits:2};s.enemies[1].hp=29;s.enemies[1].block=6;s.enemies[1].intent={type:'debuff',status:'weak',value:2};s.strength=3;s.dexterity=1;
 const ids=['harpoon','spark','wave','lantern','page','ash'];s.hand=ids.map((id,i)=>({id,uid:100+i,plus:false}));s.draw=s.deck.slice(0,7);s.discard=s.deck.slice(7,11);s.log=['Cinder Needle applied 4 Burn.','Breakwater granted 11 Block.','The tide is turning. Choose your next memory.'];s.fx=[];
 if(mode==='reward'){s.screen='reward';s.reward={gold:37,cards:['wake','weave','star'].map((id,i)=>({id,plus:false,uid:150+i})),relic:'quill',potion:'ward',taken:false};}
 return s;
}
