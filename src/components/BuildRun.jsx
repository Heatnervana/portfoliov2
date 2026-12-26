import { Check, X } from "lucide-react";
import { statement } from "../data/site";
import { useVisit } from "../library/useVisit";
import "../intro.css";

// The statement, acted out: one small, made-up feature goes from spec to tests to code, and back
// to the tests. It plays in src/intro.css. --at is when a part comes in, in seconds.
const at = (start, more) => ({ "--at": `${start}s`, ...more });

const spec = ["Find a voucher by its number", "Only for people signed in", "Say so if there is none"];
const tests = ["finds it by number", "turns guests away", "handles no match"];
const code = [
  "function find(user, id) {",
  "  if (!user) return SIGN_IN;",
  "  return vouchers.get(id)",
  "    ?? NOT_FOUND;",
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
  const [ref, { visit, playing }] = useVisit("hero");

  return (
    <div ref={ref} className={`run plays ${playing ? "is-playing" : ""}`}>
      {/* A new key puts it back at the beginning. */}
      <ol key={visit} className="run-panels">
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
      <p className="run-foot">
        Illustration: one small feature, from idea to passing tests
      </p>
    </div>
  );
};
