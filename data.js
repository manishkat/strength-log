window.MUSCLES={chest:'Chest',frontdelt:'Front shoulders',sidedelt:'Side shoulders',reardelt:'Rear shoulders',biceps:'Biceps',triceps:'Triceps',forearms:'Forearms and grip',abs:'Abs',obliques:'Obliques',traps:'Traps',lats:'Lats',midback:'Mid back',lowerback:'Lower back',glutes:'Glutes',quads:'Quads',hamstrings:'Hamstrings',adductors:'Inner thighs',calves:'Calves'};
window.EX={};
const X=(id,n,o)=>{o.id=id;o.n=n;o.p=o.p.split(',');o.s=o.s?o.s.split(','):[];window.EX[id]=o};

X('bench','Flat bench press',{p:'chest',s:'frontdelt,triceps',t:'kg',why:'The main upper-body strength lift. Builds a thick, strong chest and pressing power for pushing, lifting and push-ups.',
how:['Lie on the bench with your eyes under the bar. Feet flat on the floor.','Squeeze your shoulder blades together and down, keeping a small natural arch in your lower back.','Grip slightly wider than shoulder width. Unrack with straight arms over your shoulders.','Lower the bar slowly to your lower chest, elbows about 45° from your body.','Press up and slightly back to the start. Lock out without bouncing.'],
cues:['Shoulder blades pinned the whole set','Wrists straight, bar over the forearms','Bum stays on the bench'],bad:['Elbows flared out to 90°','Bouncing the bar off the chest','Feet floating or bum lifting'],breath:'Breathe in at the top, hold as you lower, breathe out as you press.',
start:'30–40 kg total (the empty Olympic bar is 20 kg). Use a spotter or safety pins.'});
X('incline-db','Incline dumbbell press',{p:'chest',s:'frontdelt,triceps',t:'kg',why:'Targets the upper chest, which gives the chest a full, squared look near the collarbone.',
how:['Set the bench to 25–35°.','Sit back with the dumbbells on your thighs, then kick them up one at a time as you lie back.','Start with the dumbbells over your upper chest, palms forward, elbows slightly tucked.','Lower until you feel a stretch across the chest.','Press up and slightly in, without banging the dumbbells together.'],
cues:['Shoulder blades back and down','Control the lowering for 2 seconds','Keep the angle low; too steep turns it into a shoulder press'],bad:['Bench set too high','Dropping the weights fast at the bottom','Arching off the bench'],breath:'In on the way down, out as you press.',
start:'10–14 kg per dumbbell.'});
X('dips','Dips',{p:'chest,triceps',s:'frontdelt',t:'bw',why:'A bodyweight strength builder for the lower chest and triceps. Great for upper-body pushing strength.',
how:['Grip the bars and jump up to straight arms.','Lean your chest slightly forward (more lean = more chest).','Lower until your upper arms are about level with the floor.','Push back up to straight arms.'],
cues:['Shoulders down, away from ears','Slow and controlled','Stop at a depth that feels comfortable for your shoulders'],bad:['Going too deep and straining the shoulder','Swinging the legs','Shrugging up'],breath:'In on the way down, out as you push up.',
start:'Bodyweight. Use the assisted dip machine or a band if you can’t do 5 clean reps.'});
X('pec-deck','Pec deck fly',{p:'chest',t:'kg',why:'Isolates the chest with a strong squeeze, adding shape and detail to the inner chest.',
how:['Adjust the seat so the handles are at chest height.','Sit with your back flat against the pad.','With a slight bend in the elbows, bring the handles together in front of you.','Squeeze your chest for 1 second, then return slowly until you feel a stretch.'],
cues:['Keep elbows slightly bent and fixed','Think about hugging a big tree','Slow on the way back'],bad:['Using too much weight and jerking','Shoulders rolling forward','Bending the elbows more and more'],breath:'Out as you squeeze, in as you open.',
start:'20–30 kg on the stack, or the weight you can control for 12–15 reps.'});
X('pushups','Push-ups',{p:'chest',s:'triceps,frontdelt,abs',t:'bw',why:'A full-chest finisher that also trains the core. Army fitness tests use them.',
how:['Hands slightly wider than shoulders, body in a straight line from head to heels.','Lower your chest to just above the floor, elbows at about 45°.','Push back up to straight arms.'],
cues:['Squeeze glutes and abs','Chest leads, not the head','Full range every rep'],bad:['Hips sagging','Half reps','Elbows flared wide'],breath:'In on the way down, out as you push.',
start:'Bodyweight. Do them on your knees or on a bench if form breaks.'});
X('cg-bench','Close-grip bench press',{p:'triceps',s:'chest,frontdelt',t:'kg',why:'The heaviest triceps exercise. Builds pressing lockout strength and arm size.',
how:['Set up like a bench press, but grip shoulder width.','Lower the bar to your lower chest, elbows close to your body.','Press up by straightening the elbows.'],
cues:['Elbows tucked close','Wrists stacked over elbows','Controlled lowering'],bad:['Grip too narrow (hurts wrists)','Elbows flaring','Bouncing'],breath:'In as you lower, out as you press.',
start:'25–35 kg total.'});
X('skullcrusher','EZ-bar skullcrusher',{p:'triceps',t:'kg',why:'Targets the long head of the triceps, the biggest part, which makes the back of the arm look full.',
how:['Lie on a flat bench holding the EZ bar over your chest with straight arms.','Tilt your arms slightly back towards your head.','Bend only at the elbows, lowering the bar to just above your forehead.','Straighten your arms back to the start.'],
cues:['Upper arms stay still','Elbows point to the ceiling','Slow lowering'],bad:['Elbows flaring out','Moving the shoulders','Going too heavy (elbow pain)'],breath:'In as you lower, out as you extend.',
start:'10–20 kg total, including the EZ bar.'});
X('cable-oh-ext','Cable bent-over triceps extension',{p:'triceps',t:'kg',why:'Stretches the triceps long head under load, adding size and helping elbow health.',
how:['Attach a rope at head height, face away from the stack, holding the rope behind your head.','Step forward into a staggered stance and lean slightly forward.','Elbows point forward; extend your arms forward until straight.','Return slowly until you feel a stretch in the triceps.'],
cues:['Elbows stay high and fixed','Feel the stretch at the back','Squeeze at the end'],bad:['Elbows dropping','Using the back to move','Short range'],breath:'Out as you extend, in on the return.',
start:'10–20 kg on the stack.'});
X('pushdown','Triceps pushdown',{p:'triceps',t:'kg',why:'Builds the outer (lateral) head of the triceps, the horseshoe shape seen from the side.',
how:['Use a bar or rope on a high pulley. Stand close, slight lean forward.','Elbows tucked at your sides.','Push down until your arms are straight; squeeze for 1 second.','Let it come up slowly to about 90° at the elbow.'],
cues:['Elbows glued to your sides','Only the forearms move','Squeeze at the bottom'],bad:['Leaning over and using body weight','Elbows moving forward','Letting the weight yank up'],breath:'Out as you push down, in on the way up.',
start:'15–25 kg on the stack.'});
X('diamond','Diamond push-ups',{p:'triceps',s:'chest',t:'bw',why:'A bodyweight triceps finisher that builds endurance and pushing strength.',
how:['Hands together under your chest, thumbs and index fingers forming a diamond.','Body straight from head to heels.','Lower until your chest nearly touches your hands.','Push back up.'],
cues:['Elbows close to the body','Brace your core','Full range'],bad:['Hips sagging','Half reps','Elbows flaring'],breath:'In down, out up.',
start:'Bodyweight. Do them on your knees if needed.'});

