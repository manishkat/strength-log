(()=>{
// Forge-style animated exercise figure: shaded graphite body, target muscles glow orange.
const G=230,L={t:62,ua:34,fa:32,th:44,sh:42,ft:16},DEG=180/Math.PI;
const D=a=>{const r=a*Math.PI/180;return[Math.cos(r),Math.sin(r)]};
const mv=(p,a,l)=>{const d=D(a);return[p[0]+d[0]*l,p[1]+d[1]*l]};
const STD={t:-90,ua:90,fa:90,th:90,sh:90,ft:0,ul:1,fl:1,shr:0,g:1,lg:0};
const S={
squat:{a:'foot',x:140,y:225,A:{t:-92,ua:140,fa:-70},B:{t:-50,th:8,sh:112,ua:182,fa:-28},pr:['bar'],l:['Sit down and back','Drive up through the floor']},
rdl:{a:'foot',x:150,y:225,A:{},B:{t:-15,th:52,sh:97,ua:100,fa:95},pr:['bar'],l:['Push the hips back','Squeeze glutes, stand tall']},
deadlift:{a:'foot',x:150,y:225,A:{},B:{t:-28,th:20,sh:108,ua:95,fa:92},pr:['bar'],l:['Lower with a flat back','Push the floor, stand tall']},
lunges:{a:'foot',x:175,y:225,A:{th:82,sh:96,th2:108,sh2:100},B:{th:8,th2:100,sh2:172},pr:['db'],l:['Step and drop the back knee','Drive up']},
'leg-ext':{a:'hip',x:120,y:150,A:{t:-100,th:0,ua:95,fa:40},B:{sh:5},pr:['seat','pad'],l:['Straighten the legs','Lower slowly']},
'calf-raise':{a:'toe',x:165,y:226,A:{ua:140,fa:-70},B:{ft:35},pr:['step','bar'],l:['Rise onto your toes','Lower the heels slowly']},
bench:{a:'hip',x:105,y:168,fb:-1,A:{t:0,th:155,sh:80,ua:-90,fa:-90},B:{ua:165,fa:-80},pr:['bench','bar'],l:['Lower to the chest','Press up']},
'cg-bench':{a:'hip',x:105,y:168,fb:-1,A:{t:0,th:155,sh:80,ua:-90,fa:-90},B:{ua:170,fa:-82},pr:['bench','bar'],l:['Lower, elbows tucked','Press up']},
skullcrusher:{a:'hip',x:105,y:168,fb:-1,A:{t:0,th:155,sh:80,ua:-80,fa:-85},B:{fa:15},pr:['bench','bar'],l:['Bend elbows towards the forehead','Straighten the arms']},
'incline-db':{a:'hip',x:115,y:180,fb:-1,A:{t:-35,th:175,sh:95,ua:-90,fa:-90},B:{ua:115,fa:-75},pr:['incline','db'],l:['Lower to the upper chest','Press up and in']},
dips:{a:'hand',x:160,y:110,A:{t:-82,th:100,sh:150},B:{t:-62,ua:170,fa:80,th:115,sh:160},pr:['dip'],l:['Lower until upper arms are level','Press back up']},
'pec-deck':{f:1,sit:1,x:150,y:150,A:{ua:0,fa:-90},B:{ul:.15},pr:['seatF'],l:['Squeeze the arms together','Open slowly']},
pushups:{a:'hand',x:200,y:224,A:{t:-25,th:155,sh:155,ft:100},B:{t:-8,th:172,sh:172,ua:200,fa:60},pr:['mat'],l:['Lower the chest','Push the floor away']},
diamond:{a:'hand',x:200,y:224,A:{t:-25,th:155,sh:155,ft:100},B:{t:-8,th:172,sh:172,ua:205,fa:65},pr:['mat'],l:['Lower, elbows back','Push up']},
'cable-oh-ext':{a:'foot',x:150,y:225,A:{t:-35,th:75,sh:98,th2:100,sh2:95,ua:-35,fa:-150},B:{fa:-35},pr:[['cable',40,30]],l:['Extend the arms forward','Bend back slowly']},
pushdown:{a:'foot',x:140,y:225,A:{t:-82,ua:95,fa:-35},B:{fa:88},pr:[['cable',250,10]],l:['Push down and lock out','Let it rise to the chest']},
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
'rear-delt':{f:1,back:1,sit:1,x:150,y:150,A:{ua:0,fa:0,ul:.15,fl:.15},B:{ul:1,fl:1},pr:['seatF'],l:['Pull the arms out wide','Return slowly']},
shrugs:{f:1,x:150,y:142,A:{ua:92,fa:91},B:{shr:-9},pr:['db'],l:['Shrug straight up','Lower slowly']},
'knee-raise':{a:'hand',x:160,y:12,A:{ua:-90,fa:-90,th:92},B:{th:-8,sh:85},pr:['pull'],l:['Knees up to the chest','Lower with control']},
'cable-crunch':{a:'hip',x:140,y:180,A:{t:-80,th:90,sh:180,ua:20,fa:-100},B:{t:-15,ua:60,fa:-60},pr:['mat',['cable',262,0]],l:['Crunch down, ribs to hips','Rise slowly']},
'ab-wheel':{a:'knee',x:105,y:224,A:{th:100,sh:180,t:-35,ua:85,fa:85},B:{th:160,t:-5,ua:15,fa:15},pr:['mat','wheel'],l:['Roll out, keep braced','Pull back with the abs']},
plank:{a:'hand',x:195,y:226,A:{fa:0,ua:90,t:-14,th:166,sh:166,ft:100},B:{t:-10,th:170,sh:170},pr:['mat'],l:['Hold and brace','Keep breathing']},
'side-plank':{a:'hand',x:195,y:226,A:{fa:0,ua:90,t:-20,th:160,sh:160,ft:100},B:{t:-13,th:167,sh:167},pr:['mat'],l:['Hips up, hold','Keep breathing']},
'goblet-squat':{a:'foot',x:140,y:225,A:{t:-92,ua:115,fa:-115},B:{t:-55,th:8,sh:112,ua:140,fa:-95},pr:['db'],l:['Sit down between the heels','Drive up tall']},
'bw-squat':{a:'foot',x:140,y:225,A:{t:-92,ua:5,fa:0},B:{t:-55,th:8,sh:112,ua:-5,fa:-5},l:['Sit down and back','Stand up tall']},
'db-row':{a:'foot',x:150,y:225,A:{t:-22,th:62,sh:100},B:{ua:205,fa:95},pr:['db'],l:['Row the elbow back','Lower to a stretch']},
'db-ohp':{a:'foot',x:150,y:225,A:{ua:60,fa:-92},B:{ua:-82,fa:-87},pr:['db'],l:['Press overhead','Lower to the shoulders']},
'glute-bridge':{a:'foot',x:200,y:226,A:{t:178,th:-39,sh:61,ua:0,fa:0},B:{t:155,th:-11},pr:['mat'],l:['Drive the hips up, squeeze','Lower slowly']},
'db-rdl':{a:'foot',x:150,y:225,A:{},B:{t:-15,th:52,sh:97,ua:100,fa:95},pr:['db'],l:['Hips back, flat back','Squeeze glutes, stand tall']},
'pike-pushup':{a:'foot',x:98,y:225,A:{t:14,th:112,sh:112,ua:81,fa:81,ft:60},B:{t:40,ua:105,fa:13},pr:['mat'],l:['Lower the head to the floor','Press back up']},
'mountain-climber':{a:'hand',x:200,y:224,run:1,fast:1,A:{t:-22,th:160,sh:160,th2:95,sh2:150,ft:100},B:{th:95,sh:150,th2:160,sh2:160},pr:['mat'],l:['Drive the knees fast','Drive the knees fast']},
superman:{a:'hip',x:150,y:216,fb:-1,A:{t:180,ua:180,fa:180,th:0,sh:0,ft:90},B:{t:170,ua:168,fa:166,th:-7,sh:-7},pr:['mat'],l:['Lift arms, chest and legs','Lower slowly']},
'cable-fly-lh':{f:1,x:150,y:142,A:{ua:55,fa:60},B:{ua:-25,fa:-35,ul:.55,fl:.6},pr:[['cable',70,226]],l:['Sweep up and together','Lower slowly']},
'scap-pushup':{a:'hand',x:200,y:224,A:{t:-25,th:155,sh:155,ft:100},B:{t:-21,ua:84,fa:90},pr:['mat'],l:['Let the chest sink','Push the floor away']},
'sl-balance':{a:'foot',x:150,y:225,A:{ua:80,fa:70,th2:45,sh2:120},B:{t:-92,ua:82,th2:40},l:['Stand on one foot','Hips level, hold']},
'short-foot':{a:'foot',x:150,y:225,A:{},B:{ft:-6},l:['Lift the arch, toes long','Relax']},
'toe-scrunch':{a:'hip',x:120,y:160,A:{t:-95,th:0,ua:95,fa:40},B:{ft:14},pr:['seat'],l:['Scrunch the towel with the toes','Spread it out']},
clamshell:{f:1,sit:1,x:150,y:150,A:{ua:80,fa:40,lg:0},B:{lg:14},l:['Open the top knee','Close slowly']},
copenhagen:{a:'hand',x:195,y:226,A:{fa:0,ua:90,t:-20,th:160,sh:160,ft:100},B:{t:-14,th:166,sh:166},pr:['mat'],l:['Hips up, top knee on the bench','Hold and breathe']},
'chin-tuck':{a:'foot',x:150,y:225,A:{t:-90},B:{t:-93},l:['Glide the chin straight back','Relax']},
'neck-iso':{a:'foot',x:150,y:225,A:{ua:-30,fa:-140},B:{ua:-33,fa:-143},l:['Push the head into the hand','Hold, nothing moves']},
'dead-bug':{a:'hip',x:140,y:205,A:{t:0,ua:-90,fa:-90,th:-90,sh:180,th2:-90,sh2:180},B:{ua:-15,fa:-15,th2:178,sh2:178},pr:['mat'],l:['Lower opposite arm and leg','Back flat, return']},
'bird-dog':{a:'hip',x:120,y:181,A:{t:-20,ua:90,fa:90,th:90,sh:180,th2:90,sh2:180},B:{ua:-5,fa:-5,th2:178,sh2:178},pr:['mat'],l:['Reach arm forward, leg back','Back flat, hold']},
'knee-lift':{a:'foot',x:150,y:225,A:{th2:20,sh2:95},B:{th2:-5,sh2:90},l:['Lift the knee above the hip','Hold, stand tall']},
'belly-breath':{a:'hip',x:180,y:212,A:{t:0,ua:180,fa:180,th:-150,sh:135,th2:-150,sh2:135},B:{t:-4},pr:['mat'],l:['Breathe into the belly','Slow breath out']},
'band-er':{f:1,one:1,x:150,y:142,A:{ua:92,fa:168},B:{ua:92,fa:12},pr:[['cable',72,170]],l:['Rotate the forearm out','Return slowly']},
'band-ir':{f:1,one:1,x:150,y:142,A:{ua:92,fa:12},B:{ua:92,fa:168},pr:[['cable',228,170]],l:['Rotate the forearm in','Return slowly']},
'wall-slide':{a:'foot',x:150,y:225,A:{ua:-20,fa:-100},B:{ua:-80,fa:-95},l:['Slide the arms up the wall','Pull the shoulder blades down']},
'w-raise':{a:'foot',x:150,y:225,A:{t:-38,th:80,sh:100,ua:95,fa:95},B:{ua:165,fa:100},l:['Squeeze the arms into a W','Lower slowly']},
'wrist-curl':{a:'hip',x:120,y:160,A:{t:-95,th:0,ua:60,fa:-5},B:{fa:-25},pr:['seat'],l:['Curl the wrist up','Lower slowly']},
'finger-ext':{a:'foot',x:150,y:225,A:{ua:90,fa:-5},B:{fa:-12},l:['Open the fingers wide','Close slowly']},
'dead-hang':{a:'hand',x:160,y:30,A:{ua:-90,fa:-90,t:-92,th:92,sh:92},B:{t:-90},pr:['pull'],l:['Hang with straight arms','Breathe and hold']},
'cable-ir':{f:1,one:1,x:150,y:142,A:{ua:92,fa:12},B:{ua:92,fa:168},pr:[['cable',228,170]],l:['Rotate the forearm in across your belly','Return slowly']},
'cable-er':{f:1,one:1,x:150,y:142,A:{ua:92,fa:168},B:{ua:92,fa:12},pr:[['cable',72,170]],l:['Rotate the forearm out','Return slowly']},
'cs-row':{a:'foot',x:150,y:225,A:{t:-32,th:68,sh:100},B:{ua:205,fa:95},pr:['db'],l:['Row the elbows back','Lower to a stretch']},
'sa-cable-row':{a:'hip',x:95,y:212,A:{t:-62,th:-8,sh:5,ua:0,fa:0},B:{t:-92,ua:175,fa:5},pr:[['cable',292,196]],l:['Elbow back past the ribs','Reach forward slowly']},
'straight-arm':{a:'foot',x:140,y:225,A:{t:-72,th:100,sh:95,ua:-25,fa:-25},B:{ua:92,fa:92},pr:[['cable',262,12]],l:['Sweep the bar to the thighs','Let it rise slowly']},
'ez-curl':{a:'foot',x:150,y:225,A:{ua:92},B:{fa:-65},pr:['bar'],l:['Curl up','Lower slowly']},
'y-raise':{a:'foot',x:150,y:225,A:{t:-38,th:80,sh:100,ua:95,fa:95},B:{ua:-30,fa:-30},l:['Raise the arms into a Y','Lower slowly']},
'reverse-curl':{a:'foot',x:150,y:225,A:{ua:92},B:{fa:-60},pr:['bar'],l:['Curl up, palms down','Lower slowly']},
'back-ext':{a:'hip',x:150,y:150,A:{t:75,th:165,sh:165,ua:100,fa:20},B:{t:-5,ua:60,fa:-60},l:['Rise to a straight line','Lower with a flat back']},
'leg-press':{a:'hip',x:105,y:185,A:{t:-140,th:-62,sh:75,ua:110,fa:20},B:{th:-38,sh:-38},pr:['seat'],l:['Lower to 90°','Press the platform away']},
'leg-curl':{a:'hip',x:125,y:170,fb:-1,A:{t:180,ua:170,fa:150,th:0,sh:0,ft:90},B:{sh:-110},pr:['bench'],l:['Curl the heels up','Lower slowly']},
bulgarian:{a:'foot',x:185,y:225,A:{th:82,sh:96,th2:120,sh2:20,ft:0},B:{th:5,sh:110,th2:95,sh2:5},pr:['db'],l:['Drop the back knee','Drive up through the front heel']},
'seated-calf':{a:'toe',x:175,y:226,A:{t:-90,th:0,sh:90,ua:60,fa:0},B:{ft:35},pr:['seat','step'],l:['Rise up high','Lower to a deep stretch']},
'hip-abd':{f:1,sit:1,x:150,y:150,A:{ua:80,fa:40,lg:0},B:{lg:16},pr:['seatF'],l:['Push the knees out','Return slowly']},
'hip-add':{f:1,sit:1,x:150,y:150,A:{ua:80,fa:40,lg:16},B:{lg:0},pr:['seatF'],l:['Squeeze the knees together','Open slowly']},
'tib-raise':{a:'foot',x:160,y:225,A:{t:-96,th:96,sh:90},B:{ft:-35},l:['Lift the toes up','Lower slowly']},
'seated-db-press':{a:'hip',x:140,y:172,A:{t:-92,th:0,sh:90,ua:60,fa:-92},B:{ua:-82,fa:-87},pr:['seat','db'],l:['Press overhead','Lower to ear level']},
'face-pull':{a:'foot',x:140,y:225,A:{ua:-12,fa:-12},B:{ua:-168,fa:-75},pr:[['cable',262,92]],l:['Pull to the face, elbows high','Return slowly']},
'hanging-leg-raise':{a:'hand',x:160,y:12,A:{ua:-90,fa:-90,th:92,sh:92},B:{th:-6,sh:-6},pr:['pull'],l:['Raise straight legs','Lower with control']},
pallof:{a:'foot',x:150,y:225,A:{ua:82,fa:-82},B:{ua:2,fa:2},pr:[['cable',40,150]],l:['Press out and hold','Bring it back']},

run:{a:'hip',x:150,y:146,run:1,A:{t:-80,th:50,sh:110,th2:122,sh2:165,ua:130,fa:50,ua2:60,fa2:-30},B:{th:122,sh:165,th2:50,sh2:110,ua:60,fa:-30,ua2:130,fa2:50},l:['Running','Running']},
walk:{a:'hip',x:150,y:140,run:1,slow:1,A:{t:-88,th:70,sh:95,th2:110,sh2:105,ua:105,fa:85,ua2:75,fa2:60},B:{th:110,sh:105,th2:70,sh2:95,ua:75,fa:60,ua2:105,fa2:85},l:['Walking','Walking']},
rest:{f:1,x:150,y:142,A:{ua:84,fa:86},B:{ua:80,fa:82,shr:-2},l:['Breathe and recover','Breathe and recover']}
};
const hiOf=id=>{const e=(window.EX||{})[id],h={};if(!e)return h;e.s.forEach(m=>h[m]='s');e.p.forEach(m=>h[m]='p');return h};
const pose=(s,k)=>{const o={...STD,...s.A};if(k)Object.assign(o,s.B);o.ua2=o.ua2??o.ua;o.fa2=o.fa2??o.fa;o.th2=o.th2??o.th;o.sh2=o.sh2??o.sh;return o};
const mix=(a,b,u)=>{const o={};for(const k in a)o[k]=a[k]+(b[k]-a[k])*u;return o};
const solve=(s,q)=>{let hip,sho,elb,hand,knee,ank;const A=[s.x,s.y];
 if(s.a==='hand'){hand=A;elb=mv(hand,q.fa+180,L.fa);sho=mv(elb,q.ua+180,L.ua);hip=mv(sho,q.t+180,L.t)}
 else{if(s.a==='toe'){ank=mv(A,q.ft+180,L.ft);knee=mv(ank,q.sh+180,L.sh);hip=mv(knee,q.th+180,L.th)}
  else if(s.a==='foot'){ank=A;knee=mv(ank,q.sh+180,L.sh);hip=mv(knee,q.th+180,L.th)}
  else if(s.a==='knee'){knee=A;hip=mv(knee,q.th+180,L.th)}else hip=A;
  sho=mv(hip,q.t,L.t);elb=mv(sho,q.ua,L.ua);hand=mv(elb,q.fa,L.fa)}
 knee=knee||mv(hip,q.th,L.th);ank=ank||mv(knee,q.sh,L.sh);
 const toe=mv(ank,q.ft,L.ft),head=mv(sho,q.t,19),elb2=mv(sho,q.ua2,L.ua),hand2=mv(elb2,q.fa2,L.fa),knee2=mv(hip,q.th2,L.th),ank2=mv(knee2,q.sh2,L.sh),toe2=mv(ank2,q.ft,L.ft);
 return{hip,sho,elb,hand,knee,ank,toe,head,elb2,hand2,knee2,ank2,toe2}};
const f1=n=>Math.round(n*10)/10;
// ---- shared gradients and glow, injected once ----
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="agS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1e24"/><stop offset=".26" stop-color="#4d535e"/><stop offset=".48" stop-color="#666d7a"/><stop offset=".7" stop-color="#3d424c"/><stop offset="1" stop-color="#15171b"/></linearGradient>
<linearGradient id="agB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121418"/><stop offset=".5" stop-color="#2e323a"/><stop offset="1" stop-color="#0f1114"/></linearGradient>
<linearGradient id="agF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b1e24"/><stop offset=".22" stop-color="#454b56"/><stop offset=".5" stop-color="#626977"/><stop offset=".78" stop-color="#454b56"/><stop offset="1" stop-color="#1b1e24"/></linearGradient>
<linearGradient id="agK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08090b"/><stop offset=".5" stop-color="#22252b"/><stop offset="1" stop-color="#070809"/></linearGradient>
<radialGradient id="agM" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".65" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
<radialGradient id="agH" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#fff4c9"/><stop offset=".3" stop-color="#ffc25a"/><stop offset=".65" stop-color="#ff6a1f"/><stop offset="1" stop-color="#d63a17"/></radialGradient>
<radialGradient id="agHd" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="#7a8290"/><stop offset=".55" stop-color="#3c414b"/><stop offset="1" stop-color="#14161a"/></radialGradient>
<radialGradient id="agBg" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="#3b414d"/><stop offset=".55" stop-color="#1e2128"/><stop offset="1" stop-color="#0d0e12"/></radialGradient>
<linearGradient id="agFl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2e36"/><stop offset="1" stop-color="#0c0d10"/></linearGradient>
<radialGradient id="agP" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4a505b"/><stop offset="1" stop-color="#121418"/></radialGradient>
<linearGradient id="agMe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ced6"/><stop offset=".5" stop-color="#7f8794"/><stop offset="1" stop-color="#3a3f48"/></linearGradient>
<filter id="agG" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs></svg>`;
let defsDone=false;const ensureDefs=()=>{if(defsDone||!document.body)return;defsDone=true;document.body.insertAdjacentHTML('afterbegin',DEFS)};
// ---- drawing helpers ----
const caps=(len,r1,r2,bw)=>`M0 ${f1(-r1)}C${f1(len*.33)} ${f1(-bw)} ${f1(len*.66)} ${f1(-bw*.9)} ${f1(len)} ${f1(-r2)}A${f1(r2)} ${f1(r2)} 0 0 1 ${f1(len)} ${f1(r2)}C${f1(len*.66)} ${f1(bw*.9)} ${f1(len*.33)} ${f1(bw)} 0 ${f1(r1)}A${f1(r1)} ${f1(r1)} 0 0 1 0 ${f1(-r1)}Z`;
const NODEF=new Set(['frontdelt','sidedelt','reardelt','adductors','obliques','glutes']);
// muscle overlay: [key, cx (fraction of length), cy, rx (fraction of length), ry]
const muscles=(list,len,R)=>{let s='';for(const [k,cx,cy,rx,ry] of list){const lv=R.hi[k];const X=f1(cx*len),Y=f1(cy),RX=f1(Math.max(2,rx*len)),RY=f1(ry);
 if(lv==='p')s+=`<ellipse cx="${X}" cy="${Y}" rx="${RX}" ry="${RY}" fill="url(#agH)" opacity="${R.far?.6:f1(R.pulse*100)/100}"${R.glow&&!R.far?' filter="url(#agG)"':''}/>`;
 else if(lv==='s')s+=`<ellipse cx="${X}" cy="${Y}" rx="${RX}" ry="${RY}" fill="#ffb347" opacity="${R.far?.3:.55}"/>`;
 else if(!R.far&&!NODEF.has(k))s+=`<ellipse cx="${X}" cy="${Y}" rx="${RX}" ry="${RY}" fill="url(#agM)" stroke="#0b0c0f" stroke-opacity=".35" stroke-width=".6"/>`}return s};
const seg=(a,b,w1,w2,bw,R,list,extra)=>{const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||.01,ang=Math.atan2(dy,dx)*DEG;
 return `<g transform="translate(${f1(a[0])} ${f1(a[1])}) rotate(${f1(ang)})"><path d="${caps(len,w1/2,w2/2,bw/2)}" fill="${R.far?'url(#agB)':'url(#agS)'}"/>${extra?extra(len):''}${list?muscles(list,len,R):''}</g>`};
// smooth closed path through points (Catmull-Rom)
const smooth=P=>{const n=P.length;let d=`M${f1(P[0][0])} ${f1(P[0][1])}`;for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
 d+=`C${f1(p1[0]+(p2[0]-p0[0])/6)} ${f1(p1[1]+(p2[1]-p0[1])/6)} ${f1(p2[0]-(p3[0]-p1[0])/6)} ${f1(p2[1]-(p3[1]-p1[1])/6)} ${f1(p2[0])} ${f1(p2[1])}`}return d+'Z'};
const plate=(p,r)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="url(#agP)" stroke="#a7afbd" stroke-width="${r>10?2.4:1.6}"/><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(r*.55)}" fill="none" stroke="#5b626e" stroke-width="1"/><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="2.6" fill="url(#agMe)"/>`;
const ln=(a,b,w,c,o)=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o?` opacity="${o}"`:''}/>`;
const PAD='#262a31',FRM='#4d5461',PADT='#3b414c';
const PROP={bar:j=>plate(j.hand,16),db:j=>plate(j.hand,8)};
const BACK={
 bench:j=>`<rect x="60" y="179" width="150" height="12" rx="5" fill="${PAD}"/><rect x="60" y="179" width="150" height="3" rx="1.5" fill="${PADT}"/><rect x="78" y="190" width="7" height="40" fill="${FRM}"/><rect x="188" y="190" width="7" height="40" fill="${FRM}"/>`,
 incline:(j,s,q)=>{const n=D(q.t+90),b=mv(j.hip,q.t,78);const o=[n[0]*15,n[1]*15];return ln([j.hip[0]+o[0],j.hip[1]+o[1]],[b[0]+o[0],b[1]+o[1]],11,PAD)+ln([j.hip[0]-40,j.hip[1]+15],[j.hip[0]+10,j.hip[1]+15],11,PAD)+ln([j.hip[0]-10,j.hip[1]+18],[j.hip[0]-10,G],7,FRM)},
 incline2:(j,s,q)=>{const n=D(q.t-90),b=mv(j.hip,q.t,78);const o=[n[0]*15,n[1]*15];return ln([j.hip[0]+o[0],j.hip[1]+o[1]],[b[0]+o[0],b[1]+o[1]],11,PAD)+ln([j.hip[0]-10,j.hip[1]+15],[j.hip[0]+40,j.hip[1]+15],11,PAD)+ln([j.hip[0]+10,j.hip[1]+18],[j.hip[0]+10,G],7,FRM)},
 seat:j=>ln([j.hip[0]-22,j.hip[1]+15],[j.hip[0]+26,j.hip[1]+15],11,PAD)+ln([j.hip[0],j.hip[1]+18],[j.hip[0],G],7,FRM),
 seatF:j=>`<rect x="${j.hip[0]-31}" y="${j.hip[1]-88}" width="62" height="102" rx="12" fill="${PAD}"/><rect x="${j.hip[0]-4}" y="${j.hip[1]+14}" width="8" height="${G-j.hip[1]-14}" fill="${FRM}"/>`,
 pad:j=>`<circle cx="${f1(j.ank[0])}" cy="${f1(j.ank[1])}" r="8" fill="${PAD}" stroke="${FRM}" stroke-width="2"/>`,
 step:j=>`<rect x="${f1(j.toe[0]-24)}" y="${G-6}" width="44" height="8" rx="2" fill="${PAD}"/>`,
 mat:()=>`<rect x="10" y="${G-3}" width="280" height="5" rx="2" fill="#ff5a1f" opacity=".55"/>`,
 pull:(j,s)=>ln([s.x-70,s.y],[s.x+70,s.y],6,'#b3bac6')+ln([s.x-70,s.y],[s.x-70,-20],5,FRM)+ln([s.x+70,s.y],[s.x+70,-20],5,FRM),
 dip:j=>ln([j.hand[0]-40,j.hand[1]+4],[j.hand[0]+30,j.hand[1]+4],7,'#9aa3b1')+ln([j.hand[0]-30,j.hand[1]+4],[j.hand[0]-30,G],6,FRM)+ln([j.hand[0]+22,j.hand[1]+4],[j.hand[0]+22,G],6,FRM),
 wheel:j=>`<circle cx="${f1(j.hand[0])}" cy="${G-10}" r="10" fill="url(#agP)" stroke="#a7afbd" stroke-width="3"/>`,
 grip:(j,s,q)=>{const h=j.hand;const o=4+6*q.g;return ln([h[0],h[1]],[h[0]+14,h[1]-o],4,'#a7afbd')+ln([h[0],h[1]],[h[0]+14,h[1]+o],4,'#a7afbd')}};
const cable=(x,y,h)=>`<circle cx="${x}" cy="${y}" r="6" fill="url(#agP)" stroke="#a7afbd" stroke-width="2"/>`+ln([x,y],h,1.6,'#d7dbe2')+ln([h[0]-9,h[1]],[h[0]+9,h[1]],4,'#a7afbd');
// ---- side view ----
const side=(s,q,R)=>{const j=solve(s,q),fb=s.fb||1,sF=-fb;let o='';
 (s.pr||[]).forEach(p=>{if(Array.isArray(p))o+=cable(p[1],p[2],j.hand);else if(BACK[p])o+=BACK[p](j,s,q)});
 const UA=[['frontdelt',.08,sF*4.2,.22,5.6],['sidedelt',.05,0,.2,6.2],['reardelt',.08,-sF*4.2,.22,5.6],['biceps',.52,sF*3,.3,4.4],['triceps',.46,-sF*3.4,.34,4.8]];
 const FA=[['forearms',.3,0,.32,5]];
 const TH=[['quads',.46,sF*4.2,.38,7.4],['hamstrings',.52,-sF*4.6,.36,5.8],['adductors',.36,-sF*.4,.26,4]];
 const SH=[['calves',.3,-sF*3.6,.27,5.6]];
 const shorts=len=>`<path d="${caps(len*.46,12.6,11,13)}" fill="url(#agK)"/>`;
 const delt=len=>`<ellipse cx="${f1(len*.06)}" cy="0" rx="${f1(len*.29)}" ry="9.6" fill="url(#agS)"/><ellipse cx="${f1(len*.06)}" cy="0" rx="${f1(len*.25)}" ry="8" fill="url(#agM)"/>`;
 const hand=(p,far)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="5.2" fill="${far?'#202329':'url(#agHd)'}"/>`;
 const FR={...R,far:true};
 // far limbs
 o+=seg(j.sho,j.elb2,15,11,16,FR,UA)+seg(j.elb2,j.hand2,11,7.5,12,FR,FA)+hand(j.hand2,1);
 o+=seg(j.hip,j.knee2,22,13,24,FR,TH,shorts)+seg(j.knee2,j.ank2,13.5,8,15,FR,SH)+seg(j.ank2,j.toe2,8,5,8,FR);
 // torso
 const T=Math.hypot(j.sho[0]-j.hip[0],j.sho[1]-j.hip[1]),ang=Math.atan2(j.sho[1]-j.hip[1],j.sho[0]-j.hip[0])*DEG;
 const P=[[-4,fb*12.5],[T*.3,fb*12],[T*.55,fb*14],[T*.8,fb*17.2],[T*.96,fb*13],[T+3,fb*7],[T+3,-fb*9],[T*.9,-fb*14.5],[T*.62,-fb*15],[T*.32,-fb*11],[-4,-fb*13.5]];
 const TM=[['chest',.8,fb*10.6,.17,5.8],['abs',.2,fb*9.4,.06,2.6],['abs',.32,fb*9.9,.06,2.6],['abs',.44,fb*10.6,.06,2.7],['abs',.56,fb*11.6,.06,2.7],['obliques',.4,fb*3,.16,5.5],['lats',.6,-fb*8.6,.23,5.4],['midback',.82,-fb*10,.12,4],['lowerback',.22,-fb*8.4,.15,3.6],['traps',.98,-fb*7,.11,4],['glutes',-.03,-fb*8,.17,8.6]];
 o+=`<g transform="translate(${f1(j.hip[0])} ${f1(j.hip[1])}) rotate(${f1(ang)})"><path d="${smooth(P)}" fill="url(#agS)"/><ellipse cx="1" cy="0" rx="13" ry="14.2" fill="url(#agK)"/>${muscles(TM,T,R)}</g>`;
 const band=`<g transform="translate(${f1(j.hip[0])} ${f1(j.hip[1])}) rotate(${f1(ang)})"><line x1="${f1(T*.12)}" y1="-11.5" x2="${f1(T*.12)}" y2="11.5" stroke="#ff7a2a" stroke-width="2" stroke-linecap="round"/></g>`;
 // neck and head
 o+=seg(j.sho,j.head,10,9,10,R,[['traps',.25,-fb*3.2,.4,3]]);
 const hy=fb>0?5.2:-10.6;
 o+=`<g transform="translate(${f1(j.head[0])} ${f1(j.head[1])}) rotate(${f1(ang)})"><ellipse cx="1" cy="${fb*1.2}" rx="12.4" ry="10.4" fill="url(#agHd)"/><rect x=".8" y="${hy}" width="3.2" height="5.4" rx="1.6" fill="#ffb070"${R.glow?' filter="url(#agG)"':''}/></g>`;
 // near leg
 o+=seg(j.hip,j.knee,22,13,24,R,TH,shorts)+seg(j.knee,j.ank,13.5,8,15,R,SH)+seg(j.ank,j.toe,8,5,8,R);
 o+=band;
 // near arm
 o+=seg(j.sho,j.elb,15,11,16,R,UA,delt)+seg(j.elb,j.hand,11,7.5,12,R,FA)+hand(j.hand);
 (s.pr||[]).forEach(p=>{if(!Array.isArray(p)&&PROP[p])o+=PROP[p](j,s,q)});
 return o};
