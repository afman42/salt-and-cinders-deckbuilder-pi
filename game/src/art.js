// All marks and creatures are original inline vector drawings, with no external resources.
const paths={
 blade:'M7 27 25 7l3-3 1 6L12 29l-5-2Zm1-7 10 10M4 30l5-5',
 ward:'M16 3 28 8v9c-1 8-12 13-12 13S5 25 4 17V8l12-5Zm0 5v17M9 12h14',
 fire:'M17 2c4 10-3 10 3 16 3-2 4-5 3-8 11 12 5 21-7 21C4 31 1 20 10 11c-1 7 3 9 4 7 4-5-2-9 3-16Z',
 tide:'M2 17c6-10 10 10 16 0s10 10 13 0M2 24c6-10 10 10 16 0s10 10 13 0M16 2c-1 5-6 8-6 11',
 ink:'M6 26 22 4l7-2-1 8L9 28l-6 2 3-4Zm6-7 8 1M16 13h8',
 coin:'M28 16A12 12 0 1 1 4 16a12 12 0 1 1 24 0ZM19 10h-6v6h6v6h-7M16 7v18',
 heart:'M16 28S2 19 3 10c1-9 12-8 13-1 3-7 13-7 13 1 1 9-13 18-13 18Z',
 compass:'M16 2v4m0 20v4M2 16h4m20 0h4M27 16a11 11 0 1 1-22 0 11 11 0 0 1 22 0ZM21 11l-3 8-7 3 3-8 7-3Z',
 bell:'M5 24h22l-4-6V11a7 7 0 0 0-14 0v7l-4 6Zm8 4h6M16 1v3',
 anchor:'M16 9v20M9 15h14M3 20c0 12 26 12 26 0l-5 3M3 20l5 3M20 5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 eye:'M2 16S8 6 16 6s14 10 14 10-6 10-14 10S2 16 2 16Zm19 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
 skull:'M8 23V18C-2-1 34-1 24 18v5H8Zm4 0v6m8-6v6m-7-6h6M9 12h3m8 0h3',
 rest:'M3 27h26M9 27l7-18 7 18M6 18l20 8M6 26l20-8M14 3l2 2 2-2',
 shop:'M3 13 7 4h18l4 9H3Zm3 0v15h20V13M12 28V18h8v10M9 6v7m7-7v7m7-7v7',
 event:'M11 9c0-8 15-8 15 0 0 5-10 5-10 12M16 26v3',
 boss:'M5 27h22M8 27l-4-15 8 5 4-13 4 13 8-5-4 15M8 7l-3-3m19 3 3-3',
 map:'M3 6l9-3 8 4 9-3v23l-9 3-8-4-9 3V6Zm9-3v23m8-19v23',
 deck:'M5 7h18v23H5V7Zm4-4h18v23M9 13h10m-10 5h10m-10 5h7',
 energy:'M19 2 6 19h9l-2 12 14-19h-10l2-10Z',
 weak:'M4 5l7 10-7 4 10 8M28 5l-7 10 7 4-10 8M14 3h4v12h-4Z',
 vulnerable:'M16 3 30 28H2L16 3Zm0 9v7m0 4v2',
 strength:'M5 23l3-9 4 3 3-12h6l-1 9 7 4v9H7l-2-4Z',
 draw:'M4 9h16v21H4V9Zm5-5h16v21M15 13v11m-4-4 4 4 4-4',
 mute:'M4 12h6l8-7v22l-8-7H4v-8Zm20-4c7 5 7 12 0 16',
 close:'M7 7l18 18M25 7 7 25',
 check:'M5 17l7 7L28 6',
 potion:'M12 3h8m-7 0v8L6 24c-3 7 23 7 20 0l-7-13V3M9 20h14',
 turn:'M5 11h15c11 0 11 16 0 16h-6M12 4l-7 7 7 7'
};
export function icon(name,cls='') {return `<svg class="icon ${cls}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.eye}"/></svg>`;}
export function motif(family,seed=0){const i=paths[family]||paths.ink;return `<svg class="motif" viewBox="0 0 180 108" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="90" cy="54" r="39" opacity=".16"/><circle cx="90" cy="54" r="31" opacity=".3"/><path d="M9 54h36m90 0h36M90 5v13m0 72v13M22 20l22 12m92 44 22 12M22 88l22-12m92-44 22-12" opacity=".35"/><path d="M60 80 90 18l30 62Z" opacity=".13"/><g transform="translate(66 29) scale(1.5)" stroke-width="1.2"><path d="${i}"/></g><path d="M31 54l5-5 5 5-5 5Zm108 0 5-5 5 5-5 5Z" fill="currentColor" opacity=".5"/></g></svg>`;}
export function figure(form,color='#d4b47e',hero=false){
 const shapes={
 hero:`<path d="M72 127 55 244 102 263 140 250 121 124Z" fill="url(#cloak)"/><path d="M81 132 64 243l40 13-5-103 28 94 10-5-23-113" fill="#19464a" stroke="#61817a"/><path d="m74 138-28 49 9 17 38-58m20-8 30 50-11 12-32-52" fill="#364e4e"/><path d="M81 94q19-49 39 0l4 49-47 0Z" fill="#172c33" stroke="#9f9e7e"/><path d="m83 109 16-10 18 10-5 22-25-2Z" fill="#c3b79b"/><path d="m87 112 9 2m6 0 8-2" stroke="#163138" stroke-width="3"/><path d="M62 195 42 282m-8-25 21 6" stroke="#d5bc85" stroke-width="5"/><path d="m126 193 16 4v27h-25v-27Z" fill="#203536" stroke="#c79a58"/><path d="M122 202h15v16h-15Z" fill="#e9a45b"/><path d="M126 216q-6-9 4-14 9 9-1 14" fill="#ffdc8e"/>`,
 crab:`<path d="m70 176-41-33-11 36 35 14-35 28m48-16-42 28 23 15m81-72 41-33 11 36-35 14 35 28m-48-16 42 28-23 15" fill="none" stroke="${color}" stroke-width="9"/><path d="M49 194Q45 128 98 126q57-1 54 68l-25 29H72Z" fill="url(#body)"/><path d="m58 175 19-27 23 9 22-9 20 27-16 29-51-2Z" fill="#2c4a47" stroke="${color}"/><path d="m79 149-7-29m44 29 7-29" stroke="${color}" stroke-width="6"/><circle cx="72" cy="117" r="6" fill="#ffe2a5"/><circle cx="123" cy="117" r="6" fill="#ffe2a5"/><path d="m82 188 17 11 16-11" fill="none" stroke="${color}"/>`,
 wisp:`<path d="M100 57C18 121 36 176 65 208l-19 35 43-19 13 32 14-33 37 13-14-32c33-42 21-90-39-147Z" fill="url(#spirit)"/><path d="M100 77c-30 52-43 93-24 122l24-13 20 13c29-43 3-85-20-122Z" fill="#78c3ba" opacity=".3"/><path d="m74 143 17 7m16 0 17-7" stroke="#e7ebbd" stroke-width="6"/><path d="m92 169 10 8 9-8" fill="none" stroke="#e7ebbd"/><circle cx="100" cy="93" r="4" fill="#e7ebbd"/>`,
 diver:`<path d="m66 147-24 63 19 13 22-49m51-27 24 63-19 13-22-49" fill="#354f51" stroke="${color}" stroke-width="4"/><path d="m67 144-8 97 38 3 7-56 5 56h34l-9-97Z" fill="url(#body)"/><path d="m69 176 61 0m-61 18h61" stroke="#182e30" stroke-width="9"/><circle cx="100" cy="117" r="40" fill="#344f4f" stroke="${color}" stroke-width="6"/><circle cx="100" cy="117" r="27" fill="#112a30" stroke="#a6a782" stroke-width="3"/><path d="M80 117h40m-20-21v42" stroke="#b0aa73" stroke-width="3"/><path d="m68 101-12-10-9 11 10 31 15-3m56-29 12-10 9 11-10 31-15-3" fill="#69766c"/><circle cx="100" cy="117" r="9" fill="#e0b264"/>`,
 eel:`<path d="M146 241C14 254 39 155 111 161s42-85-15-81c-24 2-33 25-26 40 26-24 53-9 37 11S21 159 36 214s78 65 110 27Z" fill="url(#body)" stroke="${color}" stroke-width="3"/><path d="m70 120-20-10 13-9m25-20 7-24 16 20m23 49 21 0-18 18M58 183l-20-11m11 36-20 8m37 19-10 20" stroke="${color}" stroke-width="5"/><circle cx="81" cy="100" r="4" fill="#ffe2b4"/>`,
 monk:`<path d="M100 82Q66 82 67 133L43 244q57 23 114 0l-25-111q2-51-32-51Z" fill="url(#body)"/><path d="M100 101 83 139h34Z" fill="#12272d"/><path d="m57 197 42-34 42 34-42 21Z" fill="#394f48" stroke="${color}"/><path d="M99 150v109m-31-26 31-15 33 15" fill="none" stroke="${color}"/><g fill="#b99d70"><circle cx="77" cy="157" r="4"/><circle cx="84" cy="166" r="4"/><circle cx="93" cy="172" r="4"/><circle cx="103" cy="172" r="4"/><circle cx="112" cy="166" r="4"/><circle cx="119" cy="157" r="4"/></g>`,
 moth:`<path d="M94 153C10 52 6 156 50 181 0 226 66 265 96 184m10-31c84-101 88 3 44 28 50 45-16 84-46 3" fill="url(#body)" stroke="${color}" stroke-width="2"/><path d="m38 137 47 27-42 48m119-75-47 27 42 48" fill="none" stroke="${color}" stroke-width="2"/><ellipse cx="101" cy="170" rx="11" ry="55" fill="#263a3d"/><path d="m94 124-10-22m24 22 10-22" stroke="${color}" stroke-width="3"/><circle cx="100" cy="130" r="9" fill="#e5b97c"/><g fill="#142a30" stroke="${color}"><circle cx="57" cy="159" r="13"/><circle cx="146" cy="159" r="13"/><circle cx="57" cy="212" r="9"/><circle cx="146" cy="212" r="9"/></g>`,
 hound:`<path d="m49 174 19-26 55 6 22 39-14 11-53-9-20 25-15-3 16-35-18-11m19 45-8 28h13l19-37m38-2 8 39h15l-9-47m-14-43 11-35 35 13-9 38-21 8Z" fill="url(#body)" stroke="${color}" stroke-width="2"/><path d="m139 123 2-24 15 29m-24 34 29-7m-92-8-9-21-8 31m27-6-5-23m21 27 0-24" fill="none" stroke="${color}" stroke-width="4"/><circle cx="149" cy="140" r="4" fill="#ffd28b"/>`,
 scribe:`<path d="m79 137-29 104h102l-33-104Z" fill="url(#body)"/><path d="M79 137q-17-57 21-57t22 57l-22 13Z" fill="#3b5353" stroke="${color}"/><path d="M85 116h30l-6 19H91Z" fill="#14272e"/><path d="m58 183 41 13 43-13-5 47-38 10-35-10Z" fill="#a69d79" stroke="#3e534c" stroke-width="3"/><path d="m99 196 0 44m-28-42 19 5m-18 5 18 5m17-10 23-5m-23 15 22-6" stroke="#334943" stroke-width="2"/><path d="m129 177 26-39-3 28-23 11Z" fill="${color}"/>`,
 archivist:`<path d="M100 49 77 78l-20 92-30 83 73 19 73-19-30-83-20-92Z" fill="url(#body)" stroke="${color}" stroke-width="2"/><path d="m99 102-22 67-16 85 40-18 40 18-17-85Z" fill="#183c3f"/><path d="m80 81 20-20 20 20-7 37H88Z" fill="#d2bc93"/><path d="m87 92 9 3m9 0 9-3m-14 11v8" stroke="#132d33" stroke-width="3"/><path d="M69 70 62 35l26 15L100 9l12 41 26-15-7 35Z" fill="#bda071"/><path d="m65 151-31 38 22 12 29-30m50-20 31 38-22 12-29-30" fill="#6c7e6b"/><path d="M41 190v-81m-9 11 9-19 9 19m-16 8h15" stroke="#c9a56b" stroke-width="4"/><path d="m136 190 29-12 24 12-8 37-45-10Z" fill="#c0ae87" stroke="#273e3d" stroke-width="2"/><path d="m165 178-5 44m-17-30 12 4m17 0 10-2" stroke="#4e6356"/><path d="M52 65Q100 25 149 65" fill="none" stroke="${color}" opacity=".6"/>`
 };
 const key=`${form}-${color.replace('#','')}`;
 return `<svg class="figure ${hero?'hero-figure':''}" viewBox="0 0 200 300" role="img" aria-label="${hero?'The Lamplighter':form}"><defs><linearGradient id="body" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="${color}"/><stop offset=".42" stop-color="#4b6260"/><stop offset="1" stop-color="#172f37"/></linearGradient><linearGradient id="cloak"><stop stop-color="#29494c"/><stop offset="1" stop-color="#0b2029"/></linearGradient><radialGradient id="spirit"><stop stop-color="${color}" stop-opacity=".7"/><stop offset="1" stop-color="${color}" stop-opacity=".05"/></radialGradient></defs><ellipse cx="100" cy="272" rx="66" ry="10" fill="#040f16" opacity=".5"/><g stroke-linejoin="round" stroke-linecap="round">${shapes[form]||shapes.hero}</g><path d="M48 280q50 10 106-1m-88 10q35 5 70-1" stroke="${color}" stroke-opacity=".15" fill="none"/></svg>`.replace(/id="(body|cloak|spirit)"/g,(_,id)=>`id="${key}-${id}"`).replace(/url\(#(body|cloak|spirit)\)/g,(_,id)=>`url(#${key}-${id})`);
}
export function architecture(){return `<div class="architecture" aria-hidden="true"><div class="moon"></div>${[0,1,2,3,4].map(i=>`<div class="arch arch-${i}"><i></i><b></b></div>`).join('')}<div class="water"></div><div class="causeway"></div><div class="embers">${Array.from({length:18},(_,i)=>`<i style="left:${7+(i*53)%88}%;top:${24+(i*23)%65}%;animation-delay:-${i/3}s"></i>`).join('')}</div></div>`;}
