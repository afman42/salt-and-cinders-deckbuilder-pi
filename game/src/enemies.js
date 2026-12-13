const attack = (value,hits=1) => ({type:'attack',value,hits});
const defend = value => ({type:'defend',value});
const buff = value => ({type:'buff',value});
const debuff = (value,status) => ({type:'debuff',value,status});
export const FOES = {
 crab:{name:'Ossuary Crab',hp:32,form:'crab',color:'#c68e67',pattern:[attack(8),defend(9),attack(5,2)]},
 wisp:{name:'Brine Wisp',hp:24,form:'wisp',color:'#7bc6bd',pattern:[debuff(2,'weak'),attack(7),attack(5,2)]},
 diver:{name:'Hollow Diver',hp:39,form:'diver',color:'#a8a177',pattern:[attack(10),defend(10),attack(13)]},
 eel:{name:'Inkspine Eel',hp:28,form:'eel',color:'#a193ba',pattern:[attack(4,3),debuff(2,'vulnerable'),attack(10)]},
 monk:{name:'Siltbound Monk',hp:38,form:'monk',color:'#90a99b',pattern:[buff(2),attack(9),defend(8),attack(6,2)]},
 moth:{name:'Candle Moth',hp:26,form:'moth',color:'#eeb57d',pattern:[debuff(4,'burn'),attack(8),attack(4,2)]},
 hound:{name:'Cinderjaw Hound',hp:34,form:'hound',color:'#d37759',pattern:[attack(9),buff(2),attack(6,2)]},
 scribe:{name:'Drowned Scribe',hp:35,form:'scribe',color:'#93b2b0',pattern:[debuff(2,'weak'),attack(11),defend(12)]},
 bellkeeper:{name:'The Bellkeeper',hp:88,form:'diver',color:'#d1b775',elite:true,pattern:[attack(14),buff(3),attack(7,3),defend(16)]},
 widow:{name:'Mother of Salt',hp:80,form:'moth',color:'#bc8ca8',elite:true,pattern:[debuff(3,'vulnerable'),attack(8,2),debuff(5,'burn'),attack(20)]},
 archivist:{name:'The Archivist',hp:158,form:'archivist',color:'#ddb77d',boss:true,pattern:[attack(12),debuff(2,'weak'),attack(6,3),defend(15)]}
};
export function makeEnemy(id,uid,scale=0) { const d=FOES[id]; return {...d,id,uid,maxHp:d.hp+scale,hp:d.hp+scale,block:0,weak:0,vulnerable:0,burn:0,strength:0,step:0,phase:1,intent:{...d.pattern[0]}}; }
export function setIntent(e) { if(e.boss && e.hp<=e.maxHp/2) e.phase=2; const i={...e.pattern[e.step%e.pattern.length]}; if(e.phase===2) { if(i.type==='attack') i.value+=4; if(i.type==='defend') {i.type='buff';i.value=3;} } e.intent=i; }
export const ENCOUNTERS = [['crab','wisp'],['diver'],['eel','moth'],['monk','crab'],['hound','scribe'],['wisp','eel','crab'],['diver','moth'],['scribe','monk']];