X('deadlift','Deadlift',{p:'lowerback,glutes,hamstrings',s:'traps,forearms,quads,lats',t:'kg',why:'The best whole-body strength lift. Builds a strong back, legs and grip for lifting anything off the ground safely.',
how:['Stand with feet hip width, bar over the middle of your feet.','Hinge down and grip the bar just outside your legs.','Bend your knees until your shins touch the bar. Chest up, back flat.','Take a big breath, brace your abs, and push the floor away.','Stand tall with hips and knees locking together. Lower by pushing hips back first.'],
cues:['Bar stays touching your legs','Flat back, neutral neck','Push the floor away, don’t yank'],bad:['Rounded lower back','Bar drifting away from the legs','Hips shooting up first'],breath:'Big breath and brace before each rep; breathe out at the top.',
start:'50–60 kg total. Learn the form with light weight first.'});
X('chinup','Chin-ups',{p:'lats,biceps',s:'midback,forearms',t:'bw',why:'Builds back width and big biceps. A classic army strength test.',
how:['Hang from the bar with palms facing you, hands shoulder width.','Pull your shoulder blades down first.','Pull until your chin is over the bar.','Lower slowly to straight arms.'],
cues:['Chest to the bar','No swinging','Full hang at the bottom'],bad:['Kipping or swinging','Half reps','Shrugging shoulders to ears'],breath:'Out as you pull, in as you lower.',
start:'Bodyweight. Use the assisted machine or a band if you can’t do 5.'});
X('latpulldown','Lat pulldown',{p:'lats',s:'biceps,midback',t:'kg',why:'Adds controlled volume for back width (the V-shape) after chin-ups.',
how:['Sit with your thighs locked under the pads, grip slightly wider than shoulders.','Lean back slightly, chest up.','Pull the bar to your upper chest, driving the elbows down.','Return slowly until your arms are straight.'],
cues:['Lead with the elbows','Squeeze the back at the bottom','Slow return'],bad:['Pulling behind the neck','Leaning far back','Using momentum'],breath:'Out as you pull, in on the return.',
start:'35–45 kg on the stack.'});
X('bb-row','Barbell row',{p:'midback,lats',s:'biceps,reardelt,lowerback',t:'kg',why:'Builds a thick, strong upper back and posture.',
how:['Hold the bar with an overhand grip, slightly wider than shoulders.','Hinge forward to about 45°, back flat, knees soft.','Pull the bar to your lower ribs, squeezing the shoulder blades.','Lower under control.'],
cues:['Flat back the whole time','Elbows back, not out','Keep your torso still'],bad:['Rounding the back','Standing up as you pull','Jerking the weight'],breath:'Out as you pull, in as you lower.',
start:'30–40 kg total.'});
X('cable-row','Seated cable row',{p:'midback',s:'lats,biceps,reardelt',t:'kg',why:'Thickens the middle back and improves posture by pulling the shoulders back.',
how:['Sit with feet on the platform, knees slightly bent, holding the handle.','Sit tall with a straight back.','Pull the handle to your stomach, squeezing the shoulder blades.','Let your arms straighten slowly, feeling a stretch.'],
cues:['Chest up','Squeeze for 1 second','Don’t rock back and forth'],bad:['Rounding forward at the end','Leaning back to pull','Shrugging'],breath:'Out as you pull, in on the return.',
start:'35–45 kg on the stack.'});
X('incline-curl','Incline dumbbell curl',{p:'biceps',t:'kg',why:'Stretches the long head of the biceps, building height and the peak.',
how:['Set the bench to about 45° and lie back with arms hanging straight down.','Palms forward.','Curl the dumbbells up without moving your elbows forward.','Lower slowly to a full stretch.'],
cues:['Elbows stay back','Full stretch at the bottom','Slow lowering'],bad:['Swinging','Elbows drifting forward','Too heavy'],breath:'Out as you curl, in as you lower.',
start:'6–9 kg per dumbbell.'});
X('conc-curl','Concentration curl',{p:'biceps',t:'kg',why:'Isolates the biceps with a strong squeeze for shape and peak.',
how:['Sit with your elbow braced on the inside of your thigh.','Curl the dumbbell up towards your shoulder.','Squeeze hard for 1 second.','Lower slowly to straight.'],
cues:['Upper arm doesn’t move','Twist the pinky up at the top','Slow down'],bad:['Using the shoulder','Short range','Rushing'],breath:'Out up, in down.',
start:'8–10 kg.'});
X('hammer-curl','Hammer curl',{p:'biceps,forearms',t:'kg',why:'Builds the brachialis and forearm, making the whole arm look thicker, and helps grip.',
how:['Stand with dumbbells at your sides, palms facing in.','Curl up keeping palms facing each other.','Lower slowly.'],
cues:['Elbows at your sides','No swinging','Squeeze at the top'],bad:['Swinging the body','Elbows moving forward','Half reps'],breath:'Out up, in down.',
start:'10–12 kg per dumbbell.'});
X('21s','21s curl',{p:'biceps',t:'kg',why:'A pump finisher: 7 bottom half reps, 7 top half reps, 7 full reps.',
how:['Hold an EZ bar or barbell with an underhand grip.','Do 7 reps from the bottom to halfway.','Do 7 reps from halfway to the top.','Finish with 7 full reps.'],
cues:['Elbows still','Controlled tempo','No rest between parts'],bad:['Swinging','Too heavy','Rushing'],breath:'Out up, in down.',
start:'15–20 kg total. Go lighter than your normal curl.'});
X('crush-grip','Crush grip',{p:'forearms',t:'bw',why:'Builds grip strength for deadlifts, pull-ups, carries and everyday strength.',
how:['Use a hand gripper (or squeeze a towel/ball).','Close the gripper fully and hold 1 second.','Open slowly. Do both hands.'],
cues:['Full close each rep','Control the opening','Both hands equally'],bad:['Half squeezes','Rushing','Going too heavy too soon'],breath:'Breathe normally.',
start:'A light or medium gripper. Count reps until you can’t close it fully.'});

