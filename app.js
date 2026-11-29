{
const EX=window.EX,PLAN=window.PLAN,MUS=window.MUSCLES,COACH=window.COACH,MINFO=window.MINFO,CHECK=window.CHECK,LEARN=window.LEARN,REFS=window.REFS,FUEL=window.FUEL,WARMUP=window.WARMUP;
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],DL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],ORDER=[1,2,3,4,5,6,0],KEY='strength-log-v1';
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let db;try{db=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){db={}}
const norm=()=>{db.s=db.s||{};db.bw=db.bw||[];db.chk=db.chk||{};db.notes=db.notes||{};db.tp=db.tp||{};db.pf=db.pf||{};
 Object.values(db.s).forEach(s=>Object.values(s.ex||{}).forEach(L=>L.forEach(x=>{if(x&&x.d&&!x.st){x.st='done';delete x.d}})))};norm();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast('Could not save on this device')}};
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today=iso(new Date());
const addDays=(ds,n)=>{const d=new Date(ds+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const dow=ds=>new Date(ds+'T12:00:00').getDay();
const weekStart=ds=>addDays(ds,-((dow(ds)+6)%7));
let selDay=new Date().getDay(),weekOf=weekStart(today);
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',2000)};
const getSess=(date,day,create)=>{const k=date+'_'+day;if(!db.s[k]&&create)db.s[k]={date,day,ex:{},run:null};return db.s[k]};
const sessions=()=>Object.values(db.s).sort((a,b)=>a.date<b.date?-1:1);
const setsOf=(s,id)=>((s&&s.ex[id])||[]).filter(x=>x&&x.st);
const lastFor=(id,before)=>{const L=sessions().filter(s=>s.date<before&&setsOf(s,id).length);return L.length?L[L.length-1]:null};
const cfgOf=id=>{for(const d in PLAN)for(const c of PLAN[d].ex||[])if(c[0]===id)return c;return[id,3,8,12]};
const target=c=>{const t=EX[c[0]].t;return c[2]===0?'max reps':t==='sec'?c[2]+'s':c[2]===c[3]?c[2]+' reps':c[2]+'–'+c[3]+' reps'};
const fmtSet=(x,t)=>{const s=t==='kg'?`${x.w||0} kg × ${x.r||0}`:t==='sec'?`${x.r||0}s`:`${x.r||0} reps${x.w?' +'+x.w+' kg':''}`;return x.st==='fail'?s+' (missed)':x.st==='skip'?'skipped':s};
const e1rm=(w,r)=>w*(1+r/30);
const bw=()=>+db.pf.bw||0;
const proteinTarget=()=>bw()?Math.round(bw()*1.8):null;
const round25=x=>Math.round(x/2.5)*2.5;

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

const R=(cx,cy,rx,ry,rot)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot?` transform="rotate(${rot} ${cx} ${cy})"`:''}/>`;
const SHAPES={front:{traps:R(14,60,11,5,-20),frontdelt:R(37,72,10,12,-15),sidedelt:R(47,77,6,12,-10),chest:R(18,88,18,14),biceps:R(49,108,8,19,-6),forearms:R(56,160,7,23,-4),abs:'<rect x="2" y="104" width="13" height="66" rx="5"/>',obliques:R(26,140,8,24,-6),adductors:R(9,236,5,22),quads:R(23,252,12,40,-4),calves:R(24,338,7,25)},
 back:{traps:'<polygon points="0,52 30,66 14,82 0,114"/>',reardelt:R(40,73,10,10),sidedelt:R(48,78,6,11,-10),midback:R(15,96,9,14),lats:'<polygon points="33,84 41,98 31,150 8,166 15,118"/>',triceps:R(50,107,8,19,-6),forearms:R(56,160,7,23,-4),lowerback:'<rect x="2" y="150" width="14" height="44" rx="5"/>',glutes:R(18,220,17,18),hamstrings:R(22,272,12,32,-3),adductors:R(9,240,5,18),calves:R(23,336,9,26)}};
const SIL=`<circle cx="0" cy="30" r="17"/><rect x="-8" y="44" width="16" height="14" rx="4"/><path d="M-40 60 Q0 50 40 60 L46 90 L38 205 L-38 205 L-46 90 Z"/><rect x="-37" y="198" width="74" height="34" rx="14"/>`
 +[1,-1].map(s=>`<g transform="scale(${s},1)"><rect x="42" y="66" width="18" height="70" rx="9" transform="rotate(-6 51 101)"/><rect x="47" y="134" width="17" height="64" rx="8" transform="rotate(-4 55 166)"/><circle cx="59" cy="207" r="8"/><rect x="5" y="212" width="33" height="92" rx="14"/><rect x="10" y="300" width="27" height="88" rx="12"/><ellipse cx="25" cy="394" rx="13" ry="6"/></g>`).join('');
const bodySVG=(hi,max)=>{const fig=(view,cx)=>{const sh=SHAPES[view];let o=`<g transform="translate(${cx},0)"><g fill="#262a31">${SIL}</g>`;
 for(const m in sh){const lv=hi[m],fill=lv==='p'?'#ff5a1f':lv==='s'?'#ffb347':'#3a3f49';
  o+=[1,-1].map(s=>`<g class="m${lv==='p'?' on':''}" data-m="${m}" fill="${fill}" opacity="${lv==='s'?.85:1}" transform="scale(${s},1)"><title>${esc(MUS[m])}</title>${sh[m]}</g>`).join('')}
 return o+`<text x="0" y="418" text-anchor="middle" fill="#9aa0aa" font-size="13">${view==='front'?'Front':'Back'}</text></g>`};
 return `<svg class="body" viewBox="0 0 400 426" role="img" aria-label="Body map"${max?` style="max-width:${max}px"`:''}>${fig('front',100)}${fig('back',300)}</svg>`};
const legend=`<div class="legend"><span><i style="background:#ff5a1f"></i>Main muscle</span><span><i style="background:#ffb347"></i>Helper</span><span><i style="background:#3a3f49"></i>Not worked</span></div>`;
const hiOf=e=>{const h={};e.s.forEach(m=>h[m]='s');e.p.forEach(m=>h[m]='p');return h};

let tEnd=0,tInt=null;
const beep=()=>{try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.frequency.value=880;o.connect(a.destination);o.start();o.stop(a.currentTime+.35)}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}};
const tick=()=>{const s=Math.max(0,Math.round((tEnd-Date.now())/1000));$('#tleft').textContent='Rest '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s<=0){clearInterval(tInt);tInt=null;beep();$('#tleft').textContent='Next set!';setTimeout(()=>{if(!tInt)$('#timer').classList.remove('show')},3000)}};
const startTimer=sec=>{tEnd=Date.now()+sec*1000;$('#timer').classList.add('show');clearInterval(tInt);tInt=setInterval(tick,250);tick()};
$('#tplus').onclick=()=>{tEnd=Math.max(tEnd,Date.now())+30000;if(!tInt){tInt=setInterval(tick,250);$('#timer').classList.add('show')}tick()};
$('#tstop').onclick=()=>{clearInterval(tInt);tInt=null;$('#timer').classList.remove('show')};

const app=$('#app');
const lastDateOf=d=>{const t=new Date();t.setDate(t.getDate()-(t.getDay()-d+7)%7);return iso(t)};
const pace=(km,min)=>{const p=min/km;return Math.floor(p)+':'+String(Math.round((p%1)*60)).padStart(2,'0')};
const dayDone=ds=>{const s=getSess(ds,dow(ds),false);return !!(s&&(Object.values(s.ex).some(L=>L.some(x=>x&&x.st&&x.st!=='skip'))||(s.run&&s.run.done)))};
const chkRow=ds=>{const c=db.chk[ds]||{};return CHECK.map(i=>({...i,on:i.id==='train'?(c.train||dayDone(ds)):!!c[i.id]}))};
const lifeOf=e=>MINFO[e.p[0]]?MINFO[e.p[0]].life:'';

const viewToday=()=>{
 const p=PLAN[selDay],isToday=selDay===new Date().getDay(),date=isToday?today:lastDateOf(selDay);
 let h=`<header class="hero"><div class="sub">${isToday?'Today':'Logging for'} · ${DL[selDay]} ${esc(date)}</div><h1>${esc(p.name)}</h1></header>
 <div class="chips">${ORDER.map(d=>`<button class="chip ${d===selDay?'on':''} ${d===new Date().getDay()?'today':''}" data-d="${d}">${DN[d]}</button>`).join('')}</div>`;
 if(isToday){const rows=chkRow(today),n=rows.filter(r=>r.on).length;
  h+=`<details class="card"><summary><b>Today’s checklist</b><span class="pill">${n}/${rows.length}</span></summary><div class="chk">${rows.map(r=>`<label><input type="checkbox" data-c="${r.id}" ${r.on?'checked':''}><span>${esc(r.t)}${r.id==='protein'&&proteinTarget()?` (${proteinTarget()} g)`:''}</span></label>`).join('')}</div></details>`}
 if(p.run){const s=getSess(date,selDay,false),r=(s&&s.run)||{};
  h+=`<div class="card"><div class="big">${esc(p.name)}</div><p class="sub">${esc(p.run)}</p>
  <div class="grid2"><div class="fld"><label for="rk">Distance (km)</label><input id="rk" type="number" inputmode="decimal" step="0.1" value="${esc(r.km||'')}"></div><div class="fld"><label for="rm">Time (minutes)</label><input id="rm" type="number" inputmode="decimal" value="${esc(r.min||'')}"></div></div>
  <div class="fld"><label for="rn">How did it feel?</label><input id="rn" value="${esc(r.note||'')}" placeholder="Easy, tired legs, hot…"></div>
  <button class="btn full" id="rsave">${r.done?'Saved ✓ (update)':'Save'}</button>${r.km&&r.min?`<p class="note">Pace: ${pace(r.km,r.min)} per km</p>`:''}
  <p class="note">Why: running builds your heart, lungs and mitochondria so you recover faster between sets and burn more fat. <a href="#learn-cardio">Learn more</a></p></div>`;
  app.innerHTML=h;bindCommon(date);
  $('#rsave').onclick=()=>{const s=getSess(date,selDay,true);s.run={km:+$('#rk').value||0,min:+$('#rm').value||0,note:$('#rn').value,done:1};save();toast('Run saved');viewToday()};return}
 const tk=date+'_'+selDay,mins=db.tp[tk]||0,B=buildSession(selDay,mins),s=getSess(date,selDay,false);
 let done=0,fail=0,skip=0,total=0;const hi={};
 B.ex.forEach(x=>{total+=x.n;setsOf(s,x.c[0]).forEach(y=>{if(y.st==='done')done++;if(y.st==='fail')fail++;if(y.st==='skip')skip++});const e=EX[x.c[0]];e.s.forEach(m=>{if(!hi[m])hi[m]='s'});e.p.forEach(m=>hi[m]='p')});
 const logged=done+fail+skip;
 h+=`<div class="card time"><b>How much time do you have?</b><div class="chips tight">${[20,30,45,60,75,0].map(m=>`<button class="chip ${mins===m?'on':''}" data-min="${m}">${m?m+' min':'Full'}</button>`).join('')}</div>
 <p class="note">Session ≈ <b>${B.mins} min</b> (full plan ≈ ${B.full} min) · ${B.ex.length} exercises · ${total} sets</p>
 ${B.cut.length||B.cutN.length?`<div class="tip">${B.cut.length?`<b>Skipped today:</b> ${esc(B.cut.join(', '))}. Those muscles are still covered by other exercises.<br>`:''}${B.cutN.length?`<b>Fewer sets:</b> ${esc(B.cutN.join(', '))}.<br>`:''}Heavy lifts are kept first. Tip: do small exercises back-to-back (superset) to save more time.</div>`:''}</div>
 <div class="card">${bodySVG(hi,280)}${legend}<div class="stats3"><div><b>${done}</b><span>done</span></div><div><b class="bad">${fail}</b><span>missed</span></div><div><b class="mute">${skip}</b><span>skipped</span></div></div>
 <div class="prog"><i style="width:${total?logged/total*100:0}%"></i></div></div>
 <details class="card"><summary><b>Warm-up (6 min)</b></summary><ol class="how">${WARMUP.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>
 <details class="card"><summary><b>What to eat before</b></summary><ul class="cue good">${FUEL.pre.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`;
 B.ex.forEach((x,i)=>{const c=x.c,e=EX[c[0]],sg=suggest(c[0],date),last=lastFor(c[0],date),cur=(s&&s.ex[c[0]])||[];
  const unitL=e.t==='kg'?'kg':e.t==='sec'?'—':'+kg',repL=e.t==='sec'?'secs':'reps';
  h+=`<div class="card ex" data-i="${i}"><div class="ex-h"><div><a class="ex-n" href="#ex-${c[0]}">${i+1}. ${esc(e.n)}</a><div class="mtags">${e.p.map(m=>`<span class="mtag p">${esc(MUS[m])}</span>`).join('')}${e.s.slice(0,2).map(m=>`<span class="mtag s">${esc(MUS[m])}</span>`).join('')}</div></div><span class="badge ${c[4]?'heavy':''}">${x.n} × ${esc(target(c))}</span></div>
  <p class="benefit">${esc(lifeOf(e))}</p>
  <div class="tip ${sg.cls}">${esc(sg.txt)}</div>
  <div class="lbl"><span>#</span><span>${unitL}</span><span>${repL}</span><span>Done</span><span>Miss</span><span>Skip</span></div>
  <div class="sets">${Array.from({length:x.n},(_,k)=>{const y=cur[k]||{},prev=(last&&last.ex[c[0]][k])||{};const pw=sg.kg!=null?sg.kg:(prev.w??'');return `<div class="set ${y.st||''}"><span class="no">${k+1}</span>
   <input type="number" inputmode="decimal" step="0.5" data-f="w" data-k="${k}" value="${esc(y.w??'')}" placeholder="${esc(pw)}" ${e.t==='sec'?'disabled':''} aria-label="Set ${k+1} weight">
   <input type="number" inputmode="numeric" data-f="r" data-k="${k}" value="${esc(y.r??'')}" placeholder="${esc(c[3]||prev.r||'')}" aria-label="Set ${k+1} ${repL}">
   <button class="st ok ${y.st==='done'?'on':''}" data-k="${k}" data-s="done" aria-label="Set ${k+1} done">✓</button><button class="st no2 ${y.st==='fail'?'on':''}" data-k="${k}" data-s="fail" aria-label="Set ${k+1} missed">✗</button><button class="st sk ${y.st==='skip'?'on':''}" data-k="${k}" data-s="skip" aria-label="Set ${k+1} skipped">–</button></div>`}).join('')}</div></div>`});
 if(total&&logged>=total)h+=`<div class="card win"><h2>Workout complete</h2><p>${done} sets done, ${fail} missed, ${skip} skipped.</p><b>Eat after training</b><ul class="cue good">${FUEL.post.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="btn full" href="#week">See your week</a></div>`;
 app.innerHTML=h;bindCommon(date);
 app.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{db.tp[tk]=+b.dataset.min;save();viewToday()});
 app.querySelectorAll('.card.ex').forEach(card=>{const x=B.ex[+card.dataset.i],c=x.c,id=c[0];
  const put=(k,f,v)=>{const s=getSess(date,selDay,true);s.ex[id]=s.ex[id]||[];s.ex[id][k]=s.ex[id][k]||{};s.ex[id][k][f]=v;save()};
  card.querySelectorAll('input').forEach(n=>n.onchange=()=>put(+n.dataset.k,n.dataset.f,n.value===''?'':+n.value));
  card.querySelectorAll('.st').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,s=getSess(date,selDay,true),L=(s.ex[id]=s.ex[id]||[]),y=(L[k]=L[k]||{});
   let st=b.dataset.s;
   if(st!=='skip')card.querySelectorAll(`input[data-k="${k}"]`).forEach(n=>{if(n.value===''&&n.placeholder!==''&&!n.disabled&&!isNaN(+n.placeholder)){n.value=n.placeholder;y[n.dataset.f]=+n.placeholder}});
   if(st==='done'&&c[2]>0&&y.r!==''&&y.r!=null&&+y.r<c[2]){st='fail';toast('Below the target reps, so logged as missed')}
   y.st=y.st===st?undefined:st;y.t=Date.now();save();
   if(y.st==='done'||y.st==='fail')startTimer(c[4]?150:75);
   const yy=scrollY;viewToday();scrollTo(0,yy)})});
};
const bindCommon=date=>{app.querySelectorAll('.chip[data-d]').forEach(b=>b.onclick=()=>{selDay=+b.dataset.d;render()});
 app.querySelectorAll('[data-c]').forEach(b=>b.onchange=()=>{db.chk[today]=db.chk[today]||{};db.chk[today][b.dataset.c]=b.checked;save();const d=b.closest('details');const n=app.querySelectorAll('[data-c]:checked').length;if(d)d.querySelector('.pill').textContent=n+'/'+CHECK.length})};

const viewEx=id=>{const e=EX[id];if(!e){location.hash='today';return}
 const c=cfgOf(id),sg=suggest(id),dayN=Object.keys(PLAN).find(d=>(PLAN[d].ex||[]).some(x=>x[0]===id));
 const hist=sessions().filter(s=>setsOf(s,id).length).reverse().slice(0,6);
 const repWhy=c[4]?'Heavy, low reps build maximum strength and train your nervous system to recruit more muscle.':c[2]===0?'Bodyweight sets to near failure build muscular endurance and relative strength.':c[3]>=12?'Higher reps with moderate weight build muscle size and endurance while being easy on the joints.':'Moderate reps are a strong mix of strength and muscle growth.';
 app.innerHTML=`<a class="back" href="#today">‹ Back</a><header class="hero"><div class="sub">${dayN!=null?DL[dayN]+' · ':''}${c[1]} sets × ${esc(target(c))}${c[4]?' · heavy lift':''}</div><h1>${esc(e.n)}</h1></header>
 <div class="card">${bodySVG(hiOf(e))}${legend}<div class="mtags">${e.p.map(m=>`<a class="mtag p" href="#m-${m}">${esc(MUS[m])}</a>`).join('')}${e.s.map(m=>`<a class="mtag s" href="#m-${m}">${esc(MUS[m])}</a>`).join('')}</div></div>
 <div class="card"><h2>Why it matters</h2><p>${esc(e.why)}</p><h3>How it helps your everyday life</h3><ul class="cue good">${e.p.map(m=>`<li><b>${esc(MUS[m])}:</b> ${esc(MINFO[m].life)}</li>`).join('')}</ul><h3>Muscles by their real names</h3><p class="note">${e.p.concat(e.s).map(m=>`<b>${esc(MUS[m])}</b> = ${esc(MINFO[m].sci)}`).join('<br>')}</p></div>
 <div class="card"><h2>Weight, sets and reps</h2>${sg.kg!=null?`<div class="big">${sg.kg} kg</div>`:''}<p>${esc(sg.txt)}</p><p class="note"><b>Why ${esc(target(c))}:</b> ${esc(repWhy)} Rest ${c[4]?'2–3 minutes':'60–90 seconds'} between sets.</p><p class="note">Starting guide: ${esc(e.start)} Choose a weight where the last rep is hard but your form stays perfect (1–2 reps left).</p></div>
 <div class="card"><h2>How to do it</h2><ol class="how">${e.how.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
 <h3>Correct posture</h3><ul class="cue good">${e.cues.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <h3>Common mistakes</h3><ul class="cue bad">${e.bad.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <h3>Breathing</h3><p>${esc(e.breath)}</p>
 <a class="btn ghost full" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('how to '+e.n+' proper form')}">Watch a form video on YouTube</a></div>
 <div class="card"><h2>Your history</h2><div class="hist">${hist.map(s=>`<div><b>${esc(s.date)}</b><span>${esc(setsOf(s,id).map(x=>fmtSet(x,e.t)).join(', '))}</span></div>`).join('')||'<p class="note">Not logged yet.</p>'}</div></div>`};

const muscleSets=(from,to)=>{const m={};sessions().filter(s=>s.date>=from&&s.date<=to).forEach(s=>Object.entries(s.ex).forEach(([id,L])=>{const e=EX[id];if(!e)return;const n=L.filter(x=>x&&x.st==='done'||x&&x.st==='fail').length;e.p.forEach(k=>m[k]=(m[k]||0)+n);e.s.forEach(k=>m[k]=(m[k]||0)+n/2)}));return m};
const viewWeek=()=>{const ws=weekOf,we=addDays(ws,6),days=[0,1,2,3,4,5,6].map(i=>addDays(ws,i));
 const ss=sessions().filter(s=>s.date>=ws&&s.date<=we);
 let done=0,fail=0,skip=0,vol=0,km=0,runs=0,rests=[],hrests=[],time=0;const exStat={};
 ss.forEach(s=>{const ts=[];Object.entries(s.ex).forEach(([id,L])=>{const e=EX[id];if(!e)return;const c=cfgOf(id);const st=exStat[id]=exStat[id]||{done:0,fail:0,skip:0,hit:true,n:0};
  const tt=[];L.forEach(x=>{if(!x||!x.st)return;st.n++;st[x.st]++;if(x.st==='done'){done++;vol+=(+x.w||0)*(+x.r||0)}if(x.st==='fail')fail++;if(x.st==='skip')skip++;if(x.st!=='done'||(c[3]&&(+x.r||0)<c[3]))st.hit=false;if(x.t){tt.push(x.t);ts.push(x.t)}});
  tt.sort((a,b)=>a-b);for(let i=1;i<tt.length;i++){const d=(tt[i]-tt[i-1])/1000;if(d>20&&d<900)(c[4]?hrests:rests).push(d)}});
  ts.sort((a,b)=>a-b);if(ts.length>1)time+=Math.min(ts[ts.length-1]-ts[0],3*3600e3)/60000;
  if(s.run&&s.run.done){runs++;km+=+s.run.km||0}});
 const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
 const planned=days.filter(d=>PLAN[dow(d)].ex).length,doneW=days.filter(d=>PLAN[dow(d)].ex&&dayDone(d)).length,plannedR=days.filter(d=>dow(d)===1||dow(d)===3).length;
 const ms=muscleSets(ws,we),past=d=>d<=today;
 const chk=days.map(d=>chkRow(d)),chkScore=Math.round(100*chk.flat().filter(x=>x.on).length/Math.max(1,days.filter(past).length*CHECK.length));
 const tips=[];const missed=days.filter(d=>past(d)&&d<today&&PLAN[dow(d)].ex&&!dayDone(d));
 if(missed.length)tips.push(['bad',`You missed ${missed.map(d=>DL[dow(d)]).join(', ')}. When time is short, use the time planner on Today for a 30-minute version instead of skipping.`]);
 Object.entries(exStat).forEach(([id,st])=>{const n=EX[id].n;if(st.fail>=2)tips.push(['bad',`${n}: ${st.fail} missed sets. Keep the same weight next week; if you miss again, drop about 10% and rebuild.`]);else if(st.hit&&st.done>=cfgOf(id)[1]&&EX[id].t==='kg')tips.push(['ok',`${n}: every set hit the top of the range. Add ${cfgOf(id)[4]?'2.5':'1–2'} kg next time.`]);if(st.skip>=2)tips.push(['warn',`${n}: ${st.skip} sets skipped. Do it earlier in the session, or swap for a similar exercise you can do.`])});
 const low=Object.keys(MUS).filter(m=>(ms[m]||0)<8&&doneW>=2);if(low.length&&doneW>=planned-1)tips.push(['warn',`Low weekly sets for ${low.map(m=>MUS[m]).join(', ')}. Aim for at least 10 hard sets per muscle.`]);
 if(hrests.length&&avg(hrests)<100)tips.push(['warn',`Average rest on heavy lifts was ${avg(hrests)}s. Rest 2–3 minutes on heavy sets; research links longer rest to more strength.`]);
 if(rests.length&&avg(rests)>150)tips.push(['warn',`Average rest on small exercises was ${Math.round(avg(rests)/60*10)/10} min. 60–90 s is enough and saves time.`]);
 const pastN=days.filter(past).length;if(pastN>=3)CHECK.map((it,i)=>({it,n:chk.filter((r,j)=>past(days[j])&&r[i].on).length})).filter(x=>x.n/pastN<.5).sort((a,b)=>a.n-b.n).slice(0,2).forEach(({it,n})=>tips.push(['warn',`Habit to fix: “${it.t}” only ${n}/${pastN} days. ${it.why}`]));
 if(!tips.length)tips.push(['ok',ss.length?'Solid week. Keep adding weight or reps and keep your habits steady.':'No sessions logged this week yet. Start on Today.']);
 app.innerHTML=`<header class="hero"><div class="sub">Weekly review</div><h1>Your week</h1></header>
 <div class="wnav"><button class="btn ghost" id="wprev">‹</button><b>${esc(ws.slice(5))} – ${esc(we.slice(5))}</b><button class="btn ghost" id="wnext" ${we>=today?'disabled':''}>›</button></div>
 <div class="strip">${days.map(d=>{const p=PLAN[dow(d)],st=dayDone(d)?'done':d<today&&(p.ex||dow(d)!==2)?'miss':d===today?'today':'';return `<div class="${st}"><b>${DN[dow(d)]}</b><span>${p.ex?esc(p.name.split(' ')[0]):dow(d)===2?'Rest':'Run'}</span><i></i></div>`}).join('')}</div>
 <div class="grid3"><div class="card stat"><b>${doneW}/${planned}</b><span>workouts</span></div><div class="card stat"><b>${runs}/${plannedR}</b><span>runs · ${Math.round(km*10)/10} km</span></div><div class="card stat"><b>${chkScore}%</b><span>habits</span></div>
 <div class="card stat"><b>${done}</b><span>sets done</span></div><div class="card stat"><b class="bad">${fail}</b><span>missed</span></div><div class="card stat"><b class="mute">${skip}</b><span>skipped</span></div>
 <div class="card stat"><b>${hrests.length?Math.round(avg(hrests)/6)/10+'m':'–'}</b><span>avg rest, heavy</span></div><div class="card stat"><b>${rests.length?avg(rests)+'s':'–'}</b><span>avg rest, small</span></div><div class="card stat"><b>${Math.round(time)}m</b><span>lifting time</span></div></div>
 <div class="card"><h2>What to improve next</h2><ul class="tips">${tips.slice(0,8).map(([k,t])=>`<li class="${k}">${esc(t)}</li>`).join('')}</ul></div>
 <div class="card"><h2>Sets per muscle</h2><p class="note">Target band 10–20 hard sets a week (helpers count half). <a href="#learn-volume">Why?</a></p><div class="bars">${Object.keys(MUS).map(m=>{const v=Math.round((ms[m]||0)*10)/10;return `<div><span>${esc(MUS[m])}</span><i><u style="width:${Math.min(100,v/20*100)}%;background:${v>=10?'#3ecf8e':v>=5?'#ffb347':'#ff5a1f'}"></u><em></em></i><b>${v}</b></div>`}).join('')}</div></div>
 <div class="card"><h2>Habit checklist</h2><div class="cgrid"><div></div>${days.map(d=>`<b>${DN[dow(d)][0]}</b>`).join('')}${CHECK.map((it,i)=>`<span title="${esc(it.why)}">${esc(it.t)}</span>${days.map((d,j)=>`<button class="cc ${chk[j][i].on?'on':''}" data-d="${d}" data-id="${it.id}" ${d>today?'disabled':''} aria-label="${esc(it.t)} ${DN[dow(d)]}">${chk[j][i].on?'✓':''}</button>`).join('')}`).join('')}</div></div>
 <div class="card"><h2>Weekly reflection</h2><textarea id="wnote" rows="4" placeholder="How did training, food and sleep go? What will you do better next week?">${esc(db.notes[ws]||'')}</textarea></div>
 <div class="card" id="progcard"></div>`;
 $('#wprev').onclick=()=>{weekOf=addDays(weekOf,-7);viewWeek()};$('#wnext').onclick=()=>{weekOf=addDays(weekOf,7);viewWeek()};
 app.querySelectorAll('.cc').forEach(b=>b.onclick=()=>{const d=b.dataset.d,id=b.dataset.id;db.chk[d]=db.chk[d]||{};const cur=chkRow(d).find(x=>x.id===id).on;db.chk[d][id]=!cur;save();const y=scrollY;viewWeek();scrollTo(0,y)});
 $('#wnote').oninput=e=>{db.notes[ws]=e.target.value;save()};
 progressCard($('#progcard'))};

let progEx=null;
const progressCard=box=>{const all=[...new Set(Object.values(PLAN).flatMap(p=>(p.ex||[]).map(c=>c[0])).filter(id=>EX[id].t==='kg'))];
 const logged=all.filter(id=>sessions().some(s=>setsOf(s,id).some(x=>x.w&&x.r)));if(!progEx)progEx=logged[0]||'squat';
 const pts=sessions().map(s=>{const L=setsOf(s,progEx).filter(x=>x.st==='done'&&x.w&&x.r);return L.length?{d:s.date,v:Math.round(Math.max(...L.map(x=>e1rm(+x.w,+x.r)))*10)/10,top:Math.max(...L.map(x=>+x.w))}:null}).filter(Boolean);
 box.innerHTML=`<h2>Strength progress</h2><div class="fld"><label for="pex">Exercise</label><select id="pex">${all.map(id=>`<option value="${id}" ${id===progEx?'selected':''}>${esc(EX[id].n)}</option>`).join('')}</select></div>
 <div class="fig" id="chart"><svg></svg></div><p class="note">Estimated one-rep max from your best completed set each session.</p>
 <h2 style="margin-top:16px">Body weight</h2><div class="row"><input id="bwv" type="number" inputmode="decimal" step="0.1" placeholder="kg" aria-label="Body weight in kg" class="inp"><button class="btn" id="bws">Add</button></div>
 <div class="fig" id="bwchart" style="height:160px;margin-top:10px"><svg></svg></div>`;
 $('#pex').onchange=e=>{progEx=e.target.value;progressCard(box)};
 $('#bws').onclick=()=>{const v=+$('#bwv').value;if(!v)return toast('Enter your weight first');db.bw=db.bw.filter(x=>x.d!==today);db.bw.push({d:today,v});db.bw.sort((a,b)=>a.d<b.d?-1:1);db.pf.bw=v;save();toast('Saved');progressCard(box)};
 line($('#chart'),pts);line($('#bwchart'),db.bw.map(x=>({d:x.d,v:x.v})))};
const line=(box,pts)=>{const svg=box.querySelector('svg');const draw=()=>{const W=box.clientWidth||300,H=box.clientHeight||200;
 if(pts.length<2){svg.innerHTML=`<text x="${W/2}" y="${H/2}" fill="#9aa0aa" font-size="14" text-anchor="middle">${pts.length?'Log one more session to see a line':'No data yet'}</text>`;return}
 const vs=pts.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),pad=(mx-mn)*.15||2,lo=mn-pad,hi=mx+pad,L=40,Rr=12,T=14,B=26;
 const X=i=>L+i*(W-L-Rr)/(pts.length-1),Y=v=>T+(hi-v)*(H-T-B)/(hi-lo);
 svg.innerHTML=[lo+pad,(lo+hi)/2,hi-pad].map(v=>`<line x1="${L}" x2="${W-Rr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#2e323a"/><text x="${L-6}" y="${Y(v)+4}" fill="#9aa0aa" font-size="12" text-anchor="end">${Math.round(v)}</text>`).join('')
 +`<path d="${pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.v).toFixed(1)).join('')}" fill="none" stroke="#ff5a1f" stroke-width="3" stroke-linejoin="round"/>`+pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.v)}" r="4" fill="#ff5a1f"/>`).join('')
 +`<text x="${L}" y="${H-6}" fill="#9aa0aa" font-size="12">${esc(pts[0].d.slice(5))}</text><text x="${W-Rr}" y="${H-6}" fill="#9aa0aa" font-size="12" text-anchor="end">${esc(pts[pts.length-1].d.slice(5))}</text>`};
 draw();if(window.ResizeObserver){const ro=new ResizeObserver(draw);ro.observe(box)}};

const zoomSVG=()=>`<div class="scroll"><svg viewBox="0 0 780 230" class="vis" role="img" aria-label="Muscle structure from whole muscle to sarcomere">
<g font-size="13" fill="#9aa0aa" text-anchor="middle">
<path d="M20 110 C60 40 120 40 150 110 C120 180 60 180 20 110Z" fill="#c2412d"/><path d="M40 110 C70 70 110 70 132 110" stroke="#e8735f" fill="none"/><path d="M40 110 C70 150 110 150 132 110" stroke="#e8735f" fill="none"/>
<text x="85" y="205" fill="#f1f2f4" font-weight="700">Muscle</text><text x="85" y="222">e.g. biceps</text>
<circle cx="250" cy="110" r="55" fill="#2a2e36" stroke="#9aa0aa"/>${[[230,90],[262,84],[282,110],[262,136],[230,130],[248,111]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#c2412d" stroke="#e8735f"/>`).join('')}
<text x="250" y="205" fill="#f1f2f4" font-weight="700">Fascicle</text><text x="250" y="222">bundle of fibres</text>
<rect x="345" y="88" width="120" height="44" rx="22" fill="#d9573f"/>${[365,385,405,425,445].map(x=>`<line x1="${x}" y1="92" x2="${x}" y2="128" stroke="#f08a74" stroke-width="2"/>`).join('')}<circle cx="372" cy="98" r="4" fill="#ffd2c4"/><circle cx="430" cy="124" r="4" fill="#ffd2c4"/>
<text x="405" y="205" fill="#f1f2f4" font-weight="700">Muscle fibre</text><text x="405" y="222">one long cell</text>
${[96,110,124].map(y=>`<rect x="500" y="${y-5}" width="110" height="10" rx="5" fill="#e8735f"/>${[515,540,565,590].map(x=>`<line x1="${x}" y1="${y-5}" x2="${x}" y2="${y+5}" stroke="#16181d" stroke-width="2"/>`).join('')}`).join('')}
<text x="555" y="205" fill="#f1f2f4" font-weight="700">Myofibrils</text><text x="555" y="222">strands inside</text>
<line x1="650" y1="70" x2="650" y2="150" stroke="#f1f2f4" stroke-width="4"/><line x1="760" y1="70" x2="760" y2="150" stroke="#f1f2f4" stroke-width="4"/>
${[88,110,132].map(y=>`<line x1="652" y1="${y-8}" x2="690" y2="${y-8}" stroke="#5aa9ff" stroke-width="3"/><line x1="720" y1="${y-8}" x2="758" y2="${y-8}" stroke="#5aa9ff" stroke-width="3"/><line x1="675" y1="${y}" x2="735" y2="${y}" stroke="#ff5a1f" stroke-width="7"/><line x1="652" y1="${y+8}" x2="690" y2="${y+8}" stroke="#5aa9ff" stroke-width="3"/><line x1="720" y1="${y+8}" x2="758" y2="${y+8}" stroke="#5aa9ff" stroke-width="3"/>`).join('')}
<text x="705" y="205" fill="#f1f2f4" font-weight="700">Sarcomere</text><text x="705" y="222">actin (blue) · myosin (orange)</text>
${[160,330,485,628].map(x=>`<path d="M${x} 110 l14 0 m-5 -5 l5 5 l-5 5" stroke="#9aa0aa" fill="none" stroke-width="2"/>`).join('')}
</g></svg></div>`;
const energyVis=()=>`<div class="energy">${[['Phosphocreatine','0–10 s','Heavy lifts, sprints',8,'#ff5a1f'],['Glycolytic','10 s–2 min','Sets of 8–15, 400 m run',35,'#ffb347'],['Aerobic','2 min–hours','Easy runs, walking, recovery',100,'#5aa9ff']].map(([n,t,u,w,c])=>`<div><b>${n}</b><span class="note">${t} · ${u}</span><i><u style="width:${w}%;background:${c}"></u></i></div>`).join('')}</div>`;
const chainVis=()=>`<div class="chain">${['Brain','Spinal cord','Motor nerve','Muscle fibres','Tendon','Bone moves'].map(x=>`<span>${x}</span>`).join('<i>→</i>')}</div>`;
const proteinVis=()=>{const w=bw();return `<div class="card inner"><b>Your protein range</b>${w?`<div class="big">${Math.round(w*1.6)}–${Math.round(w*2.2)} g</div><p class="note">Based on ${w} kg × 1.6–2.2 g/kg. A good daily target: <b>${proteinTarget()} g</b>, about ${Math.round(proteinTarget()/4)} g over 4 meals.</p>`:`<p class="note">Add your body weight in the Me tab to see your personal target.</p>`}</div>`};
const volumeVis=()=>{const ws=weekStart(today),ms=muscleSets(ws,addDays(ws,6));return `<div class="bars">${['chest','lats','quads','hamstrings','sidedelt','biceps','triceps'].map(m=>{const v=Math.round((ms[m]||0)*10)/10;return `<div><span>${esc(MUS[m])}</span><i><u style="width:${Math.min(100,v/20*100)}%;background:${v>=10?'#3ecf8e':'#ffb347'}"></u><em></em></i><b>${v}</b></div>`}).join('')}</div><p class="note">Your sets this week. The marker shows the 10-set mark.</p>`};
const VIS={zoom:zoomSVG,energy:energyVis,chain:chainVis,protein:proteinVis,volume:volumeVis};

let selM=null;
const viewBody=m=>{if(m)selM=m;const sets={};for(const d in PLAN)(PLAN[d].ex||[]).forEach(c=>EX[c[0]].p.forEach(k=>sets[k]=(sets[k]||0)+c[1]));
 const hi=selM?{[selM]:'p'}:{};const list=selM?Object.values(EX).filter(e=>e.p.includes(selM)||e.s.includes(selM)):[];const I=selM&&MINFO[selM];
 app.innerHTML=`<header class="hero"><div class="sub">Anatomy explorer</div><h1>Your body</h1></header>
 <div class="card">${bodySVG(hi)}<p class="note" style="text-align:center">Tap any muscle to learn its real name, what it does and how to train it.</p></div>
 ${selM?`<div class="card" id="mpanel"><div class="sub">Muscle</div><h2 style="font-size:26px">${esc(MUS[selM])}</h2><p class="sci">${esc(I.sci)}</p>
 <h3>What it does</h3><p>${esc(I.does)}</p><h3>How it helps your life</h3><p>${esc(I.life)}</p>
 <h3>Exercises in your plan</h3><div class="hist">${list.map(e=>`<div><a href="#ex-${e.id}" class="lnk">${esc(e.n)} ›</a><span>${e.p.includes(selM)?'Main':'Helper'}</span></div>`).join('')||'<p class="note">None directly.</p>'}</div><p class="note">${sets[selM]||0} hard sets a week as a main muscle.</p></div>`:''}
 <div class="card"><h2>Inside a muscle</h2><p class="note">Zoom from a whole muscle down to the sarcomere, where movement actually happens.</p>${zoomSVG()}<a href="#learn-inside" class="btn ghost full">Read how muscles work</a></div>
 <div class="card"><h2>Body systems</h2><div class="tiles">${LEARN.filter(a=>a.cat==='Body systems'||a.cat==='Muscle science').map(a=>`<a href="#learn-${a.id}"><b>${esc(a.t)}</b><span>${esc(a.s)}</span></a>`).join('')}</div></div>`;
 app.querySelectorAll('.m').forEach(g=>g.onclick=()=>{location.hash='m-'+g.dataset.m})};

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
const viewLearn=()=>{const cats=[...new Set(LEARN.map(a=>a.cat))];
 app.innerHTML=`<header class="hero"><div class="sub">Science, form, food, recovery</div><h1>Ask & learn</h1></header>
 <form class="ask" id="askf"><input id="q" value="${esc(lastQ)}" placeholder="Ask anything… e.g. why do muscles grow?" autocomplete="off" aria-label="Ask a question"><button class="btn">Ask</button></form>
 <div class="chips">${['How do muscles grow?','How much protein?','Knee pain squat','Rest between sets','What is a sarcomere','Creatine','Running and lifting','How many sets','Sleep','Lower back pain'].map(t=>`<button class="chip" data-tq="${esc(t)}">${esc(t)}</button>`).join('')}</div>
 <div id="res"></div>
 ${cats.map(c=>`<h2 class="cat">${esc(c)}</h2><div class="tiles">${LEARN.filter(a=>a.cat===c).map(a=>`<a href="#learn-${a.id}"><b>${esc(a.t)}</b><span>${esc(a.s)}</span></a>`).join('')}</div>`).join('')}
 <div class="card" style="margin-top:16px"><h2>References</h2><ol class="refs">${Object.values(REFS).map(r=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join('')}</ol></div>`;
 const run=q=>{lastQ=q;q=q.trim();if(!q){$('#res').innerHTML='';return}const r=search(q),W=words(q);
  let o=r.co.map(x=>`<div class="card ans"><div class="sub">Coach answer</div><h3 style="margin-top:2px">${esc(x.c.q)}</h3><p>${esc(x.c.a)}</p></div>`).join('');
  o+=r.ex.map(x=>`<a class="card ans lnkc" href="#ex-${x.e.id}"><div class="sub">Exercise guide</div><h3 style="margin-top:2px">${esc(x.e.n)} ›</h3><p class="note">${esc(x.e.why)}</p></a>`).join('');
  o+=r.mu.map(x=>`<a class="card ans lnkc" href="#m-${x.m}"><div class="sub">Muscle</div><h3 style="margin-top:2px">${esc(MUS[x.m])} ›</h3><p class="note">${esc(MINFO[x.m].sci)}</p></a>`).join('');
  o+=r.ar.map(x=>`<a class="card ans lnkc" href="#learn-${x.a.id}"><div class="sub">${esc(x.a.cat)}</div><h3 style="margin-top:2px">${esc(x.a.t)} ›</h3><p class="note">${esc(snippet(x.a,W))}</p></a>`).join('');
  if(!o)o=`<div class="card ans"><h3>No saved answer yet</h3><p class="note">Try different words, browse the topics below, or ask Claude for a detailed answer.</p><button class="btn ghost" id="askc">Ask Claude</button></div>`;
  else o+=`<p class="note">Not what you needed? <button class="linkbtn" id="askc">Ask Claude</button></p>`;
  $('#res').innerHTML=o;
  $('#askc').onclick=async()=>{const t='I follow a 4-day strength plan (chest+triceps, back+biceps, legs, shoulders+abs) plus runs. '+q;try{await navigator.clipboard.writeText(t);toast('Question copied. Paste it into Claude.')}catch(e){}window.open('https://claude.ai/new','_blank')}};
 $('#askf').onsubmit=e=>{e.preventDefault();run($('#q').value);$('#q').blur()};
 app.querySelectorAll('[data-tq]').forEach(b=>b.onclick=()=>{$('#q').value=b.dataset.tq;run(b.dataset.tq)});
 if(lastQ)run(lastQ)};
const viewArticle=id=>{const a=LEARN.find(x=>x.id===id);if(!a){location.hash='learn';return}const i=LEARN.indexOf(a),nx=LEARN[i+1];
 app.innerHTML=`<a class="back" href="#learn">‹ Ask & learn</a><header class="hero"><div class="sub">${esc(a.cat)}</div><h1>${esc(a.t)}</h1><p class="sub">${esc(a.s)}</p></header>
 ${a.v&&VIS[a.v]?`<div class="card">${VIS[a.v]()}</div>`:''}<article class="card prose">${a.b}</article>
 ${a.r?`<div class="card"><h3 style="margin-top:0">Research</h3><ol class="refs">${a.r.map(k=>REFS[k]).filter(Boolean).map(r=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join('')}</ol></div>`:''}
 ${nx?`<a class="card lnkc" href="#learn-${nx.id}"><div class="sub">Next</div><b>${esc(nx.t)} ›</b></a>`:''}`};

const viewMe=()=>{const p=db.pf,pt=proteinTarget();
 app.innerHTML=`<header class="hero"><div class="sub">Profile, plan, backup</div><h1>${p.name?esc(p.name):'Me'}</h1></header>
 <div class="card"><h2>Your profile</h2><div class="grid2"><div class="fld"><label for="pn">Name</label><input id="pn" value="${esc(p.name||'')}"></div><div class="fld"><label for="pw">Body weight (kg)</label><input id="pw" type="number" inputmode="decimal" step="0.1" value="${esc(p.bw||'')}"></div>
 <div class="fld"><label for="pg">Goal</label><select id="pg">${['Strong and athletic','Build muscle','Lose fat'].map(g=>`<option ${p.goal===g?'selected':''}>${g}</option>`).join('')}</select></div><div class="fld"><label for="pl">Experience</label><select id="pl">${['Beginner (under 1 year)','Intermediate (1–3 years)','Advanced (3+ years)'].map(g=>`<option ${p.lvl===g?'selected':''}>${g}</option>`).join('')}</select></div></div>
 <button class="btn" id="psave">Save profile</button></div>
 <div class="card"><h2>Your daily targets</h2>${pt?`<div class="grid3"><div class="stat"><b>${pt} g</b><span>protein</span></div><div class="stat"><b>${Math.round(bw()*0.04*10)/10} L</b><span>water (+ more in heat)</span></div><div class="stat"><b>7–9 h</b><span>sleep</span></div></div><p class="note">${p.goal==='Lose fat'?'Eat about 300–500 calories under maintenance and keep protein high.':p.goal==='Build muscle'?'Eat about 200–300 calories over maintenance.':'Eat around maintenance, or slightly under if you want to lean out.'} <a href="#learn-calories">Learn why</a></p>`:'<p class="note">Add your body weight to see your targets.</p>'}</div>
 ${ORDER.map(d=>{const pl=PLAN[d];return `<div class="card"><h2>${DL[d]} · ${esc(pl.name)}</h2>${pl.run?`<p class="note">${esc(pl.run)}</p>`:`<table><tbody>${pl.ex.map(c=>`<tr><td><a href="#ex-${c[0]}" class="lnk">${esc(EX[c[0]].n)} ›</a></td><td style="text-align:right;white-space:nowrap" class="note">${c[1]} × ${esc(target(c))}</td></tr>`).join('')}</tbody></table>`}</div>`}).join('')}
 <div class="card"><h2>Backup</h2><p class="note">Your data is saved on this device only. Download a backup now and then.</p><div class="row"><button class="btn" id="exp">Download backup</button><label class="btn ghost" for="imp">Restore backup</label><input id="imp" type="file" accept="application/json" hidden></div></div>
 <div class="card"><h2>Install on your phone</h2><p class="note">iPhone: Safari → Share → Add to Home Screen. Android: Chrome → menu → Install app. Works offline.</p></div>
 <div class="card"><h2>Reset</h2><button class="btn ghost" id="rst">Delete all data</button></div>
 <p class="note" style="text-align:center">General fitness information, not medical advice. See a doctor or physio about pain or health conditions.</p>`;
 $('#psave').onclick=()=>{db.pf={name:$('#pn').value.trim(),bw:+$('#pw').value||'',goal:$('#pg').value,lvl:$('#pl').value};save();toast('Profile saved');viewMe()};
 $('#exp').onclick=()=>{const b=new Blob([JSON.stringify(db,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='strength-log-'+today+'.json';document.body.appendChild(a);a.click();a.remove()};
 $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!d||typeof d.s!=='object')throw 0;db=d;norm();save();toast('Backup restored');render()}catch(err){toast('That file is not a Strength Log backup')}})};
 $('#rst').onclick=e=>{const b=e.target;if(b.dataset.c){db={};norm();save();toast('All data deleted');render()}else{b.dataset.c=1;b.textContent='Tap again to confirm'}}};

const render=()=>{const h=location.hash.slice(1)||'today';
 const tab=h.startsWith('ex-')?'today':h.startsWith('m-')?'body':h.startsWith('learn')?'learn':h;
 document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));
 if(h.startsWith('ex-'))return viewEx(h.slice(3));
 if(h.startsWith('m-')&&MUS[h.slice(2)]){viewBody(h.slice(2));const p=$('#mpanel');if(p)setTimeout(()=>p.scrollIntoView({behavior:'smooth',block:'start'}),50);return}
 if(h.startsWith('learn-'))return viewArticle(h.slice(6));
 ({today:viewToday,week:viewWeek,body:()=>viewBody(),learn:viewLearn,me:viewMe}[h]||viewToday)()};
addEventListener('hashchange',()=>{scrollTo(0,0);render()});
render();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
