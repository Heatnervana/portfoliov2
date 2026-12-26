// Everything you need to edit lives in this file.
// Any value left as null is left off the site until it is filled in.

export const profile = {
  firstName: "John",
  middleName: "Patrick",
  lastName: "Yadao",
  role: "AI-Native Developer",

  // Put the file in /public, then write its path, e.g. "/cv.pdf".
  cv: null,
  email: null,

  // Optional: a form service URL that accepts JSON, e.g. Formspree.
  // Without one, the contact form opens the visitor's email app instead.
  // With neither this nor an email address, the form is left off the site.
  contactEndpoint: null,
};

export const canReceiveMessages = Boolean(profile.contactEndpoint || profile.email);

// Listed at the first stop, and shown around the chip when it opens. Logos are in /public/logos.
// Around the chip they go clockwise from the bottom left.
export const aiTools = [
  { name: "Hermes", logo: "/logos/hermes.svg" },
  { name: "Kimi", logo: "/logos/kimi.svg" },
  { name: "Codex", logo: "/logos/codex.svg" },
  { name: "Claude Code", logo: "/logos/claude-code.svg" },
  { name: "Gemini", logo: "/logos/gemini.svg" },
  { name: "Qwen", logo: "/logos/qwen.svg" },
  { name: "Python", logo: "/logos/python.svg" },
];

// Facebook has a button of its own on Home and in Contact.
export const socials = [
  { name: "Facebook", url: "https://www.facebook.com/john.patrick.yadao.2024" },
  { name: "LinkedIn", url: null },
  { name: "GitHub", url: null },
];

export const bio =
  "I'm a Computer Engineering graduate who builds software with AI coding agents. I also do hands-on IT support, including fixing network problems.";

// Where I have worked, newest first. Shown in Experience and by the bot.
//   id       also finds its drawing in src/components/JobDrawings.jsx
//   kind     "Job" or "Internship"
//   when     a year, or the months and the year
//   location optional: the office or the town
//   detail   optional: what else to say about it
//   tasks    optional: what I did there, one line each
//   length   optional: how long it lasted
//   built    optional: a system I worked on there. tech is what it was made with,
//            and project is the id of the project to open
export const jobs = [
  {
    id: "ppa",
    kind: "Job",
    when: "2026",
    place: "Philippine Ports Authority (PPA)",
    location: "Port of Ozamiz, Port Area, Baybay Triunfo, Ozamiz City",
    role: "Clerk IV",
    detail:
      "I also do IT support there. I scan the vouchers, rename the files and upload them to the system I developed.",
    built: {
      name: "Voucher Library Tracking System",
      detail:
        "I developed it with AI-driven development, using AI agents (Claude Code and Codex) and agent skills. Anyone in the office who needs a voucher can look it up and get a copy without asking me.",
      project: "voucher-tracking",
    },
  },
  {
    id: "hofilena",
    kind: "Job",
    when: "March to July 2026",
    place: "Hofileña Hospital",
    location: "Pagadian City, Zamboanga del Sur",
    role: "IT Staff",
    tasks: [
      "Managed the hospital's computers, network, CCTV and servers.",
      "Installed, set up and maintained the Hospital Information System (HIS) and the Hospital Ancillary System (HAS).",
      "Solved hardware and software problems for all departments, including the X-ray PCs.",
      "Worked with the departments to improve IT support.",
    ],
  },
  {
    id: "pia",
    kind: "Internship",
    when: "2024",
    place: "Philippine Information Agency (PIA)",
    location: "Main office: PIA Building, Visayas Avenue, Diliman, Quezon City",
    role: "IT support",
    length: "360 hours over three months",
    built: {
      name: "Fleet Management System",
      detail: "I helped develop this system for tracking vehicles.",
      tech: ["HTML", "CSS", "JavaScript", "CodeIgniter"],
    },
  },
];

// Shown in Contact and by the bot.
export const availability =
  "I'm available for full-time roles, freelance, and collaborations.";

// One part for each panel at the first stop, where it is acted out.
export const statement = ["First the spec,", "then the tests,", "then I build with AI."];

// uses lists the skills each one lights up in the toolkit, by the names in skills below.
export const focusAreas = [
  {
    name: "Development with AI coding agents",
    uses: ["Claude Code", "Codex", "MCP & skills", "Git"],
  },
  {
    name: "MCP, agent skills and RAG",
    uses: ["MCP & skills", "RAG", "Python", "AI / ML"],
  },
  {
    name: "Full-stack web development",
    uses: ["JavaScript", "React", "Node.js", "REST APIs", "SQL", "Git"],
  },
  {
    name: "IT systems & infrastructure",
    uses: ["IT Support", "Networking", "Linux", "Troubleshooting"],
  },
];

export const method =
  "Coding agents do much of the typing while I decide what gets built. The spec tells them what to make, the tests tell us both when it works, and I review the result.";