X('squat','Back squat',{p:'quads,glutes',s:'adductors,lowerback,abs',t:'kg',why:'The king of leg exercises. Builds strong legs and core for running, carrying and jumping.',
how:['Set the bar on your upper back (not your neck). Hands just outside shoulders.','Feet shoulder width, toes slightly out.','Big breath, brace your abs.','Sit down and back, knees following your toes, until hips are at or below knee height.','Drive up through the whole foot to standing.'],
cues:['Chest up, back flat','Knees push out over toes','Heels stay on the floor'],bad:['Knees caving in','Heels lifting','Rounding at the bottom'],breath:'Big breath and brace before going down; breathe out at the top.',
start:'40–50 kg total. Use the safety bars in the rack.'});
X('rdl','Romanian deadlift',{p:'hamstrings,glutes',s:'lowerback,forearms',t:'kg',why:'Builds strong hamstrings and glutes, protects against hamstring injuries, and helps running.',
how:['Stand holding the bar at your hips, feet hip width.','Soft knees; push your hips back.','Slide the bar down your thighs until you feel a strong stretch in the hamstrings (around mid-shin).','Squeeze your glutes to stand up.'],
cues:['Hips back, not down','Bar close to the legs','Flat back'],bad:['Squatting it down','Rounding the back','Going lower than your flexibility allows'],breath:'In on the way down, out as you stand.',
start:'40–50 kg total.'});
X('lunges','Walking lunges',{p:'glutes,quads',s:'hamstrings,adductors',t:'kg',why:'Builds each leg separately, improves balance and fixes left-right differences.',
how:['Hold dumbbells at your sides, stand tall.','Take a long step forward.','Lower until the back knee nearly touches the floor.','Push through the front heel and step into the next lunge.'],
cues:['Torso upright','Front knee over the foot','Long steps'],bad:['Front knee caving in','Short steps','Leaning forward a lot'],breath:'In as you lower, out as you push.',
start:'8–12 kg per dumbbell, or bodyweight first.'});
X('leg-ext','Leg extension',{p:'quads',t:'kg',why:'Isolates the quads for shape above the knee.',
how:['Sit with the pad on your lower shins and knees in line with the machine pivot.','Hold the handles.','Straighten your legs and squeeze for 1 second.','Lower slowly.'],
cues:['Slow lowering','Squeeze at the top','Back against the seat'],bad:['Swinging the weight','Lifting your bum','Too heavy (knee strain)'],breath:'Out up, in down.',
start:'25–35 kg on the stack.'});
X('calf-raise','Standing calf raise',{p:'calves',t:'kg',why:'Builds strong calves for running, jumping and ankle stability.',
how:['Stand on the edge of a step or calf machine, balls of feet on the platform.','Lower your heels for a full stretch.','Rise up as high as possible and pause 1 second.','Lower slowly.'],
cues:['Full stretch, full squeeze','Knees almost straight','Slow, no bouncing'],bad:['Bouncing','Short range','Bending the knees'],breath:'Breathe steadily.',
start:'Bodyweight or 20–40 kg on the machine.'});

