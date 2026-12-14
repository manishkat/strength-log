{
const EX=window.EX,MUS=window.MUSCLES,COACH=window.COACH,MINFO=window.MINFO,CHECK=window.CHECK,LEARN=window.LEARN,REFS=window.REFS,FUEL=window.FUEL,WARMUP=window.WARMUP,ANAT=window.ANAT,ANIM=window.ANIM;
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],DL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],ORDER=[1,2,3,4,5,6,0],KEY='strength-log-v1';
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={dumb:'<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',run:'<circle cx="14" cy="4" r="2"/><path d="M8 21l3-6 3 2v4M6 12l3-4 4 1 3 3 3 1M11 15l-2-3"/>',rest:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M8 5v14M16 5v14"/>',back:'<path d="M15 18l-6-6 6-6"/>',chev:'<path d="M9 18l6-6-6-6"/>',fire:'<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 6-6 10-1-1-2-2-2-4-1 2-1 4-1 6 0 4 3 7 7 7z"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5"/>',heart:'<path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',leaf:'<path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16zM5 21l7-7"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0"/>',body:'<circle cx="12" cy="4.5" r="2"/><path d="M5 9h14M12 9v6M12 15l-3 6M12 15l3 6"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',map:'<circle cx="12" cy="5" r="2.5"/><path d="M7 10h10l-2 5-1 6h-4l-1-6z"/>',spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'};
const ic=(k,c)=>`<svg class="ico${c?' '+c:''}" viewBox="0 0 24 24">${IC[k]}</svg>`;
let db;try{db=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){db={}}
const GOALS=[['strength','Strength'],['muscle','Build muscle'],['fat','Lose fat'],['athletic','Athletic'],['endurance','Endurance']];
const norm=()=>{db.s=db.s||{};db.bw=db.bw||[];db.chk=db.chk||{};db.notes=db.notes||{};db.tp=db.tp||{};db.pf=db.pf||{};db.hl=db.hl||{};
 if(!db.pf.setup&&(Object.keys(db.s).length||db.pf.name)){db.pf.setup=1;db.pf.plan=db.pf.plan||'manish'}
 if(db.pf.lvl&&db.pf.lvl.length>3)db.pf.lvl=db.pf.lvl.startsWith('Adv')?'adv':db.pf.lvl.startsWith('Int')?'int':'beg';
 if(!Array.isArray(db.pf.goals)){const g=db.pf.goal;db.pf.goals=g==='Build muscle'?['muscle']:g==='Lose fat'?['fat']:['strength','athletic'];delete db.pf.goal}
 Object.values(db.s).forEach(s=>Object.values(s.ex||{}).forEach(L=>L.forEach(x=>{if(x&&x.d&&!x.st){x.st='done';delete x.d}})))};norm();
let PLAN=window.PLAN_MANISH;
const usePlan=()=>{PLAN=db.pf.plan==='custom'&&db.plan?db.plan:window.PLAN_MANISH};usePlan();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast('Could not save on this device')}};
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today=iso(new Date()),TD=new Date().getDay();
const addDays=(ds,n)=>{const d=new Date(ds+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const dow=ds=>new Date(ds+'T12:00:00').getDay();
const weekStart=ds=>addDays(ds,-((dow(ds)+6)%7));
let selDay=TD,weekOf=weekStart(today),mapView='f';
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',2200)};
const getSess=(date,day,create)=>{const k=date+'_'+day;if(!db.s[k]&&create)db.s[k]={date,day,ex:{},run:null};return db.s[k]};
const sessions=()=>Object.values(db.s).sort((a,b)=>a.date<b.date?-1:1);
const setsOf=(s,id)=>((s&&s.ex[id])||[]).filter(x=>x&&x.st);
const lastFor=(id,before)=>{const L=sessions().filter(s=>s.date<before&&setsOf(s,id).length);return L.length?L[L.length-1]:null};
const cfgOf=id=>{for(const d in PLAN)for(const c of (PLAN[d].ex||[]).concat(PLAN[d].sm||[]))if(c[0]===id)return c;return[id,3,8,12]};
const dayOf=id=>Object.keys(PLAN).find(d=>(PLAN[d].ex||[]).concat(PLAN[d].sm||[]).some(x=>x[0]===id));
const target=c=>{const e=EX[c[0]],t=e.t,sd=e.side?' '+e.side:'';return (c[2]===0?'max reps':t==='sec'?c[2]+'s':c[2]===c[3]?c[2]+' reps':c[2]+'–'+c[3]+' reps')+sd};
const fmtSet=(x,t)=>{const s=t==='kg'?`${x.w||0} kg × ${x.r||0}`:t==='sec'?`${x.r||0}s`:`${x.r||0} reps${x.w?' +'+x.w+' kg':''}`;return x.st==='fail'?s+' (missed)':x.st==='skip'?'skipped':s};
const e1rm=(w,r)=>w*(1+r/30);
const bw=()=>+db.pf.bw||0;
const hasG=g=>(db.pf.goals||[]).includes(g);
const protF=()=>hasG('fat')||hasG('muscle')?2:1.8;
const proteinTarget=()=>bw()?Math.round(bw()*protF()):null;
const round25=x=>Math.round(x/2.5)*2.5;
const dtype=d=>PLAN[d].ex?'gym':PLAN[d].kind==='rest'?'rest':'run';
const lastDateOf=d=>{const t=new Date();t.setDate(t.getDate()-(t.getDay()-d+7)%7);return iso(t)};

const suggest=(id,before)=>{const e=EX[id],c=cfgOf(id),last=lastFor(id,before||today+'z');
 if(!last)return{kg:null,txt:'First time: '+e.start,cls:''};
 const L=setsOf(last,id),done=L.filter(x=>x.st!=='skip'),fails=L.filter(x=>x.st==='fail').length,txt=L.map(x=>fmtSet(x,e.t)).join(', ');
 if(e.t!=='kg'||c[2]===0)return{kg:null,txt:`Last: ${txt}. Beat it by 1 rep${e.t==='sec'?' or 5 seconds':''}.`,cls:''};
 const top=Math.max(0,...done.map(x=>+x.w||0));
 if(!top)return{kg:null,txt:`Last: ${txt}.`,cls:''};
 if(fails>=Math.ceil(c[1]/2)){const kg=round25(top*0.9);return{kg,txt:`Last: ${txt}. You missed ${fails} sets, so drop to ${kg} kg and build back up with clean reps.`,cls:'warn'}}
 if(fails)return{kg:top,txt:`Last: ${txt}. Stay at ${top} kg until every set hits the target.`,cls:''};
 if(done.length>=c[1]&&done.every(x=>(+x.r||0)>=c[3])){const kg=top+(c[4]?2.5:1);return{kg,txt:`Last: ${txt}. Every rep done: use ${kg} kg today.`,cls:'up'}}
 return{kg:top,txt:`Last: ${txt}. Stay at ${top} kg and aim for more reps.`,cls:''}};

const SEC=(c,n)=>n*(40+(c[4]?150:75));
const buildSession=(day,mins)=>{const ex=(PLAN[day].ex||[]).map(c=>({c,n:c[1]}));
 const total=()=>ex.reduce((a,x)=>a+SEC(x.c,x.n),0),full=Math.round((total()+360)/60);
 if(!mins||mins>=full)return{ex,mins:full,full,cut:[],cutN:[]};
 const budget=mins*60-(mins<30?180:360),cut=[],cutN=new Set();
 const tier=new Map(),seen=new Set();ex.forEach((x,i)=>{const P=EX[x.c[0]].p;let t=2;if(i===0)t=0;else if(P.some(m=>!seen.has(m)))t=1;P.forEach(m=>seen.add(m));tier.set(x,t)});
 const step=[[y=>!y.c[4]&&y.n>2,'set'],[y=>y.c[4]&&y.n>3,'set'],[y=>tier.get(y)===2,'drop'],[y=>y.c[4]&&y.n>2,'set'],[y=>!y.c[4]&&y.n>1&&tier.get(y)<2,'set'],[y=>tier.get(y)===1,'drop'],[y=>y.n>1,'set']];
 let guard=0;
 outer:while(total()>budget&&guard++<300){for(const [f,kind] of step){const x=[...ex].reverse().find(f);if(!x)continue;if(kind==='set'){x.n--;cutN.add(EX[x.c[0]].n)}else{ex.splice(ex.indexOf(x),1);cut.push(EX[x.c[0]].n)}continue outer}break}
 return{ex,mins:Math.round((total()+(mins<30?180:360))/60),full,cut,cutN:[...cutN].filter(n=>!cut.includes(n))}};

const GRPN={chest:'Chest',triceps:'Triceps',lats:'Back',midback:'Back',lowerback:'Back',biceps:'Biceps',forearms:'Grip',quads:'Quads & glutes',glutes:'Quads & glutes',adductors:'Quads & glutes',hamstrings:'Hamstrings',calves:'Calves',frontdelt:'Shoulders',sidedelt:'Shoulders',reardelt:'Shoulders',traps:'Traps',abs:'Abs',obliques:'Abs'};
const groupsOf=list=>{const G=[];list.forEach((x,i)=>{const e=EX[x.c[0]],n=x.c[5]?'Hidden muscles':GRPN[e.p[0]]||'Other';let g=G[G.length-1];if(!g||g.n!==n)G.push(g={n,m:e.p[0],items:[]});g.items.push(i)});return G};
const ring=(pct,sz,sw,col,inner,bg)=>{const r=(sz-sw)/2,c=2*Math.PI*r;return `<div class="ring" style="width:${sz}px;height:${sz}px"><svg width="${sz}" height="${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${bg||'#eceef4'}" stroke-width="${sw}"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-Math.max(0,Math.min(1,pct)))).toFixed(1)}"/></svg><b>${inner}</b></div>`};
const hiOf=e=>{const h={};e.s.forEach(m=>h[m]='s');e.p.forEach(m=>h[m]='p');return h};
const legend=`<div class="legend"><span><i style="background:#ff5a1f"></i>Main muscle</span><span><i style="background:#ffb347"></i>Helper</span></div>`;
const realImg=(src,alt)=>`<img class="real" src="${src}" alt="${esc(alt||'')}" loading="lazy" decoding="async" onerror="window.__noReal&&window.__noReal(this)">`;
window.__noReal=img=>{const el=img.parentElement;img.remove();if(!el)return;if(el.classList.contains('hero-art')){el.remove();return}if(el.classList.contains('has-real')){el.classList.remove('has-real');ANIM.mount(el,el.dataset.anim,{small:el.hasAttribute('data-small')})}};
const mountAnims=()=>app.querySelectorAll('[data-anim]').forEach(el=>{if(!el.dataset.m){el.dataset.m=1;const M=MEDIA[el.dataset.anim];if(M&&M.img&&!el.classList.contains('hero-art')){el.classList.add('has-real');el.innerHTML=realImg(M.img,EX[el.dataset.anim]?EX[el.dataset.anim].n:'')}else ANIM.mount(el,el.dataset.anim,{small:el.hasAttribute('data-small'),bare:el.hasAttribute('data-bare')})}});
const bindMuscleTaps=()=>app.querySelectorAll('.anat .mu,.anat .lab').forEach(g=>g.addEventListener('click',()=>{location.hash='m-'+g.dataset.m}));

let tEnd=0,tInt=null;
const beep=()=>{try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.frequency.value=880;o.connect(a.destination);o.start();o.stop(a.currentTime+.35)}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}};
const tick=()=>{const s=Math.max(0,Math.round((tEnd-Date.now())/1000));$('#tleft').textContent='Rest '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s<=0){clearInterval(tInt);tInt=null;beep();$('#tleft').textContent='Next set!';setTimeout(()=>{if(!tInt)$('#timer').classList.remove('show')},3000)}};
const startTimer=sec=>{tEnd=Date.now()+sec*1000;$('#timer').classList.add('show');clearInterval(tInt);tInt=setInterval(tick,250);tick()};
$('#tplus').onclick=()=>{tEnd=Math.max(tEnd,Date.now())+30000;if(!tInt){tInt=setInterval(tick,250);$('#timer').classList.add('show')}tick()};
$('#tstop').onclick=()=>{clearInterval(tInt);tInt=null;$('#timer').classList.remove('show')};

