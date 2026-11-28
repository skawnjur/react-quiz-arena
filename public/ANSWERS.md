# React Quiz Arena: Answers

Name: Varquez, John Dave D.
GitHub username: skawnjur

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B - 12. When App mounts, useEffect fetches /questions.json, parses the JSON array of 12 question objects, and saves it into the questions state while setting status to 'ready'. Because Message is imported and rendered in App when status === 'ready', it receives questions.length + ' questions loaded.' and displays 12 questions loaded.

P2: C - The page goes blank and logs an error in the console because StartScreen.jsx dispatches { type: 'strat' }, which does not match case 'start': in quizReducer.js. Because of that string mismatch, the switch statement falls into its default branch and throws an "Unknown action: strat" error, crashing the app.
P3:
P4:
P5:
P6:
P7:
P8:
P9:
P10:

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1:
Bug 2:
Bug 3:
Bug 4:
Bug 5:
