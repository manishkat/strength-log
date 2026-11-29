(()=>{
const G=230,L={t:62,ua:34,fa:32,th:44,sh:42,ft:16};
const D=a=>{const r=a*Math.PI/180;return[Math.cos(r),Math.sin(r)]};
const mv=(p,a,l)=>{const d=D(a);return[p[0]+d[0]*l,p[1]+d[1]*l]};
const STD={t:-90,ua:90,fa:90,th:90,sh:90,ft:0,ul:1,fl:1,shr:0,g:1};
const S={
squat:{a:'foot',x:140,y:225,A:{t:-92,ua:140,fa:-70},B:{t:-50,th:8,sh:112,ua:182,fa:-28},pr:['bar'],l:['Sit down and back','Drive up through the floor']},
rdl:{a:'foot',x:150,y:225,A:{},B:{t:-15,th:52,sh:97,ua:100,fa:95},pr:['bar'],l:['Push the hips back','Squeeze glutes, stand tall']},
deadlift:{a:'foot',x:150,y:225,A:{},B:{t:-28,th:20,sh:108,ua:95,fa:92},pr:['bar'],l:['Lower with a flat back','Push the floor, stand tall']},
lunges:{a:'foot',x:175,y:225,A:{th:82,sh:96,th2:108,sh2:100},B:{th:8,th2:100,sh2:172},pr:['db'],l:['Step and drop the back knee','Drive up']},
'leg-ext':{a:'hip',x:120,y:150,A:{t:-100,th:0,ua:95,fa:40},B:{sh:5},pr:['seat','pad'],l:['Straighten the legs','Lower slowly']},
'calf-raise':{a:'toe',x:165,y:226,A:{ua:140,fa:-70},B:{ft:35},pr:['step','bar'],l:['Rise onto your toes','Lower the heels slowly']},
bench:{a:'hip',x:105,y:168,A:{t:0,th:155,sh:80,ua:-90,fa:-90},B:{ua:165,fa:-80},pr:['bench','bar'],l:['Lower to the chest','Press up']},
'cg-bench':{a:'hip',x:105,y:168,A:{t:0,th:155,sh:80,ua:-90,fa:-90},B:{ua:170,fa:-82},pr:['bench','bar'],l:['Lower, elbows tucked','Press up']},
skullcrusher:{a:'hip',x:105,y:168,A:{t:0,th:155,sh:80,ua:-80,fa:-85},B:{fa:15},pr:['bench','bar'],l:['Bend elbows towards the forehead','Straighten the arms']},
'incline-db':{a:'hip',x:115,y:180,A:{t:-35,th:175,sh:95,ua:-90,fa:-90},B:{ua:115,fa:-75},pr:['incline','db'],l:['Lower to the upper chest','Press up and in']},
dips:{a:'hand',x:160,y:110,A:{t:-82,th:100,sh:150},B:{t:-62,ua:170,fa:80,th:115,sh:160},pr:['dip'],l:['Lower until upper arms are level','Press back up']},
'pec-deck':{f:1,sit:1,x:150,y:150,A:{ua:0,fa:-90},B:{ul:.15},pr:['seatF'],l:['Squeeze the arms together','Open slowly']},
pushups:{a:'hand',x:200,y:224,A:{t:-25,th:155,sh:155,ft:100},B:{t:-8,th:172,sh:172,ua:200,fa:60},pr:['mat'],l:['Lower the chest','Push the floor away']},
diamond:{a:'hand',x:200,y:224,A:{t:-25,th:155,sh:155,ft:100},B:{t:-8,th:172,sh:172,ua:205,fa:65},pr:['mat'],l:['Lower, elbows back','Push up']},
'cable-oh-ext':{a:'foot',x:150,y:225,A:{t:-35,th:75,sh:98,th2:100,sh2:95,ua:-35,fa:-150},B:{fa:-35},pr:[['cable',40,30]],l:['Extend the arms forward','Bend back slowly']},
pushdown:{a:'foot',x:140,y:225,A:{t:-82,ua:95,fa:-35},B:{fa:88},pr:[['cable',250,10]],l:['Push down and lock out','Let it rise to the chest']},
deadlift2:null,
chinup:{a:'hand',x:160,y:30,A:{ua:-90,fa:-90,t:-92,th:95,sh:150},B:{ua:60,fa:-80,t:-100,th:80,sh:140},pr:['pull'],l:['Pull the chest to the bar','Lower to straight arms']},
latpulldown:{a:'hip',x:130,y:160,A:{t:-100,th:-5,sh:85,ua:-80,fa:-85},B:{ua:100,fa:-70},pr:['seat',['cable',128,-10]],l:['Pull the bar to the upper chest','Control it up']},
'bb-row':{a:'foot',x:150,y:225,A:{t:-25,th:60,sh:100},B:{ua:200,fa:95},pr:['bar'],l:['Row to the belly','Lower slowly']},
'cable-row':{a:'hip',x:95,y:212,A:{t:-60,th:-8,sh:5,ua:0,fa:0},B:{t:-95,ua:170,fa:5},pr:[['cable',292,196]],l:['Pull to the belly, chest up','Reach forward slowly']},
'incline-curl':{a:'hip',x:150,y:180,A:{t:-125,th:5,sh:95,ua:100,fa:100},B:{fa:-55},pr:['incline2','db'],l:['Curl up, elbows still','Lower all the way']},
'conc-curl':{a:'hip',x:120,y:170,A:{t:-50,th:0,ua:85,fa:88},B:{fa:-40},pr:['seat','db'],l:['Curl up and squeeze','Lower slowly']},
'hammer-curl':{a:'foot',x:150,y:225,A:{ua:92},B:{fa:-65},pr:['db'],l:['Curl up, thumbs up','Lower slowly']},
'21s':{a:'foot',x:150,y:225,A:{ua:92},B:{fa:-65},pr:['bar'],l:['Curl up','Lower slowly']},
'crush-grip':{a:'foot',x:150,y:225,A:{ua:92,fa:10},B:{g:0},pr:['grip'],l:['Squeeze hard','Release slowly']},
ohp:{a:'foot',x:150,y:225,A:{ua:60,fa:-92},B:{ua:-82,fa:-87},pr:['bar'],l:['Press overhead','Lower to the chin']},
'db-lateral':{f:1,x:150,y:142,A:{ua:80,fa:82},B:{ua:2,fa:8},pr:['db'],l:['Raise to shoulder height','Lower slowly']},
'cable-lateral':{f:1,one:1,x:150,y:142,A:{ua:100,fa:100},B:{ua:5,fa:10},pr:[['cable',96,226]],l:['Raise out to the side','Lower slowly']},
'rear-delt':{f:1,sit:1,x:150,y:150,A:{ua:0,fa:0,ul:.15,fl:.15},B:{ul:1,fl:1},pr:['seatF'],l:['Pull the arms out wide','Return slowly']},
shrugs:{f:1,x:150,y:142,A:{ua:92,fa:91},B:{shr:-9},pr:['db'],l:['Shrug straight up','Lower slowly']},
'knee-raise':{a:'hand',x:160,y:12,A:{ua:-90,fa:-90,th:92},B:{th:-8,sh:85},pr:['pull'],l:['Knees up to the chest','Lower with control']},
'cable-crunch':{a:'hip',x:140,y:180,A:{t:-80,th:90,sh:180,ua:20,fa:-100},B:{t:-15,ua:60,fa:-60},pr:['mat',['cable',262,0]],l:['Crunch down, ribs to hips','Rise slowly']},
'ab-wheel':{a:'knee',x:105,y:224,A:{th:100,sh:180,t:-35,ua:85,fa:85},B:{th:160,t:-5,ua:15,fa:15},pr:['mat','wheel'],l:['Roll out, keep braced','Pull back with the abs']},
plank:{a:'hand',x:195,y:226,A:{fa:0,ua:90,t:-14,th:166,sh:166,ft:100},B:{t:-10,th:170,sh:170},pr:['mat'],l:['Hold and brace','Keep breathing']},
'side-plank':{a:'hand',x:195,y:226,A:{fa:0,ua:90,t:-20,th:160,sh:160,ft:100},B:{t:-13,th:167,sh:167},pr:['mat'],l:['Hips up, hold','Keep breathing']},
run:{a:'hip',x:150,y:146,run:1,A:{t:-80,th:50,sh:110,th2:122,sh2:165,ua:130,fa:50,ua2:60,fa2:-30},B:{th:122,sh:165,th2:50,sh2:110,ua:60,fa:-30,ua2:130,fa2:50},l:['Running','Running']},
walk:{a:'hip',x:150,y:140,run:1,slow:1,A:{t:-88,th:70,sh:95,th2:110,sh2:105,ua:105,fa:85,ua2:75,fa2:60},B:{th:110,sh:105,th2:70,sh2:95,ua:75,fa:60,ua2:105,fa2:85},l:['Walking','Walking']}
};
delete S.deadlift2;
const SEG={chest:'torso',lats:'torso',midback:'torso',lowerback:'torso',abs:'torso',obliques:'torso',traps:'neck',frontdelt:'sho',sidedelt:'sho',reardelt:'sho',biceps:'ua',triceps:'ua',forearms:'fa',glutes:'hipj',quads:'th',hamstrings:'th',adductors:'th',calves:'sh'};
const BASE='#59606d',FAR='#363a43',P='#ff5a1f',H='#ffb347';
const colors=id=>{const e=(window.EX||{})[id],c={};if(!e)return c;e.s.forEach(m=>c[SEG[m]]=c[SEG[m]]||H);e.p.forEach(m=>c[SEG[m]]=P);return c};
const pose=(s,k)=>{const o={...STD,...s.A};if(k)Object.assign(o,s.B);o.ua2=o.ua2??o.ua;o.fa2=o.fa2??o.fa;o.th2=o.th2??o.th;o.sh2=o.sh2??o.sh;return o};
const mix=(a,b,u)=>{const o={};for(const k in a)o[k]=a[k]+(b[k]-a[k])*u;return o};
const solve=(s,q)=>{let hip,sho,elb,hand,knee,ank;const A=[s.x,s.y];
 if(s.a==='hand'){hand=A;elb=mv(hand,q.fa+180,L.fa);sho=mv(elb,q.ua+180,L.ua);hip=mv(sho,q.t+180,L.t)}
 else{if(s.a==='toe'){ank=mv(A,q.ft+180,L.ft);knee=mv(ank,q.sh+180,L.sh);hip=mv(knee,q.th+180,L.th)}
  else if(s.a==='foot'){ank=A;knee=mv(ank,q.sh+180,L.sh);hip=mv(knee,q.th+180,L.th)}
  else if(s.a==='knee'){knee=A;hip=mv(knee,q.th+180,L.th)}else hip=A;
  sho=mv(hip,q.t,L.t);elb=mv(sho,q.ua,L.ua);hand=mv(elb,q.fa,L.fa)}
 knee=knee||mv(hip,q.th,L.th);ank=ank||mv(knee,q.sh,L.sh);
 const toe=mv(ank,q.ft,L.ft),head=mv(sho,q.t,17),elb2=mv(sho,q.ua2,L.ua),hand2=mv(elb2,q.fa2,L.fa),knee2=mv(hip,q.th2,L.th),ank2=mv(knee2,q.sh2,L.sh),toe2=mv(ank2,q.ft,L.ft);
 return{hip,sho,elb,hand,knee,ank,toe,head,elb2,hand2,knee2,ank2,toe2}};
const ln=(a,b,w,c,o)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o?` opacity="${o}"`:''}/>`;
const ci=(p,r,c,x)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${c}"${x||''}/>`;
const plate=(p,r)=>ci(p,r,'#1c1f25',` stroke="#8b93a1" stroke-width="3"`)+ci(p,3,'#8b93a1');
const PROP={
 bar:j=>plate(j.hand,16),
 db:j=>plate(j.hand,8)},
 BACK={
 bench:j=>`<rect x="60" y="180" width="150" height="11" rx="4" fill="#2c3038"/><rect x="78" y="190" width="7" height="40" fill="#2c3038"/><rect x="188" y="190" width="7" height="40" fill="#2c3038"/>`,
 incline:(j,s,q)=>{const n=D(q.t+90),a=mv(j.hip,0,0),b=mv(j.hip,q.t,78);const o=[n[0]*15,n[1]*15];return ln([a[0]+o[0],a[1]+o[1]],[b[0]+o[0],b[1]+o[1]],10,'#2c3038')+ln([j.hip[0]-40,j.hip[1]+15],[j.hip[0]+10,j.hip[1]+15],10,'#2c3038')+ln([j.hip[0]-10,j.hip[1]+18],[j.hip[0]-10,G],7,'#2c3038')},
 incline2:(j,s,q)=>{const n=D(q.t-90),b=mv(j.hip,q.t,78);const o=[n[0]*15,n[1]*15];return ln([j.hip[0]+o[0],j.hip[1]+o[1]],[b[0]+o[0],b[1]+o[1]],10,'#2c3038')+ln([j.hip[0]-10,j.hip[1]+15],[j.hip[0]+40,j.hip[1]+15],10,'#2c3038')+ln([j.hip[0]+10,j.hip[1]+18],[j.hip[0]+10,G],7,'#2c3038')},
 seat:j=>ln([j.hip[0]-22,j.hip[1]+15],[j.hip[0]+26,j.hip[1]+15],10,'#2c3038')+ln([j.hip[0],j.hip[1]+18],[j.hip[0],G],7,'#2c3038'),
 seatF:j=>`<rect x="${j.hip[0]-30}" y="${j.hip[1]-86}" width="60" height="100" rx="10" fill="#2c3038"/>`,
 pad:j=>ci(j.ank,8,'#2c3038',` stroke="#8b93a1" stroke-width="2"`),
 step:j=>`<rect x="${j.toe[0]-24}" y="${G-6}" width="44" height="8" rx="2" fill="#2c3038"/>`,
 mat:j=>`<rect x="10" y="${G-3}" width="280" height="5" rx="2" fill="#3a2a5a"/>`,
 pull:(j,s)=>ln([s.x-70,s.y],[s.x+70,s.y],6,'#8b93a1'),
 dip:j=>ln([j.hand[0]-40,j.hand[1]+4],[j.hand[0]+30,j.hand[1]+4],7,'#8b93a1')+ln([j.hand[0]-30,j.hand[1]+4],[j.hand[0]-30,G],6,'#4a505c')+ln([j.hand[0]+22,j.hand[1]+4],[j.hand[0]+22,G],6,'#4a505c'),
 wheel:j=>ci([j.hand[0],G-10],10,'#1c1f25',` stroke="#8b93a1" stroke-width="4"`),
 grip:(j,s,q)=>{const h=j.hand;const o=4+6*q.g;return ln([h[0],h[1]],[h[0]+14,h[1]-o],4,'#8b93a1')+ln([h[0],h[1]],[h[0]+14,h[1]+o],4,'#8b93a1')}};
const cable=(x,y,h)=>`<circle cx="${x}" cy="${y}" r="6" fill="#1c1f25" stroke="#8b93a1" stroke-width="2"/>`+ln([x,y],h,2,'#cfd3da')+ln([h[0]-9,h[1]],[h[0]+9,h[1]],4,'#8b93a1');
const side=(s,q,c)=>{const j=solve(s,q);let o='';
 (s.pr||[]).forEach(p=>{if(Array.isArray(p))o+=cable(p[1],p[2],j.hand);else if(BACK[p])o+=BACK[p](j,s,q)});
 const far=k=>c[k]?c[k]:FAR,fo=k=>c[k]?.55:1;
 o+=ln(j.sho,j.elb2,11,far('ua'),fo('ua'))+ln(j.elb2,j.hand2,9,far('fa'),fo('fa'));
 o+=ln(j.hip,j.knee2,15,far('th'),fo('th'))+ln(j.knee2,j.ank2,12,far('sh'),fo('sh'))+ln(j.ank2,j.toe2,7,FAR);
 o+=ln(j.hip,j.sho,24,c.torso||BASE)+ln(j.sho,j.head,9,c.neck||BASE)+ci(j.head,11,'#7a8291')+ci(j.hip,12,c.hipj||BASE)+ci(j.sho,10,c.sho||BASE);
 o+=ln(j.hip,j.knee,15,c.th||BASE)+ln(j.knee,j.ank,12,c.sh||BASE)+ln(j.ank,j.toe,7,BASE);
 o+=ln(j.sho,j.elb,11,c.ua||BASE)+ln(j.elb,j.hand,9,c.fa||BASE)+ci(j.hand,5,'#7a8291');
 (s.pr||[]).forEach(p=>{if(!Array.isArray(p)&&PROP[p])o+=PROP[p](j,s,q)});
 return o};
const front=(s,q,c)=>{const hx=s.x,hy=s.y,sy=hy-62+q.shr,hd=[hx,hy-82],o=[];
 (s.pr||[]).forEach(p=>{if(!Array.isArray(p)&&BACK[p])o.push(BACK[p]({hip:[hx,hy]},s,q))});
 const leg=(dx)=>s.sit?ln([hx+dx,hy],[hx+dx*1.6,hy+10],15,c.th||BASE)+ln([hx+dx*1.6,hy+10],[hx+dx*1.6,hy+52],12,c.sh||BASE):ln([hx+dx,hy],[hx+dx*1.2,hy+44],15,c.th||BASE)+ln([hx+dx*1.2,hy+44],[hx+dx*1.2,hy+86],12,c.sh||BASE);
 o.push(leg(-11),leg(11));
 o.push(`<path d="M${hx-27} ${sy-2} L${hx+27} ${sy-2} L${hx+18} ${hy-10} L${hx+20} ${hy+6} L${hx-20} ${hy+6} L${hx-18} ${hy-10} Z" fill="${c.torso||BASE}" stroke="${c.torso||BASE}" stroke-width="6" stroke-linejoin="round"/>`);
 o.push(ln([hx,sy-2],hd,10,BASE),`<path d="M${hx-6} ${hd[1]+12} L${hx-26} ${sy-1} L${hx+26} ${sy-1} L${hx+6} ${hd[1]+12} Z" fill="${c.neck||BASE}"/>`,ci(hd,12,'#7a8291'));
 const H=[];[1,-1].forEach((m,i)=>{const sh=[hx+27*m,sy];const st=s.one&&i===1;const ua=st?90:q.ua,fa=st?90:q.fa,ul=st?1:q.ul,fl=st?1:q.fl;const A=m>0?ua:180-ua,F=m>0?fa:180-fa;
  const e=mv(sh,A,L.ua*ul),h=mv(e,F,L.fa*fl);H.push(h);o.push(ln(sh,e,11,c.ua||BASE),ln(e,h,9,c.fa||BASE),ci(sh,10,c.sho||BASE),ci(h,5,'#7a8291'))});
 (s.pr||[]).forEach(p=>{if(Array.isArray(p))o.push(cable(p[1],p[2],H[0]));else if(p==='db')o.push(plate(H[0],8),s.one?'':plate(H[1],8))});
 return o.join('')};
const ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
const frame=(s,c,ms)=>{const P=s.run?(s.slow?1300:800):3200;let u,dir;const ph=(ms%P)/P;
 if(s.run){u=(1-Math.cos(ph*2*Math.PI))/2;dir=0}else if(ph<.42){u=ease(ph/.42);dir=0}else if(ph<.5){u=1;dir=1}else if(ph<.92){u=1-ease((ph-.5)/.42);dir=1}else{u=0;dir=0}
 const q=mix(pose(s,0),pose(s,1),u);
 if(s.run)s=Object.assign({},s,{y:s.y-Math.abs(Math.sin(ph*2*Math.PI))*4});
 return{svg:(s.f?front:side)(s,q,c),dir}};
const shadow=`<ellipse cx="150" cy="${G+2}" rx="110" ry="5" fill="#000" opacity=".25"/>`;
const live=new Set();let raf=0,paused=false;
const loop=t=>{raf=0;for(const it of live){if(!it.el.isConnected){live.delete(it);continue}
  if(it.paused||(it.small&&t-it.last<50))continue;it.last=t;const f=frame(it.s,it.c,t*it.speed);it.g.innerHTML=f.svg;if(it.lab){const L=it.s.l[f.dir];if(it.lab.textContent!==L)it.lab.textContent=L}}
 if(live.size)raf=requestAnimationFrame(loop)};
const reduce=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
window.ANIM={has:id=>!!S[id],
 mount(el,id,opt={}){const s=S[id];if(!s){el.innerHTML='';return}const c=colors(opt.color||id);
  el.innerHTML=`<svg viewBox="${opt.small?'35 0 230 240':'0 -12 300 250'}" class="anim" role="img" aria-label="Animation of ${id}">${opt.small?'':`<rect x="0" y="${G}" width="300" height="8" fill="#20242c"/>`}${shadow}<g></g></svg>`;
  const it={el,s,c,g:el.querySelector('g:last-child'),small:!!opt.small,lab:opt.label||null,last:0,speed:1,paused:reduce&&!opt.force};
  const f=frame(s,c,opt.at??(reduce?1500:0));it.g.innerHTML=f.svg;if(it.lab)it.lab.textContent=s.l[0];
  live.add(it);if(!raf)raf=requestAnimationFrame(loop);return it}};
})();