const SPK='<svg class="ico" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>';
const VOICE={a:null,src:null,stop(){if(this.a){this.a.pause();this.a=null;this.src=null}}};
const app=$('#app');
const pace=(km,min)=>{const p=min/km;return Math.floor(p)+':'+String(Math.round((p%1)*60)).padStart(2,'0')};
const dayDone=ds=>{const s=getSess(ds,dow(ds),false);return !!(s&&(Object.values(s.ex).some(L=>L.some(x=>x&&x.st&&x.st!=='skip'))||(s.run&&s.run.done)))};
const chkRow=ds=>{const c=db.chk[ds]||{};return CHECK.map(i=>({...i,on:i.id==='train'?(c.train||dayDone(ds)):!!c[i.id]}))};
const lifeOf=e=>e.helps||(MINFO[e.p[0]]?MINFO[e.p[0]].life:'');
const muscleSets=(from,to)=>{const m={};sessions().filter(s=>s.date>=from&&s.date<=to).forEach(s=>Object.entries(s.ex).forEach(([id,L])=>{const e=EX[id];if(!e)return;const n=L.filter(x=>x&&(x.st==='done'||x.st==='fail')).length;e.p.forEach(k=>m[k]=(m[k]||0)+n);e.s.forEach(k=>m[k]=(m[k]||0)+n/2)}));return m};
const short=d=>PLAN[d].name.replace('triceps','tri').replace('biceps','bi');
const chkCard=()=>{const rows=chkRow(today),n=rows.filter(r=>r.on).length;return `<details class="card"><summary>Today’s habits<span class="pill" id="chkn">${n}/${rows.length}</span></summary><div class="chkl">${rows.map(r=>`<label><input type="checkbox" data-c="${r.id}" ${r.on?'checked':''}><span>${esc(r.t)}${r.id==='protein'&&proteinTarget()?` (${proteinTarget()} g)`:''}</span></label>`).join('')}</div></details>`};
const bindChk=()=>app.querySelectorAll('[data-c]').forEach(b=>b.onchange=()=>{db.chk[today]=db.chk[today]||{};db.chk[today][b.dataset.c]=b.checked;save();const n=app.querySelectorAll('[data-c]:checked').length,p=$('#chkn');if(p)p.textContent=n+'/'+CHECK.length});

// ---- HOME ----
const TIPS=[['Training','Add a little weight or one more rep than last time. Small steps every week add up to big strength.','overload'],['Recovery','Muscles grow while you rest, not while you lift. Aim for 7–9 hours of sleep tonight.','sleepsci'],['Nutrition','Spread your protein over 3–5 meals, about 25–40 g each, to keep muscles building all day.','protein'],['Hydration','Drink a glass of water as soon as you wake up. Even mild dehydration lowers strength.','hydration'],['Training','Rest 2–3 minutes between heavy sets. Longer rest means more strength on the next set.','restsci'],['Mindset','Missed a day? Just do the next workout. Consistency over months beats perfection over days.','habits'],['Form','Film one set from the side. It is the fastest way to spot rounding, half reps and bar drift.','injury'],['Recovery','A 20–30 minute walk on rest days boosts blood flow and makes soreness fade faster.','doms'],['Nutrition','Fill half your plate with vegetables. More fibre, vitamins and fullness for fewer calories.','calories'],['Training','10–20 hard sets per muscle each week is the sweet spot for growth.','volume'],['Energy','Eat carbs 1–3 hours before training: rice, oats, roti or fruit fuel hard sets.','carbsfats'],['Warm-up','Do 2 light warm-up sets of your first exercise. Your strength and joints will thank you.','warmup'],['Mindset','Write down one win from today’s workout. Tracking progress keeps motivation high.','habits'],['Cardio','Easy cardio twice a week improves recovery between sets and burns extra calories.','cardio'],['Science','Muscle fibres grow when you train close to failure: stop with 1–2 reps left in the tank.','growth'],['Supplements','Creatine monohydrate, 3–5 g daily, is the most proven supplement for strength.','supps'],['Recovery','Feeling run down for a week? Take a lighter week at about 60% of your usual weight.','deload'],['Breathing','Brace your abs with a big breath before each heavy rep. It protects your back.','movement']];
const tipOf=()=>TIPS[Math.floor(Date.now()/864e5)%TIPS.length];
const active=ds=>dayDone(ds)||Object.values(db.chk[ds]||{}).some(Boolean)||((db.hl[ds]||{}).w>0);
const streak=()=>{let n=0,d=active(today)?today:addDays(today,-1);while(n<999&&active(d)){n++;d=addDays(d,-1)}return n};
const waterGoal=()=>Math.min(14,Math.max(8,Math.round((bw()||70)*0.035*4)));
const healthCard=()=>{const h=db.hl[today]||{},w=h.w||0,g=waterGoal();
 return `<div class="card health" id="health"><div><div class="hh"><i class="hi" style="background:linear-gradient(135deg,#06b6d4,#3b82f6)">${ic('drop')}</i><div><b>Water · <span id="wn">${w}</span>/${g} glasses</b><p class="note">250 ml each, about ${(g*0.25).toFixed(1)} L today. Tap a glass.</p></div></div>
 <div class="water">${Array.from({length:g},(_,i)=>`<button class="${i<w?'on':''}" data-w="${i+1}" aria-label="${i+1} glasses of water"></button>`).join('')}</div></div>
 <div><div class="hh"><i class="hi" style="background:linear-gradient(135deg,#6366f1,#a855f7)">${ic('moon')}</i><div><b>Sleep last night</b><p class="note" id="sln">${h.sl?h.sl+(h.sl>=9?'+':'')+' hours'+(h.sl>=7?': great for recovery.':': aim for 7–9 tonight.'):'How many hours did you sleep?'}</p></div></div>
 <div class="sleep">${[5,6,7,8,9].map(x=>`<button class="${h.sl===x?'on':''}" data-sl="${x}">${x}${x===9?'+':''} h</button>`).join('')}</div></div>
 <div><div class="hh"><i class="hi" style="background:linear-gradient(135deg,#22c55e,#14b8a6)">${ic('run')}</i><div><b>Steps today</b><p class="note" id="stn">${h.st?(h.st>=stepGoal()?'Goal hit, nice work.':(stepGoal()-h.st).toLocaleString()+' to go. A 10 min walk is about 1,000.'):'Copy the number from your phone’s health app. Goal: '+(PLAN===window.PLAN_MANISH?'8–10k':'7k+')+'.'}</p></div></div>
 <div class="row"><input id="stv" class="inp" type="number" inputmode="numeric" placeholder="e.g. 8500" value="${h.st||''}" aria-label="Steps today"><div class="prog" style="flex:1;margin:0"><i style="width:${Math.min(100,(h.st||0)/stepGoal()*100)}%"></i></div></div></div></div>`};
const bindHealth=()=>{const put=(k,v)=>{db.hl[today]=db.hl[today]||{};db.hl[today][k]=v;
  if(k==='st'){db.chk[today]=db.chk[today]||{};db.chk[today].steps=v>=stepGoal()}if(k==='w'){db.chk[today]=db.chk[today]||{};db.chk[today].water=v>=waterGoal()}if(k==='sl'){db.chk[today]=db.chk[today]||{};db.chk[today].sleep=v>=7}save()};
 app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const cur=(db.hl[today]||{}).w||0,n=+b.dataset.w,v=n===cur?n-1:n;put('w',v);app.querySelectorAll('[data-w]').forEach(x=>x.classList.toggle('on',+x.dataset.w<=v));$('#wn').textContent=v;if(v===waterGoal())toast('Water goal hit! 💧')});
 {const sv=$('#stv');if(sv)sv.onchange=()=>{const v=Math.max(0,Math.round(+sv.value||0));put('st',v);const n=$('#stn');if(n)n.textContent=v>=stepGoal()?'Goal hit, nice work.':(stepGoal()-v).toLocaleString()+' to go. A 10 min walk is about 1,000.';const bar=sv.parentNode.querySelector('.prog i');if(bar)bar.style.width=Math.min(100,v/stepGoal()*100)+'%';if(v>=stepGoal())toast('Step goal hit! 🚶')}}
 app.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{const v=+b.dataset.sl;put('sl',v);app.querySelectorAll('[data-sl]').forEach(x=>x.classList.toggle('on',x===b));$('#sln').textContent=v+(v>=9?'+':'')+' hours'+(v>=7?': great for recovery.':': aim for 7–9 tonight.')})};
const coachLine=(ty,p)=>{const g=db.pf.goals||[];if(ty==='gym')return `Today is ${p.name.split(':')[0].toLowerCase()}. Start with ${EX[p.ex[0][0]].n.toLowerCase()} while you are fresh, and log every set so I can tell you what weight to use next time.`;
 if(ty==='run')return g.includes('fat')?'Cardio day. Keep it steady and conversational: this burns fat and speeds up recovery for your next lift.':'Cardio day. An easy pace builds your engine so you recover faster between heavy sets.';
 return 'Rest day. Muscles repair and grow today. Walk, stretch, drink water and get to bed on time.'};
const viewHome=()=>{const h=new Date().getHours(),greet=h<5?'Late night':h<12?'Good morning':h<17?'Good afternoon':'Good evening',nm=db.pf.name||'';
 const p=PLAN[TD],ty=dtype(TD),s=getSess(today,TD,false);
 const ws=weekStart(today),days=ORDER.map((d,i)=>({d,date:addDays(ws,i)}));
 let heroInner;
 if(ty==='gym'){const tot=p.ex.reduce((a,c)=>a+c[1],0),dn=p.ex.reduce((a,c)=>a+setsOf(s,c[0]).length,0),ms=[...new Set(p.ex.flatMap(c=>EX[c[0]].p))].slice(0,4);
  heroInner=`<div class="eyebrow">Today · ${DL[TD]}</div><h1>${esc(p.name.split(':')[0])}</h1><div class="meta">${p.ex.length} exercises · about ${buildSession(TD,0).full} min</div><div class="pills">${ms.map(m=>`<span>${esc(ANAT.name(m))}</span>`).join('')}</div>
  <div class="row"><a class="btn white" href="#day-${TD}">${ic('play')}${dn?'Continue':'Start workout'}</a>${ring(tot?dn/tot:0,54,6,'#fff',`${Math.round(tot?dn/tot*100:0)}%`,'rgba(255,255,255,.3)')}</div>`}
 else heroInner=`<div class="eyebrow">Today · ${DL[TD]}</div><h1>${esc(p.name)}</h1><div class="meta">${esc(p.run)}</div><div class="row"><a class="btn white" href="#day-${TD}">${ic(ty==='rest'?'rest':'run')}${s&&s.run&&s.run.done?'Logged ✓':'Log it'}</a></div>`;
 const doneW=days.filter(x=>PLAN[x.d].ex&&dayDone(x.date)).length,planned=days.filter(x=>PLAN[x.d].ex).length;
 const ms=muscleSets(ws,addDays(ws,6)),doneSets=sessions().filter(x=>x.date>=ws&&x.date<=addDays(ws,6)).reduce((a,x)=>a+Object.values(x.ex).reduce((b,L)=>b+L.filter(y=>y&&y.st==='done').length,0),0);
 const pastN=days.filter(x=>x.date<=today).length,chk=days.filter(x=>x.date<=today).map(x=>chkRow(x.date)).flat(),hab=Math.round(100*chk.filter(x=>x.on).length/Math.max(1,pastN*CHECK.length));
 const hi={};for(const m in ms){if(ms[m]>=10)hi[m]='p';else if(ms[m]>0)hi[m]='s'}
 const spot=['growth','inside','protein','restsci','sleepsci','volume'].map(id=>LEARN.find(a=>a.id===id)).filter(Boolean);
 const st=streak(),tp=tipOf(),art=LEARN.find(a=>a.id===tp[2]);
 app.innerHTML=`<div class="view"><div class="top"><div><div class="eyebrow">${esc(new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'}))}</div><h1>${greet}${nm?`, <span class="grad-t">${esc(nm.split(' ')[0])}</span>`:''}</h1>${st?`<span class="streak">🔥 ${st}-day streak</span>`:''}</div><a class="avatar" href="#me" aria-label="Profile">${esc((nm||'Me')[0].toUpperCase())}</a></div>
 <div class="card hero ${ty==='gym'?'':ty}"><div class="hero-body">${heroInner}</div><div class="hero-art" data-anim="${ty==='gym'?p.ex[0][0]:ty==='rest'?'rest':'run'}" data-bare></div></div>
 <div class="qa"><a href="#day-${TD}"><i style="background:var(--grad)">${ic(ty==='gym'?'dumb':ty==='run'?'run':'rest')}</i>Today</a><button id="qmap"><i style="background:linear-gradient(135deg,#f97316,#facc15)">${ic('map')}</i>Body map</button><a href="#week"><i style="background:linear-gradient(135deg,#10b981,#06b6d4)">${ic('chart')}</i>Progress</a><a href="#learn"><i style="background:linear-gradient(135deg,#6366f1,#ec4899)">${ic('chat')}</i>Ask coach</a></div>
 <div class="sec-h"><h2>This week</h2><a href="#week">Review ›</a></div>
 <div class="days">${days.map(({d,date})=>{const t=dtype(d),st=dayDone(date)?'done':date<today&&t!=='rest'?'miss':'';return `<a class="day ${d===TD?'today':''}" href="#day-${d}"><i class="di ${t==='gym'?'':t}">${ic(t==='gym'?'dumb':t==='run'?'run':'rest')}</i><b>${DN[d]}</b><span>${esc(short(d))}</span>${st?`<i class="st ${st}"></i>`:''}</a>`}).join('')}</div>
 <div class="stats"><div class="stat">${ring(planned?doneW/planned:0,58,7,'#ff2e63',`${doneW}/${planned}`)}<span>workouts</span></div><div class="stat">${ring(Math.min(1,doneSets/100),58,7,'#f59e0b',doneSets)}<span>sets done</span></div><div class="stat">${ring(hab/100,58,7,'#10b981',hab+'%')}<span>habits</span></div></div>
 <div class="card tipday" style="margin-top:14px"><div class="eyebrow">Tip of the day · ${esc(tp[0])}</div><p>${esc(tp[1])}</p>${art?`<a href="#learn-${art.id}">Learn why ›</a>`:''}</div>
 <div class="sec-h"><h2>Daily health</h2></div>${healthCard()}
 <div class="sec-h" id="maph"><h2>Your muscles</h2><div class="seg" role="tablist"><button class="${mapView==='f'?'on':''}" data-v="f">Front</button><button class="${mapView==='b'?'on':''}" data-v="b">Back</button></div></div>
 <div class="anatwrap" id="map">${ANAT.map(mapView,{labels:true,hi})}<div class="legend"><span><i style="background:#ff6a1f"></i>10+ sets this week</span><span><i style="background:#f6a93b"></i>Some sets</span><span><i style="background:#4a505b"></i>Not yet</span></div><p class="note" style="text-align:center;margin:6px 0 0">Every muscle is labelled with its real name. Tap any one to zoom in.</p></div>
 ${chkCard()}
 <a class="card coach" href="#learn"><span class="face"><img class="real" src="${FORGE_IMG}" alt="" onerror="this.parentNode.innerHTML=''" style="object-position:50% 12%"></span><span><span class="eyebrow">Forge · your coach</span><br><b style="font-size:17px">${esc(coachLine(ty,p))}</b><br><span class="note">Ask me anything about training, food or recovery ›</span></span></a>
 <div class="sec-h"><h2>Learn the science</h2><a href="#learn">All topics ›</a></div>
 <div class="hscroll">${spot.map(a=>{const c=CATC[a.cat]||CATC.x;return `<a class="lcard" href="#learn-${a.id}"><span class="tag" style="background:${c[0]}22;color:${c[0]}">${esc(a.cat)}</span><b>${esc(a.t)}</b><span>${esc(a.s)}</span></a>`}).join('')}</div></div>`;
 app.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{mapView=b.dataset.v;$('#map').firstElementChild.outerHTML=ANAT.map(mapView,{labels:true,hi});app.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));bindMuscleTaps()});
 $('#qmap').onclick=()=>$('#maph').scrollIntoView({behavior:'smooth',block:'start'});
 bindMuscleTaps();bindChk();bindHealth();mountAnims();scrollToday()};
