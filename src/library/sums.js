// Works out a typed sum such as "12 x 8", "what is 20% of 150" or "(4 + 6) / 2".
// Gives null when the text is anything other than a sum.

const asking = /^(what is|whats|what's|how much is|calculate|compute|solve|magkano ang|ano ang)\s+/;

const symbols = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(asking, "")
    .replace(/[=?\s]+$/, "")
    .replace(/(\d),(?=\d{3}(\D|$))/g, "$1")
    .replace(/divided by|\u00f7/g, "/")
    .replace(/multiplied by|times|\u00d7|x/g, "*")
    .replace(/plus/g, "+")
    .replace(/minus|\u2212/g, "-")
    .replace(/(%|percent)\s*of/g, "/100*")
    .replace(/\s+/g, " ");

export function sum(typed) {
  const text = symbols(typed);
  // A number that starts with 0 is more likely a phone number.
  if (!/^[\d.+\-*/() ]+$/.test(text) || !/\d\s*\)*\s*[+\-*/]/.test(text) || /(^|[^\d.])0\d/.test(text)) return null;
  const parts = text.match(/\d+(\.\d+)?|[+\-*/()]/g);
  if (parts.join("") !== text.replaceAll(" ", "")) return null;

  let at = 0;
  const value = () => {
    const part = parts[at];
    at += 1;
    if (part === "-") return -value();
    if (part === "(") {
      const inside = total();
      if (parts[at] !== ")") return NaN;
      at += 1;
      return inside;
    }
    return /^\d/.test(part ?? "") ? Number(part) : NaN;
  };
  const product = () => {
    let result = value();
    while (parts[at] === "*" || parts[at] === "/") {
      at += 1;
      result = parts[at - 1] === "*" ? result * value() : result / value();
    }
    return result;
  };
  function total() {
    let result = product();
    while (parts[at] === "+" || parts[at] === "-") {
      at += 1;
      result = parts[at - 1] === "+" ? result + product() : result - product();
    }
    return result;
  }

  const result = total();
  if (at < parts.length) return null;
  if (Number.isNaN(result)) return /\/\s*0/.test(text) ? Infinity : null;
  return result;
}
