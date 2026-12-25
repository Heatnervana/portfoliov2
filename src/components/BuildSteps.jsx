import { Bug, Check, KeyRound, Lock, Package, ShieldCheck, Split, X } from "lucide-react";
import { useState } from "react";
import { aiTools, workflow } from "../data/site";
import { useSeen } from "../library/useSeen";
import { PlayButton } from "./PlayButton";
import "../method.css";

// Each step has a small drawing, found by its name in workflow. One feature goes through all five:
// its three rules are written, fail as tests, pass, are checked for safety, and are signed off.
// Times are in seconds from the start of the step. On wide screens the steps wait for each other,
// on narrow ones each plays as it scrolls into view. Both are set by --base in src/method.css.
const at = (seconds) => ({ "--at": `calc(var(--base) + ${seconds}s)` });

const rules = ["82%", "64%", "74%"];

const Rows = ({ children }) => <ul className="flow-rows">{children}</ul>;

const Foot = ({ start, tone = "", children }) => (
  <p className={`flow-foot pop ${tone}`} style={at(start)}>
    {children}
  </p>
);

// The last rule is the one about security.
const Specify = () => (
  <>
    <Rows>
      {rules.map((width, i) => (
        <li key={width}>
          <span className="flow-icon pop" style={at(0.25 + i * 0.25)}>
            {i === 2 ? <Lock size={15} strokeWidth={2.5} /> : <span className="flow-dot" />}
          </span>
          <span className="flow-bar type" style={{ ...at(0.3 + i * 0.25), "--for": "0.4s", width }} />
        </li>
      ))}
    </Rows>
    <Foot start={1.15}>
      <Split size={16} strokeWidth={2.5} />3 tasks
    </Foot>
  </>
);

const Test = () => (
  <>
    <Rows>
      {rules.map((width, i) => (
        <li key={width} className="slide" style={at(0.2 + i * 0.12)}>
          <span className="flow-mark is-bad pop" style={at(0.6 + i * 0.15)}>
            <X size={13} strokeWidth={3.5} />
          </span>
          <span className="flow-bar" style={{ width }} />
        </li>
      ))}
    </Rows>
    <Foot start={1.15} tone="is-bad">
      <X size={16} strokeWidth={3} />3 failing
    </Foot>
  </>
);

const agents = aiTools.filter(({ name }) => ["Claude Code", "Codex"].includes(name));

const Build = () => (
  <>
    <div className="flow-code">
      <p className="flow-agents">
        {agents.map(({ name, logo }, i) => (
          <img
            key={name}
            className="pop"
            style={at(0.2 + i * 0.12)}
            src={logo}
            alt=""
            width="18"
            height="18"
          />
        ))}
      </p>
      {["70%", "58%", "46%"].map((width, i) => (
        <span
          key={width}
          className="flow-bar type"
          style={{ ...at(0.4 + i * 0.22), "--for": "0.35s", width }}
        />
      ))}
    </div>
    <div className="flow-swap">
      <p className="flow-foot is-bad was-red" style={at(0.2)}>
        <X size={16} strokeWidth={3} />3 failing
      </p>
      <Foot start={1.2}>
        <Check size={16} strokeWidth={3} />3 passing
      </Foot>
    </div>
  </>
);

const checks = [
  { name: "Flaws", Icon: Bug },
  { name: "Dependencies", Icon: Package },
  { name: "Secrets", Icon: KeyRound },
];

const Secure = () => (
  <>
    <Rows>
      {checks.map((check, i) => (
        <li key={check.name} className="slide" style={at(0.2 + i * 0.1)}>
          <span className="flow-icon">
            <check.Icon size={15} strokeWidth={2.25} />
          </span>
          <span className="flow-word">{check.name}</span>
          <span className="flow-tick pop" style={at(0.6 + i * 0.18)}>
            <Check size={15} strokeWidth={3.5} />
          </span>
        </li>
      ))}
    </Rows>
    <span className="flow-scan" style={at(0.4)} />
    <Foot start={1.2}>
      <ShieldCheck size={16} strokeWidth={2.5} />
      All clear
    </Foot>
  </>
);

const Finish = () => (
  <>
    <Rows>
      {rules.map((width, i) => (
        <li key={width} className="slide" style={at(0.2 + i * 0.12)}>
          <span className="flow-mark pop" style={at(0.55 + i * 0.18)}>
            <Check size={13} strokeWidth={3.5} />
          </span>
          <span className="flow-bar" style={{ width }} />
        </li>
      ))}
    </Rows>
    <Foot start={1.2} tone="is-stamp">
      Done
    </Foot>
  </>
);

const drawings = { Specify, Test, Build, Secure, Check: Finish };

const Step = ({ name, detail, index, onDone }) => {
  const [ref, inView] = useSeen({ once: false });
  const Drawing = drawings[name];
  return (
    <li className={`flow-step plays ${inView ? "is-playing" : ""}`} style={{ "--i": index }}>
      <span className="flow-number" aria-hidden="true">
        {index + 1}
      </span>
      <span className="flow-trace" aria-hidden="true">
        <span />
      </span>
      <div ref={ref} className={`flow-card ${name === "Build" ? "is-dark" : ""}`} aria-hidden="true">
        {Drawing && <Drawing />}
        <span className="flow-clock" onAnimationEnd={onDone} />
      </div>
      <h3 className="small-title">{name}</h3>
      <p className="muted mt-1">{detail}</p>
    </li>
  );
};

export const BuildSteps = ({ intro }) => {
  const [{ run, done, paused }, setState] = useState({ run: 0, done: 0, paused: false });
  const mode = done >= workflow.length ? "ended" : paused ? "paused" : "playing";

  const toggle = () =>
    setState((state) =>
      mode === "ended"
        ? { run: state.run + 1, done: 0, paused: false }
        : { ...state, paused: !state.paused },
    );
  const onDone = () => setState((state) => ({ ...state, done: state.done + 1 }));

  return (
    <>
      <div className="flow-head">
        <p className="lead">{intro}</p>
        <PlayButton mode={mode} onClick={toggle} />
      </div>
      {/* A new key plays the steps from the beginning. */}
      <ol key={run} className={`flow ${paused ? "is-paused" : ""}`}>
        {workflow.map(({ name, detail }, i) => (
          <Step key={name} name={name} detail={detail} index={i} onDone={onDone} />
        ))}
      </ol>
    </>
  );
};