const scrollToday=()=>{const td=app.querySelector('.days .today');if(!td)return;const p=td.parentNode,d=td.getBoundingClientRect().right-p.getBoundingClientRect().right+6;if(d>0)p.scrollLeft+=d};

// ---- WORKOUT ----
let W=null;
const cardHTML=i=>{const {B,s,date}=W,x=B.ex[i],c=x.c,e=EX[c[0]],sg=suggest(c[0],date),last=lastFor(c[0],date),cur=(s&&s.ex[c[0]])||[];
 const unitL=e.t==='kg'?'kg':e.t==='sec'||e.t==='band'?'—':'+kg',repL=e.t==='sec'?'secs':'reps',logged=cur.filter(y=>y&&y.st).length;
 return `<div class="card ex${logged>=x.n?' done':''}" data-i="${i}">${logged>=x.n?'<span class="chk">✓</span>':''}<div class="exh"><a class="thumb" href="#ex-${c[0]}" data-anim="${c[0]}" data-small aria-label="See how to do ${esc(e.n)}"></a><div><a class="ex-n" href="#ex-${c[0]}">${i+1}. ${esc(e.n)} ›</a><div><span class="badge ${c[4]?'heavy':''}">${x.n} × ${esc(target(c))}${c[4]?' · heavy':''}</span>${c[5]?' <span class="badge hid">hidden muscle</span>':''}</div><div class="pills">${e.p.map(m=>`<span class="p">${esc(ANAT.name(m))}</span>`).join('')}${e.s.slice(0,2).map(m=>`<span class="s">${esc(ANAT.name(m))}</span>`).join('')}</div></div></div>
 ${e.mus?`<p class="sciline">${e.mus.filter(m=>m[2]==='main').map(m=>`<b>${esc(m[1])}</b> <i>${esc(m[0])}</i>`).join(' · ')}</p>`:''}<p class="benefit">${esc(lifeOf(e))}</p><div class="tip ${sg.cls}">${esc(sg.txt)}</div>
 <div class="lbl"><span>#</span><span>${unitL}</span><span>${repL}</span><span>Done</span><span>Miss</span><span>Skip</span></div>
 <div class="sets">${Array.from({length:x.n},(_,k)=>{const y=cur[k]||{},prev=(last&&last.ex[c[0]][k])||{};const pw=sg.kg!=null?sg.kg:(prev.w??'');return `<div class="set ${y.st||''}"><span class="no">${k+1}</span>
  <input type="number" inputmode="decimal" step="0.5" data-f="w" data-k="${k}" value="${esc(y.w??'')}" placeholder="${esc(pw)}" ${e.t==='sec'||e.t==='band'?'disabled':''} aria-label="Set ${k+1} weight">
  <input type="number" inputmode="numeric" data-f="r" data-k="${k}" value="${esc(y.r??'')}" placeholder="${esc(c[3]||prev.r||'')}" aria-label="Set ${k+1} ${repL}">
  <button class="sb ok ${y.st==='done'?'on':''}" data-k="${k}" data-s="done" aria-label="Set ${k+1} done">✓</button><button class="sb no2 ${y.st==='fail'?'on':''}" data-k="${k}" data-s="fail" aria-label="Set ${k+1} missed">✗</button><button class="sb sk ${y.st==='skip'?'on':''}" data-k="${k}" data-s="skip" aria-label="Set ${k+1} skipped">–</button></div>`}).join('')}</div></div>`};
const counts=()=>{const {B}=W,s=getSess(W.date,W.day,false);let done=0,fail=0,skip=0,total=0;B.ex.forEach(x=>{total+=x.n;setsOf(s,x.c[0]).slice(0,x.n).forEach(y=>{if(y.st==='done')done++;if(y.st==='fail')fail++;if(y.st==='skip')skip++})});return{done,fail,skip,total,logged:done+fail+skip,s}};
const refreshStats=()=>{const c=counts();W.s=c.s;if(!$('#sdone'))return;$('#sdone').textContent=c.done;$('#sfail').textContent=c.fail;$('#sskip').textContent=c.skip;$('#sbar').style.width=(c.total?c.logged/c.total*100:0)+'%';
 W.G.forEach((g,j)=>{const t=g.items.reduce((a,i)=>a+W.B.ex[i].n,0),d=g.items.reduce((a,i)=>a+Math.min(W.B.ex[i].n,setsOf(c.s,W.B.ex[i].c[0]).length),0);const el=app.querySelector(`.gtab[data-g="${j}"] i`);if(el)el.textContent=d+'/'+t});
 const fin=$('#finish');if(fin)fin.innerHTML=c.total&&c.logged>=c.total?`<div class="card win"><h2>Workout complete 💪</h2><p>${c.done} sets done, ${c.fail} missed, ${c.skip} skipped.</p><h3>Eat after training</h3><ul class="cue good">${FUEL.post.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="btn white full" href="#week">See your week</a></div>`:''};
const bindCard=card=>{const i=+card.dataset.i,x=W.B.ex[i],c=x.c,id=c[0],{date,day}=W;
 const put=(k,f,v)=>{const s=getSess(date,day,true);s.ex[id]=s.ex[id]||[];s.ex[id][k]=s.ex[id][k]||{};s.ex[id][k][f]=v;save()};
 card.querySelectorAll('input').forEach(n=>n.onchange=()=>put(+n.dataset.k,n.dataset.f,n.value===''?'':+n.value));
 card.querySelectorAll('.sb').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,s=getSess(date,day,true),L=(s.ex[id]=s.ex[id]||[]),y=(L[k]=L[k]||{});
  let st=b.dataset.s;
  if(st!=='skip')card.querySelectorAll(`input[data-k="${k}"]`).forEach(n=>{if(n.value===''&&n.placeholder!==''&&!n.disabled&&!isNaN(+n.placeholder)){n.value=n.placeholder;y[n.dataset.f]=+n.placeholder}});
  if(st==='done'&&c[2]>0&&y.r!==''&&y.r!=null&&+y.r<c[2]){st='fail';toast('Below the target reps, so logged as missed')}
  y.st=y.st===st?undefined:st;y.t=Date.now();save();
  if(y.st==='done'||y.st==='fail')startTimer(c[4]?150:75);
  W.s=getSess(date,day,false);const tmp=document.createElement('div');tmp.innerHTML=cardHTML(i);const nc=tmp.firstElementChild;card.replaceWith(nc);bindCard(nc);mountAnims();refreshStats()})};
const readyCard=full=>{const h=db.hl[today]||{},sl=h.sl,so=h.so;let lv='',msg='Tap how you slept (in the health card on Home) and how sore you feel to get today’s advice.';
 if(sl&&so){if(sl<=5||so===3){lv='red';msg='Recovery is low today. Do the 45 min version, keep the heavy lifts but stop 2 reps short of failure, and get to bed early.'}else if(sl===6||so===2){lv='amber';msg='Recovery is OK. Do the full plan, but if the first heavy sets feel slow, switch to the 45 min version.'}else{lv='green';msg='Well recovered. Do the full plan and try to beat last week’s numbers.'}}
 return `<div class="card ready ${lv}"><div class="eyebrow">Readiness check</div><div class="row" style="flex-wrap:wrap;gap:8px;margin:8px 0"><span class="note" style="margin:0">Sleep: <b>${sl?sl+(sl>=9?'+':'')+' h':'not logged'}</b></span>${sl?'':`<span class="chips" style="margin:0">${[5,6,7,8,9].map(x=>`<button class="chip" data-rsl="${x}">${x}${x===9?'+':''} h</button>`).join('')}</span>`}</div>
 <div class="chips" style="margin:0 0 8px">${[[1,'Fresh'],[2,'A bit sore'],[3,'Very sore']].map(([v,t])=>`<button class="chip ${so===v?'on':''}" data-so="${v}">${t}</button>`).join('')}</div><p class="note" style="margin:0">${lv?`<b>${lv==='green'?'🟢':lv==='amber'?'🟠':'🔴'}</b> `:''}${esc(msg)}</p>${lv==='red'&&full>45?'<button class="btn sm" id="r45" style="margin-top:10px">Use the 45 min version</button>':''}</div>`};
const bindReady=d=>{const put=(k,v)=>{db.hl[today]=db.hl[today]||{};db.hl[today][k]=v;if(k==='sl'){db.chk[today]=db.chk[today]||{};db.chk[today].sleep=v>=7}save();const y=scrollY;viewDay(d);scrollTo(0,y)};
 app.querySelectorAll('[data-so]').forEach(b=>b.onclick=()=>put('so',+b.dataset.so));app.querySelectorAll('[data-rsl]').forEach(b=>b.onclick=()=>put('sl',+b.dataset.rsl));
 const r=$('#r45');if(r)r.onclick=()=>{db.tp[today+'_'+d]=45;save();viewDay(d)}};