// ---- front / back view ----
const front=(s,q,R)=>{const cx=s.x,hy=s.y,sy=hy-62+q.shr,bk=!!s.back,o=[];
 (s.pr||[]).forEach(p=>{if(!Array.isArray(p)&&BACK[p])o.push(BACK[p]({hip:[cx,hy]},s,q))});
 const hot=(k,d,extraAttr)=>{const lv=R.hi[k];if(lv==='p')return `<path d="${d}" fill="url(#agH)" opacity="${f1(R.pulse*100)/100}"${R.glow?' filter="url(#agG)"':''}/>`;if(lv==='s')return `<path d="${d}" fill="#ffb347" opacity=".55"/>`;return `<path d="${d}" fill="url(#agM)" stroke="#0b0c0f" stroke-opacity=".35" stroke-width=".6"${extraAttr||''}/>`};
 const TH=[['quads',.5,0,.38,8.2],['hamstrings',.5,0,.36,7.4],['adductors',.3,0,.24,4]],SH=[['calves',.32,0,.26,5.4]];
 // legs
 [1,-1].forEach(m=>{const hp=[cx+11*m,hy+2],kn=s.sit?[cx+(17+q.lg)*m,hy+12]:[cx+13*m,hy+46],an=s.sit?[cx+(17+q.lg*.8)*m,hy+54]:[cx+13*m,hy+88];
  const th=TH.filter(x=>bk?x[0]!=='quads':x[0]!=='hamstrings').map(x=>x[0]==='adductors'?[x[0],x[1],m*5,x[3],x[4]]:x);
  o.push(seg(hp,kn,22,14,25,R,th),seg(kn,an,14,8,15.5,R,SH),`<ellipse cx="${f1(an[0]+m*1)}" cy="${f1(an[1]+3)}" rx="6" ry="4" fill="url(#agHd)"/>`)});
 // shorts
 o.push(`<path d="M${cx-20} ${hy-7}L${cx+20} ${hy-7}L${cx+25} ${hy+(s.sit?14:28)}L${cx+3} ${hy+(s.sit?16:31)}L${cx} ${hy+18}L${cx-3} ${hy+(s.sit?16:31)}L${cx-25} ${hy+(s.sit?14:28)}Z" fill="url(#agK)"/>`);
 if(bk)[1,-1].forEach(m=>o.push(hot('glutes',`M${cx+1.5*m} ${hy-2}Q${cx+20*m} ${hy-4} ${cx+21*m} ${hy+10}Q${cx+18*m} ${hy+22} ${cx+3*m} ${hy+20}Z`)));
 // torso
 o.push(`<path d="M${cx-14} ${sy-6}Q${cx-25} ${sy-4} ${cx-28} ${sy+3}L${cx-24} ${sy+20}Q${cx-21} ${sy+40} ${cx-17} ${hy-12}Q${cx-20} ${hy-3} ${cx-20} ${hy-6}L${cx+20} ${hy-6}Q${cx+20} ${hy-3} ${cx+17} ${hy-12}Q${cx+21} ${sy+40} ${cx+24} ${sy+20}L${cx+28} ${sy+3}Q${cx+25} ${sy-4} ${cx+14} ${sy-6}Z" fill="url(#agF)"/>`);
 o.push(`<line x1="${cx-20}" y1="${hy-6}" x2="${cx+20}" y2="${hy-6}" stroke="#ff7a2a" stroke-width="2.4" stroke-linecap="round"/>`);
 [1,-1].forEach(m=>{const X=v=>f1(cx+v*m);
  if(!bk){o.push(hot('traps',`M${X(6)} ${sy-8}Q${X(16)} ${sy-5} ${X(25)} ${sy}L${X(12)} ${sy+1}Z`));
   o.push(hot('chest',`M${X(1)} ${sy+4}Q${X(16)} ${sy+1} ${X(24)} ${sy+8}Q${X(22)} ${sy+22} ${X(12)} ${sy+24}Q${X(3)} ${sy+23} ${X(1)} ${sy+18}Z`));
   for(let r=0;r<3;r++){const y=sy+28+r*9;o.push(hot('abs',`M${X(1.6)} ${y}L${X(9.5)} ${y+.5}L${X(9)} ${y+7.5}L${X(1.6)} ${y+7.5}Z`))}
   o.push(hot('abs',`M${X(1.6)} ${sy+55}L${X(8.5)} ${sy+55.5}L${X(6)} ${hy-8}L${X(1.6)} ${hy-8}Z`));
   o.push(hot('obliques',`M${X(14)} ${sy+30}Q${X(20)} ${sy+40} ${X(18)} ${hy-12}L${X(12)} ${hy-14}Q${X(13)} ${sy+38} ${X(14)} ${sy+30}Z`));
   o.push(hot('lats',`M${X(23)} ${sy+16}Q${X(22)} ${sy+30} ${X(18)} ${sy+34}Q${X(20)} ${sy+24} ${X(23)} ${sy+16}Z`))}
  else{o.push(hot('traps',`M${cx} ${sy-9}L${X(20)} ${sy-1}L${X(7)} ${sy+16}L${cx} ${sy+34}Z`));
   o.push(hot('midback',`M${X(3)} ${sy+8}L${X(13)} ${sy+6}L${X(10)} ${sy+21}L${X(3)} ${sy+25}Z`));
   o.push(hot('lats',`M${X(23)} ${sy+15}Q${X(21)} ${sy+40} ${X(8)} ${hy-14}L${X(4)} ${hy-20}Q${X(12)} ${sy+30} ${X(14)} ${sy+17}Z`));
   o.push(hot('lowerback',`M${X(1.6)} ${hy-34}L${X(7)} ${hy-34}L${X(6)} ${hy-8}L${X(1.6)} ${hy-8}Z`))}});
 if(bk)o.push(`<line x1="${cx}" y1="${sy}" x2="${cx}" y2="${hy-8}" stroke="#0b0c0f" stroke-opacity=".5" stroke-width="1.2"/>`);
 // neck and head
 o.push(`<path d="M${cx-6} ${sy-16}L${cx+6} ${sy-16}L${cx+7} ${sy-4}L${cx-7} ${sy-4}Z" fill="url(#agF)"/>`,`<ellipse cx="${cx}" cy="${sy-25}" rx="10.6" ry="13" fill="url(#agHd)"/>`);
 if(!bk)o.push(`<rect x="${cx-7.6}" y="${sy-28}" width="15.2" height="2.8" rx="1.4" fill="#ffb070"${R.glow?' filter="url(#agG)"':''}/>`);
 // arms
 const H=[];[1,-1].forEach((m,i)=>{const sh=[cx+26*m,sy+2];const st=s.one&&i===1;const ua=st?90:q.ua,fa=st?90:q.fa,ul=st?1:q.ul,fl=st?1:q.fl;const A=m>0?ua:180-ua,F=m>0?fa:180-fa;
  const e=mv(sh,A,L.ua*ul),h=mv(e,F,L.fa*fl);H.push(h);
  const UA=bk?[['reardelt',.05,0,.28,9],['triceps',.5,0,.32,5]]:[['frontdelt',.06,m*3.5,.2,6.5],['sidedelt',.05,-m*3.5,.2,6.5],['biceps',.52,0,.3,4.8]];
  const deltCap=len=>`<ellipse cx="${f1(len*.05)}" cy="0" rx="${f1(Math.max(7,len*.3))}" ry="10" fill="url(#agS)"/>`;
  o.push(seg(sh,e,15,11,16,R,UA,deltCap),seg(e,h,11,7.5,12,R,[['forearms',.3,0,.32,5]]),`<circle cx="${f1(h[0])}" cy="${f1(h[1])}" r="5.2" fill="url(#agHd)"/>`)});
 (s.pr||[]).forEach(p=>{if(Array.isArray(p))o.push(cable(p[1],p[2],H[0]));else if(p==='db')o.push(plate(H[0],8),s.one?'':plate(H[1],8))});
 return o.join('')};
const ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
const frame=(s,R,ms)=>{const P=s.run?(s.fast?600:s.slow?1300:800):3200;let u,dir;const ph=(ms%P)/P;
 if(s.run){u=(1-Math.cos(ph*2*Math.PI))/2;dir=0}else if(ph<.42){u=ease(ph/.42);dir=0}else if(ph<.5){u=1;dir=1}else if(ph<.92){u=1-ease((ph-.5)/.42);dir=1}else{u=0;dir=0}
 const q=mix(pose(s,0),pose(s,1),u);
 if(s.run&&!s.fast)s=Object.assign({},s,{y:s.y-Math.abs(Math.sin(ph*2*Math.PI))*4});
 R.pulse=.62+.38*(s.run?.6:u);
 return{svg:(s.f?front:side)(s,q,R),dir}};
const frameBox=(s,small)=>{const asp=small?230/240:300/250;let x0,x1,y0,y1;
 if(s.f){x0=s.x-70;x1=s.x+70;y0=s.y-110;y1=G+6}
 else{const P=[];[0,.5,1].forEach(u=>{const j=solve(s,mix(pose(s,0),pose(s,1),u));for(const k in j)P.push(j[k])});
  x0=Math.min(...P.map(p=>p[0]))-26;x1=Math.max(...P.map(p=>p[0]))+26;y0=Math.min(...P.map(p=>p[1]))-26;y1=G+8;
  (s.pr||[]).forEach(p=>{if(p==='bench'){x0=Math.min(x0,52);x1=Math.max(x1,218)}if(p==='mat'){x0=Math.min(x0,30);x1=Math.max(x1,270)}if(p==='pull'){x0=Math.min(x0,s.x-78);x1=Math.max(x1,s.x+78);y0=Math.min(y0,s.y-14)}if(Array.isArray(p)){x0=Math.min(x0,p[1]-12);x1=Math.max(x1,p[1]+12);y0=Math.min(y0,p[2]-12)}})}
 let w=x1-x0,h=y1-y0;if(w/h<asp)w=h*asp;else h=w/asp;const mw=small?150:190;if(w<mw){w=mw;h=w/asp}
 const cx=(x0+x1)/2;return `${f1(cx-w/2)} ${f1(y1-h+4)} ${f1(w)} ${f1(h)}`};