X('ohp','Barbell shoulder press',{p:'frontdelt',s:'sidedelt,triceps,traps,abs',t:'kg',why:'The main overhead strength lift. Builds strong, round shoulders and core stability.',
how:['Stand with the bar on your front shoulders, hands just outside shoulder width.','Squeeze your glutes and brace your abs.','Press the bar straight up, moving your head back slightly as it passes.','Lock out overhead with the bar over your mid-foot, then lower to your shoulders.'],
cues:['Squeeze glutes so the lower back doesn’t arch','Bar path straight','Head through at the top'],bad:['Leaning back a lot','Bar going forward','Using leg drive (that’s a push press)'],breath:'Breath and brace at the bottom, out at the top.',
start:'20–30 kg total (the empty bar is 20 kg).'});
X('db-lateral','Dumbbell lateral raise',{p:'sidedelt',s:'traps',t:'kg',why:'Builds side shoulders, which make your shoulders look wider and more athletic.',
how:['Stand holding light dumbbells at your sides, slight lean forward.','Raise your arms out to the side with a small bend in the elbows.','Stop at shoulder height.','Lower slowly.'],
cues:['Lead with the elbows','Think "pour water out of a jug" at the top','Slow lowering'],bad:['Swinging','Shrugging','Too heavy'],breath:'Out up, in down.',
start:'4–7 kg per dumbbell.'});
X('cable-lateral','Cable side lateral raise',{p:'sidedelt',t:'kg',why:'Keeps tension on the side shoulder through the whole movement for more growth.',
how:['Set a single cable low. Stand side-on, holding the handle with the far hand.','Raise your arm out to the side to shoulder height.','Lower slowly across your body.','Switch sides.'],
cues:['Elbow slightly bent','Control the whole range','Torso still'],bad:['Leaning away a lot','Shrugging','Jerking'],breath:'Out up, in down.',
start:'2.5–7.5 kg on the stack.'});
X('rear-delt','Rear delt fly machine',{p:'reardelt',s:'midback',t:'kg',why:'Builds the back of the shoulder for posture, shoulder health and a 3D look.',
how:['Sit facing the pec deck pad, handles set to the back position.','Grip with arms straight in front.','Open your arms out and back to shoulder level.','Return slowly.'],
cues:['Arms move wide, not back','Light weight, slow reps','Don’t squeeze shoulder blades too hard'],bad:['Too heavy','Shrugging','Jerking'],breath:'Out as you open, in as you return.',
start:'10–20 kg on the stack.'});
X('shrugs','Shrugs',{p:'traps',s:'forearms',t:'kg',why:'Builds the traps for a strong neck and shoulder look and carrying strength.',
how:['Stand holding heavy dumbbells or a bar at your sides.','Lift your shoulders straight up towards your ears.','Hold 1 second at the top.','Lower slowly.'],
cues:['Straight up and down','Arms stay straight','Pause at the top'],bad:['Rolling the shoulders','Bending the elbows','Bouncing'],breath:'Breathe steadily.',
start:'16–22 kg per dumbbell.'});
X('knee-raise','Hanging knee raise',{p:'abs',s:'obliques,forearms',t:'bw',why:'Builds the lower abs and grip, and core strength for running and lifting.',
how:['Hang from a pull-up bar with straight arms.','Curl your knees up towards your chest, tilting your pelvis.','Lower slowly without swinging.'],
cues:['Roll the pelvis up','No swinging','Slow lowering'],bad:['Swinging','Only lifting the legs without curling','Rushing'],breath:'Out as you lift, in as you lower.',
start:'Bodyweight. Use the captain’s chair if hanging is too hard.'});
X('cable-crunch','Cable crunch',{p:'abs',t:'kg',why:'Weighted ab work that builds visible, strong abs.',
how:['Kneel facing a high pulley, holding the rope beside your head.','Crunch down, bringing your elbows towards your knees.','Squeeze your abs.','Return slowly.'],
cues:['Round the spine, don’t hinge at the hips','Hips stay still','Squeeze at the bottom'],bad:['Pulling with the arms','Sitting back on the heels','Too heavy'],breath:'Out as you crunch, in on the way up.',
start:'20–35 kg on the stack.'});
X('ab-wheel','Ab wheel rollout',{p:'abs',s:'lats,obliques',t:'bw',why:'A tough core strength exercise that protects your back during heavy lifts.',
how:['Kneel holding the wheel under your shoulders.','Brace your abs and roll forward slowly.','Go only as far as you can keep your back flat.','Pull back to the start using your abs.'],
cues:['Ribs down, back flat','Small range first','Slow'],bad:['Lower back sagging','Going too far too soon','Using arms only'],breath:'In as you roll out, out as you return.',
start:'Bodyweight, from the knees. Short range at first.'});
X('side-plank','Side plank',{p:'obliques',s:'abs,glutes',t:'sec',why:'Strengthens the side core for stability, running and back health.',
how:['Lie on your side, elbow under your shoulder.','Lift your hips so your body is in a straight line.','Hold, then switch sides.'],
cues:['Hips high','Body straight','Breathe normally'],bad:['Hips sagging','Rolling forward','Holding your breath'],breath:'Breathe slowly throughout.',
start:'Bodyweight. Hold for the target time.'});
X('plank','Plank',{p:'abs',s:'obliques,glutes',t:'sec',why:'Builds core endurance to protect your back.',
how:['Forearms on the floor, elbows under shoulders.','Body straight from head to heels.','Squeeze glutes and abs and hold.'],
cues:['Ribs down','Glutes squeezed','Neutral neck'],bad:['Hips sagging','Bum too high','Holding your breath'],breath:'Breathe slowly throughout.',
start:'Bodyweight. Hold for the target time.'});