const stepGoal=()=>PLAN===window.PLAN_MANISH?8000:7000;
const viewDay=d=>{selDay=d;const p=PLAN[d],isToday=d===TD,date=isToday?today:lastDateOf(d),ty=dtype(d);
 let h=`<div class="view"><a class="back" href="#home">${ic('back')}Home</a><div class="eyebrow">${isToday?'Today':'Logging for'} · ${DL[d]} ${esc(date.slice(5))}</div><h1 style="margin:4px 0 14px">${esc(p.name)}</h1>
 <div class="chips">${ORDER.map(x=>`<button class="chip ${x===d?'on':''} ${x===TD?'today':''}" data-d="${x}">${DN[x]}</button>`).join('')}</div>`;
 if(ty!=='gym'){const s=getSess(date,d,false),r=(s&&s.run)||{};if(p.sm)W={B:{ex:p.sm.map(c=>({c,n:c[1]}))},s,date,day:d,G:[]};
  h+=`<div class="stage"><div data-anim="${ty==='rest'?'walk':'run'}"></div><span class="phase">${esc(p.run)}</span></div>
  <div class="card"><div class="grid2"><div class="fld"><label for="rk">Distance (km)</label><input id="rk" type="number" inputmode="decimal" step="0.1" value="${esc(r.km||'')}"></div><div class="fld"><label for="rm">Time (minutes)</label><input id="rm" type="number" inputmode="decimal" value="${esc(r.min||'')}"></div></div>
  <div class="fld"><label for="rn">How did it feel?</label><input id="rn" value="${esc(r.note||'')}" placeholder="Easy, tired legs, hot…"></div>
  <button class="btn full" id="rsave">${r.done?'Saved ✓ (update)':'Save'}</button>${r.km&&r.min?`<p class="note">Pace: ${pace(r.km,r.min)} per km</p>`:''}</div>
  ${p.detail?`<div class="card"><h2>Today’s session</h2><ol class="steps">${p.detail.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`:''}
  ${p.sm?`<section class="gsec"><div class="ghead"><span class="gm">${ANAT.mini(EX[p.sm[0][0]].p[0])}</span><div><div class="eyebrow">Small muscles · 10–15 min · light</div><h2>${esc(p.smName||'Small muscles')}</h2></div></div><p class="note" style="margin-top:-4px">Do these after the main session. Go light and slow, stop 3–4 reps before failure, and skip anything that is sore. They protect your joints for the gym days.</p>${p.sm.map((c,i)=>cardHTML(i)).join('')}</section>`:''}
  <div class="card flat"><h3 style="margin-top:0">${ty==='rest'?'Why rest days matter':'Why run?'}</h3><p class="note">${ty==='rest'?'Muscles grow while you recover, not while you train. A walk and light stretching boost blood flow and help soreness fade.':'Running builds your heart, lungs and mitochondria, so you recover faster between sets and burn more fat.'} <a href="#learn-${ty==='rest'?'sleepsci':'cardio'}">Learn more</a></p></div>${isToday?chkCard():''}</div>`;
  app.innerHTML=h;bindDayChips();bindChk();if(p.sm)app.querySelectorAll('.card.ex').forEach(bindCard);mountAnims();
  $('#rsave').onclick=()=>{const s=getSess(date,d,true);s.run={km:+$('#rk').value||0,min:+$('#rm').value||0,note:$('#rn').value,done:1};save();toast('Saved');viewDay(d)};return}
 const tk=date+'_'+d,mins=db.tp[tk]||0,B=buildSession(d,mins),s=getSess(date,d,false),G=groupsOf(B.ex);W={B,s,date,day:d,G};
 const hi={};B.ex.forEach(x=>{const e=EX[x.c[0]];e.s.forEach(m=>{if(!hi[m])hi[m]='s'});e.p.forEach(m=>hi[m]='p')});
 const opts=[20,30,45,60,75].filter(m=>m<B.full);
 h+=`<div class="card timecard"><b>How much time do you have?</b><div class="chips">${`<button class="chip ${!mins?'on':''}" data-min="0">Full plan · ${B.full} min</button>`+opts.map(m=>`<button class="chip ${mins===m?'on':''}" data-min="${m}">${m} min</button>`).join('')}</div>
 <div class="explain"><b>Full plan</b> = every exercise and every set (about ${B.full} min). Pick fewer minutes and the app trims extra sets and exercises for you, keeping the heavy lifts first.${mins?`<br>Now: <b>${B.ex.length} exercises · ${B.ex.reduce((a,x)=>a+x.n,0)} sets · about ${B.mins} min</b>.`:''}${B.cut.length?`<br>Skipped today: ${esc(B.cut.join(', '))}.`:''}${B.cutN.length?`<br>Fewer sets: ${esc(B.cutN.join(', '))}.`:''}</div></div>
 <div class="card"><div class="grid2" style="align-items:center"><div>${ANAT.pair(hi)}</div><div><div class="stats3" style="grid-template-columns:1fr"><div><b id="sdone">0</b><span>sets done</span></div><div><b class="bad" id="sfail">0</b><span>missed</span></div><div><b class="mute" id="sskip">0</b><span>skipped</span></div></div></div></div><div class="prog"><i id="sbar"></i></div></div>
${isToday?readyCard(B.full):''}
 ${p.note?`<div class="tip warn" style="margin-bottom:14px">${esc(p.note)}</div>`:''}${p.warm&&window.PLAN_RULES&&PLAN===window.PLAN_MANISH?`<details class="card"><summary>Plan rules</summary><ul class="cue good">${PLAN_RULES.list.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}
 <details class="card" open><summary>1 · Warm-up (${p.warm?'5–8':'6'} min)</summary><ol class="steps">${(p.warm||WARMUP).map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>
 <details class="card"><summary>What to eat before</summary><ul class="cue good">${FUEL.pre.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
 <div class="gtabs" id="gtabs">${G.map((g,j)=>`<button class="gtab ${j===0?'on':''}" data-g="${j}"><span class="gm">${ANAT.mini(g.m)}</span>${esc(g.n)}<i>0/0</i></button>`).join('')}</div>
 ${G.map((g,j)=>`<section class="gsec" id="g${j}" data-g="${j}"><div class="ghead"><span class="gm">${ANAT.mini(g.m)}</span><div><div class="eyebrow">Part ${j+1} of ${G.length}</div><h2>${esc(g.n)}</h2></div></div>${g.n==='Hidden muscles'?'<p class="note" style="margin-top:-4px">Small stabiliser muscles most people never train. They protect your joints and make the big lifts stronger. Go light and slow.</p>':''}${g.items.map(i=>cardHTML(i)).join('')}</section>`).join('')}
 <details class="card"><summary>Last · Stretch (5 min)</summary><ol class="steps">${(p.stretch||['Chest or lat stretch: 30 s each side.','Stretch the muscles you trained: 30 s each.','Slow breathing: 1 minute.']).map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>
 <div id="finish"></div>${isToday?chkCard():''}</div>`;
 app.innerHTML=h;bindDayChips();bindChk();if(isToday)bindReady(d);
 app.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{db.tp[tk]=+b.dataset.min;save();const y=scrollY;viewDay(d);scrollTo(0,y)});
 app.querySelectorAll('.card.ex').forEach(bindCard);
 app.querySelectorAll('.gtab').forEach(b=>b.onclick=()=>{$('#g'+b.dataset.g).scrollIntoView({behavior:'smooth',block:'start'})});
 if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const j=en.target.dataset.g;app.querySelectorAll('.gtab').forEach(t=>t.classList.toggle('on',t.dataset.g===j));const t=app.querySelector(`.gtab[data-g="${j}"]`);if(t&&t.scrollIntoView&&t.parentNode.scrollTo)t.parentNode.scrollTo({left:t.offsetLeft-12,behavior:'smooth'})}}),{rootMargin:'-80px 0px -60% 0px'});app.querySelectorAll('.gsec').forEach(x=>io.observe(x))}
 refreshStats();mountAnims()};
const bindDayChips=()=>app.querySelectorAll('.chip[data-d]').forEach(b=>b.onclick=()=>{location.hash='day-'+b.dataset.d});

// ---- EXERCISE ----
let exTab='how';
const viewEx=id=>{const e=EX[id];if(!e){location.hash='home';return}
 const c=cfgOf(id),sg=suggest(id),dayN=dayOf(id);
 const hist=sessions().filter(s=>setsOf(s,id).length).reverse().slice(0,6);
 const repWhy=c[4]?'Heavy, low reps build maximum strength and train your nervous system to recruit more muscle.':c[2]===0?'Bodyweight sets to near failure build muscular endurance and relative strength.':c[3]>=12?'Higher reps with moderate weight build muscle size and endurance while being easy on the joints.':'Moderate reps are a strong mix of strength and muscle growth.';
 const pts=sessions().map(s=>{const L=setsOf(s,id).filter(x=>x.st==='done'&&x.w&&x.r);return L.length?{d:s.date,v:Math.round(Math.max(...L.map(x=>e1rm(+x.w,+x.r)))*10)/10}:null}).filter(Boolean);
 const M=MEDIA[id];
 const T={how:`<div class="card"><h2>How to do it</h2><ol class="steps">${e.how.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>
  <div class="card"><h2>Correct posture</h2><ul class="cue good">${e.cues.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Common mistakes</h3><ul class="cue bad">${e.bad.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Breathing</h3><p>${esc(e.breath)}</p></div>
  <a class="btn ghost full" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('how to '+e.n+' proper form')}">${ic('play')}Watch form videos on YouTube</a>`,
 muscles:`<div class="anatwrap">${ANAT.pair(hiOf(e))}${legend}</div><div class="card"><h2>How it helps you</h2><p>${esc(e.why)}</p>${e.helps?`<p>${esc(e.helps)}</p>`:''}</div>
  ${e.mus?`<div class="card"><h2>Every muscle it works</h2><p class="note">Scientific name, then the everyday name.</p><div class="mlist">${e.mus.map(([sc,cm,r])=>`<div><span class="role ${r}">${r==='main'?'Main':r==='helper'?'Helper':'Stabiliser'}</span><div><b>${esc(cm)}</b><i>${esc(sc)}</i></div></div>`).join('')}</div><p class="note"><b>Main</b> does most of the work. <b>Helper</b> assists. <b>Stabiliser</b> holds the joint steady.</p></div>`:''}
  <div class="card">${e.p.concat(e.s).map(m=>`<a class="mcard" href="#m-${m}"><span class="gm">${ANAT.mini(m)}</span><div><b>${esc(MUS[m])} <span class="mute small">· ${e.p.includes(m)?'main':'helper'}</span></b><span>${esc(MINFO[m].sci)}</span><br><span>${esc(MINFO[m].life)}</span></div></a>`).join('')}</div>`,
 progress:`<div class="card"><div class="eyebrow">Next session</div>${sg.kg!=null?`<div class="big">${sg.kg} kg</div>`:''}<p>${esc(sg.txt)}</p><p class="note"><b>Why ${esc(target(c))}:</b> ${esc(repWhy)} Rest ${c[4]?'2–3 minutes':'60–90 seconds'} between sets.</p><p class="note">Starting guide: ${esc(e.start)} Pick a weight where the last rep is hard but your form stays perfect (1–2 reps left).</p></div>
  ${e.t==='kg'?`<div class="card"><h2>Strength trend</h2><div class="fig" id="exchart"><svg></svg></div><p class="note">Estimated one-rep max from your best set each session.</p></div>`:''}
  <div class="card"><h2>Your history</h2><div class="hist">${hist.map(s=>`<div><b>${esc(s.date)}</b><span>${esc(setsOf(s,id).map(x=>fmtSet(x,e.t)).join(', '))}</span></div>`).join('')||'<p class="note">Not logged yet.</p>'}</div></div>`};
 app.innerHTML=`<div class="view"><a class="back" href="${dayN!=null?'#day-'+dayN:'#home'}">${ic('back')}${dayN!=null?DL[dayN]:'Back'}</a>
 <div class="stage${M?' real':''}" id="stage">${M?`<div class="realwrap">${M.clip?`<video class="realimg" src="${M.clip}" poster="${M.img}" autoplay muted loop playsinline></video>`:`<img class="realimg" src="${M.img}" alt="${esc(e.n)}, 3D demo with the target muscle glowing" onerror="var b=document.getElementById('mode');if(b&&!document.getElementById('big').childElementCount)b.click();if(b)b.hidden=true">`}<div class="glowfx"></div></div><span class="badge3d">FORGE · 3D</span>`:''}<div id="big"${M?' hidden':''}></div><span class="phase" id="phase"${M?' hidden':''}></span><div class="ctl">${M?`<button id="mode" aria-label="Switch between 3D and motion view">Motion</button>`:''}${M&&(M.voice||M.clip)?`<button id="voice" aria-label="Play voice coach">${SPK}</button>`:''}<button id="slow" aria-label="Slow motion"${M?' hidden':''}>½×</button><button id="pp" aria-label="Pause"${M?' hidden':''}>${ic('pause')}</button></div><div class="key"><span><i style="background:#ff5a1f"></i>Working</span><span><i style="background:#ffb347"></i>Helping</span></div>${M&&(M.voice||M.clip)?`<div class="vbar" id="vbar"><i></i></div>`:''}</div>
 <div class="eyebrow">${dayN!=null?DL[dayN]+' · ':''}${c[1]} sets × ${esc(target(c))}${c[4]?' · heavy lift':''}</div><h1 style="margin:4px 0 8px">${esc(e.n)}</h1>
 <div class="pills" style="margin-bottom:16px">${e.p.map(m=>`<a class="p" href="#m-${m}">${esc(MUS[m])}</a>`).join('')}${e.s.map(m=>`<a class="s" href="#m-${m}">${esc(MUS[m])}</a>`).join('')}</div>
 <div class="tabs2">${[['how','How to'],['muscles','Muscles'],['progress','Progress']].map(([k,t])=>`<button class="${exTab===k?'on':''}" data-t="${k}">${t}</button>`).join('')}</div><div id="tabc">${T[exTab]}</div></div>`;
 let it=null;const mountBig=()=>{if(!it){it=ANIM.mount($('#big'),id,{label:$('#phase'),force:true});$('#pp').onclick=()=>{it.paused=!it.paused;$('#pp').innerHTML=ic(it.paused?'play':'pause')};$('#slow').onclick=()=>{it.speed=it.speed===1?.5:1;$('#slow').classList.toggle('on',it.speed<1)}}};
 if(!M)mountBig();
 else{let motion=false;$('#mode').onclick=()=>{motion=!motion;if(motion)mountBig();$('#stage').classList.toggle('real',!motion);$('#stage .realwrap').hidden=motion;$('#stage .badge3d').hidden=motion;['#big','#phase','#slow','#pp'].forEach(q=>$(q).hidden=!motion);$('#mode').textContent=motion?'3D':'Motion'};
  if(M.clip){const vb=$('#voice'),bar=$('#vbar i'),vid=$('#stage video.realimg');vid.ontimeupdate=()=>{if(vid.duration)bar.style.width=(vid.currentTime/vid.duration*100)+'%'};vb.onclick=()=>{if(vid.muted){vid.muted=false;vid.currentTime=0;vid.play().catch(()=>{});vb.classList.add('on')}else{vid.muted=true;vb.classList.remove('on')}}}
  else if(M.voice){const vb=$('#voice'),bar=$('#vbar i');vb.onclick=()=>{if(!VOICE.a||VOICE.src!==M.voice){VOICE.stop();VOICE.src=M.voice;VOICE.a=new Audio(M.voice);VOICE.a.ontimeupdate=()=>{const a=VOICE.a;if(a&&a.duration)bar.style.width=(a.currentTime/a.duration*100)+'%'};VOICE.a.onended=()=>{vb.classList.remove('on');bar.style.width='0'}}
   if(VOICE.a.paused){VOICE.a.play().catch(()=>{});vb.classList.add('on')}else{VOICE.a.pause();vb.classList.remove('on')}}}}
 const bindTab=()=>{bindMuscleTaps();const ch=$('#exchart');if(ch)line(ch,pts)};
 app.querySelectorAll('.tabs2 button').forEach(b=>b.onclick=()=>{exTab=b.dataset.t;app.querySelectorAll('.tabs2 button').forEach(x=>x.classList.toggle('on',x===b));$('#tabc').innerHTML=T[exTab];bindTab()});
 bindTab()};

// ---- MUSCLE ----
const viewMuscle=m=>{const I=MINFO[m],ws=weekStart(today),ms=muscleSets(ws,addDays(ws,6)),v=Math.round((ms[m]||0)*10)/10;
 const list=Object.values(EX).filter(e=>e.p.includes(m)||e.s.includes(m)).sort((a,b)=>(b.p.includes(m)?1:0)-(a.p.includes(m)?1:0));
 const days=[...new Set(list.filter(e=>e.p.includes(m)).map(e=>dayOf(e.id)).filter(x=>x!=null))];
 app.innerHTML=`<div class="view"><a class="back" href="#home">${ic('back')}Body map</a>
 <div class="zoomcard" id="zoom"></div>
 <div class="eyebrow">Muscle</div><h1 style="margin:4px 0 0">${esc(MUS[m])}</h1><p class="sci">${esc(I.sci)}</p>${(ANAT.LIST[m]||[]).length?`<div class="sublist">${ANAT.LIST[m].map(n=>`<span>${esc(n)}</span>`).join('')}</div>`:''}
 <div class="pills" style="margin:12px 0 16px">${days.map(d=>`<a class="p" href="#day-${d}">Trained on ${DL[d]}</a>`).join('')}</div>
 <div class="grid2"><div class="card"><div class="eyebrow">What it does</div><p style="margin-top:8px">${esc(I.does)}</p></div><div class="card"><div class="eyebrow">In everyday life</div><p style="margin-top:8px">${esc(I.life)}</p></div></div>
 <div class="card"><div class="eyebrow">This week</div><div class="bars" style="margin-top:6px"><div><span>Hard sets</span><i><u style="width:${Math.min(100,v/20*100)}%;background:${v>=10?'#34d399':v>=5?'#ffb347':'#ff5a1f'}"></u><em></em></i><b>${v}</b></div></div><p class="note">Target: 10–20 hard sets a week. The line marks 10. <a href="#learn-volume">Why?</a></p></div>
 <div class="sec-h"><h2>Exercises that train it</h2></div>
 ${list.map(e=>`<a class="card ex" href="#ex-${e.id}" style="padding:12px"><div class="exh"><span class="thumb" data-anim="${e.id}" data-small></span><div><b class="ex-n">${esc(e.n)} ›</b><div class="pills"><span class="${e.p.includes(m)?'p':'s'}">${e.p.includes(m)?'Main mover':'Helper'}</span>${dayOf(e.id)!=null?`<span>${DN[dayOf(e.id)]}</span>`:''}</div></div></div></a>`).join('')}
 <div class="card"><h2>Inside every muscle</h2><p class="note">Zoom from a whole muscle down to the sarcomere, where movement actually happens.</p>${zoomSVG()}<a href="#learn-inside" class="btn ghost full" style="margin-top:12px">How muscles contract</a></div>
 <div class="sec-h"><h2>Explore more muscles</h2></div><div class="pills">${Object.keys(MUS).filter(x=>x!==m).map(x=>`<a href="#m-${x}">${esc(MUS[x])}</a>`).join('')}</div></div>`;
 ANAT.zoom($('#zoom'),m);bindMuscleTaps();mountAnims()};

// ---- WEEK ----
const weekHealth=(days,exStat)=>{const H=days.filter(d=>d<=today).map(d=>db.hl[d]||{}),av=k=>{const v=H.map(x=>x[k]).filter(x=>x>0);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10:0};
 const sl=av('sl'),st=Math.round(av('st')),wd=H.filter(x=>(x.w||0)>=waterGoal()).length,n=H.length;
 const small=days.filter(d=>{const p=PLAN[dow(d)];if(!p.sm)return false;const s=getSess(d,dow(d),false);return p.sm.some(c=>setsOf(s,c[0]).length)}).length,smallP=days.filter(d=>PLAN[dow(d)].sm).length;
 const next=Object.keys(exStat).filter(id=>EX[id].t==='kg'&&!EX[id].small).map(id=>{const g=suggest(id,addDays(days[6],1));return `<li class="${g.cls||''}"><b>${esc(EX[id].n)}:</b> ${esc(g.txt)}</li>`});
 return `<div class="card"><h2>Health this week</h2><div class="stats" style="margin-top:10px"><div class="stat"><b>${sl||'–'}${sl?' h':''}</b><span>avg sleep</span></div><div class="stat"><b>${st?st.toLocaleString():'–'}</b><span>avg steps</span></div><div class="stat"><b>${wd}/${n}</b><span>water goal days</span></div>${smallP?`<div class="stat"><b>${small}/${smallP}</b><span>small-muscle days</span></div>`:''}</div>
 <ul class="tips" style="margin-top:12px">${sl&&sl<7?'<li class="warn">Sleep averaged under 7 hours. Muscle and fat loss both suffer with short sleep; aim for 7–9.</li>':''}${st&&st<stepGoal()?`<li class="warn">Steps averaged ${st.toLocaleString()}. Add a 15 min walk after meals to reach ${stepGoal().toLocaleString()}+.</li>`:''}${sl>=7&&st>=stepGoal()?'<li class="ok">Sleep and steps on target. Great base for fat loss.</li>':''}${!sl&&!st?'<li>Log sleep and steps in the health card on Home to see your trends here.</li>':''}</ul></div>
 ${next.length?`<div class="card"><h2>Beat these next week</h2><ul class="tips">${next.join('')}</ul></div>`:''}`};
const viewWeek=()=>{const ws=weekOf,we=addDays(ws,6),days=[0,1,2,3,4,5,6].map(i=>addDays(ws,i));
 const ss=sessions().filter(s=>s.date>=ws&&s.date<=we);
 let done=0,fail=0,skip=0,km=0,runs=0,rests=[],hrests=[],time=0;const exStat={};
 ss.forEach(s=>{const ts=[];Object.entries(s.ex).forEach(([id,L])=>{const e=EX[id];if(!e)return;const c=cfgOf(id);const st=exStat[id]=exStat[id]||{done:0,fail:0,skip:0,hit:true,n:0};
  const tt=[];L.forEach(x=>{if(!x||!x.st)return;st.n++;st[x.st]++;if(x.st==='done')done++;if(x.st==='fail')fail++;if(x.st==='skip')skip++;if(x.st!=='done'||(c[3]&&(+x.r||0)<c[3]))st.hit=false;if(x.t){tt.push(x.t);ts.push(x.t)}});
  tt.sort((a,b)=>a-b);for(let i=1;i<tt.length;i++){const d=(tt[i]-tt[i-1])/1000;if(d>20&&d<900)(c[4]?hrests:rests).push(d)}});
  ts.sort((a,b)=>a-b);if(ts.length>1)time+=Math.min(ts[ts.length-1]-ts[0],3*3600e3)/60000;
  if(s.run&&s.run.done){runs++;km+=+s.run.km||0}});
 const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
 const planned=days.filter(d=>PLAN[dow(d)].ex).length,doneW=days.filter(d=>PLAN[dow(d)].ex&&dayDone(d)).length,plannedR=days.filter(d=>dtype(dow(d))==='run').length;
 const ms=muscleSets(ws,we),past=d=>d<=today;
 const chk=days.map(d=>chkRow(d)),chkScore=Math.round(100*chk.flat().filter(x=>x.on).length/Math.max(1,days.filter(past).length*CHECK.length));
 const tips=[];const missed=days.filter(d=>past(d)&&d<today&&PLAN[dow(d)].ex&&!dayDone(d));
 if(missed.length)tips.push(['bad',`You missed ${missed.map(d=>DL[dow(d)]).join(', ')}. When time is short, pick 30 minutes in the workout planner instead of skipping.`]);
 Object.entries(exStat).forEach(([id,st])=>{const n=EX[id].n;if(st.fail>=2)tips.push(['bad',`${n}: ${st.fail} missed sets. Keep the same weight next week; if you miss again, drop about 10% and rebuild.`]);else if(st.hit&&st.done>=cfgOf(id)[1]&&EX[id].t==='kg')tips.push(['ok',`${n}: every set hit the top of the range. Add ${cfgOf(id)[4]?'2.5':'1–2'} kg next time.`]);if(st.skip>=2)tips.push(['warn',`${n}: ${st.skip} sets skipped. Do it earlier in the session, or swap for a similar exercise.`])});
 const low=Object.keys(MUS).filter(m=>(ms[m]||0)<8&&doneW>=2);if(low.length&&doneW>=planned-1)tips.push(['warn',`Low weekly sets for ${low.map(m=>MUS[m]).join(', ')}. Aim for at least 10 hard sets per muscle.`]);
 if(hrests.length&&avg(hrests)<100)tips.push(['warn',`Average rest on heavy lifts was ${avg(hrests)}s. Rest 2–3 minutes on heavy sets; research links longer rest to more strength.`]);
 if(rests.length&&avg(rests)>150)tips.push(['warn',`Average rest on small exercises was ${Math.round(avg(rests)/60*10)/10} min. 60–90 s is enough and saves time.`]);
 const pastN=days.filter(past).length;if(pastN>=3)CHECK.map((it,i)=>({it,n:chk.filter((r,j)=>past(days[j])&&r[i].on).length})).filter(x=>x.n/pastN<.5).sort((a,b)=>a.n-b.n).slice(0,2).forEach(({it,n})=>tips.push(['warn',`Habit to fix: “${it.t}” only ${n}/${pastN} days. ${it.why}`]));
 if(!tips.length)tips.push(['ok',ss.length?'Solid week. Keep adding weight or reps and keep your habits steady.':'No sessions logged this week yet. Start from Home.']);
 const hi={};for(const m in ms){if(ms[m]>=10)hi[m]='p';else if(ms[m]>0)hi[m]='s'}
 app.innerHTML=`<div class="view"><div class="eyebrow">Weekly review</div><h1 style="margin:4px 0 14px">Your week</h1>
 <div class="wnav"><button class="btn ghost sm" id="wprev" aria-label="Previous week">${ic('back')}</button><b>${esc(ws.slice(5))} – ${esc(we.slice(5))}</b><button class="btn ghost sm" id="wnext" aria-label="Next week" ${we>=today?'disabled':''}>${ic('chev')}</button></div>
 <div class="days">${days.map(d=>{const t=dtype(dow(d)),st=dayDone(d)?'done':d<today&&t!=='rest'?'miss':'';return `<a class="day ${d===today?'today':''}" href="#day-${dow(d)}"><i class="di ${t==='gym'?'':t}">${ic(t==='gym'?'dumb':t==='run'?'run':'rest')}</i><b>${DN[dow(d)]}</b><span>${esc(short(dow(d)))}</span>${st?`<i class="st ${st}"></i>`:''}</a>`}).join('')}</div>
 <div class="stats"><div class="stat">${ring(planned?doneW/planned:0,58,7,'#ff5a1f',`${doneW}/${planned}`)}<span>workouts</span></div><div class="stat">${ring(plannedR?runs/plannedR:0,58,7,'#60a5fa',`${runs}/${plannedR}`)}<span>runs · ${Math.round(km*10)/10} km</span></div><div class="stat">${ring(chkScore/100,58,7,'#34d399',chkScore+'%')}<span>habits</span></div>
 <div class="stat"><b>${done}</b><span>sets done</span></div><div class="stat"><b class="bad">${fail}</b><span>missed</span></div><div class="stat"><b class="mute">${skip}</b><span>skipped</span></div>
 <div class="stat"><b>${hrests.length?Math.round(avg(hrests)/6)/10+'m':'–'}</b><span>rest, heavy</span></div><div class="stat"><b>${rests.length?avg(rests)+'s':'–'}</b><span>rest, small</span></div><div class="stat"><b>${Math.round(time)}m</b><span>lifting time</span></div></div>
 <div class="card" style="margin-top:14px"><h2>What to improve next</h2><ul class="tips">${tips.slice(0,8).map(([k,t])=>`<li class="${k}">${esc(t)}</li>`).join('')}</ul></div>
 <div class="card"><h2>Muscles trained</h2><div class="grid2" style="align-items:center;margin-top:8px"><div>${ANAT.pair(hi)}</div><div class="note">Orange: 10+ hard sets this week. Amber: some sets. Grey: not trained yet. Tap a muscle to learn more.</div></div>
 <div class="bars" style="margin-top:10px">${Object.keys(MUS).map(m=>{const v=Math.round((ms[m]||0)*10)/10;return `<div><span>${esc(MUS[m])}</span><i><u style="width:${Math.min(100,v/20*100)}%;background:${v>=10?'#34d399':v>=5?'#ffb347':'#ff5a1f'}"></u><em></em></i><b>${v}</b></div>`}).join('')}</div><p class="note">Target 10–20 hard sets a week (helpers count half). <a href="#learn-volume">Why?</a></p></div>
 <div class="card"><h2>Habit checklist</h2><div class="cgrid" style="margin-top:10px"><div></div>${days.map(d=>`<b>${DN[dow(d)][0]}</b>`).join('')}${CHECK.map((it,i)=>`<span title="${esc(it.why)}">${esc(it.t)}</span>${days.map((d,j)=>`<button class="cc ${chk[j][i].on?'on':''}" data-d="${d}" data-id="${it.id}" ${d>today?'disabled':''} aria-label="${esc(it.t)} ${DN[dow(d)]}">${chk[j][i].on?'✓':''}</button>`).join('')}`).join('')}</div></div>
 ${weekHealth(days,exStat)}
 <div class="card"><h2>Weekly reflection</h2><textarea id="wnote" rows="4" style="margin-top:8px" placeholder="How did training, food and sleep go? What will you do better next week?">${esc(db.notes[ws]||'')}</textarea></div>
 <div class="card" id="progcard"></div></div>`;
 $('#wprev').onclick=()=>{weekOf=addDays(weekOf,-7);viewWeek()};$('#wnext').onclick=()=>{weekOf=addDays(weekOf,7);viewWeek()};
 app.querySelectorAll('.cc').forEach(b=>b.onclick=()=>{const d=b.dataset.d,id=b.dataset.id;db.chk[d]=db.chk[d]||{};const cur=chkRow(d).find(x=>x.id===id).on;db.chk[d][id]=!cur;save();const y=scrollY;viewWeek();scrollTo(0,y)});
 $('#wnote').oninput=e=>{db.notes[ws]=e.target.value;save()};
 bindMuscleTaps();scrollToday();progressCard($('#progcard'))};

let progEx=null;
const progressCard=box=>{const all=[...new Set(Object.values(PLAN).flatMap(p=>(p.ex||[]).map(c=>c[0])).filter(id=>EX[id].t==='kg'))];
 const logged=all.filter(id=>sessions().some(s=>setsOf(s,id).some(x=>x.w&&x.r)));if(!progEx)progEx=logged[0]||'squat';
 const pts=sessions().map(s=>{const L=setsOf(s,progEx).filter(x=>x.st==='done'&&x.w&&x.r);return L.length?{d:s.date,v:Math.round(Math.max(...L.map(x=>e1rm(+x.w,+x.r)))*10)/10}:null}).filter(Boolean);
 box.innerHTML=`<h2>Strength progress</h2><div class="fld"><label for="pex">Exercise</label><select id="pex">${all.map(id=>`<option value="${id}" ${id===progEx?'selected':''}>${esc(EX[id].n)}</option>`).join('')}</select></div>
 <div class="fig" id="chart"><svg></svg></div><p class="note">Estimated one-rep max from your best completed set each session.</p>
 <h2 style="margin-top:18px">Body weight</h2><div class="row" style="margin-top:8px"><input id="bwv" type="number" inputmode="decimal" step="0.1" placeholder="kg" aria-label="Body weight in kg" class="inp"><button class="btn" id="bws">Add</button></div>
 <div class="fig" id="bwchart" style="height:160px;margin-top:10px"><svg></svg></div>`;
 $('#pex').onchange=e=>{progEx=e.target.value;progressCard(box)};
 $('#bws').onclick=()=>{const v=+$('#bwv').value;if(!v)return toast('Enter your weight first');db.bw=db.bw.filter(x=>x.d!==today);db.bw.push({d:today,v});db.bw.sort((a,b)=>a.d<b.d?-1:1);db.pf.bw=v;save();toast('Saved');progressCard(box)};
 line($('#chart'),pts);line($('#bwchart'),db.bw.map(x=>({d:x.d,v:x.v})))};
const line=(box,pts)=>{const svg=box.querySelector('svg');const draw=()=>{const W=box.clientWidth||300,H=box.clientHeight||200;
 if(pts.length<2){svg.innerHTML=`<text x="${W/2}" y="${H/2}" fill="#9aa1ad" font-size="14" text-anchor="middle">${pts.length?'Log one more session to see a line':'No data yet'}</text>`;return}
 const vs=pts.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),pad=(mx-mn)*.15||2,lo=mn-pad,hi=mx+pad,L=40,Rr=12,T=14,B=26;
 const X=i=>L+i*(W-L-Rr)/(pts.length-1),Y=v=>T+(hi-v)*(H-T-B)/(hi-lo);
 const d=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.v).toFixed(1)).join('');
 svg.innerHTML=`<defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></linearGradient></defs>`+[lo+pad,(lo+hi)/2,hi-pad].map(v=>`<line x1="${L}" x2="${W-Rr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e4e7ef"/><text x="${L-6}" y="${Y(v)+4}" fill="#9aa1ad" font-size="12" text-anchor="end">${Math.round(v)}</text>`).join('')
 +`<path d="${d}L${X(pts.length-1)} ${H-B}L${L} ${H-B}Z" fill="url(#lg)"/><path d="${d}" fill="none" stroke="#ff5a1f" stroke-width="3" stroke-linejoin="round"/>`+pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.v)}" r="4" fill="#ff5a1f"/>`).join('')
 +`<text x="${L}" y="${H-6}" fill="#9aa1ad" font-size="12">${esc(pts[0].d.slice(5))}</text><text x="${W-Rr}" y="${H-6}" fill="#9aa1ad" font-size="12" text-anchor="end">${esc(pts[pts.length-1].d.slice(5))}</text>`};
 draw();if(window.ResizeObserver){const ro=new ResizeObserver(draw);ro.observe(box)}};

