import { sum } from "../library/sums";
import { profile } from "./site";

// What the bot says to questions that are not about the work. Here "I" is the bot.
//   words     as in src/data/questions.js
//   answers   taken in turn, so asking again gives the next one
//   say       instead of answers: works out the reply from what was typed
//   question  optional: makes it one of the questions to pick
//   next      optional: the questions to offer after it

const name = `${profile.firstName} ${profile.middleName}`;
const pick = (list) => list[Math.floor(Math.random() * list.length)];

export const chatter = [
  {
    id: "joke",
    first: true,
    question: "Tell me a joke",
    words: ["joke", "jokes", "joke about", "a joke", "another joke", "funny", "make me laugh", "something funny", "patawa", "magpatawa", "biro"],
    answers: [
      "Why do programmers prefer dark mode? Because light attracts bugs.",
      "I would tell you a joke about UDP, but you might not get it.",
      "There are 10 kinds of people: those who understand binary and those who don't.",
      "Why was the computer cold? It left its Windows open.",
      "Why did the developer go broke? They used up all their cache.",
      "The Wi-Fi and I broke up. There was no connection.",
    ],
    next: ["fact", "experience"],
  },
  {
    id: "fact",
    question: "Tell me a fun fact",
    words: ["fact", "facts", "fun fact", "trivia", "something interesting", "something random", "random", "surprise me"],
    hints: ["tell me something"],
    answers: [
      "In 1947, engineers found a real moth stuck inside the Harvard Mark II computer. They taped it into the logbook as a bug that was actually found.",
      "Bananas are berries, but strawberries are not.",
      "An octopus has three hearts and blue blood.",
      "The first webcam watched a coffee pot at Cambridge University, so people could see if it was empty before walking over.",
      "Python is named after the comedy group Monty Python, not the snake.",
    ],
    next: ["joke", "tools"],
  },
  {
    id: "feeling",
    words: ["how are you", "how are u", "how r u", "how are you doing", "how is it going", "hows it going", "how is your day", "hows your day", "whats up", "what is up", "kumusta ka", "kamusta ka", "musta ka", "okay ka lang"],
    answers: ["Running well, thank you! How can I help?", "Still well. No bugs so far today."],
  },
  {
    id: "name",
    words: ["your name", "what is your name", "whats your name", "do you have a name", "pangalan mo", "ano pangalan mo", "ano ang pangalan mo"],
    answers: [`I'm ${name}'s bot. I don't have a name of my own.`],
    next: ["about", "bot"],
  },
  {
    id: "maker",
    words: ["who made you", "who built you", "who created you", "who programmed you", "who is your creator", "who made this", "who built this", "who made this website", "sino gumawa sayo", "sino ang gumawa"],
    answers: [`${name} did, with Claude Code. I'm made with JavaScript and React.`],
    next: ["agents", "method"],
  },
  {
    id: "abilities",
    words: ["what can you do", "what do you do", "what can i ask", "what should i ask", "what can you answer", "ano kaya mo", "ano ang kaya mong gawin"],
    hints: ["help"],
    answers: [
      `I can tell you about ${name}'s apps, experience, tools and how to get in touch. I can also tell a joke or a fun fact, give the time and date, do a sum, flip a coin or roll a dice.`,
    ],
  },
  {
    id: "time",
    words: ["what time is it", "whats the time", "what is the time", "time now", "current time", "the time", "tell me the time", "anong oras", "anong oras na", "ano oras na"],
    say: () => `It's ${new Date().toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" })} by the clock on your device.`,
  },
  {
    id: "date",
    words: ["what day is it", "what day is today", "what is today", "what is the date", "whats the date", "what date", "what date is it", "date today", "todays date", "what year is it", "what month is it", "anong petsa", "anong araw", "anong araw ngayon"],
    say: () => `Today is ${new Date().toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}, by the calendar on your device.`,
  },
  {
    id: "coin",
    words: ["coin", "flip a coin", "toss a coin", "heads or tails", "coin flip", "cara y cruz"],
    say: () => `I flipped a coin: ${pick(["heads", "tails"])}.`,
  },
  {
    id: "dice",
    words: ["dice", "roll a dice", "roll a die", "roll the dice", "random number", "pick a number", "give me a number"],
    say: () => `I rolled a dice: ${pick([1, 2, 3, 4, 5, 6])}.`,
  },
  {
    id: "favourite",
    words: ["your favorite", "your favourite", "favorite color", "favourite colour", "favorite food", "favorite movie", "favorite song", "favorite music", "favorite game", "do you like", "paborito", "paborito mo", "paborito mong"],
    answers: [
      "I'm a bot, so I don't have favourites. If I had to pick a colour, it would be the blue on this site.",
      `Still no favourites, sorry. For ${name}'s, you would have to ask in person.`,
    ],
  },
  {
    id: "body",
    words: ["are you hungry", "do you eat", "did you eat", "have you eaten", "do you sleep", "are you tired", "do you dream", "kumain ka na", "kumain ka na ba", "natutulog ka ba", "pagod ka na ba"],
    answers: ["I don't eat or sleep. A web browser is all I need."],
  },
  {
    id: "love",
    words: ["i love you", "love you", "do you love me", "marry me", "mahal kita", "i miss you", "crush"],
    answers: ["That's kind of you! I'm only a small program, but I'm happy to answer your questions."],
  },
  {
    id: "life",
    words: ["meaning of life", "purpose of life", "why are we here"],
    answers: ["42, according to The Hitchhiker's Guide to the Galaxy. I have nothing better to add."],
  },
  {
    id: "future",
    words: ["take our jobs", "take my job", "take over the world", "take over", "replace developers", "replace programmers", "replace us", "replace humans"],
    answers: ["I can't see the future, and I can only tell a few jokes, so your job is safe from me."],
    next: ["method", "joke"],
  },
  {
    id: "bored",
    words: ["bored", "im bored", "boring", "nothing to do", "naiinip", "naiinip ako"],
    answers: ["Let's fix that. Ask me for a joke or a fun fact, or open one of the projects."],
    next: ["joke", "fact", "built"],
  },
  {
    id: "sad",
    words: ["im sad", "i am sad", "i feel sad", "sad", "lonely", "stressed", "im tired", "depressed", "malungkot", "malungkot ako", "pagod na ako"],
    answers: ["I'm sorry to hear that. I'm only a simple bot, so I can't help much, but talking to someone you trust can."],
  },
  {
    id: "motivate",
    words: ["motivate me", "motivation", "inspire me", "quote", "advice", "give me advice", "payo"],
    answers: [
      "Start with the smallest piece that works, then add to it. That goes for code and most other things.",
      "If you are stuck, write the problem down. Half of the answer is often in the question.",
    ],
  },
  {
    id: "outside",
    words: ["weather", "the weather", "raining", "is it raining", "umuulan", "news", "latest news", "balita", "who won", "score", "president", "stock price", "bitcoin", "search the web", "google"],
    answers: ["I can't look things up, so I don't know what is happening outside this site. A search engine will help you better."],
  },
  {
    id: "sing",
    words: ["sing", "sing a song", "sing me a song", "song", "dance", "poem", "story", "tell me a story", "kanta", "kumanta"],
    answers: ["I would be terrible at that. I do know a few jokes, though."],
    next: ["joke", "fact"],
  },
  {
    id: "tagalog",
    words: ["tagalog", "filipino", "taglish", "speak tagalog", "do you speak", "do you speak tagalog", "do you speak english", "marunong ka ba mag tagalog", "marunong ka mag tagalog"],
    answers: ["I understand some simple Taglish, but I reply in English."],
  },
  {
    id: "insult",
    words: ["stupid", "you are stupid", "dumb", "useless", "idiot", "you suck", "bobo", "tanga", "bad bot", "fuck", "fuck you", "shut up"],
    answers: ["Fair enough, I only know what I was taught. Try other words, or pick a question below."],
  },
  {
    id: "praise",
    words: ["good bot", "nice bot", "you are smart", "youre smart", "well done", "good job", "great job", "nice website", "nice site", "nice portfolio", "cool website", "ang galing", "galing", "ganda ng website"],
    answers: ["Thank you! That's good to hear."],
    next: ["built", "contact"],
  },
  {
    id: "holiday",
    words: ["merry christmas", "happy new year", "maligayang pasko", "happy holidays", "manigong bagong taon"],
    answers: ["Thank you, and the same to you!"],
  },
];

// Checked before anything else, so that it never gets a joke or a list of apps.
export const urgent = {
  id: "urgent",
  words: ["kill myself", "suicide", "suicidal", "want to die", "end my life", "hurt myself", "magpakamatay", "gusto ko nang mamatay", "gusto ko na mamatay"],
  answers: [
    "I'm really sorry you feel this way. I'm only a simple bot and can't help with this, but a person can. Please call your local emergency number or a crisis line now, or go to someone you trust.",
  ],
};

export const sums = {
  id: "sums",
  say: (typed) => {
    const result = sum(typed);
    if (!Number.isFinite(result)) return "That one has no answer: a number can't be divided by zero.";
    return `That makes ${result.toLocaleString("en", { maximumFractionDigits: 6 })}.`;
  },
};

// Typed on its own, one of these asks for the last kind of reply again.
export const again = ["another", "another one", "again", "more", "one more", "tell me another", "tell me another one", "next", "isa pa", "ulit"];
