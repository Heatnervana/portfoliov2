import { chatter, sums, urgent } from "./chatter";
import { availability, bio, experience, jobs, method, profile, projects, skills, socials, workflow } from "./site";

// What the bot can answer about the work. Everyday questions are in src/data/chatter.js. The facts come from src/data/site.js, so a change there shows up here
// as well.
//   question  what the visitor can press
//   words     what a typed question may contain. A phrase counts for more than a single word
//   hints     words that fit but are too general to beat a word above
//   answer    the paragraphs of the reply
//   list      optional: { name, detail } lines under the reply
//   go        optional: a button to a stop, a project or a web address
//   next      the questions to offer first after this one
//   first     offered when the chat opens

const name = `${profile.firstName} ${profile.middleName}`;
const facebook = socials.find((social) => social.name === "Facebook")?.url;
const contact = profile.email
  ? { label: "Email me", href: `mailto:${profile.email}` }
  : facebook
    ? { label: "Message me on Facebook", href: facebook }
    : { label: "Go to Contact", stop: "contact" };

// AI Agents is mostly planned, so it is not listed with the finished apps.
const agents = projects.find(({ id }) => id === "ai-agents");
const apps = projects.filter((project) => project !== agents);
const groups = [...new Set(skills.map(({ category }) => category))];
const skillNames = skills.map((skill) => skill.name);

// How to ask about each app. One that is not here is asked about by its name.
const about = {
  "voucher-tracking": {
    question: "What is the Voucher Library Tracking System?",
    words: ["voucher", "vouchers", "voucher tracking", "voucher library", "voucher library tracking", "ocr", "scanned", "cheque"],
  },
  "tindahan-pos": {
    words: ["tindahan", "tindahan pos", "pos", "point of sale", "sari sari", "store", "cashier", "till", "gcash", "barcode"],
  },
  "sakay-lakad": {
    words: ["sakay", "lakad", "sakay lakad", "travel", "commute", "commuting", "jeepney", "route", "routes", "fare", "mobile app"],
  },
};

export const greeting = `Hi! I'm ${name}'s bot. Ask me about the work here, or something random like a joke or 12 x 8. I'm not an AI, so I only know what I was taught.`;

export const replies = {
  hello: { answer: ["Hello! What would you like to know?"] },
  nod: { answers: ["Okay! What else would you like to know?", "Got it. Ask me anything else, or pick a question below."] },
  bye: { answer: ["Goodbye! Thanks for stopping by."] },
  thanks: { answer: ["You're welcome! Is there anything else you would like to know?"] },
  which: { answer: ["That could be more than one thing. Which of these do you mean?"] },
  unsure: {
    answers: [
      `Sorry, there is no reply prepared for that. Try other words, pick a question below, or ask ${name} directly.`,
      `I don't know that one either. ${name} can answer it, or you can pick a question below.`,
      "That one is beyond me too. I'm better at questions about the apps, tools and experience here.",
    ],
    go: contact,
  },
};

export const smallTalk = {
  hello: ["hi", "hello", "hey", "hii", "helo", "helloo", "yo", "good morning", "good afternoon", "good evening", "kumusta", "kamusta", "musta", "magandang"],
  bye: ["bye", "goodbye", "bye bye", "see you", "good night", "paalam", "ingat"],
  thanks: ["thanks", "thank", "thank you", "ty", "salamat"],
};

// Said with nothing else around it.
export const nods = ["ok", "okay", "k", "sige", "cge", "yes", "yeah", "yep", "oo", "opo", "no", "nope", "hindi", "nice", "cool", "wow", "great", "lol", "haha", "hahaha", "hehe", "i see", "got it"];

// Things the site says nothing about. A question with one of these gets an honest "no reply",
// even if another word in it is known.
export const unknownTopics = [
  "how much", "price", "pricing", "cost", "costs", "rate", "rates", "salary", "charge", "fee", "fees",
  "magkano", "presyo", "sahod", "how old", "age", "ilang taon", "years old", "how long does", "how long will", "how long would", "address",
  "do you live", "weakness", "weaknesses", "religion", "birthday", "nakatira", "girlfriend", "boyfriend", "married", "single", "password",
];