// ---- VISUALS FOR ARTICLES ----
const zoomSVG=()=>`<div class="scroll"><svg viewBox="0 0 780 230" class="vis" role="img" aria-label="Muscle structure from whole muscle to sarcomere">
<g font-size="13" fill="#9aa1ad" text-anchor="middle">
<path d="M20 110 C60 40 120 40 150 110 C120 180 60 180 20 110Z" fill="#c2412d"/><path d="M40 110 C70 70 110 70 132 110" stroke="#e8735f" fill="none"/><path d="M40 110 C70 150 110 150 132 110" stroke="#e8735f" fill="none"/>
<text x="85" y="205" fill="#f3f4f6" font-weight="700">Muscle</text><text x="85" y="222">e.g. biceps</text>
<circle cx="250" cy="110" r="55" fill="#2a2e36" stroke="#9aa1ad"/>${[[230,90],[262,84],[282,110],[262,136],[230,130],[248,111]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#c2412d" stroke="#e8735f"/>`).join('')}
<text x="250" y="205" fill="#f3f4f6" font-weight="700">Fascicle</text><text x="250" y="222">bundle of fibres</text>
<rect x="345" y="88" width="120" height="44" rx="22" fill="#d9573f"/>${[365,385,405,425,445].map(x=>`<line x1="${x}" y1="92" x2="${x}" y2="128" stroke="#f08a74" stroke-width="2"/>`).join('')}<circle cx="372" cy="98" r="4" fill="#ffd2c4"/><circle cx="430" cy="124" r="4" fill="#ffd2c4"/>
<text x="405" y="205" fill="#f3f4f6" font-weight="700">Muscle fibre</text><text x="405" y="222">one long cell</text>
${[96,110,124].map(y=>`<rect x="500" y="${y-5}" width="110" height="10" rx="5" fill="#e8735f"/>${[515,540,565,590].map(x=>`<line x1="${x}" y1="${y-5}" x2="${x}" y2="${y+5}" stroke="#16181d" stroke-width="2"/>`).join('')}`).join('')}
<text x="555" y="205" fill="#f3f4f6" font-weight="700">Myofibrils</text><text x="555" y="222">strands inside</text>
<line x1="650" y1="70" x2="650" y2="150" stroke="#f3f4f6" stroke-width="4"/><line x1="760" y1="70" x2="760" y2="150" stroke="#f3f4f6" stroke-width="4"/>
${[88,110,132].map(y=>`<line x1="652" y1="${y-8}" x2="690" y2="${y-8}" stroke="#60a5fa" stroke-width="3"/><line x1="720" y1="${y-8}" x2="758" y2="${y-8}" stroke="#60a5fa" stroke-width="3"/><line x1="675" y1="${y}" x2="735" y2="${y}" stroke="#ff5a1f" stroke-width="7"/><line x1="652" y1="${y+8}" x2="690" y2="${y+8}" stroke="#60a5fa" stroke-width="3"/><line x1="720" y1="${y+8}" x2="758" y2="${y+8}" stroke="#60a5fa" stroke-width="3"/>`).join('')}
<text x="705" y="205" fill="#f3f4f6" font-weight="700">Sarcomere</text><text x="705" y="222">actin (blue) · myosin (orange)</text>
${[160,330,485,628].map(x=>`<path d="M${x} 110 l14 0 m-5 -5 l5 5 l-5 5" stroke="#9aa1ad" fill="none" stroke-width="2"/>`).join('')}
</g></svg></div>`;
const energyVis=()=>`<div class="energy">${[['Phosphocreatine','0–10 s','Heavy lifts, sprints',8,'#ff5a1f'],['Glycolytic','10 s–2 min','Sets of 8–15, 400 m run',35,'#ffb347'],['Aerobic','2 min–hours','Easy runs, walking, recovery',100,'#60a5fa']].map(([n,t,u,w,c])=>`<div><b>${n}</b><span class="note"> ${t} · ${u}</span><i><u style="width:${w}%;background:${c}"></u></i></div>`).join('')}</div>`;
const chainVis=()=>`<div class="chain">${['Brain','Spinal cord','Motor nerve','Muscle fibres','Tendon','Bone moves'].map(x=>`<span>${x}</span>`).join('<i>→</i>')}</div>`;
const proteinVis=()=>{const w=bw();return `<div class="card inner"><b>Your protein range</b>${w?`<div class="big">${Math.round(w*1.6)}–${Math.round(w*2.2)} g</div><p class="note">Based on ${w} kg × 1.6–2.2 g/kg. Your daily target: <b>${proteinTarget()} g</b>, about ${Math.round(proteinTarget()/4)} g over 4 meals.</p>`:`<p class="note">Add your body weight in the Me tab to see your personal target.</p>`}</div>`};
const volumeVis=()=>{const ws=weekStart(today),ms=muscleSets(ws,addDays(ws,6));return `<div class="bars">${['chest','lats','quads','hamstrings','sidedelt','biceps','triceps'].map(m=>{const v=Math.round((ms[m]||0)*10)/10;return `<div><span>${esc(MUS[m])}</span><i><u style="width:${Math.min(100,v/20*100)}%;background:${v>=10?'#34d399':'#ffb347'}"></u><em></em></i><b>${v}</b></div>`}).join('')}</div><p class="note">Your sets this week. The line marks 10 sets.</p>`};
const bodyVis=()=>`<div class="anatwrap" style="margin:0">${ANAT.pair({})}<p class="note" style="text-align:center">Tap a muscle to explore it.</p></div>`;
const VIS={zoom:zoomSVG,energy:energyVis,chain:chainVis,protein:proteinVis,volume:volumeVis,body:bodyVis};
const CATC={'Body systems':['#2563eb','body'],'Muscle science':['#ea580c','dumb'],'Training science':['#d97706','bolt'],'Nutrition':['#059669','leaf'],'Recovery':['#7c3aed','moon'],'Mindset':['#db2777','brain'],x:['#64748b','book']};

// ---- LEARN ----
const STOP=new Set('the a an is are to of and or for in on my i me do does how what why when should can it be with at your you much many there this that'.split(' '));
const words=q=>q.toLowerCase().replace(/[^a-z0-9\s-]/g,' ').split(/\s+/).filter(w=>w.length>2&&!STOP.has(w));
const plain=h=>h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
const search=q=>{const t=q.toLowerCase(),W=words(q),cnt=(txt,w)=>txt.split(w).length-1;
 const co=COACH.map(c=>{const kw=c.k.split(',').reduce((a,k)=>a+(t.includes(k.trim())?k.trim().length*2:0),0);return{c,s:kw?kw+W.reduce((a,w)=>a+cnt(c.q.toLowerCase(),w),0):0}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,2);
 const ar=LEARN.map(a=>{const tt=a.t.toLowerCase(),ss=a.s.toLowerCase(),bb=plain(a.b).toLowerCase();return{a,s:W.reduce((x,w)=>x+cnt(tt,w)*6+cnt(ss,w)*3+Math.min(cnt(bb,w),4),0)}}).filter(x=>x.s>=3).sort((a,b)=>b.s-a.s).slice(0,4);
 const ex=Object.values(EX).map(e=>({e,s:(t.includes(e.n.toLowerCase())?20:0)+W.reduce((x,w)=>x+(e.n.toLowerCase().includes(w)?4:0),0)})).filter(x=>x.s>=4).sort((a,b)=>b.s-a.s).slice(0,3);
 const mu=Object.keys(MUS).map(m=>({m,s:W.reduce((x,w)=>x+(MUS[m].toLowerCase().includes(w)?5:0)+(MINFO[m].sci.toLowerCase().includes(w)?4:0),0)})).filter(x=>x.s>=4).sort((a,b)=>b.s-a.s).slice(0,2);
 return{co,ar,ex,mu}};
const snippet=(a,W)=>{const txt=plain(a.b);const i=W.map(w=>txt.toLowerCase().indexOf(w)).filter(i=>i>=0).sort((x,y)=>x-y)[0];return i==null?a.s:(i>40?'…':'')+txt.slice(Math.max(0,i-40),i+140)+'…'};
let lastQ='';
const tile=a=>{const c=CATC[a.cat]||CATC.x;return `<a href="#learn-${a.id}"><i style="background:${c[0]}22;color:${c[0]}">${ic(c[1])}</i><b>${esc(a.t)}</b><span>${esc(a.s)}</span></a>`};
const viewLearn=()=>{const cats=[...new Set(LEARN.map(a=>a.cat))];
 app.innerHTML=`<div class="view"><div class="eyebrow">Science · form · food · recovery</div><h1 style="margin:4px 0 16px">Ask & learn</h1>
 <form class="ask" id="askf"><input id="q" value="${esc(lastQ)}" placeholder="Ask anything… why do muscles grow?" autocomplete="off" aria-label="Ask a question"><button class="btn" aria-label="Search">Ask</button></form>
 <div class="chips">${['How do muscles grow?','How much protein?','Knee pain squat','Rest between sets','What is a sarcomere','Creatine','Running and lifting','How many sets','Sleep','Lower back pain'].map(t=>`<button class="chip" data-tq="${esc(t)}">${esc(t)}</button>`).join('')}</div>
 <div id="res"></div>
 <a class="card" href="#home" style="display:grid;grid-template-columns:90px 1fr;gap:14px;align-items:center"><span class="gm" style="height:110px">${ANAT.map('f',{hi:{chest:'p',abs:'s',quads:'s'}})}</span><span><span class="eyebrow">Interactive</span><br><b style="font-size:18px">Explore the muscle map</b><br><span class="note">Tap any muscle to zoom in, see its real name and how to train it.</span></span></a>
 ${cats.map(c=>`<div class="sec-h"><h2 style="color:${(CATC[c]||CATC.x)[0]}">${esc(c)}</h2></div><div class="tiles">${LEARN.filter(a=>a.cat===c).map(tile).join('')}</div>`).join('')}
 <div class="card" style="margin-top:18px"><h2>References</h2><ol class="refs">${Object.values(REFS).map(r=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join('')}</ol></div></div>`;
 const run=q=>{lastQ=q;q=q.trim();if(!q){$('#res').innerHTML='';return}const r=search(q),W=words(q);
  let o=r.co.map(x=>`<div class="card ans"><div class="eyebrow">Coach answer</div><h3 style="margin-top:6px">${esc(x.c.q)}</h3><p>${esc(x.c.a)}</p></div>`).join('');
  o+=r.ex.map(x=>`<a class="card ans lnkc" href="#ex-${x.e.id}"><div class="exh" style="display:grid;grid-template-columns:80px 1fr;gap:12px;align-items:center"><span class="thumb" data-anim="${x.e.id}" data-small style="width:80px;height:72px"></span><div><div class="eyebrow">Exercise guide</div><b>${esc(x.e.n)} ›</b><p class="note">${esc(x.e.why)}</p></div></div></a>`).join('');
  o+=r.mu.map(x=>`<a class="card ans lnkc" href="#m-${x.m}"><div class="eyebrow">Muscle</div><h3 style="margin-top:6px">${esc(MUS[x.m])} ›</h3><p class="note">${esc(MINFO[x.m].sci)}</p></a>`).join('');
  o+=r.ar.map(x=>`<a class="card ans lnkc" href="#learn-${x.a.id}"><div class="eyebrow">${esc(x.a.cat)}</div><h3 style="margin-top:6px">${esc(x.a.t)} ›</h3><p class="note">${esc(snippet(x.a,W))}</p></a>`).join('');
  if(!o)o=`<div class="card ans"><h3>No saved answer yet</h3><p class="note">Try different words, browse the topics below, or ask Claude for a detailed answer.</p><button class="btn ghost" id="askc">Ask Claude</button></div>`;
  else o+=`<p class="note">Not what you needed? <button class="linkbtn" id="askc">Ask Claude</button></p>`;
  $('#res').innerHTML=o;mountAnims();
  $('#askc').onclick=async()=>{const t='My weekly training plan: '+ORDER.map(d=>DN[d]+' '+PLAN[d].name).join(', ')+'. '+q;try{await navigator.clipboard.writeText(t);toast('Question copied. Paste it into Claude.')}catch(e){}window.open('https://claude.ai/new','_blank')}};
 $('#askf').onsubmit=e=>{e.preventDefault();run($('#q').value);$('#q').blur()};
 app.querySelectorAll('[data-tq]').forEach(b=>b.onclick=()=>{$('#q').value=b.dataset.tq;run(b.dataset.tq)});
 if(lastQ)run(lastQ)};
const viewArticle=id=>{const a=LEARN.find(x=>x.id===id);if(!a){location.hash='learn';return}const i=LEARN.indexOf(a),nx=LEARN[i+1],c=CATC[a.cat]||CATC.x;
 app.innerHTML=`<div class="view"><a class="back" href="#learn">${ic('back')}Ask & learn</a><div class="card hero" style="background:linear-gradient(135deg,${c[0]},#1d2027 140%);box-shadow:none"><div class="eyebrow">${esc(a.cat)}</div><h1 style="font-size:clamp(28px,7.5vw,40px)">${esc(a.t)}</h1><div class="meta">${esc(a.s)}</div></div>
 ${a.v&&VIS[a.v]?`<div class="card">${VIS[a.v]()}</div>`:''}<article class="card prose">${a.b}</article>
 ${a.r?`<div class="card"><h3 style="margin-top:0">Research</h3><ol class="refs">${a.r.map(k=>REFS[k]).filter(Boolean).map(r=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join('')}</ol></div>`:''}
 ${nx?`<a class="card lnkc" href="#learn-${nx.id}"><div class="eyebrow">Next</div><b>${esc(nx.t)} ›</b></a>`:''}</div>`;bindMuscleTaps()};

// ---- SETUP QUIZ ----
let SU=null;
const LV=[['beg','Beginner','New to lifting or under 1 year','🌱'],['int','Intermediate','1–3 years of regular training','💪'],['adv','Advanced','3+ years, lifting heavy','🏆']];
const EQS=[['gym','Full gym','Barbells, machines, cables and dumbbells','🏋️'],['home','Home with dumbbells','A pair of dumbbells and some floor space','🏠'],['none','No equipment','Bodyweight only, anywhere','🤸']];
const GI={strength:['💥','Get stronger'],muscle:['💪','Build muscle'],fat:['🔥','Lose fat'],athletic:['⚡','Athletic and fit'],endurance:['🫀','Endurance and health']};
const viewSetup=(step)=>{if(!SU||step===0)SU={step:0,name:db.pf.name||'',bw:db.pf.bw||'',goals:db.pf.setup?(db.pf.goals||[]).slice():[],lvl:db.pf.lvl||'beg',days:db.pf.days||3,mins:db.pf.mins||45,eq:db.pf.eq||'gym'};if(step!=null)SU.step=step;
 document.body.classList.add('nonav');const st=SU.step,N=7,bar=`<div class="stepn">${Array.from({length:N},(_,i)=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>`;
 const nav=(ok,lbl)=>`<div class="row" style="margin-top:6px"><button class="btn ghost" id="sb">${ic('back')}Back</button><button class="btn" id="sn" style="flex:1" ${ok?'':'disabled'}>${lbl||'Next'}</button></div>`;
 let h='';
 if(st===0)h=`${db.pf.setup?`<a class="back" href="#me">${ic('back')}Cancel</a>`:''}<div class="setup-hero"><img src="${FORGE_IMG}" alt="Forge, your 3D coach" onerror="this.remove()"></div><div class="eyebrow">Strength Log</div><h1>Your personal <span class="grad-t">training coach</span></h1><p class="note" style="font-size:16px">Answer 6 quick questions and get a weekly plan built for your goals, time and equipment, with 3D guides for every exercise.</p>
  <div class="opts"><button class="opt" id="go"><i>✨</i><span><b>Build my plan</b><span>About 1 minute</span></span></button><button class="opt" id="mine"><i>🛡️</i><span><b>Use Manish’s plan</b><span>4 strength days (chest + triceps, back + biceps, legs, shoulders + abs) with 3 run or rest days</span></span></button></div>`;
 else if(st===1)h=`${bar}<div class="eyebrow">Step 1 of 6</div><h1>About you</h1><div class="fld" style="margin-top:16px"><label for="sname">First name</label><input id="sname" value="${esc(SU.name)}" autocomplete="given-name" placeholder="Your name"></div><div class="fld"><label for="sbw">Body weight in kg (optional, for food targets)</label><input id="sbw" type="number" inputmode="decimal" step="0.1" value="${esc(SU.bw)}" placeholder="e.g. 70"></div>${nav(true)}`;
 else if(st===2)h=`${bar}<div class="eyebrow">Step 2 of 6</div><h1>What are your goals?</h1><p class="note">Pick as many as you like.</p><div class="opts">${Object.entries(GI).map(([k,[e,t]])=>`<button class="opt ${SU.goals.includes(k)?'on':''}" data-g="${k}"><i>${e}</i><span><b>${t}</b></span></button>`).join('')}</div>${nav(SU.goals.length)}`;
 else if(st===3)h=`${bar}<div class="eyebrow">Step 3 of 6</div><h1>Your experience</h1><div class="opts">${LV.map(([k,t,d,e])=>`<button class="opt ${SU.lvl===k?'on':''}" data-l="${k}"><i>${e}</i><span><b>${t}</b><span>${d}</span></span></button>`).join('')}</div>${nav(true)}`;
 else if(st===4)h=`${bar}<div class="eyebrow">Step 4 of 6</div><h1>Days per week</h1><p class="note">How many days can you train? The other days get cardio or rest.</p><div class="opts grid">${[2,3,4,5,6].map(n=>`<button class="opt ${SU.days===n?'on':''}" data-d="${n}"><i>${n}</i><span><b>${n} days</b><span>${n<=3?'Full body or split':n===4?'Upper / lower':'Push / pull / legs'}</span></span></button>`).join('')}</div>${nav(true)}`;
 else if(st===5)h=`${bar}<div class="eyebrow">Step 5 of 6</div><h1>Time per workout</h1><div class="opts grid">${[30,45,60,75].map(n=>`<button class="opt ${SU.mins===n?'on':''}" data-m="${n}"><i>⏱️</i><span><b>${n} min</b></span></button>`).join('')}</div>${nav(true)}`;
 else if(st===6)h=`${bar}<div class="eyebrow">Step 6 of 6</div><h1>Your equipment</h1><div class="opts">${EQS.map(([k,t,d,e])=>`<button class="opt ${SU.eq===k?'on':''}" data-e="${k}"><i>${e}</i><span><b>${t}</b><span>${d}</span></span></button>`).join('')}</div>${nav(true,'Build my plan')}`;
 else{const pl=makePlan(SU);SU.plan=pl;
  h=`${bar}<div class="eyebrow">Your plan is ready</div><h1>${esc(SU.name?SU.name+'’s':'Your')} <span class="grad-t">week</span></h1><p class="note">${SU.days} training days · about ${SU.mins} minutes · ${esc(EQS.find(x=>x[0]===SU.eq)[1].toLowerCase())}. You can change it any time in Me.</p>
  <div class="card" style="margin-top:14px">${ORDER.map(d=>{const x=pl[d];return `<div class="pday"><b>${DN[d]}</b><div><strong>${esc(x.name)}</strong><br><span>${x.ex?x.ex.map(c=>EX[c[0]].n).join(' · '):esc(x.run)}</span></div></div>`}).join('')}</div>
  <div class="row"><button class="btn ghost" id="sb">${ic('back')}Back</button><button class="btn" id="sfin" style="flex:1">Start training ${ic('chev')}</button></div>`}
 app.innerHTML=`<div class="view setup">${h}</div>`;scrollTo(0,0);
 const go=n=>viewSetup(n);
 if($('#go'))$('#go').onclick=()=>go(1);
 if($('#mine'))$('#mine').onclick=()=>{db.pf={...db.pf,setup:1,plan:'manish',name:db.pf.name||'Manish'};save();usePlan();document.body.classList.remove('nonav');SU=null;toast('Manish’s plan is set');location.hash='home';render()};
 if($('#sb'))$('#sb').onclick=()=>go(Math.max(0,st-1));
 const keep=()=>{if($('#sname'))SU.name=$('#sname').value.trim();if($('#sbw'))SU.bw=+$('#sbw').value||''};
 if($('#sn'))$('#sn').onclick=()=>{keep();go(st+1)};
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const k=b.dataset.g;SU.goals=SU.goals.includes(k)?SU.goals.filter(x=>x!==k):[...SU.goals,k];b.classList.toggle('on');$('#sn').disabled=!SU.goals.length});
 const pick=(attr,key,num)=>app.querySelectorAll(`[data-${attr}]`).forEach(b=>b.onclick=()=>{SU[key]=num?+b.dataset[attr]:b.dataset[attr];app.querySelectorAll(`[data-${attr}]`).forEach(x=>x.classList.toggle('on',x===b))});
 pick('l','lvl');pick('d','days',1);pick('m','mins',1);pick('e','eq');
 if($('#sfin'))$('#sfin').onclick=()=>{db.pf={...db.pf,name:SU.name,bw:SU.bw,goals:SU.goals,lvl:SU.lvl,days:SU.days,mins:SU.mins,eq:SU.eq,plan:'custom',setup:1};db.plan=SU.plan;save();usePlan();SU=null;document.body.classList.remove('nonav');toast('Your plan is ready 💪');location.hash='home';render()}};

// ---- ME ----
const goalText=()=>{const f=hasG('fat'),m=hasG('muscle');
 if(f&&m)return 'Lose fat and build muscle together (recomposition): eat around maintenance or up to about 300 calories under, keep protein high and train hard. Works best for newer lifters.';
 if(f)return 'Eat about 300–500 calories under maintenance, keep protein high, and keep lifting heavy so you keep your muscle.';
 if(m)return 'Eat about 200–300 calories over maintenance and add weight or reps every week.';
 return 'Eat around maintenance. Focus on adding weight to the big lifts and sleeping well.'};
const viewMe=()=>{const p=db.pf,pt=proteinTarget(),gs=p.goals||[];
 app.innerHTML=`<div class="view"><div class="top"><div><div class="eyebrow">Profile · plan · backup</div><h1>${p.name?esc(p.name):'Me'}</h1></div><span class="avatar">${esc((p.name||'Me')[0].toUpperCase())}</span></div>
 <div class="card"><h2>Your profile</h2><div class="grid2" style="margin-top:6px"><div class="fld"><label for="pn">Name</label><input id="pn" value="${esc(p.name||'')}"></div><div class="fld"><label for="pw">Body weight (kg)</label><input id="pw" type="number" inputmode="decimal" step="0.1" value="${esc(p.bw||'')}"></div></div>
 <div class="fld"><label>Your goals (pick as many as you like)</label><div class="goals">${GOALS.map(([k,t])=>`<button class="goal ${gs.includes(k)?'on':''}" data-g="${k}" aria-pressed="${gs.includes(k)}">${t}</button>`).join('')}</div></div>
 <div class="fld"><label for="pl">Experience</label><select id="pl">${LV.map(([k,t,d])=>`<option value="${k}" ${p.lvl===k?'selected':''}>${t} (${d.toLowerCase()})</option>`).join('')}</select></div>
 <button class="btn full" id="psave">Save profile</button></div>
 ${PLAN===window.PLAN_MANISH&&window.PLAN_RULES?`<div class="card"><h2>Your daily targets</h2><div class="stats" style="margin-top:10px"><div class="stat flat"><b>${PLAN_RULES.protein} g</b><span>protein</span></div><div class="stat"><b>${PLAN_RULES.cal}</b><span>calories</span></div><div class="stat"><b>${PLAN_RULES.steps}</b><span>steps</span></div></div><ul class="cue good" style="margin-top:12px">${PLAN_RULES.list.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 <div class="card"><h2>${PLAN===window.PLAN_MANISH&&window.PLAN_RULES?'Body-weight based targets':'Your daily targets'}</h2>${pt?`<div class="stats" style="margin-top:10px"><div class="stat flat"><b>${pt} g</b><span>protein</span></div><div class="stat"><b>${Math.round(bw()*0.04*10)/10} L</b><span>water (+ more in heat)</span></div><div class="stat"><b>7–9 h</b><span>sleep</span></div></div><p class="note">${esc(goalText())} <a href="#learn-calories">Learn why</a></p>`:'<p class="note">Add your body weight to see your targets.</p>'}</div>
 <div class="card" style="background:linear-gradient(135deg,rgba(255,122,24,.1),rgba(168,60,255,.1));border-color:transparent"><div class="eyebrow">Your plan</div><h2 style="margin:6px 0 4px">${p.plan==='custom'?'Personal plan':'Manish’s plan'}</h2><p class="note">${p.plan==='custom'?`Built for your goals: ${p.days||3} training days, about ${p.mins||45} min, ${esc((EQS.find(x=>x[0]===p.eq)||EQS[0])[1].toLowerCase())}.`:'The original 4-day strength split with run and rest days, kept exactly as it is.'}</p><div class="row" style="margin-top:10px"><button class="btn sm" id="retake">${ic('spark')}Retake setup quiz</button>${p.plan==='custom'||db.plan?`<button class="btn ghost sm" id="swp">${p.plan==='custom'?'Switch to Manish’s plan':'Switch to my personal plan'}</button>`:''}</div></div>
 <div class="sec-h"><h2>Your weekly plan</h2></div>
 ${ORDER.map(d=>{const pl=PLAN[d],t=dtype(d);return `<a class="card" href="#day-${d}" style="display:grid;grid-template-columns:44px 1fr auto;gap:12px;align-items:center;padding:14px"><span class="day" style="all:unset"><i class="di ${t==='gym'?'':t}" style="width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:${t==='gym'?'rgba(255,90,31,.15)':t==='run'?'rgba(96,165,250,.15)':'rgba(52,211,153,.14)'};color:${t==='gym'?'#ff5a1f':t==='run'?'#60a5fa':'#34d399'}">${ic(t==='gym'?'dumb':t==='run'?'run':'rest')}</i></span><span><b>${DL[d]}</b><br><span class="note">${esc(pl.name)}${pl.ex?` · ${pl.ex.length} exercises`:''}</span></span>${ic('chev')}</a>`}).join('')}
 <div class="card"><h2>Backup</h2><p class="note">Your data is saved on this device only. ${db.pf.bk?`Last backup: <b>${esc(db.pf.bk)}</b>${(new Date(today)-new Date(db.pf.bk))/864e5>=14?' (over 2 weeks ago, download a new one).':'.'}`:'<b>No backup yet.</b> Download one now, and again every couple of weeks.'}</p><div class="row"><button class="btn" id="exp">Download backup</button><label class="btn ghost" for="imp">Restore backup</label><input id="imp" type="file" accept="application/json" hidden></div></div>
 <div class="card"><h2>Install on your phone</h2><p class="note">iPhone: Safari → Share → Add to Home Screen. Android: Chrome → menu → Install app. Works offline.</p></div>
 <div class="card"><h2>Reset</h2><button class="btn ghost" id="rst">Delete all data</button></div>
 <p class="note" style="text-align:center">General fitness information, not medical advice. See a doctor or physio about pain or health conditions.</p></div>`;
 app.querySelectorAll('.goal').forEach(b=>b.onclick=()=>{b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'))});
 $('#psave').onclick=()=>{const goals=[...app.querySelectorAll('.goal.on')].map(b=>b.dataset.g);db.pf={...db.pf,name:$('#pn').value.trim(),bw:+$('#pw').value||'',goals:goals.length?goals:['strength'],lvl:$('#pl').value};if(db.pf.plan==='custom'){db.plan=makePlan(db.pf);usePlan()}save();toast(db.pf.plan==='custom'?'Profile saved and plan updated':'Profile saved');viewMe()};
 $('#retake').onclick=()=>{location.hash='setup'};
 if($('#swp'))$('#swp').onclick=()=>{db.pf.plan=db.pf.plan==='custom'?'manish':'custom';if(db.pf.plan==='custom'&&!db.plan)db.plan=makePlan(db.pf);save();usePlan();toast(db.pf.plan==='custom'?'Switched to your personal plan':'Switched to Manish’s plan');viewMe()};
 $('#exp').onclick=()=>{const b=new Blob([JSON.stringify(db,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='strength-log-'+today+'.json';document.body.appendChild(a);a.click();a.remove();db.pf.bk=today;save();setTimeout(viewMe,300)};
 $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!d||typeof d.s!=='object')throw 0;db=d;norm();save();toast('Backup restored');render()}catch(err){toast('That file is not a Strength Log backup')}})};
 $('#rst').onclick=e=>{const b=e.target;if(b.dataset.c){db={};norm();save();toast('All data deleted');render()}else{b.dataset.c=1;b.textContent='Tap again to confirm'}}};

// ---- ROUTER ----
const render=()=>{let h=location.hash.slice(1)||'home';
 if(!db.pf.setup||h==='setup'){if(h!=='setup'&&SU)SU=null;return viewSetup(SU?null:0)}document.body.classList.remove('nonav');SU=null;if(h==='today'||h==='workout')h='day-'+TD;if(h==='body')h='home';
 const tab=h.startsWith('day-')||h.startsWith('ex-')?'workout':h.startsWith('m-')?'home':h.startsWith('learn')?'learn':h;
 document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));
 if(h.startsWith('day-')&&PLAN[h.slice(4)])return viewDay(+h.slice(4));
 if(h.startsWith('ex-'))return viewEx(h.slice(3));
 if(h.startsWith('m-')&&MUS[h.slice(2)])return viewMuscle(h.slice(2));
 if(h.startsWith('learn-'))return viewArticle(h.slice(6));
 ({home:viewHome,week:viewWeek,learn:viewLearn,me:viewMe}[h]||viewHome)()};
addEventListener('hashchange',()=>{VOICE.stop();scrollTo(0,0);render()});
render();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
