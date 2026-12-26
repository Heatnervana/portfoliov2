import { again, chatter, urgent } from "../data/chatter";
import { nods, questions, smallTalk, unknownTopics } from "../data/questions";
import { sum } from "./sums";

// Finds the reply that fits a typed question by the words in it. There is no AI in this.

const clean = (text) =>
  text
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

// One letter wrong, missing, extra or swapped with the next one.
function nearly(a, b) {
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  const rest = (word, from) => word.slice(from);
  return (
    rest(a, i + 1) === rest(b, i + 1) ||
    rest(a, i + 1) === rest(b, i) ||
    rest(a, i) === rest(b, i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(a, i + 2) === rest(b, i + 2))
  );
}

const has = (text, phrase) => ` ${text} `.includes(` ${phrase} `);

// A phrase of two words counts for four and one of three for nine, so the closer match wins.
function score(text, tokens, { words, hints = [] }) {
  const misspelt = (word) => tokens.some((token) => nearly(token, word));
  let total = 0;
  for (const word of new Set(words.map(clean))) {
    if (has(text, word)) total += word.split(" ").length ** 2;
    else if (misspelt(word)) total += 0.9;
  }
  if (hints.some((hint) => has(text, hint) || misspelt(hint))) total += 0.5;
  return total;
}

const rank = (entries, text) => {
  const tokens = text.split(" ");
  return entries
    .map((entry) => ({ id: entry.id, points: score(text, tokens, entry) }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points);
};

// Gives { reply } with the id of what to say, and for "which" the options. last is the id of the
// reply before this one.
export function understand(typed, last) {
  const text = clean(typed);
  if (urgent.words.some((phrase) => has(text, phrase))) return { reply: urgent.id };
  if (sum(typed) !== null) return { reply: "sums" };
  if (again.includes(text) && chatter.some(({ id }) => id === last)) return { reply: last };
  if (nods.includes(text)) return { reply: "nod" };
  if (unknownTopics.some((topic) => has(text, topic))) return { reply: "unsure" };

  const ranked = rank(questions, text);
  const [aside] = rank(chatter, text);
  // A question about the work wins when both fit equally well.
  if (aside && aside.points > (ranked[0]?.points ?? 0)) return { reply: aside.id };
  if (ranked.length) {
    const best = ranked.filter(({ points }) => points === ranked[0].points).map(({ id }) => id);
    return best.length === 1 ? { reply: best[0] } : { reply: "which", options: best };
  }
  const chat = Object.keys(smallTalk).find((kind) => smallTalk[kind].some((word) => has(text, word)));
  return { reply: chat ?? "unsure" };
}