window.PLAN={
4:{name:'Chest + triceps',ex:[['bench',4,6,8,1],['incline-db',3,8,12],['dips',3,0,0],['pec-deck',3,12,15],['pushups',2,0,0],['cg-bench',3,8,8,1],['skullcrusher',3,10,10],['cable-oh-ext',3,12,12],['pushdown',3,12,12],['diamond',2,0,0]]},
5:{name:'Back + biceps',ex:[['deadlift',4,5,5,1],['chinup',3,0,0],['latpulldown',3,10,12],['bb-row',3,8,8,1],['cable-row',3,10,12],['incline-curl',3,10,10],['conc-curl',3,12,12],['hammer-curl',3,10,10],['21s',2,21,21],['crush-grip',3,0,0]]},
6:{name:'Legs',ex:[['squat',4,6,8,1],['rdl',3,8,10,1],['lunges',3,10,10],['leg-ext',3,12,15],['calf-raise',4,12,15]]},
0:{name:'Shoulders + abs',ex:[['ohp',4,6,8,1],['db-lateral',3,12,15],['cable-lateral',3,12,15],['rear-delt',3,15,15],['shrugs',3,12,12],['knee-raise',3,12,12],['cable-crunch',3,15,15],['ab-wheel',3,8,10],['side-plank',2,30,30],['plank',2,45,45]]},
1:{name:'Easy run',run:'30 minutes at an easy, chatty pace.'},
2:{name:'Rest or walk',run:'Rest, or a 30–45 minute walk. Stretch for 10 minutes.'},
3:{name:'Interval run',run:'20 minutes: 1 minute fast, 1 minute slow, repeated.'}};

