import { Briefcase, Handshake, Laptop } from "lucide-react";
import { profile } from "../data/site";
import { useSeen } from "../library/useSeen";
import "../contact.css";

const at = (seconds) => ({ "--at": `${seconds}s` });

const work = [
  { name: "Full-time role", Icon: Briefcase },
  { name: "Freelance", Icon: Laptop },
  { name: "Collaboration", Icon: Handshake },
];
// From the middle of each row, on a 100 by 300 drawing, to the chip.
const wires = ["M0 50H35L65 130H100", "M0 150H100", "M0 250H35L65 170H100"];

const Wire = ({ d, ...props }) => (
  <svg viewBox="0 0 100 300" preserveAspectRatio="none" {...props}>
    <path d={d} />
  </svg>
);

const initials = profile.firstName[0] + profile.middleName[0];

// The kinds of work on offer, wired to one chip that switches on when their signals arrive.
export const HelloBoard = () => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className={`hello plays ${seen ? "is-playing" : ""}`} aria-hidden="true">
      <ul>
        {work.map((kind, i) => (
          <li key={kind.name} className="slide" style={at(0.2 + i * 0.15)}>
            <kind.Icon size={20} strokeWidth={2.25} />
            {kind.name}
          </li>
        ))}
      </ul>
      <div className="hello-wires">
        <Wire d={wires.join("")} />
        {wires.map((d, i) => (
          <Wire key={d} d={d} className="is-live" style={at(0.7 + i * 0.2)} />
        ))}
      </div>
      <span className="hello-chip" style={at(1.7)}>
        {initials}
      </span>
    </div>
  );
};
