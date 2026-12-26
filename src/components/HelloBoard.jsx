import { profile } from "../data/site";
import "../contact.css";

const work = ["Full-time role", "Freelance", "Collaboration"];
// From the middle of each row, on a 100 by 300 drawing, to the chip.
const wires = ["M0 50H35L65 130H100", "M0 150H100", "M0 250H35L65 170H100"];

const initials = profile.firstName[0] + profile.middleName[0];

// The kinds of work on offer, wired to one chip.
export const HelloBoard = () => (
  <div className="hello" aria-hidden="true">
    <ul>
      {work.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
    <div className="hello-wires">
      <svg viewBox="0 0 100 300" preserveAspectRatio="none">
        <path d={wires.join("")} />
      </svg>
    </div>
    <span className="hello-chip">{initials}</span>
  </div>
);