window.COACH=[
{k:'sore,soreness,doms,hurt after,aching',q:'My muscles are sore after training',a:'Normal muscle soreness (DOMS) peaks 1–2 days after training and fades in 3–4 days. Keep moving: walk, stretch, and train other muscles. It gets much less as your body adapts. Sharp, stabbing or joint pain is different: stop that exercise and see a physio or doctor.'},
{k:'knee,knees,squat pain',q:'My knees hurt when I squat',a:'Check: knees should track over your toes (not cave in), heels stay down, and you sit back as well as down. Warm up with 2 light sets. Reduce the weight and depth for a week. If pain is sharp or stays after training, stop squatting and see a physio.'},
{k:'back,lower back,deadlift pain',q:'My lower back hurts after deadlifts',a:'Usually the back rounded or the bar drifted away from your legs. Lower the weight, brace hard before each rep, keep the bar touching your legs, and push the floor away. Film yourself from the side. If pain shoots down a leg or lasts more than a few days, see a doctor or physio.'},
{k:'shoulder,shoulders pain,bench pain,press pain',q:'My shoulder hurts when I press',a:'Tuck your elbows to about 45° on bench, keep shoulder blades squeezed back, and don’t go too deep on dips. Do face pulls, rear delt flies and external rotations for shoulder health. Drop the weight and stop any exercise that causes sharp pain; see a physio if it continues.'},
{k:'protein,how much protein',q:'How much protein do I need?',a:'About 1.6–2.2 g per kg of body weight a day. At around 72 kg that is roughly 115–160 g; aim for about 140 g. Spread it over 3–5 meals: eggs, chicken, fish, lamb, dal, paneer, Greek yogurt, milk, or a protein shake.'},
{k:'eat before,pre workout,before gym',q:'What should I eat before the gym?',a:'1–3 hours before: carbs plus some protein, e.g. rice and chicken, roti with dal, oats with milk and a banana, or toast with eggs. If you only have 30 minutes, a banana is fine. Drink water.'},
{k:'after,post workout,after gym',q:'What should I eat after the gym?',a:'A normal meal with protein and carbs within a couple of hours is enough, e.g. rice, dal and chicken, or a protein shake and a banana if a meal is far away.'},
{k:'creatine,supplement,supplements',q:'Should I take creatine or supplements?',a:'Creatine monohydrate (3–5 g a day, every day) is the most researched supplement for strength and is safe for most healthy adults. Protein powder is just convenient food. Everything else is optional. Check with a doctor if you have kidney or other health issues.'},
{k:'belly,fat,lose fat,lose weight,abs show',q:'How do I lose belly fat and show my abs?',a:'You can’t spot-reduce fat. Eat about 300–500 calories less than you burn, keep protein high (~140 g), lift heavy to keep muscle, walk 8,000–10,000 steps, and sleep 7–8 hours. Aim to lose about 0.5 kg a week. Abs show when overall body fat drops.'},
{k:'plateau,stuck,not progressing,no progress,not growing',q:'I’m stuck and not getting stronger',a:'Check: are you adding weight or reps each week? Sleeping 7–8 hours? Eating enough protein and not too little food? If stuck for 2–3 weeks on a lift, reduce the weight by 10% and build back up, or swap to a similar exercise for 4 weeks.'},
{k:'missed,skip,skipped,miss a day',q:'I missed a workout',a:'No problem. Do the missed workout next day if you can, or just continue with the plan. Never try to do two workouts in one day to catch up. Consistency over weeks matters more than one day.'},
{k:'rest,rest time,how long rest,between sets',q:'How long should I rest between sets?',a:'2–3 minutes for heavy lifts (bench, squat, deadlift, rows, overhead press). 60–90 seconds for smaller exercises. The app’s timer starts automatically when you tick a set.'},
{k:'warm up,warmup,warm-up',q:'How should I warm up?',a:'5 minutes of light cardio, a few dynamic stretches (arm circles, leg swings, hip openers), then 2–3 lighter sets of your first exercise: empty bar x10, then about 50% x5, then 75% x3.'},
{k:'how heavy,what weight,how much weight,which weight,start weight',q:'How much weight should I use?',a:'Choose a weight where the last rep of each set is hard but your form is still perfect, about 1–2 reps left in the tank. Each exercise page shows a starting guide, and after your first session the app suggests today’s weight from your logs.'},
{k:'increase,add weight,when to add,progress weight',q:'When should I increase the weight?',a:'When you complete every set at the top of the rep range with good form, add 2.5 kg to big lifts or 1–2 kg to small ones next session. The app shows a green tip when it’s time.'},
{k:'cardio,running,run,kill gains',q:'Will running kill my gains?',a:'No. Moderate running (like your Mon–Wed plan) improves fitness and fat loss and doesn’t stop strength gains if you eat enough protein and sleep. Keep hard runs away from leg day where possible.'},
{k:'sleep,tired,recovery,recover',q:'How important is sleep?',a:'Very. Muscles grow and strength improves during recovery. Aim for 7–8 hours. Poor sleep lowers strength, energy and fat loss.'},
{k:'breath,breathe,breathing',q:'How should I breathe while lifting?',a:'For heavy lifts: take a big breath into your belly, brace your abs, do the rep, and breathe out at the top. For small exercises: breathe out as you push or pull, in as you return.'},
{k:'belt,lifting belt',q:'Should I use a lifting belt?',a:'Learn to brace without a belt first. A belt can help on very heavy squats and deadlifts (sets near your max). It is not needed for most of your training.'},
{k:'failure,to failure',q:'Should I train to failure?',a:'Not on heavy lifts: stop with 1–2 reps left to stay safe. On small exercises like curls or lateral raises, the last set can go close to failure.'},
{k:'deload,break,week off',q:'Do I need a deload or rest week?',a:'Every 8–10 weeks, or when you feel run down, take a lighter week: same exercises, about 60% of your usual weight and fewer sets. Then come back stronger.'},
{k:'water,hydration,drink',q:'How much water should I drink?',a:'Around 3–4 litres a day in Darwin’s heat, more on training and run days. Pale yellow urine is a good sign.'},
{k:'stretch,stretching,mobility,flexibility',q:'Should I stretch?',a:'Do dynamic warm-ups before training and 5–10 minutes of static stretching after or on rest days. Yoga on Tuesday helps mobility for squats and overhead press.'},
{k:'pull up,pull-up,chin up,chin-up,can’t do',q:'I can’t do a chin-up yet',a:'Use the assisted pull-up machine or a resistance band. Also do slow negatives: jump to the top and lower yourself over 5 seconds, 3 sets of 3–5. Lat pulldowns help too. Most people get their first rep within 4–8 weeks.'},
{k:'results,how long,how fast,when see',q:'How long until I see results?',a:'Strength improves in 2–4 weeks. Visible changes usually show in 8–12 weeks, and a clearly athletic look in 6–12 months of consistent training, eating and sleep.'},
{k:'busy,no time,short on time,quick',q:'I don’t have time for the full workout',a:'Do the first 3 exercises of the day (they’re the most important) with full effort. Skip the finishers. A 35-minute session done is better than a perfect one skipped.'},
{k:'dizzy,chest pain,faint,breathless,heart',q:'I feel dizzy or have chest pain',a:'Stop training immediately and rest. Chest pain, fainting or severe shortness of breath can be serious: call 000 or get medical help. See a doctor before training again.'},
{k:'meal,diet,food,what to eat',q:'What should my daily diet look like?',a:'Each meal: a protein (chicken, fish, lamb, eggs, dal, paneer), carbs (rice, roti, oats, potatoes, fruit), and vegetables. Keep protein around 140 g, limit sugary drinks and fried food, and adjust portions based on whether you want to lose fat or hold weight.'}
];