export const questions = [
  {
    id: "built",
    first: true,
    question: "What have you built?",
    words: ["built", "portfolio", "your work", "your projects", "your apps", "have you built", "have you made", "ginawa", "nagawa", "proyekto"],
    hints: ["build", "made", "make", "project", "projects", "app", "apps", "website", "gawa"],
    answer: ["These apps, each on my own with AI coding agents:"],
    list: apps.map((app) => ({ name: app.name, detail: app.tagline })),
    go: { label: "See my projects", stop: "projects" },
    next: apps.map(({ id }) => id),
  },
  {
    id: "experience",
    first: true,
    question: "What is your experience?",
    words: ["your experience", "work experience", "job experience", "years of experience", "years experience", "how many years", "how long have you", "work history", "resume", "cv", "work before", "worked before", "job before", "jobs before", "did you work", "had a job", "internship", "your internship", "in your internship", "during your internship", "how many hours", "how long was", "tracking vehicles", "track vehicles", "intern", "ojt", "ppa", "port of ozamiz", "ozamiz", "at ppa", "in ppa", "what do you do in ppa", "philippine ports authority", "ports authority", "hofilena", "hofilena hospital", "hospital", "hospital information system", "hospital ancillary system", "cctv", "x ray", "xray", "pagadian", "clerk", "clerk iv", "clerk 4", "current job", "your job", "where do you work", "what do you do at", "saan ka nagtatrabaho", "pia", "philippine information agency", "information agency", "fleet", "fleet management", "fleet management system", "codeigniter", "code igniter", "html", "css", "previous job", "past job", "past jobs", "previous work", "have you worked", "where have you worked", "qualified", "qualification", "qualifications", "strength", "strengths", "why should we hire you", "why should i hire you", "why hire you", "karanasan", "karanasan mo"],
    hints: ["experience", "experiences", "experienced"],
    answer: ["This is what I have done so far. For more details, send me a message."],
    list: [
      ...jobs.map(({ kind, when, place, location, role, detail, length, tasks = [], built }) => ({
        name: place,
        detail: [
          `${kind}, ${when}. ${role}${location ? `, ${location}` : ""}.`,
          detail,
          length && `It lasted ${length}.`,
          ...tasks,
          built && `${built.name}: ${built.detail}`,
          built?.tech && `Built with ${built.tech.join(", ")}.`,
        ]
          .filter(Boolean)
          .join(" "),
      })),
      ...experience.map(({ name, detail }) => ({ name, detail })),
    ],
    go: { label: "See my experience", stop: "experience" },
    next: ["contact", "built", "support", "tools"],
  },
  {
    id: "method",
    question: "How do you work with AI?",
    words: ["with ai", "use ai", "using ai", "process", "method", "workflow", "steps", "spec", "specs", "test", "tests", "testing", "tdd", "sdd", "security", "secure", "how do you work", "how do you build", "you work with ai", "paano ka gumawa", "paano ka gumagawa"],
    hints: ["ai", "do you work", "do you build", "paano ka", "paano mo"],
    answer: [method],
    list: workflow.map((step) => ({ name: step.name, detail: step.detail })),
    go: { label: "See the five steps", stop: "about" },
    next: ["tools", "agents", "built"],
  },
  {
    id: "tools",
    first: true,
    question: "What tools and skills do you use?",
    words: ["tool", "tools", "skill", "skills", "tech", "stack", "tech stack", "technology", "technologies", "programming", "language", "languages", "framework", "frameworks", "database", "claude", "node", "api", "apis", "mcp", "kasanayan", "marunong", ...skillNames],
    hints: ["do you use", "do you know", "code", "coding", "alam mo"],
    answer: ["The main ones, by the kind of work:"],
    list: groups.map((group) => ({
      name: group,
      detail: skills
        .filter(({ category }) => category === group)
        .map((skill) => skill.name)
        .join(", "),
    })),
    go: { label: "See my toolkit", stop: "skills" },
    next: ["support", "method"],
  },
  {
    id: "work",
    first: true,
    question: "Are you available for work?",
    words: ["available", "availability", "hire", "hire you", "hiring", "job", "jobs", "for work", "work for", "work with you", "work with us", "freelance", "freelancer", "full time", "collaborate", "collaboration", "opportunity", "opportunities", "open to", "trabaho", "bakante", "i need a website", "i need an app", "website for my", "app for my", "make me a", "build me a"],
    hints: ["work", "pwede ka"],
    answer: [availability],
    go: { label: "Go to Contact", stop: "contact" },
    next: ["contact", "support"],
  },
  {
    id: "contact",
    first: true,
    question: "How can I contact you?",
    words: ["contact", "contact you", "message", "message you", "reach", "reach you", "email", "facebook", "fb", "messenger", "phone", "number", "call", "talk to you", "chat with you", "makausap", "kontak"],
    answer: ["Send me a message and tell me what you need."],
    go: contact,
    next: ["work", "about"],
  },
  {
    id: "about",
    question: `Who is ${name}?`,
    words: ["who are you", "about you", "about yourself", "yourself", "background", "introduce", "graduate", "graduated", "degree", "course", "study", "studied", "school", "college", "sino", "sino ka", "john", "patrick", "john patrick"],
    answer: [bio],
    next: ["built", "tools"],
  },
  {
    id: "support",
    question: "Do you do IT support too?",
    words: ["support", "it support", "technical support", "network", "networks", "networking", "internet problem", "wifi", "router", "troubleshoot", "troubleshooting", "fix", "repair", "ayos"],
    answer: [`Yes. ${bio}`],
    go: { label: "See my toolkit", stop: "skills" },
    next: ["work", "about"],
  },
  {
    id: "agents",
    question: "Have you built chatbots or AI agents?",
    words: ["have you built chatbots", "have you built a chatbot", "have you built any chatbots", "have you built ai agents", "have you built an ai agent", "have you built a rag chatbot", "planned", "plans", "upcoming", "next project", "handbook", "handbook assistant", "help desk", "help desk agent", "chatbot", "chatbots", "agent", "agents", "ai agent", "ai agents", "rag", "what is rag", "rag chatbot"],
    answer: [agents.summary, "One chatbot is live. A RAG chatbot and an AI agent are planned:"],
    list: agents.kinds.map(({ name: kind, sample }) => ({
      name: `${sample.name} (${kind}, ${sample.live ? "live" : "planned"})`,
      detail: sample.detail,
    })),
    go: { label: `Open ${agents.name}`, project: agents.id },
    next: ["bot", "method"],
  },
  {
    id: "bot",
    question: "Is this bot an AI?",
    words: ["bot", "this bot", "robot", "are you a bot", "are you an ai", "are you ai", "are you real", "are you human", "is this an ai", "is this ai", "bot an ai", "this chatbot", "this chat", "human", "tao ka ba", "ai ka ba"],
    answer: [
      "No. It looks for words it knows in your question and shows the reply that fits. Nothing you type is sent or saved.",
    ],
    next: ["agents", "contact"],
  },
  ...apps.map((app) => ({
    id: app.id,
    question: `What is ${app.name}?`,
    ...about[app.id],
    words: [
      app.name,
      ...(about[app.id]?.words ?? []),
      // Tools in the toolkit are asked about there.
      ...app.tech.filter((tool) => !skillNames.includes(tool)),
    ],
    answer: [app.summary, `Built with ${app.tech.join(", ")}.`, `My role: ${app.role}.`],
    go: { label: `Open ${app.name}`, project: app.id },
    next: apps.map(({ id }) => id),
  })),
];

// Everything that can be picked, and everything that can be said.
const pickable = [...questions, ...chatter.filter(({ question }) => question)];
const byId = new Map(pickable.map((entry) => [entry.id, entry]));
export const findQuestion = (id) => byId.get(id);

const said = new Map([...questions, ...chatter, urgent, sums].map((entry) => [entry.id, entry]));
export const findReply = (id) => said.get(id) ?? replies[id];

// The words of a reply. before is how often it was given already.
export function wordsOf(id, typed, before) {
  const { say, answers, answer } = findReply(id);
  if (say) return [say(typed)];
  return answers ? [answers[before % answers.length]] : answer;
}

// What to offer after the questions already answered: what follows from the latest first.
export function suggest(answered, most) {
  const following = [...answered].reverse().flatMap((id) => findReply(id).next ?? []);
  const opening = pickable.filter(({ first }) => first).map(({ id }) => id);
  return [...new Set([...following, ...opening])].filter((id) => !answered.includes(id)).slice(0, most);
}
