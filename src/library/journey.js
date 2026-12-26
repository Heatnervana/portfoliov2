import { useSyncExternalStore } from "react";
import { PROJECTS, stops } from "../data/stops";
import { prefersReducedMotion, scrollToStop } from "./motion";

// Turns the scroll position into a place on the board.
// position 0 is the first stop, 1 the second, and 1.5 is halfway between stops 1 and 2.
// project is the id of the opened project, or null for the overview.
// preview is the id of the project on the showcase stage. Its model lifts off the board.
export const journey = {
  position: 0,
  toolsOpen: false,
  project: null,
  preview: null,
};

const listeners = new Set();
let active = 0;
// The stop the arrow keys are heading for, while the page is still on its way there.
let aim = null;

const ease = (t) => t * t * (3 - 2 * t);

function locate(sections) {
  const y = window.scrollY;
  const view = window.innerHeight;
  const spans = sections.map((section) => {
    const top = section.offsetTop;
    return [top, Math.max(top, top + section.offsetHeight - view)];
  });
  for (let i = 0; i < spans.length - 1; i += 1) {
    const leave = spans[i][1];
    const arrive = spans[i + 1][0];
    if (y <= leave) return i;
    if (y < arrive) return i + ease((y - leave) / (arrive - leave));
  }
  return spans.length - 1;
}

const emit = () => listeners.forEach((listener) => listener());

export function startJourney() {
  const sections = stops.map(({ id }) => document.getElementById(id));
  const still = prefersReducedMotion();

  const update = () => {
    const exact = locate(sections);
    journey.position = still ? Math.round(exact) : exact;
    if (aim !== null && Math.abs(exact - aim) < 0.02) aim = null;
    const next = Math.round(exact);
    if (next !== active) {
      active = next;
      if (next !== 0) setTools(false);
      emit();
    }
  };

  // The left and right arrow keys go to the stop before and the stop after.
  // Typing in the form keeps the arrows for itself.
  const onKey = (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    // Pressed again on the way, the next stop is counted from where the page is heading.
    const to = Math.min(stops.length - 1, Math.max(0, (aim ?? active) + step));
    if (to === (aim ?? active)) return;
    event.preventDefault();
    visit(stops[to].id);
    aim = to;
  };
  // Scrolling by hand takes over from the keys.
  const letGo = () => {
    aim = null;
  };

  const resize = new ResizeObserver(update);
  resize.observe(document.body);
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("keydown", onKey);
  window.addEventListener("wheel", letGo, { passive: true });
  window.addEventListener("touchstart", letGo, { passive: true });
  update();

  return () => {
    resize.disconnect();
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("wheel", letGo);
    window.removeEventListener("touchstart", letGo);
  };
}

// The chip closes over its tools. Opened by a press, it stays open until the next press.
let toolsPinned = false;
export function setTools(open) {
  toolsPinned = open;
  journey.toolsOpen = open;
}
export const toggleTools = () => setTools(!(toolsPinned && journey.toolsOpen));

// Opened by pointing at the chip, they close again when the pointer leaves it.
export function hoverTools(over) {
  if (!toolsPinned) journey.toolsOpen = over;
}

function showProject(id) {
  if (journey.project === id) return;
  journey.project = id;
  emit();
}

export function previewProject(id) {
  journey.preview = id;
}

// Going to Projects always starts at the overview.
export function visit(id) {
  aim = null;
  if (id === stops[PROJECTS].id) showProject(null);
  scrollToStop(id);
}

export function visitProject(id) {
  previewProject(id);
  showProject(id);
  scrollToStop(stops[PROJECTS].id);
}

export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const stopIsActive = (id) => stops[active].id === id;
export const useActiveStop = () => useSyncExternalStore(subscribe, () => active);
export const useProject = () => useSyncExternalStore(subscribe, () => journey.project);
