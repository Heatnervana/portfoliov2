# John Patrick Yadao: portfolio

My portfolio, built as one long 3D circuit board. Scrolling moves a camera
along the board from stop to stop, and each stop prints its own object out of
the board. The name of each stop stands on the board in block letters that you
can pick up and throw. The text sits in an ordinary page below the scene.

![The Start stop: a chip with the initials JP floating above a white circuit board](docs/preview.jpg)

## The stops

| Stop | What is there |
|---|---|
| Home | Who I am, a short animation of how I build (spec, tests, code) and the AI tools I use. |
| Projects | A list wired to a stage. Pick a project and a short animation acts out what it does, and its model lifts off the board. Scrolling moves through the projects one by one. "View project" opens a walkthrough of how it works. The steps play in turn, or choose one. |
| Experience | Where I have worked, newest first, each with a small animation of the work, then my apps, IT support and degree. |
| Method | How I build: AI-driven development in five steps, from the spec to a security audit and final check. Each step has a small drawing, and they play in turn. Choose a step to play it again. |
| Toolkit | My skills as four stacked layers. Choosing a focus area sends a signal through them and lights the skills it uses. |
| Contact | My links, and the kinds of work I am open to. A contact form takes the place of the drawing once there is an email address or form service. |

Scroll to travel along the board, pick a stop in the menu, or press the left and right arrow keys to go one stop back or forward.

The animations play each time you come to a stop. The board moves for a few seconds when you
arrive, then comes to rest. The reasons
behind the look are in [DESIGN.md](DESIGN.md).

The round button in the corner opens a chat with a bot. Visitors type a question, in English or
simple Taglish, or pick one. It is not an AI: it looks for words it knows and shows the reply
prepared for them. It also has small talk, jokes, the time and simple sums. It needs no server or API key, and nothing typed is sent or saved.

## Projects shown

- **Voucher Library Tracking System**: a web app that finds an office's payment vouchers in one search.
- **TindahanPOS**: a point of sale for sari-sari stores that works without internet.
- **Sakay Lakad**: a travel app that shows how to get somewhere, ride by ride.
- **AI Agents**: a chatbot that is live on this site, plus a RAG chatbot (Office Handbook Assistant) and
  an AI agent (IT Help Desk Agent) that are planned.

## Built with

- [React 19](https://react.dev) and [Vite 7](https://vite.dev)
- [three.js](https://threejs.org) for the 3D board
- [cannon-es](https://pmndrs.github.io/cannon-es/) for the physics of the block letters
- [Tailwind CSS 4](https://tailwindcss.com) for the page styles
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- [Archivo](https://fonts.google.com/specimen/Archivo), served from the site itself

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.19 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site with live reload |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Serves the built site to check it |
| `npm run lint` | Checks the code with ESLint |

## Where to change things

| To change | Edit |
|---|---|
| Name, role, CV, email, links, projects, skills | `src/data/site.js` |
| What the bot answers, and the words it knows | `src/data/questions.js` |
| Jokes, fun facts and other small talk | `src/data/chatter.js` |
| Your jobs and experience, for the Experience section and the bot | `jobs` and `experience` in `src/data/site.js` |
| How the bot matches a typed question | `src/library/understand.js` |
| The drawing for each project step | `src/components/StepDrawings.jsx` |
| The drawing for each job | `src/components/JobDrawings.jsx` |
| Stop names | `src/data/stops.js` |
| Colours of the page and the board | the top of `src/index.css` |
| How the block letters look and behave | `src/scene/letters.js` |
| The 3D objects | `src/scene/objects.js` |
| Camera, board and traces | `src/scene/board.js` |
| Page styles | `src/index.css` |

In `src/data/site.js`, any value left as `null` is left off the site until it
is filled in. The contact form appears once there is an email address or a form
service to send to.

The block letters are built from letter shapes stored in
`src/scene/glyphs.json`. It holds capitals, digits and `& + - . ! ? '`. To add
a character or change the weights, edit `scripts/make-glyphs.mjs` and run:

```sh
node scripts/make-glyphs.mjs
```

## Accessibility

- All content is real text, so it works with a screen reader and the keyboard.
- With "reduce motion" turned on, the camera does not travel, objects do not animate
  and the block letters stay in place.
- Without WebGL, the site leaves out the 3D board and shows only the text.
