(()=>{
const SIL=`<ellipse cx="0" cy="26" rx="17" ry="22"/>`+[1,-1].map(m=>`<g transform="scale(${m},1)"><path d="M0 44 L11 44 Q12 56 16 62 L0 64 Z"/><path d="M0 60 L16 60 Q40 66 56 74 Q66 82 66 98 L60 110 Q54 140 46 160 Q42 186 46 206 Q52 222 52 240 L0 244 Z"/><path d="M50 92 Q70 96 72 124 Q74 150 68 166 L54 166 Q50 130 50 92 Z"/><path d="M56 162 Q76 166 80 194 Q82 220 78 236 L68 238 Q62 210 56 162 Z"/><path d="M68 236 L80 234 Q86 250 80 266 Q72 270 68 262 Z"/><path d="M2 236 Q30 214 52 226 Q54 270 46 312 Q42 330 40 342 Q42 372 36 404 L20 408 Q14 372 16 342 Q10 320 8 300 Q2 270 2 236 Z"/><path d="M18 404 L36 402 Q44 416 38 424 L14 424 Z"/></g>`).join('');
const F={
 traps:'M8 50 Q12 60 18 62 Q34 66 46 72 L36 76 Q20 72 8 68 Z',
 frontdelt:'M40 74 Q52 70 58 78 Q60 92 56 106 Q46 98 40 86 Z',
 sidedelt:'M58 78 Q68 84 68 98 Q66 108 60 112 Q60 94 58 78 Z',
 chest:'M3 80 Q22 74 40 80 Q50 90 54 104 Q46 122 28 126 Q12 128 3 122 Z',
 biceps:'M54 112 Q66 112 69 132 Q70 152 65 164 Q57 162 55 146 Q52 126 54 112 Z',
 forearms:'M60 168 Q74 170 77 192 Q79 214 76 232 Q70 234 68 230 Q63 202 60 176 Z',
 abs:'M3 132 h15 v16 h-15 Z M3 151 h15 v16 h-15 Z M3 170 h15 v17 h-15 Z M4 190 h13 v24 q-6 6 -13 6 Z',
 obliques:'M21 132 Q33 128 40 138 Q42 168 42 196 Q32 204 23 208 Q25 172 21 132 Z',
 quads:'M12 232 Q30 218 48 226 Q52 262 46 300 Q40 322 30 326 Q20 318 18 300 Q12 266 12 232 Z',
 adductors:'M3 240 Q11 238 13 252 Q15 282 11 302 Q5 292 3 272 Z',
 calves:'M20 344 Q30 338 36 352 Q36 380 32 400 Q26 402 24 398 Q18 372 20 344 Z'};
const B={
 traps:'M0 48 Q10 54 16 62 Q34 68 46 76 Q30 88 18 100 Q10 118 0 136 Z',
 reardelt:'M42 76 Q58 72 66 86 Q62 96 52 98 Q46 90 42 76 Z',
 sidedelt:'M64 86 Q70 92 69 102 Q65 108 60 112 Q60 100 64 86 Z',
 midback:'M12 102 Q26 90 44 92 Q46 106 36 116 Q22 120 12 113 Z',
 lats:'M16 121 Q34 119 48 106 Q52 128 46 156 Q34 176 18 192 Q12 160 16 121 Z',
 triceps:'M54 110 Q68 112 71 132 Q71 152 66 164 Q57 162 55 142 Q52 122 54 110 Z',
 forearms:'M60 168 Q74 170 77 192 Q79 214 76 232 Q70 234 68 230 Q63 202 60 176 Z',
 lowerback:'M2 146 Q12 144 14 158 L15 204 Q8 210 2 208 Z',
 glutes:'M2 214 Q30 202 50 222 Q54 246 42 260 Q22 266 3 256 Z',
 hamstrings:'M10 264 Q30 260 46 268 Q48 300 40 326 Q30 334 20 328 Q12 300 10 264 Z',
 adductors:'M3 262 Q9 262 10 280 Q9 296 4 296 Z',
 calves:'M14 340 Q28 330 39 342 Q42 368 33 390 Q24 394 18 388 Q12 366 14 340 Z'};
const DEC={f:'<path d="M2 46 L8 46 Q12 58 10 66 L4 66 Z"/><path d="M30 120 Q40 118 44 128 Q40 134 34 132 Z"/><ellipse cx="27" cy="334" rx="7" ry="8"/><path d="M34 352 Q40 372 36 398 L33 398 Q35 372 34 352 Z"/>',
 b:'<path d="M15 160 Q30 170 40 160 Q42 186 44 206 Q30 210 16 204 Z"/><path d="M22 390 L32 390 L30 404 L24 404 Z"/>'};
const LINES={f:'<path d="M8 96 Q24 92 44 94 M8 108 Q24 106 46 104" /><path d="M30 232 Q28 280 27 322 M40 240 Q42 270 40 300"/><path d="M60 120 Q62 140 61 158"/>',
 b:'<path d="M0 60 L0 206"/><path d="M26 210 Q30 236 26 260"/><path d="M28 266 L28 326"/><path d="M26 344 L26 386"/>'};
const LAB={f:[['traps',-1,54,-14,64],['chest',-1,100,-26,104],['abs',-1,165,-10,165],['adductors',-1,268,-8,268],['calves',-1,368,-27,370],['frontdelt',1,74,48,86],['sidedelt',1,104,64,96],['biceps',1,136,62,136],['obliques',1,170,32,170],['forearms',1,206,70,202],['quads',1,280,32,280]],
 b:[['traps',-1,64,-10,76],['midback',-1,100,-28,104],['lats',-1,146,-32,150],['lowerback',-1,182,-8,180],['glutes',-1,232,-26,234],['hamstrings',-1,296,-28,296],['calves',-1,364,-26,362],['reardelt',1,76,54,86],['sidedelt',1,106,65,98],['triceps',1,136,63,136],['forearms',1,204,70,202],['adductors',1,282,7,282]]};
const SHORT={frontdelt:'Front delts',sidedelt:'Side delts',reardelt:'Rear delts',forearms:'Forearms',adductors:'Inner thighs',lowerback:'Lower back',midback:'Mid back'};
const name=m=>SHORT[m]||(window.MUSCLES||{})[m]||m;
const fig=(v,o={})=>{const sh=v==='f'?F:B,hi=o.hi||{};let s=`<g class="sil">${SIL}</g><g class="dec">${[1,-1].map(k=>`<g transform="scale(${k},1)">${DEC[v]}</g>`).join('')}</g>`;
 for(const m in sh){const l=hi[m]||'';s+=`<g class="mu ${l==='p'?'p':l==='s'?'s':''}${o.sel===m?' sel':''}" data-m="${m}"><title>${name(m)}</title>${[1,-1].map(k=>`<path transform="scale(${k},1)" d="${sh[m]}"/>`).join('')}</g>`}
 s+=`<g class="lines">${[1,-1].map(k=>`<g transform="scale(${k},1)">${LINES[v]}</g>`).join('')}</g>`;
 if(o.labels)s+=LAB[v].map(([m,sd,ly,px,py])=>{const x=sd*176,ex=sd*92;return `<g class="lab${hi[m]?' on':''}" data-m="${m}"><path d="M${px} ${py} L${ex} ${ly} L${x+sd*-4} ${ly}"/><circle cx="${px}" cy="${py}" r="2.6"/><text x="${x}" y="${ly-4}" text-anchor="${sd<0?'start':'end'}">${name(m)}</text></g>`}).join('');
 return s};
const Z={chest:['f',0,102,62],frontdelt:['f',48,92,40],sidedelt:['f',56,94,40],reardelt:['b',52,88,40],biceps:['f',60,138,42],triceps:['b',60,138,42],forearms:['f',68,200,46],abs:['f',0,172,52],obliques:['f',26,168,48],traps:['b',0,90,58],lats:['b',0,148,66],midback:['b',0,104,54],lowerback:['b',0,180,48],glutes:['b',0,236,56],quads:['f',28,276,62],hamstrings:['b',28,296,58],adductors:['f',0,270,50],calves:['b',26,366,50]};
window.ANAT={Z,name,
 map:(v,o={})=>`<svg class="anat${o.labels?' big':''}" viewBox="${o.labels?'-180 -6 360 440':'-92 -6 184 440'}" role="img" aria-label="${v==='f'?'Front':'Back'} muscle map">${fig(v,o)}</svg>`,
 pair:(hi,o={})=>`<svg class="anat" viewBox="-190 -6 380 440" role="img" aria-label="Muscles worked"><g transform="translate(-95,0)">${fig('f',{hi})}</g><g transform="translate(95,0)">${fig('b',{hi})}</g><text x="-95" y="436" class="cap">Front</text><text x="95" y="436" class="cap">Back</text></svg>`,
 mini:(m,hi)=>{const z=Z[m];return `<svg class="anat" viewBox="${z[1]-z[3]} ${z[2]-z[3]} ${z[3]*2} ${z[3]*2}" aria-hidden="true">${fig(z[0],{hi:hi||{[m]:'p'}})}</svg>`},
 zoom(el,m){const z=Z[m];if(!z)return;el.innerHTML=`<svg class="anat zoom" viewBox="-110 -6 220 440">${fig(z[0],{hi:{[m]:'p'},sel:m})}</svg>`;
  const svg=el.firstChild,from=[-110,-6,220,440],to=[z[1]-z[3],z[2]-z[3],z[3]*2,z[3]*2],t0=performance.now(),dur=900;
  const step=t=>{const u=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-u,3);svg.setAttribute('viewBox',from.map((a,i)=>a+(to[i]-a)*e).join(' '));if(u<1&&svg.isConnected)requestAnimationFrame(step)};
  requestAnimationFrame(step)}};
})();