const stage=(small,bare)=>bare?`<ellipse cx="150" cy="${G+2}" rx="95" ry="6" fill="#000" opacity=".22"/>`:`<rect x="-60" y="-70" width="420" height="${G+70}" fill="url(#agBg)"/><rect x="-60" y="${G}" width="420" height="90" fill="url(#agFl)"/><ellipse cx="150" cy="${G}" rx="150" ry="3" fill="#ff7a2a" opacity=".16"/><ellipse cx="150" cy="${G+3}" rx="112" ry="7" fill="#000" opacity=".45"/>`;
const live=new Set();let raf=0;
const loop=t=>{raf=0;for(const it of live){if(!it.el.isConnected){live.delete(it);continue}
  if(it.paused||(it.small&&t-it.last<60))continue;it.last=t;const f=frame(it.s,it.R,t*it.speed);it.g.innerHTML=f.svg;if(it.lab){const L=it.s.l[f.dir];if(it.lab.textContent!==L)it.lab.textContent=L}}
 if(live.size)raf=requestAnimationFrame(loop)};
const reduce=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
window.ANIM={has:id=>!!S[id],specs:S,
 mount(el,id,opt={}){ensureDefs();const s=S[id];if(!s){el.innerHTML='';return}const R={hi:hiOf(opt.color||id),glow:!opt.small,pulse:1};
  el.innerHTML=`<svg viewBox="${frameBox(s,opt.small)}" preserveAspectRatio="xMidYMax meet" class="anim" role="img" aria-label="Animation of ${id}">${stage(opt.small,opt.bare)}<g></g></svg>`;
  const it={el,s,R,g:el.querySelector('svg>g:last-child'),small:!!opt.small,lab:opt.label||null,last:0,speed:1,paused:reduce&&!opt.force};
  const f=frame(s,R,opt.at??(reduce?1500:0));it.g.innerHTML=f.svg;if(it.lab)it.lab.textContent=s.l[0];
  live.add(it);if(!raf)raf=requestAnimationFrame(loop);return it}};
})();
