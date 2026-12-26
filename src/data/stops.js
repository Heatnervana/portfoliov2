// The stops along the board, in order.
//   label   the name in the menu
//   print   the name standing on the board in block letters: regular weight first, bold second
// The colours are the same at every stop. They are set at the top of src/index.css.
export const stops = [
  { id: "hero", label: "Home", print: ["John Patrick", "Yadao"] },
  { id: "projects", label: "Projects", print: ["My", "Projects"] },
  { id: "experience", label: "Experience", print: ["My", "Experience"] },
  { id: "about", label: "Method", print: ["How I", "Build"] },
  { id: "skills", label: "Toolkit", print: ["The", "Toolkit"] },
  { id: "contact", label: "Contact", print: ["Say", "Hello"] },
];

// What stands on the Projects stop when one of them is opened. The ids match src/data/site.js.
export const projectPrints = [
  { id: "voucher-tracking", print: ["Voucher", "Tracking"] },
  { id: "tindahan-pos", print: ["Tindahan", "POS"] },
  { id: "sakay-lakad", print: ["Sakay", "Lakad"] },
  { id: "ai-agents", print: ["AI", "Agents"] },
];

export const PROJECTS = stops.findIndex(({ id }) => id === "projects");
