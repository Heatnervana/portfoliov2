# A calmer board: short design

**Why:** recruiters and clients should see quickly what John Patrick builds and
take it seriously. Today project details sit behind clicks, the colours change
at every stop, and the contact form cannot send.

## Approaches

1. Replace the 3D board with a plain page. Fastest to read, but loses the
   scrolling journey and the block letters.
2. **Keep the board and tone it down (chosen by John Patrick).** Stays
   memorable, but is still heavier than a plain page.

## Design

- **One colour scheme:** near-black on off-white with one blue accent, from
  UI/UX Pro Max's portfolio palette. The colours are set once, in
  `src/index.css`, and the 3D scene reads them from there.
- **Smaller scene:** a band above the text at every screen size. The text sits
  in an ordinary page column below it. The journey, the objects and the
  movable letters stay. The coloured sparks go.
- **Navigation:** links in the header on wide screens, a labelled bar at the
  bottom on phones.
- **Home:** the statement is acted out in three wired panels: a spec, tests that fail,
  then the code that makes them pass. The tools plug into one trace below.
- **Projects:** a list wired to one stage. The chosen project plays a short drawing
  of what it does, with its summary facts and tools beside it.
  Opening one shows everything in the page, in one step instead of two.
  Scrolling goes through the projects while the stage stays in place.
- **An opened project:** a walkthrough. Each step has its own drawing on the stage, and the
  trace between two steps fills while it plays. Choosing a step stops there.
- **Method:** one feature goes through the five steps. Its three rules are written, fail as
  tests, pass, are checked for safety and are signed off.
- **Experience:** added at John Patrick's request, between Projects and Method. The jobs are rows on one
  black panel, newest first, joined by a trace. Each has a small drawing that plays. Software, IT support and education are below it.
- **Toolkit:** the skills are four stacked layers with the systems at the bottom. Each focus
  area lights the skills it uses, listed under `focusAreas` in `src/data/site.js`.
- **Contact:** the three kinds of work on offer are wired to one chip, and visitors are pointed
  to Facebook. The contact form takes its place once an email address or form service is set.
- **Motion:** each section plays once every time the visitor comes to it, with no replay or
  pause button. Contact stands still. The board rests a few seconds after each arrival. The reasons are in `DESIGN.md`.
- **Chat bot:** a round button in the corner opens a chat. Visitors type a question or pick one. John
  Patrick chose fixed replies over an AI, which would need an API key and cost money to run. The
  bot matches known words, in English and simple Taglish, and says so when it has no reply. It says
  that it is not an AI. Its facts come from `src/data/site.js`, and its small talk from `src/data/chatter.js`, where "I" is the bot. A back arrow undoes one question.
- **Text:** left-aligned, not justified. Wording stays, apart from lines that
  describe the old colours.

## Not included

No invented numbers, testimonials or screenshots. Email, LinkedIn and CV stay
blank until they are provided.
