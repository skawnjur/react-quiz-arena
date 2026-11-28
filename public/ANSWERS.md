# React Quiz Arena: Answers

Name: Varquez, John Dave D.
GitHub username: skawnjur

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B - 12. When App mounts, useEffect fetches /questions.json, parses the JSON array of 12 question objects, and saves it into the questions state while setting status to 'ready'. Because Message is imported and rendered in App when status === 'ready', it receives questions.length + ' questions loaded.' and displays 12 questions loaded.

P2: B - because when fetch('/questions.json') cannot find the file, res.ok is false (404), which triggers throw new Error('HTTP ' + res.status) and jumps to the catch block. The catch block sets status to 'error', causing App.jsx to render <Message text="Could not load the questions."/>.

P3: C - The page goes blank and logs an error in the console because StartScreen.jsx dispatches { type: 'strat' }, which does not match case 'start': in quizReducer.js. Because of that string mismatch, the switch statement falls into its default branch and throws an "Unknown action: strat" error, crashing the app.

P4: A — 0 / 120 points. Two options look normal, the other two turn green and red. Clicking "A string of HTML" selects index 0, which does not match question.answer (1 for "JSX that describes the UI"), so points remains 0 out of 120. In Question.jsx, optionClass highlights the wrong selected option (i === answer) in red (border-rose-500 bg-rose-50), highlights the correct option (i === correct) in green (border-teal-600 bg-teal-50), and leaves the remaining two options faded (opacity-50) while disabling all buttons.

P5: B, because dispatch does not re-render the component immediately inside the click handler, so the Next button is not in the DOM yet when nextRef.current.focus() runs and nextRef.current is still null—throwing a null error in the Console while the button still renders unfocused.

P6: B, because <Timer> is only rendered inside {status === 'active' && (...)} in App.jsx. When the game ends and status changes to 'finished', React unmounts <Timer> from the screen and automatically runs its useEffect cleanup function (clearInterval), stopping the timer.

P7: B, because in development React Strict Mode mounts <Timer> twice, starting two separate setInterval loops. Without a cleanup function calling clearInterval(id), the first interval never stops when Strict Mode unmounts it, so both intervals run at the same time and subtract 2 seconds for every 1 real second.

P8: B, because custom hooks share stateful logic rather than state itself—each call to useLocalStorage('leaderboard', []) creates its own separate useState instance, so updating one component's state writes to localStorage without triggering a re-render or updating the other component's state right away.

P9: C, because typing "Ana" triggers 3 keystrokes (A, n, a), each updating name state and re-rendering FinishScreen along with <Leaderboard> inside it, and React Strict Mode renders components twice in development (3 \times 2 = 6 logs).

P10: B, because moving <Header/> outside <SettingsContext> causes useContext(SettingsContext) inside Header to return the default value null instead of the provider's object, throwing a TypeError when trying to read difficulty from null and crashing the page blank.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: The page goes completely blank on load, and the Console throws Error: Too many re-renders. React limits the number of renders to prevent an infinite loop. Why it happened: On the Bonus +5 XP button, onClick={giveBonus()} has parentheses (), which executes giveBonus() immediately during render instead of waiting for a click. Calling setXp inside render schedules a re-render, which calls giveBonus() again in an endless loop. Fix: Remove the parentheses so you pass the function reference instead of calling it

Bug 2: Typing a single character in the name input works, but the input immediately loses focus so you have to click back into the box for every letter. Why it happened: function NameField() is defined inside function PlayerCard(). Every time name updates and PlayerCard re-renders, JavaScript creates a brand-new NameField component function. React sees a different component type on each render, unmounts the old input and mounts a fresh input wiping out focus. Fix: Move function NameField({ name, onNameChange }) outside and above PlayerCard or render the input directly inside PlayerCard instead of defining a nested component.

Bug 3: Clicking Bonus +5 XP increases XP by 1 instead of Inside the for loop, setXp(xp + 1) reads the same stale xp snapshot from the current render on all 5 iterations (e.g., 0 + 1 five times), so React batches all five updates to 1.
Fix: Use the updater function form setXp((prev) => prev + 1) so each call adds 1 to the latest queued XP value

Bug 4: Clicking Earn a badge does nothing visibly at first; the new badge only shows up later when another state update (like typing a name or clicking Bonus) triggers a re-render. badges.push(...) mutates the existing array in place, and setBadges(badges) passes the exact same array reference back to React. Because Object.is(oldBadges, newBadges) is true, React assumes nothing changed and skips re-rendering. Fix: Create a brand-new array using spread syntax [...badges, ...] when calling setBadges

Bug 5: Before earning any badges, a stray 0 is rendered underneath the buttons. Why it happened: In JSX, {badges.length && (...)} uses short-circuit evaluation (&&). When badges is empty, badges.length evaluates to the number 0 (falsy), and React renders the number 0 directly to the DOM instead of ignoring it like false or null. Fix: Turn the condition into a true boolean comparison (badges.length > 0)
