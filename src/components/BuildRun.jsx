import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { statement } from "../data/site";
import { useSeen } from "../library/useSeen";
import "../intro.css";

// The statement, acted out: one small, made-up feature goes from spec to tests to code, and back
// to the tests. It plays in src/intro.css. --at is when a part comes in, in seconds.
const at = (start, more) => ({ "--at": `${start}s`, ...more });

const spec = ["Find a voucher by its number", "Only for people signed in", "Say so if there is none"];
const tests = ["finds it by number", "turns guests away", "handles no match"];
const code = [
  "function findVoucher(user, number) {",
  '  if (!user) return "Sign in first";',
  "  const found = vouchers.get(number);",
  '  return found ?? "No voucher found";',
  "}",
];

const FAIL = 1.95;
const PASS = 4.35;

const Spec = () => (
  <>
    <ul className="run-list">
      {spec.map((line, i) => (
        <li key={line}>
          <span className="run-bullet pop" style={at(0.35 + i * 0.3)} />
          <span className="type" style={at(0.4 + i * 0.3, { "--for": "0.45s" })}>
            {line}
          </span>
        </li>
      ))}
    </ul>
    <p className="run-score">
      <span className="slide" style={at(1.2)}>
        3 rules to meet
      </span>
    </p>
  </>
);

const Tests = () => (
  <>
    <ul className="run-list">
      {tests.map((line, i) => {
        const fail = FAIL + i * 0.12;
        const pass = PASS + i * 0.15;
        return (
          <li key={line} className="slide" style={at(1.6 + i * 0.12)}>
            <span className="run-mark">
              <span className="was-failing" style={at(fail, { "--for": `${pass - fail}s` })}>
                <X size={15} strokeWidth={3.5} />
              </span>
              <span className="now-passing pop" style={at(pass)}>
                <Check size={15} strokeWidth={3.5} />
              </span>
            </span>
            {line}
          </li>
        );
      })}
    </ul>
    <p className="run-score">
      <span className="was-failing" style={at(2.3, { "--for": `${PASS + 0.4 - 2.3}s` })}>
        3 failing
      </span>
      <span className="now-passing pop" style={at(PASS + 0.4)}>
        3 passing
      </span>
    </p>
  </>
);

const Code = () => (
  <pre className="run-code">
    {code.map((line, i) => (
      <span key={line} className="type" style={at(2.65 + i * 0.28, { "--for": "0.4s" })}>
        {line}
      </span>
    ))}
  </pre>
);

const panels = [
  { Drawing: Spec, start: 0.1 },
  { Drawing: Tests, start: 1.4 },
  { Drawing: Code, start: 2.45 },
];

export const BuildRun = () => {
  const [ref, seen] = useSeen();
  const [run, setRun] = useState(0);

  return (
    <div ref={ref} className={`run plays ${seen ? "is-playing" : ""}`}>
      {/* A new key starts it again from the beginning. */}
      <ol key={run} className="run-panels">
        {panels.map((panel, i) => (
          <li key={statement[i]} className="run-step">
            <p className="run-phrase" style={at(panel.start)}>
              {statement[i]}
            </p>
            <div aria-hidden="true" className={`run-panel ${panel.Drawing === Code ? "run-dark" : ""}`}>
              <panel.Drawing />
              {i < panels.length - 1 && (
                <span className="wire">
                  <span className="wire-live" style={at(panels[i + 1].start - 0.1)} />
                  {i === 1 && <span className="wire-back" style={at(PASS - 0.4)} />}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="run-foot">
        <span>Illustration: one small feature, from idea to passing tests</span>
        <button type="button" onClick={() => setRun((n) => n + 1)}>
          <RotateCcw size={16} aria-hidden="true" />
          Replay
        </button>
      </div>
    </div>
  );
};
