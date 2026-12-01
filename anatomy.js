(()=>{
// Detailed muscle map: ~40 named muscles front and back, grouped into the app's 18 training groups.
// Each entry: [group, anatomical name, path (right half, mirrored), fibre angle]
const SIL=`<ellipse cx="0" cy="26" rx="17" ry="22"/>`+[1,-1].map(m=>`<g transform="scale(${m},1)"><path d="M0 44 L11 44 Q12 56 16 62 L0 64 Z"/><path d="M0 60 L16 60 Q40 66 56 74 Q66 82 66 98 L60 110 Q54 140 46 160 Q42 186 46 206 Q52 222 52 240 L0 244 Z"/><path d="M50 92 Q70 96 72 124 Q74 150 68 166 L54 166 Q50 130 50 92 Z"/><path d="M56 162 Q76 166 80 194 Q82 220 78 236 L68 238 Q62 210 56 162 Z"/><path d="M68 236 L80 234 Q86 250 80 266 Q72 270 68 262 Z"/><path d="M2 236 Q30 214 52 226 Q54 270 46 312 Q42 330 40 342 Q42 372 36 404 L20 408 Q14 372 16 342 Q10 320 8 300 Q2 270 2 236 Z"/><path d="M18 404 L36 402 Q44 416 38 424 L14 424 Z"/></g>`).join('');
const F=[
 ['traps','Sternocleidomastoid','M4 47 Q10 55 16 65 L11.5 66 Q7 57 2 49 Z',120],
 ['traps','Upper trapezius','M11 51 Q21 61 41 70 L31 73 Q19 67 11 60 Z',160],
 ['frontdelt','Anterior deltoid','M40 74 Q51 69 57 76 Q59 90 54 105 Q46 97 40 84 Z',100],
 ['sidedelt','Lateral deltoid','M57 76 Q69 82 68 98 Q66 108 60 112 Q59 94 57 76 Z',95],
 ['chest','Pectoralis major (upper)','M3 78 Q22 72 40 78 Q43 86 38 91 Q20 88 3 92 Z',165],
 ['chest','Pectoralis major (lower)','M3 93 Q20 89 39 91 Q50 96 54 105 Q46 121 28 126 Q12 128 3 122 Z',15],
 ['obliques','Serratus anterior','M36 126 L47 119 L45 128 Z M36 136 L48 130 L46 139 Z M37 146 L47 141 L45 150 Z',30],
 ['abs','Rectus abdominis','M3 132 h15 v16 h-15 Z M3 151 h15 v16 h-15 Z M3 170 h15 v17 h-15 Z M4 190 h13 v24 q-6 6 -13 6 Z',90],
 ['obliques','External oblique','M21 132 Q30 130 34 136 Q38 160 41 196 Q32 204 23 208 Q25 172 21 132 Z',60],
 ['biceps','Biceps brachii','M54 112 Q66 112 68 132 Q69 152 64 164 Q57 162 55 146 Q52 126 54 112 Z',90],
 ['biceps','Brachialis','M66 138 Q72 146 71 160 L66 165 Q68 152 66 138 Z',90],
 ['forearms','Brachioradialis','M63 166 Q74 168 78 185 Q77 196 73 201 Q67 184 63 166 Z',80],
 ['forearms','Forearm flexors','M60 172 Q69 194 74 230 L68 233 Q62 205 60 176 Z',85],
 ['quads','Hip flexors (TFL)','M40 212 Q48 216 51 230 L45 240 Q42 225 40 212 Z',100],
 ['quads','Sartorius','M42 224 L46 228 Q34 262 15 314 L10 309 Q28 260 42 224 Z',120],
 ['quads','Rectus femoris','M27 236 Q35 232 39 244 Q41 280 33 312 Q28 316 24 312 Q20 276 27 236 Z',90],
 ['quads','Vastus lateralis','M41 240 Q51 252 49 284 Q46 310 37 324 Q35 300 39 270 Q41 254 41 240 Z',95],
 ['quads','Vastus medialis','M17 290 Q26 298 28 318 Q22 327 15 320 Q11 305 17 290 Z',60],
 ['adductors','Adductors','M3 240 Q13 240 17 256 Q18 280 12 300 Q6 292 3 272 Z',70],
 ['calves','Tibialis anterior','M28 348 Q36 345 36 360 Q34 384 30 401 L27 401 Q28 376 28 348 Z',90],
 ['calves','Gastrocnemius (inner)','M15 348 Q22 343 24 360 Q24 380 20 393 Q14 380 15 348 Z',90],
 ['calves','Peroneus','M38 352 Q44 362 42 380 L38 393 Q40 372 38 352 Z',90]];
const B=[
 ['traps','Trapezius','M0 46 Q10 52 16 62 Q34 68 46 76 Q30 88 18 100 Q10 118 0 136 Z',150],
 ['reardelt','Posterior deltoid','M42 76 Q58 72 66 86 Q62 96 52 98 Q46 90 42 76 Z',30],
 ['sidedelt','Lateral deltoid','M64 86 Q70 92 69 102 Q65 108 60 112 Q60 100 64 86 Z',95],
 ['reardelt','Infraspinatus (rotator cuff)','M21 101 Q35 92 46 97 Q44 110 34 116 Q24 117 21 108 Z',20],
 ['midback','Rhomboids','M3 98 Q11 94 19 101 L21 119 Q12 124 3 121 Z',30],
 ['lats','Teres major','M40 112 Q50 108 52 116 Q48 125 40 124 Z',20],
 ['lats','Latissimus dorsi','M16 122 Q34 120 48 106 Q52 128 46 156 Q34 176 18 192 Q12 160 16 122 Z',50],
 ['lowerback','Erector spinae','M2 140 Q10 138 12 150 L13 204 Q8 210 2 208 Z',90],
 ['obliques','External oblique','M38 166 Q46 180 46 206 L36 210 Q38 190 38 166 Z',60],
 ['triceps','Triceps (long head)','M54 110 Q62 112 64 132 Q64 152 60 164 Q56 150 55 136 Q53 120 54 110 Z',90],
 ['triceps','Triceps (lateral head)','M64 112 Q72 118 71 140 Q68 156 63 164 Q66 140 64 112 Z',85],
 ['forearms','Forearm extensors','M60 168 Q74 170 77 192 Q79 214 76 232 Q70 234 68 230 Q63 202 60 176 Z',85],
 ['glutes','Gluteus medius','M30 203 Q46 203 50 219 Q42 222 32 216 Z',120],
 ['glutes','Gluteus maximus','M2 214 Q30 207 48 225 Q52 246 42 260 Q22 266 3 256 Z',140],
 ['hamstrings','Biceps femoris','M25 266 Q40 262 46 272 Q46 300 40 326 Q34 330 30 326 Q29 296 25 266 Z',95],
 ['hamstrings','Semitendinosus','M9 266 Q20 264 24 270 Q28 300 28 326 Q20 330 16 324 Q11 296 9 266 Z',85],
 ['adductors','Adductor magnus','M3 262 Q9 262 10 280 Q9 296 4 296 Z',80],
 ['calves','Gastrocnemius (outer)','M28 340 Q38 334 40 350 Q40 372 33 386 Q28 384 28 366 Z',95],
 ['calves','Gastrocnemius (inner)','M14 342 Q24 334 27 348 L27 370 Q22 390 17 386 Q12 366 14 342 Z',85],
 ['calves','Soleus','M18 386 Q26 392 34 386 Q34 396 28 401 L22 401 Q18 396 18 386 Z',90]];
const DEC={f:'<ellipse cx="27" cy="334" rx="7" ry="8"/><path d="M34 352 Q40 372 36 398 L33 398 Q35 372 34 352 Z" opacity=".5"/>',
 b:'<path d="M22 390 L32 390 L30 404 L24 404 Z"/>'};
const LINES={f:'<path d="M2 128 L2 214"/><path d="M5 149 h11 M5 168 h11 M5 188 h11"/>',b:'<path d="M0 60 L0 206"/>'};
const LAB={f:[['traps',-1,54,-14,64],['chest',-1,100,-26,104],['abs',-1,165,-10,165],['adductors',-1,268,-8,268],['calves',-1,368,-27,370],['frontdelt',1,74,48,86],['sidedelt',1,104,64,96],['biceps',1,136,62,136],['obliques',1,170,32,170],['forearms',1,206,70,202],['quads',1,280,32,280]],
 b:[['traps',-1,64,-10,76],['midback',-1,100,-12,106],['lats',-1,146,-32,150],['lowerback',-1,182,-8,180],['glutes',-1,232,-26,234],['hamstrings',-1,296,-28,296],['calves',-1,364,-26,362],['reardelt',1,76,54,86],['sidedelt',1,106,65,98],['triceps',1,136,63,136],['forearms',1,204,70,202],['adductors',1,282,7,282]]};
const SHORT={frontdelt:'Front delts',sidedelt:'Side delts',reardelt:'Rear delts',forearms:'Forearms',adductors:'Inner thighs',lowerback:'Lower back',midback:'Mid back'};
const name=m=>SHORT[m]||(window.MUSCLES||{})[m]||m;
const LIST={};[...F,...B].forEach(([g,n])=>{(LIST[g]=LIST[g]||[]);if(!LIST[g].includes(n))LIST[g].push(n)});
const ANG=[0,30,60,90,120,150];const near=a=>ANG.reduce((b,x)=>Math.abs(((a-x+270)%180)-90)<Math.abs(((a-b+270)%180)-90)?x:b,0);
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<radialGradient id="anM" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#6c7380"/><stop offset=".6" stop-color="#454b56"/><stop offset="1" stop-color="#262a31"/></radialGradient>
<radialGradient id="anS" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#3a3f49"/><stop offset="1" stop-color="#1a1d22"/></radialGradient>
<radialGradient id="anH" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#fff1c2"/><stop offset=".3" stop-color="#ffbf55"/><stop offset=".68" stop-color="#ff6a1f"/><stop offset="1" stop-color="#d93a17"/></radialGradient>
<radialGradient id="anA" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#ffe2a6"/><stop offset=".6" stop-color="#f6a93b"/><stop offset="1" stop-color="#b96f12"/></radialGradient>
<radialGradient id="anHd" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="#7a8290"/><stop offset=".55" stop-color="#3c414b"/><stop offset="1" stop-color="#14161a"/></radialGradient>
${ANG.map(a=>`<pattern id="anF${a}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><line x1="0" y1="0" x2="0" y2="2.6" stroke="#000" stroke-opacity=".32" stroke-width=".7"/></pattern>`).join('')}
<filter id="anG" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs></svg>`;
let defsDone=false;const ensureDefs=()=>{if(defsDone||!document.body)return;defsDone=true;document.body.insertAdjacentHTML('afterbegin',DEFS)};
if(document.body)ensureDefs();else document.addEventListener('DOMContentLoaded',ensureDefs);
const fig=(v,o={})=>{ensureDefs();const sh=v==='f'?F:B,hi=o.hi||{};
 let s=`<g class="sil" fill="url(#anS)">${SIL}</g><ellipse cx="0" cy="26" rx="17" ry="22" fill="url(#anHd)"/>${v==='f'?'<rect x="-11" y="20" width="22" height="3.4" rx="1.7" fill="#ffb070" filter="url(#anG)"/>':''}<g class="dec">${[1,-1].map(k=>`<g transform="scale(${k},1)">${DEC[v]}</g>`).join('')}</g>`;
 const groups={};sh.forEach(x=>{(groups[x[0]]=groups[x[0]]||[]).push(x)});
 for(const g in groups){const l=hi[g]||'';const fill=l==='p'?'url(#anH)':l==='s'?'url(#anA)':'url(#anM)';
  s+=`<g class="mu ${l==='p'?'p':l==='s'?'s':''}${o.sel===g?' sel':''}" data-m="${g}"${l==='p'&&!o.flat?' filter="url(#anG)"':''}><title>${name(g)}</title>${groups[g].map(([,n,d,a])=>[1,-1].map(k=>`<g transform="scale(${k},1)"><path d="${d}" fill="${fill}"><title>${n}</title></path><path class="fib" d="${d}" fill="url(#anF${near(a)})"/></g>`).join('')).join('')}</g>`}
 s+=`<g class="lines">${[1,-1].map(k=>`<g transform="scale(${k},1)">${LINES[v]}</g>`).join('')}</g>`;
 if(o.labels)s+=LAB[v].map(([m,sd,ly,px,py])=>{const x=sd*176,ex=sd*92;return `<g class="lab${hi[m]?' on':''}" data-m="${m}"><path d="M${px} ${py} L${ex} ${ly} L${x+sd*-4} ${ly}"/><circle cx="${px}" cy="${py}" r="2.6"/><text x="${x}" y="${ly-4}" text-anchor="${sd<0?'start':'end'}">${name(m)}</text></g>`}).join('');
 return s};
const Z={chest:['f',0,102,62],frontdelt:['f',48,92,40],sidedelt:['f',56,94,40],reardelt:['b',44,96,44],biceps:['f',60,138,42],triceps:['b',60,138,42],forearms:['f',68,200,46],abs:['f',0,172,52],obliques:['f',30,160,52],traps:['b',0,90,58],lats:['b',0,148,66],midback:['b',0,108,50],lowerback:['b',0,180,48],glutes:['b',0,236,56],quads:['f',28,276,62],hamstrings:['b',28,296,58],adductors:['f',0,270,50],calves:['b',26,366,50]};
window.ANAT={Z,name,LIST,
 map:(v,o={})=>`<svg class="anat${o.labels?' big':''}" viewBox="${o.labels?'-180 -6 360 440':'-92 -6 184 440'}" role="img" aria-label="${v==='f'?'Front':'Back'} muscle map">${fig(v,o)}</svg>`,
 pair:(hi,o={})=>`<svg class="anat" viewBox="-190 -6 380 440" role="img" aria-label="Muscles worked"><g transform="translate(-95,0)">${fig('f',{hi})}</g><g transform="translate(95,0)">${fig('b',{hi})}</g><text x="-95" y="436" class="cap">Front</text><text x="95" y="436" class="cap">Back</text></svg>`,
 mini:(m,hi)=>{const z=Z[m];return `<svg class="anat" viewBox="${z[1]-z[3]} ${z[2]-z[3]} ${z[3]*2} ${z[3]*2}" aria-hidden="true">${fig(z[0],{hi:hi||{[m]:'p'},flat:1})}</svg>`},
 zoom(el,m){const z=Z[m];if(!z)return;el.innerHTML=`<svg class="anat zoom" viewBox="-110 -6 220 440">${fig(z[0],{hi:{[m]:'p'},sel:m})}</svg>`;
  const svg=el.firstChild,from=[-110,-6,220,440],to=[z[1]-z[3],z[2]-z[3],z[3]*2,z[3]*2],t0=performance.now(),dur=900;
  const step=t=>{const u=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-u,3);svg.setAttribute('viewBox',from.map((a,i)=>a+(to[i]-a)*e).join(' '));if(u<1&&svg.isConnected)requestAnimationFrame(step)};
  requestAnimationFrame(step)}};
})();
