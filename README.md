# Strength Log

A complete strength-training app: tracker, time planner, weekly review, anatomy explorer and fitness science library, built around a weekly plan: chest and triceps (Thu), back and biceps (Fri), legs (Sat), shoulders and abs (Sun), runs Mon to Wed.

Live app: https://manishkat.github.io/strength-log/

## Features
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
