# Strength Log

A complete strength-training app: tracker, time planner, weekly review, anatomy explorer and fitness science library, built around a weekly plan: chest and triceps (Thu), back and biceps (Fri), legs (Sat), shoulders and abs (Sun), runs Mon to Wed.

Live app: https://manishkat.github.io/strength-log/

## Features
- Home dashboard: today's session, week strip (tap a day to open it), weekly rings
- Interactive full-body muscle map (front and back, labelled); tap a muscle to zoom in and learn its real name, job and exercises
- Animated exercise demos for every exercise, with working muscles highlighted
- Workout split into muscle-group tabs (e.g. Chest | Triceps) that jump to each part
- Combined goals (strength, muscle, fat loss, athletic, endurance)
- Time planner: tell it how many minutes you have and it rebuilds the session
- Log every set as done, missed or skipped; rest is timed automatically
- Weekly review: sessions, sets, missed/skipped, average rest, sets per muscle, habit checklist and what to improve next
- Learn: searchable science library (body systems, muscle structure, training, nutrition, recovery) with research references
- Body map (front and back) showing the main and helper muscles for every exercise
- Exercise guides: why it matters, step-by-step how-to, correct posture, common mistakes, breathing, starting weight and a form video link
- Coach: answers questions about pain, form, weight, food, rest and progress
- Today's workout opens automatically, with every set to log (weight and reps)
- Shows last session's numbers and tells you when to add weight
- Rest timer (2 minutes for heavy lifts, 60 seconds for others)
- Run log with pace
- Progress charts (estimated max per exercise) and body weight
- Works offline and installs on your phone (Add to Home Screen)
- Backup and restore your data as a file

## Change the plan
Edit `data.js` (exercises, plan, coach answers), `extra.js` (muscle anatomy, checklist, food tips) or `learn.js` (articles and references). Exercises are defined with `X(...)` (muscles, guide text, starting weight). The weekly plan is `PLAN`: each entry is `[exerciseId, sets, minReps, maxReps, heavy]`.

Data is stored in your browser only. Use Backup to keep a copy.

## v7: personal plans and realistic 3D figure
- Setup quiz on first open: goals, experience, days per week, time per session and equipment (full gym, home dumbbells, or no equipment). Builds a personal weekly plan.
- "Manish's plan" option keeps the original 4-day split exactly as it is. Switch any time in Me.
- New realistic Forge-style animated figure for every exercise, with the target muscles glowing.
- Detailed anatomy map with about 40 named muscles, front and back.
- New Home: tip of the day, water and sleep tracker, streak, quick actions, coach card.
- Brighter, more energetic theme.
- 9 new home and bodyweight exercises.
