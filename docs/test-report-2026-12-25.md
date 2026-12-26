# LUGHA full test report (25 December 2026)

## Update, 26 December: all 12 bugs fixed

Not yet committed. The bug tables below describe how things were before the fixes.

- Checked after fixing: 98 automated tests pass; 40 sign-ins in a row from one address succeed and a password is blocked after 10 wrong tries; all four assignment types open; unknown addresses go to the start page; the Dark theme passed an automatic text contrast check on the student screens.
- Lesson XP now follows accuracy (all correct: 90, guessing: 40).
- Not re-checked in the browser: the publish screen's new missing-items warning, and the Sentence Builder card being hidden.

## Summary

The main learning, teaching and admin flows work. **Fix three problems before real students use the app**: the sign-in limit, assignments that cannot be opened, and the Dark theme.

- Tested: the local app (`localhost:3000`) with the eight XP and streak fixes, which are **not yet committed**, so the live site does not have them.
- Automated tests: 98 of 98 pass.
- Server: 117 checks. The first run had failures caused by wrong test values; re-run with correct values, they behaved as intended.
- Screens: driven in the built-in browser by script, for guest, student, teacher, admin and the three demo logins.
- Nothing was changed in the app's code during this test.

## Bugs to fix

### High

| # | Problem | What happens | Suggested fix |
|---|---|---|---|
| 1 | **Sign-in limit is per internet connection** | 20 sign-ins per 15 minutes and 30 new guests per hour for each IP address. A school usually shares one address, so a class signing in together would be locked out. Reproduced locally: "Too many requests". | Count failed attempts per account, and raise the per-address limits a lot. |
| 2 | **Students cannot open most assignments** | Video, arcade and custom-game assignments send the student back to Learn. Only lesson assignments open. Teachers can still create all four. | Reopen those screens for assignments, or remove those choices from the teacher's form. |
| 3 | **Dark theme is unreadable** | Text turns light but the page and top bar stay light. Checked on desktop and phone size. High contrast is fine. | Give Dark theme a dark background on the newer screens. |

### Medium

| # | Problem | What happens | Suggested fix |
|---|---|---|---|
| 4 | AI chapter draft may not be publishable | From short material the AI wrote 2 reading lines, but publishing needs 4. The warning only appears after pressing "Yes, publish". | Have the AI always write 4 or more, and warn before the publish button. |
| 5 | Blank page | A mistyped address, or a student opening `#teacher`, `#admin` or `#studio`, shows an empty screen. | Send them to their home page. |
| 6 | "Forgot password?" does not work | It needs Supabase, which this setup does not use. An admin can still reset a password under People. | Hide the link, or tell students to ask an admin. |
| 7 | Guessing earns full lesson XP | A lesson finished by random tapping (24% accuracy, 74 mistakes) earned 90 XP. | Scale XP by accuracy. |

### Low

| # | Problem |
|---|---|
| 8 | Sentence Builder has no sentences in 10 of the 41 built-in courses. |
| 9 | After playing Adventure, a hidden error ("Cannot close a closed AudioContext") repeats on each screen change. Nothing visible breaks. |
| 10 | A student can open the empty Parent page by typing `#parent`. No data is shown. |
| 11 | The quiz result screen offers only "Try again", with no "Back to course" button. |
| 12 | The phone's bottom bar has no Rewards button (the XP chip still leads there). |

## What worked

| Area | Checked |
|---|---|
| Accounts | Guest, register, sign in and out, wrong-password and wrong-role refusals, progress kept after signing back in, demo logins |
| Learn | Course topics to completion, notes, quiz, flashcards, podcast controls, source, a published teacher chapter |
| Practice | Four mini-games start and respond, conversation practice to the end, letter lesson to completion, level test to completion, writing and dictation screens, revision, study materials |
| Adventure and games | Adventure level starts and runs, Greeting Gardens loads, server accepts a finished level |
| Rewards | XP, level-up, badges, avatars, daily goal data, streak calendar, one payment per activity |
| AI | Ask Layla, AI Tutor, live call with XP, chapter draft, AI change, publish |
| Social | Friend code, add, nudge, remove, leaderboard |
| Teacher | Create classroom, assign, custom game, progress and class averages, student detail, leaderboard setting |
| Admin | Overview, people, create account, reset password, courses, settings tab, activity log, Course Studio |
| Security | Students and teachers blocked from admin and Studio data; signed-out visitors get no data |
| Phone layout | No sideways scrolling on the student screens checked |

## Not tested

- Real Google sign-in and the live Vercel site.
- Microphone and speaking, and whether audio sounds right.
- A whole Adventure level played by hand.
- Studio with PDF or PowerPoint files, scanned pages, or "Many chapters".
- Parent portal and teacher recordings (they need Supabase).
- Printing, CSV export, animation smoothness, real phones and Safari.
- Two students sharing one browser (covered by an automated test only).
- Unpublishing and deleting a chapter through the screen.

## Before going live

- Turn demo logins off on the live site. When they are on, the login page shows their passwords.
- The local database now holds test accounts and classes made during this test. The published test chapter was deleted.