// How a feature gets built, in order. The names also find the drawings in
// src/components/BuildSteps.jsx.
export const workflow = [
  {
    name: "Specify",
    detail:
      "Spec-driven development (SDD): I write down what it should do, including its security rules, then plan it and split it into tasks with Spec Kit.",
  },
  {
    name: "Test",
    detail:
      "Test-driven development (TDD): each behaviour starts as a test that fails.",
  },
  {
    name: "Build",
    detail:
      "Claude Code and Codex write code with me, using agent skills and MCP tools.",
  },
  {
    name: "Secure",
    detail:
      "Security audit: I check AI-written code for common flaws, risky dependencies and leaked secrets.",
  },
  {
    name: "Check",
    detail:
      "I test the result and review it against the spec before it counts as done.",
  },
];

// One entry per project. What each field is for:
//   category   the kind of work, e.g. "Web app" or "Networking"
//   status     optional: where it stands, e.g. "in use" or "prototype". null shows nothing
//   tagline    one line: what it does for someone
//   summary    two or three sentences: the problem, and what you built
//   facts      up to three specifics, e.g. { value: "40", label: "PCs supported" }
//   kinds      the types of work it covers, shown instead of facts, with a sample of each. Once a
//              sample is built, set live to true. source is what a reply is based on. Only the bot on this site has a button to open it
//   techTitle  optional: the heading over tech, instead of "Built with"
//   steps      how it works from start to finish, in order. Each has a short title and a
//              sentence. The title also finds its drawing in src/components/StepDrawings.jsx.
//              A step without one shows its title instead
//   role       what you did yourself
//   image      a file in /public, e.g. "/projects/inventory.jpg", or null for no picture
//   wideImage  optional landscape picture for the opened project
export const projects = [
  {
    id: "voucher-tracking",
    name: "Voucher Library Tracking System",
    category: "Web app",
    status: null,
    tagline: "Finds an office's payment vouchers in one search.",
    summary:
      "A shared library for scanned payment vouchers. Staff search by voucher number, check number or payee and open the PDF from an office PC or phone. Text recognition reads the amount from each scan, and anything it can't read is flagged for an administrator to fill in.",
    facts: [
      { value: "OCR", label: "Reads amounts from scans" },
      { value: "2 roles", label: "Staff and administrators" },
      { value: "Private", label: "Runs on the office's own PC" },
    ],
    steps: [
      {
        title: "Upload",
        detail: "An administrator uploads a batch of voucher PDFs.",
      },
      {
        title: "Read",
        detail: "The system reads the amount on each first page in the background.",
      },
      {
        title: "Review",
        detail: "The administrator checks the batch, corrects anything unclear and saves it.",
      },
      {
        title: "Search",
        detail: "Staff search the library and open the voucher they need.",
      },
      {
        title: "Keep track",
        detail: "Deleted vouchers go to a recycle bin, and changes are kept in an activity history.",
      },
    ],
    role: "Sole developer, with Claude Code, Codex, SDD and TDD",
    tech: ["Laravel", "PHP", "SQLite", "Tailwind CSS", "Vite", "Tesseract OCR"],
    image: null,
    liveUrl: null,
  },
  {
    id: "tindahan-pos",
    name: "TindahanPOS",
    category: "Desktop app",
    status: null,
    tagline: "A point of sale for sari-\u2060sari stores that works without internet.",
    summary:
      "A Windows till for small Philippine stores, built to keep selling through brownouts and dropped connections. It handles barcode scans, items sold by piece, pack or weight, cash, and recorded GCash or Maya payments. It has not been used in a real store yet.",
    facts: [
      { value: "Offline", label: "No internet needed" },
      { value: "3 ways", label: "Sell by piece, pack or weight" },
      { value: "Barcodes", label: "Scan items or search for them" },
    ],
    steps: [
      {
        title: "Open the shift",
        detail: "The cashier opens a shift with the starting cash.",
      },
      {
        title: "Scan",
        detail: "Items are scanned or searched, then added to the cart.",
      },
      {
        title: "Take payment",
        detail: "The cashier takes payment and the till works out the change.",
      },
      {
        title: "Save",
        detail: "The whole sale is saved in one step, so a power cut can't leave half a sale.",
      },
      {
        title: "Print and close",
        detail: "The receipt prints after saving, and the shift closes with a cash count.",
      },
    ],
    role: "Sole developer, with Claude Code, Spec Kit and TDD",
    tech: ["Electron", "React", "TypeScript", "SQLite", "Tailwind CSS"],
    image: null,
    liveUrl: null,
  },
  {
    id: "sakay-lakad",
    name: "Sakay Lakad",
    category: "Mobile app",
    status: null,
    tagline: "Shows you how to get there, ride by ride.",
    summary:
      "A travel app for finding places in the Philippines and the way to reach them. Each route lists what to ride, the sign to look for, where to get off, and the cost and time. The demo uses made-up places and runs in the browser while the Android version is being set up.",
    facts: [
      { value: "Offline", label: "Saved routes open without signal" },
      { value: "2 ways", label: "Commute or own vehicle" },
      { value: "No account", label: "Needed to save a route" },
    ],
    steps: [
      {
        title: "Find a place",
        detail: "Search for a place or browse by category.",
      },
      {
        title: "Pick how to go",
        detail: "Choose to commute or use your own vehicle.",
      },
      {
        title: "Check the trip",
        detail: "Check the fare, travel time and effort before leaving.",
      },
      {
        title: "Ride by ride",
        detail: "Follow the numbered steps from ride to ride.",
      },
      {
        title: "Keep the route",
        detail: "Save the route to the device and open it later without a connection.",
      },
    ],
    role: "Sole developer, with Codex and written specs",
    tech: ["React Native", "Expo", "TypeScript", "SQLite", "Zod"],
    image: null,
    liveUrl: null,
  },
  {
    id: "ai-agents",
    name: "AI Agents",
    category: "Chatbots, RAG chatbots and AI agents",
    status: "one live, two planned",
    tagline: "Assistants that answer questions and get tasks done.",
    summary:
      "A chatbot talks with people. An AI agent goes further and uses tools to finish a task. A RAG chatbot looks things up in your own documents before it answers, so the reply comes from them and not from guesswork.",
    facts: [],
    kinds: [
      {
        name: "Chatbot",
        sample: {
          name: "The bot on this site",
          live: true,
          detail:
            "Answers questions about my work, typed in English or simple Taglish. It matches the words it knows to replies prepared in advance, so it does not use AI.",
          ask: "Pwede ka ba i-hire?",
          reply: availability,
          tech: "JavaScript and React",
        },
      },
      {
        name: "RAG chatbot",
        sample: {
          name: "Office Handbook Assistant",
          live: false,
          detail:
            "Will answer staff questions about leave, forms and office rules. It will search the handbook first, then show the page each answer came from.",
          ask: "How do I file for leave?",
          reply: "Fill in the leave form and give it to your supervisor three days before.",
          source: "Employee handbook, page 12",
          tech: "Python, a language model and document search",
        },
      },
      {
        name: "AI agent",
        sample: {
          name: "IT Help Desk Agent",
          live: false,
          detail:
            "Will take a report of a computer or network problem, run basic checks, suggest a fix and write the ticket. It will ask a person before it changes anything.",
          ask: "The front desk PC has no internet.",
          reply: "I checked: its network cable is unplugged. Plug it back in. Should I also write a ticket?",
          source: "Checked the PC, the cable and the router",
          tech: "Python, a language model and MCP tools",
        },
      },
    ],
    steps: [
      {
        title: "Ask",
        detail: "Someone asks a question or gives a task.",
      },
      {
        title: "Look up",
        detail: "The assistant searches the documents for the parts that matter.",
      },
      {
        title: "Act",
        detail: "If the task needs an action, it picks a tool and uses it.",
      },
      {
        title: "Answer",
        detail: "It replies, and shows which document the answer came from.",
      },
      {
        title: "Hand over",
        detail: "If it can't find an answer, it says so and passes the question to a person.",
      },
    ],
    role: "Sole developer, with Claude Code",
    techTitle: "Tools, used and planned",
    tech: ["JavaScript", "React", "Python", "LLMs", "RAG", "MCP"],
    image: null,
    liveUrl: null,
  },
];

