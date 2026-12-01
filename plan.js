(()=>{
// Extra home and bodyweight exercises, equipment tags, and the personal plan generator.
X('goblet-squat','Goblet squat',{p:'quads,glutes',s:'adductors,abs',t:'kg',why:'A squat you can do with one dumbbell. Builds strong legs and teaches perfect squat depth.',
how:['Hold one dumbbell upright against your chest with both hands.','Feet shoulder width, toes slightly out.','Sit down between your heels, elbows inside the knees, chest up.','Go as deep as you can with a flat back.','Drive up through the whole foot to standing.'],
cues:['Chest up, dumbbell close','Knees follow the toes','Heels stay down'],bad:['Rounding the back at the bottom','Knees caving in','Rising onto the toes'],breath:'Breathe in and brace at the top, hold as you sit down, breathe out as you stand.',
start:'A 10–16 kg dumbbell. Add weight when 15 clean reps feel easy.'});
X('bw-squat','Bodyweight squat',{p:'quads,glutes',s:'adductors',t:'bw',why:'Builds leg strength and mobility anywhere, with no equipment.',
how:['Stand with feet shoulder width, arms forward for balance.','Sit back and down as if onto a low chair.','Go until thighs are at least level with the floor.','Push through the whole foot to stand tall.'],
cues:['Chest up','Knees track over toes','Full depth every rep'],bad:['Half reps','Heels lifting','Knees caving in'],breath:'In on the way down, out on the way up.',
start:'3 sets of 15. Slow the lowering to 3 seconds to make it harder.'});
X('db-row','One-arm dumbbell row',{p:'midback,lats',s:'biceps,reardelt',t:'kg',why:'Builds a thick, strong back and fixes left-right differences.',
how:['Put one hand and knee on a bench, or brace a hand on your knee.','Back flat, dumbbell hanging under the shoulder.','Row the elbow back towards the hip.','Squeeze the shoulder blade, then lower to a full stretch.'],
cues:['Flat back','Lead with the elbow','Do not twist the body'],bad:['Jerking the weight','Rounding the back','Shrugging up'],breath:'Out as you row, in as you lower.',
start:'12–20 kg. Do all reps on one side, then switch.'});
X('db-ohp','Dumbbell shoulder press',{p:'frontdelt',s:'sidedelt,triceps',t:'kg',why:'Builds strong, round shoulders and is easier on the joints than the barbell.',
how:['Stand or sit tall with a dumbbell at each shoulder, palms forward.','Brace your abs and squeeze your glutes.','Press straight up until the arms are straight.','Lower slowly back to the shoulders.'],
cues:['Ribs down, no big back arch','Wrists over elbows','Full range'],bad:['Leaning far back','Bouncing at the bottom','Half reps'],breath:'Breathe in at the bottom, out as you press.',
start:'8–14 kg each hand.'});
X('glute-bridge','Glute bridge',{p:'glutes',s:'hamstrings,lowerback',t:'bw',why:'Wakes up and strengthens the glutes, which protects the lower back and knees.',
how:['Lie on your back, knees bent, feet flat and hip width.','Press through the heels and lift the hips.','Squeeze the glutes hard at the top: body in a straight line from knees to shoulders.','Lower slowly.'],
cues:['Push through the heels','Squeeze 1 second at the top','Ribs down'],bad:['Arching the lower back','Pushing through the toes','Rushing'],breath:'Out as you lift, in as you lower.',
start:'3 sets of 12–15. Hold a dumbbell on the hips to progress.'});
X('db-rdl','Dumbbell Romanian deadlift',{p:'hamstrings,glutes',s:'lowerback,forearms',t:'kg',why:'Strengthens hamstrings and glutes for running, jumping and a healthy back.',
how:['Stand with a dumbbell in each hand in front of your thighs.','Soft knees. Push the hips back, sliding the dumbbells down the legs.','Keep the back flat; stop when you feel a strong hamstring stretch.','Squeeze the glutes to stand tall.'],
cues:['Hips back, not down','Dumbbells close to the legs','Flat back'],bad:['Rounding the back','Squatting the weight','Locking the knees'],breath:'In on the way down, out as you stand.',
start:'2 × 10–16 kg.'});
X('pike-pushup','Pike push-up',{p:'frontdelt',s:'triceps,sidedelt',t:'bw',why:'A bodyweight shoulder press that builds pressing strength without equipment.',
how:['Start in a push-up, then walk the feet in and lift the hips high (upside-down V).','Bend the elbows and lower the top of the head towards the floor.','Press back up until the arms are straight.'],
cues:['Hips stay high','Elbows angle back, not straight out','Control the bottom'],bad:['Dropping into a normal push-up','Head crashing down','Flaring elbows'],breath:'In on the way down, out as you press.',
start:'3 sets of 6–10. Raise the feet on a step to make it harder.'});
X('mountain-climber','Mountain climbers',{p:'abs',s:'quads,frontdelt,obliques',t:'sec',why:'A fast conditioning move that burns calories and builds core endurance.',
how:['Start in a high plank, hands under shoulders.','Drive one knee towards the chest, then switch legs quickly.','Keep the hips low and the back flat.'],
cues:['Hips level','Shoulders over hands','Quick feet'],bad:['Hips bouncing up','Sagging lower back','Holding the breath'],breath:'Breathe steadily, short and rhythmic.',
start:'3 rounds of 30 seconds.'});
X('superman','Superman',{p:'lowerback',s:'glutes,midback,reardelt',t:'bw',why:'Strengthens the whole back chain for better posture, with no equipment.',
how:['Lie face down, arms straight overhead.','Squeeze the glutes and lift arms, chest and legs a few centimetres.','Hold 2 seconds, then lower slowly.'],
cues:['Look at the floor, neck long','Squeeze the glutes','Small, controlled lift'],bad:['Cranking the neck up','Swinging','Lifting too high'],breath:'Breathe out as you lift.',
start:'3 sets of 10–12 with a 2-second hold.'});

// equipment: g = full gym, d = dumbbells (home), b = bodyweight anywhere
const EQ={bench:'g','incline-db':'d',dips:'g','pec-deck':'g',pushups:'b','cg-bench':'g',skullcrusher:'g','cable-oh-ext':'g',pushdown:'g',diamond:'b',
 deadlift:'g',chinup:'g',latpulldown:'g','bb-row':'g','cable-row':'g','incline-curl':'d','conc-curl':'d','hammer-curl':'d','21s':'g','crush-grip':'g',
 squat:'g',rdl:'g',lunges:'b','leg-ext':'g','calf-raise':'b',ohp:'g','db-lateral':'d','cable-lateral':'g','rear-delt':'g',shrugs:'d',
 'knee-raise':'g','cable-crunch':'g','ab-wheel':'g','side-plank':'b',plank:'b',
 'goblet-squat':'d','bw-squat':'b','db-row':'d','db-ohp':'d','glute-bridge':'b','db-rdl':'d','pike-pushup':'b','mountain-climber':'b',superman:'b'};
// movement roles, best first
const ROLE={hpush:['bench','incline-db','dips','pushups'],vpush:['ohp','db-ohp','pike-pushup'],hpull:['bb-row','db-row','cable-row','superman'],vpull:['chinup','latpulldown','db-row','superman'],
 squat:['squat','goblet-squat','bw-squat'],hinge:['deadlift','rdl','db-rdl','glute-bridge'],lunge:['lunges'],quad:['leg-ext','goblet-squat','bw-squat'],calf:['calf-raise'],
 chest:['pec-deck','incline-db','pushups'],side:['db-lateral','cable-lateral'],rear:['rear-delt','db-row','superman'],traps:['shrugs'],
 bi:['incline-curl','hammer-curl','conc-curl','21s'],tri:['cg-bench','skullcrusher','pushdown','cable-oh-ext','diamond'],core:['plank','knee-raise','cable-crunch','ab-wheel','side-plank','mountain-climber']};
const COMP=new Set(['hpush','vpush','hpull','vpull','squat','hinge','lunge']);
const T={full1:['Full body A',['squat','hpush','hpull','vpush','core','calf']],full2:['Full body B',['hinge','vpull','hpush','lunge','side','core']],full3:['Full body C',['squat','vpush','hpull','chest','bi','tri']],
 upper:['Upper body',['hpush','hpull','vpush','vpull','side','bi','tri']],lower:['Lower body',['squat','hinge','lunge','quad','calf','core']],
 push:['Push: chest, shoulders, triceps',['hpush','vpush','chest','side','tri','tri']],pull:['Pull: back and biceps',['vpull','hpull','hinge','rear','bi','bi','traps']],legs:['Legs and core',['squat','hinge','lunge','quad','calf','core']]};
const DAYS={2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,5,6],6:[1,2,3,4,5,6]};
const ok=(id,eq)=>{const e=EQ[id]||'g';return eq==='gym'||(eq==='home'&&e!=='g')||(eq==='none'&&e==='b')};
window.PLAN_EQ=EQ;
window.makePlan=(pf={})=>{const n=Math.max(2,Math.min(6,+pf.days||3)),eq=pf.eq||'gym',lv=pf.lvl||'beg',mins=+pf.mins||45;
 const goals=pf.goals&&pf.goals.length?pf.goals:['muscle'],has=g=>goals.includes(g);
 const main=has('strength')?'strength':has('muscle')?'muscle':has('athletic')?'athletic':has('fat')?'fat':'endurance';
 const tpl=eq==='none'?Array.from({length:n},(_,i)=>['full1','full2','full3'][i%3]):n===2?['full1','full2']:n===3?(lv==='beg'?['full1','full2','full3']:['push','pull','legs']):n===4?['upper','lower','upper','lower']:n===5?['push','pull','legs','upper','lower']:['push','pull','legs','push','pull','legs'];
 const maxEx=Math.min(lv==='beg'?5:lv==='adv'?7:6,mins<=30?4:mins<=45?5:mins<=60?6:7);
 const used={},plan={};
 const scheme=(id,role,first)=>{const e=EX[id];
  if(e.t==='sec')return [id,main==='endurance'||main==='fat'?3:2,id==='mountain-climber'?30:45,id==='mountain-climber'?30:45];
  if(e.t==='bw'&&['pushups','dips','diamond','chinup','pike-pushup'].includes(id))return [id,3,0,0];
  const c=COMP.has(role),hv=first&&e.t==='kg'&&EQ[id]==='g';
  let s,lo,hi,h=0;
  if(main==='strength'){if(first){s=4;lo=4;hi=6;h=hv}else if(c){s=3;lo=6;hi=8;h=hv&&lv!=='beg'}else{s=3;lo=8;hi=12}}
  else if(main==='muscle'){if(first){s=4;lo=6;hi=10;h=hv}else if(c){s=3;lo=8;hi=12}else{s=3;lo=10;hi=15}}
  else if(main==='athletic'){if(first){s=4;lo=5;hi=8;h=hv}else if(c){s=3;lo=6;hi=10}else{s=3;lo=10;hi=12}}
  else if(main==='fat'){s=3;lo=c?8:12;hi=c?12:15;h=first&&hv&&has('strength')}
  else{s=c?3:2;lo=12;hi=c?15:20}
  if(e.t==='bw'){lo=Math.max(lo,10);hi=Math.max(hi,15)}
  if(lv==='beg'&&!first)s=Math.max(2,s-1);if(lv==='adv'&&first)s++;
  return h?[id,s,lo,hi,1]:[id,s,lo,hi]};
 DAYS[n].forEach((d,i)=>{const [name,slots]=T[tpl[i]],ex=[],ids=new Set();
  for(const role of slots){if(ex.length>=maxEx)break;const rank={g:0,d:1,b:2},C=ROLE[role].filter(id=>ok(id,eq)&&!ids.has(id)&&EX[id]).map((id,i)=>[id,(eq==='gym'?rank[EQ[id]]:eq==='home'?(EQ[id]==='d'?0:1):0)*10+i]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);if(!C.length)continue;
   const k=(used[role]=(used[role]||0));const id=C[k%Math.min(2,C.length)];used[role]++;ids.add(id);ex.push(scheme(id,role,ex.length===0))}
  if((has('fat')||has('endurance'))&&ex.length<maxEx+1&&!ids.has('mountain-climber'))ex.push(scheme('mountain-climber','core',false));
  plan[d]={name,ex}});
 const free=[0,1,2,3,4,5,6].filter(d=>!plan[d]),cardio=has('fat')||has('endurance')||has('athletic')?2:1;
 const runs=lv==='beg'?['Brisk walk or easy cycle: 25–30 minutes at a pace where you can still talk.','Brisk walk: 30 minutes, with a few short hills or stairs.']:['Easy run: 25–35 minutes at a chatty pace.','Intervals: 1 minute fast, 1 minute easy, 8–10 rounds.'];
 const order=free.slice().sort((a,b)=>((a+6)%7)-((b+6)%7));let c=0;
 order.forEach(d=>{if(c<cardio&&!(n>=5&&d===0)){plan[d]={name:c===0?(lv==='beg'?'Cardio walk':'Easy cardio'):(lv==='beg'?'Active walk':'Interval cardio'),run:runs[c],kind:'run'};c++}
  else plan[d]={name:'Rest and recover',run:'Rest, or an easy 20–30 minute walk. 10 minutes of stretching.',kind:'rest'}});
 return plan};
// Manish's original plan, kept exactly as it was
const M=window.PLAN;M[1].kind='run';M[3].kind='run';M[2].kind='rest';window.PLAN_MANISH=M;
})();
