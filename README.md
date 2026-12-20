# Python DSA roadmap

A 16-day, 96-hour Python data structures and algorithms plan (LEARNSQUARE × SRMIST) as a web app: a 6-day, 36-hour
foundation phase followed by the 10-day, 60-hour core plan. Each day lists matching LeetCode problems that open on
leetcode.com, and you can write and run Python in the browser. No login needed.

- **Frontend:** React 19, TypeScript, Vite, React Router
- **Saving:** your browser (localStorage), with Export and Import buttons for backups
- **Code runner:** Brython (Python in the browser), loaded from a CDN the first time you open the Code page
- **Hosting:** Vercel (static build, SPA rewrite in `vercel.json`)

## Project structure

```
src/
  data/          roadmap.json (10 core days, 50 problems, extra problems, lesson links),
                 foundation.json (6 foundation days, exercises, LeetCode problems, checks),
                 starters.json (starter code and expected output for the 50 core problems)
  context/       ProgressContext, stores.ts (saving to localStorage)
  lib/           pyRunner.ts (Brython), progressMath.ts (stats, streak), backup.ts (export and import), dates.ts
  hooks/         useTimer.ts, useCountUp.ts
  components/    Header, StatsCards, UpNext, DayNav, DayPanel, FoundationPanel, Section, ProblemRow, LcRow,
                 CheckRow, RevisitQueue, Timer, OutputPanel, Footer, Icon
  pages/         RoadmapPage (/ and /day/:day), CodePage (/code and /code/:id)
  styles/        global.css (theme)
vercel.json      SPA rewrite
```

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On <https://vercel.com/new>, import the repository. Vercel detects Vite; the defaults are right
   (build command `npm run build`, output directory `dist`).
3. Click **Deploy**. There is nothing else to configure: no accounts, keys or environment variables.

Or deploy from the terminal with `npx vercel`.

## Where progress is saved

There is no login. Ticks, revisit flags, streak and the code you write are saved in your browser (localStorage),
so they stay on that browser and device. Use **Export** in the page footer to download a backup file, and
**Import** to load it in another browser or device. Clearing your browser data erases progress, so export now and then.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Type-check only |

## Notes

- The Python runner is Brython, so most of the standard library works, but it is not CPython. An endless loop
  freezes the tab; refresh to recover.
- Lesson links point to NeetCode's *DSA for Beginners* and *Advanced Algorithms* courses, and each problem
  links to NeetCode's solution page. Some lessons may need a NeetCode account.
- Every LeetCode problem opens on leetcode.com in a new tab (in your own logged-in account). Tick it in the tracker once LeetCode accepts it.
- Problem difficulty labels and the example tests were written by hand from LeetCode's examples.