// The 16 chips at the Toolkit stop. One that is also in aiTools shows the logo from there.
export const skills = [
  { name: "Claude Code", category: "AI", logo: "/logos/claude-code.svg" },
  { name: "Codex", category: "AI", logo: "/logos/codex.svg" },
  { name: "MCP & skills", category: "AI", logo: "/logos/mcp.svg" },
  { name: "RAG", category: "AI", logo: "/logos/rag.svg" },
  { name: "JavaScript", category: "Web", logo: "/logos/javascript.svg" },
  { name: "React", category: "Web", logo: "/logos/react.svg" },
  { name: "Node.js", category: "Web", logo: "/logos/nodejs.svg" },
  { name: "REST APIs", category: "Web", logo: "/logos/rest-api.svg" },
  { name: "Python", category: "Code and data", logo: "/logos/python.svg" },
  { name: "SQL", category: "Code and data", logo: "/logos/sql.svg" },
  { name: "AI / ML", category: "Code and data", logo: "/logos/ai-ml.svg" },
  { name: "Git", category: "Code and data", logo: "/logos/git.svg" },
  { name: "IT Support", category: "IT", logo: "/logos/it-support.svg" },
  { name: "Networking", category: "IT", logo: "/logos/networking.svg" },
  { name: "Linux", category: "IT", logo: "/logos/linux.svg" },
  { name: "Troubleshooting", category: "IT", logo: "/logos/troubleshooting.svg" },
];

// The rest of the Experience section, also told by the bot.
//   projects  optional: projects to open
//   go        optional: a button to another section
export const experience = [
  {
    name: "Software",
    detail:
      "Built three apps on my own with AI coding agents: a web app, a Windows desktop app and a mobile app.",
    projects: projects.filter(({ id }) => id !== "ai-agents"),
  },
  {
    name: "IT support",
    detail: "Hands-on support, including fixing network problems.",
    go: { label: "See my IT skills", stop: "skills" },
  },
  {
    name: "Education",
    detail: "Computer Engineering graduate.",
  },
];
