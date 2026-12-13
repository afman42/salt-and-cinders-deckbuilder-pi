import assert from 'node:assert/strict';
const base='http://127.0.0.1:9227';
const pages=await fetch(base+'/json').then(r=>r.json());
const socket=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
await new Promise(r=>socket.addEventListener('open',r,{once:true}));
let seq=0;const pending=new Map(),errors=[],requests=[];
socket.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);if(m.method==='Network.requestWillBeSent')requests.push(m.params.request.url);});
function cmd(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});}
async function js(expression){const r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
async function page(path){await cmd('Page.navigate',{url:'http://127.0.0.1:8843/'+path});for(let i=0;i<100;i++){if(await js('window.__ready===true').catch(()=>false))return;await new Promise(r=>setTimeout(r,40));}throw new Error('page not ready');}
const click=action=>js(`document.querySelector('[data-action="${action}"]').click()`);
await cmd('Runtime.enable');await cmd('Page.enable');await cmd('Network.enable');
await cmd('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await page('?seed=7');await js('localStorage.clear()');await page('?seed=7');
assert.equal(await js('__gameState.screen'),'title');
await click('help');assert.equal(await js('!!document.querySelector(".help-grid")'),true);await click('close');
await click('start');assert.equal(await js('__gameState.screen'),'map');
await click('node-0-0');assert.equal(await js('__gameState.screen'),'battle');
await click('deck');assert.equal(await js('document.querySelectorAll(".deck-grid .card").length'),10);await click('close');
await click('map');assert.equal(await js('!!document.querySelector(".map-modal")'),true);await click('close');
await click('title');await click('continue');assert.equal(await js('__gameState.screen'),'battle');
let actions=0;
while(await js('__gameState.screen')==='battle'&&actions++<100){const i=await js(`__gameState.hand.findIndex(c=>({saltcut:1,brace:1,spark:1,undertow:1,sound:0}[c.id]??99)<=__gameState.energy)`);if(i<0){await click('end');continue;}await click('card-'+i);const target=await js('__gameState.selected!==null?__gameState.enemies.findIndex(e=>e.hp>0):-1');if(target>=0)await click('enemy-'+target);}
assert.equal(await js('__gameState.screen'),'reward');await click('draft-0');assert.equal(await js('__gameState.screen'),'map');assert.equal(await js('__gameState.deck.length'),11);
console.log('PASS real UI: title → help → map → battle → deck/map overlays → continue → legal victory → draft → map');
await page('?seed=7');await click('start');const visited=new Set();let moves=0;
while(moves++<500){const s=await js('JSON.parse(JSON.stringify(__gameState))');visited.add(s.screen);if(['victory','defeat'].includes(s.screen))break;
 if(s.screen==='map'){const here=s.map.find(n=>n.id===s.current),links=here?here.links:s.map.filter(n=>n.row===0).map(n=>n.id);const score={rest:10,event:8,battle:5,elite:1,shop:7,boss:10};const nodes=links.map(id=>s.map.find(n=>n.id===id)).sort((a,b)=>score[b.type]-score[a.type]);await click('node-'+nodes[0].id);}
 else if(s.screen==='battle'){
 const potion=s.hp<40?s.potions.indexOf('tide'):s.potions.indexOf('ember');if(potion>=0){await click('potion-'+potion);continue;}
 const choice=await js(`import('./src/cards.js').then(({cardData})=>{const s=__gameState,incoming=s.enemies.reduce((a,e)=>a+(e.hp>0&&e.intent.type==='attack'?e.intent.value*(e.intent.hits||1):0),0);return s.hand.map((r,i)=>({c:cardData(r),i})).filter(({c})=>c.cost<=s.energy).map(({c,i})=>({i,score:(c.effects.damage||0)*(c.effects.hits||1)*(c.aoe?s.enemies.filter(e=>e.hp>0).length:1)+Math.min(Math.max(0,incoming-s.block),c.effects.block||0)*1.2+(c.effects.burn||0)*3+(c.effects.strength||0)*9+(c.effects.aura||0)*12+(c.effects.energy||0)*7+(c.effects.draw||0)*3+(c.effects.heal||0)*2})).sort((a,b)=>b.score-a.score)[0]?.i??-1})`);
 if(choice<0){await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'e',code:'KeyE'});await cmd('Input.dispatchKeyEvent',{type:'keyUp',key:'e',code:'KeyE'});}else{await click('card-'+choice);const target=await js('__gameState.selected!==null?__gameState.enemies.reduce((best,e,i)=>e.hp>0&&(best<0||e.hp<__gameState.enemies[best].hp)?i:best,-1):-1');if(target>=0)await click('enemy-'+target);}}
 else if(s.screen==='reward'){const priorities=['furnace','ash','oath','wave','wake','harpoon','anchor','harvest','rake','spark','weave','mend','drown'];const choices=s.reward.cards.map((c,i)=>({i,rank:priorities.indexOf(c.id)})).filter(c=>c.rank>=0).sort((a,b)=>a.rank-b.rank);await click(choices.length?'draft-'+choices[0].i:'skip');}
 else if(s.screen==='rest'){if(s.hp<s.maxHp*.75)await click('rest-heal');else{await click('rest-upgrade');assert(await js('!!document.querySelector(".deck-grid .upgraded")'));await click('upgrade-'+s.deck.find(c=>!c.plus).uid);}}
 else if(s.screen==='shop'){if(s.gold>=95)await click('buy-relic');await click('leave');}
 else if(s.screen==='event'){await click('event-'+(s.event==='choir'?1:s.event==='ferryman'?0:2));if(!await js('!!__gameState.eventResult'))await click('event-2');await click('leave');}
}
assert.equal(await js('__gameState.screen'),'victory');assert.equal(await js('__gameState.stats.rooms'),8);console.log('PASS complete expedition via real UI and keyboard: seed 7, boss victory, rooms 8/8, screens '+[...visited].join(', '));
for(const scene of ['battle','map','reward','title']){await page('?shot='+scene+'&seed=7');const facts=await js(`({screen:__gameState.screen,width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,topbar:!!document.querySelector('.topbar'),cards:document.querySelectorAll('.card').length,hand:document.querySelector('.hand')?.getBoundingClientRect().toJSON(),footer:document.querySelector('footer').getBoundingClientRect().toJSON(),htmlHeight:document.documentElement.scrollHeight,cardRects:[...document.querySelectorAll('.hand .card')].map(e=>({name:e.querySelector('h3').textContent,...e.getBoundingClientRect().toJSON()}))})`);assert.equal(facts.screen,scene);assert.equal(facts.overflow,false);console.log(scene,JSON.stringify(facts));assert(facts.htmlHeight<=901);}
assert.equal(errors.length,0,JSON.stringify(errors));assert.equal(requests.filter(u=>!u.startsWith('http://127.0.0.1:8843/')&&!u.startsWith('data:')).length,0);
console.log('PASS all screenshot scenes, no overflow, no JS exceptions, no external requests');
socket.close();
