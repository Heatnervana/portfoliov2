import { useState } from "react";
import { Check, Lock, X } from "lucide-react";
import { aiTools, workflow } from "../data/site";
import { prefersReducedMotion } from "../library/motion";
import { useSeen } from "../library/useSeen";
import { useVisit } from "../library/useVisit";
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
    <Foot start={1.15}>3 tasks</Foot>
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

const checks = ["Flaws", "Dependencies", "Secrets"];

const Secure = () => (
  <>
    <Rows>
      {checks.map((check, i) => (
        <li key={check} className="slide" style={at(0.2 + i * 0.1)}>
          <span className="flow-word">{check}</span>
          <span className="flow-tick pop" style={at(0.6 + i * 0.18)}>
            <Check size={15} strokeWidth={3.5} />
          </span>
        </li>
      ))}
    </Rows>
    <span className="flow-scan" style={at(0.4)} />
    <Foot start={1.2}>All clear</Foot>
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

// Pressing a step plays it again, right away and on its own.
const Step = ({ name, detail, index, playing, canReplay }) => {
  const [ref, inView] = useSeen();
  const [replay, setReplay] = useState(0);
  const Drawing = drawings[name];
  return (
    <li
      className={`flow-step plays ${playing && (inView || replay) ? "is-playing" : ""} ${replay ? "is-replay" : ""}`}
      style={{ "--i": index }}
    >
      {/* A new key starts these three from the beginning. */}
      <span key={`number-${replay}`} className="flow-number" aria-hidden="true">
        {index + 1}
      </span>
      <span key={`trace-${replay}`} className="flow-trace" aria-hidden="true">
        <span />
      </span>
      <div
        key={`card-${replay}`}
        ref={ref}
        className={`flow-card ${name === "Build" ? "is-dark" : ""}`}
        aria-hidden="true"
      >
        {Drawing && <Drawing />}
      </div>
      <h3 className="small-title">
        {canReplay ? (
          <button
            type="button"
            className="flow-play"
            aria-label={`${name}: play this step`}
            onClick={() => setReplay((count) => count + 1)}
          >
            {name}
          </button>
        ) : (
          name
        )}
      </h3>
      <p className="muted mt-1">{detail}</p>
    </li>
  );
};

export const BuildSteps = ({ intro }) => {
  const [ref, { visit, playing }] = useVisit("about", { threshold: 0 });
  // With reduced motion there is nothing to play.
  const canReplay = !prefersReducedMotion();

  return (
    <>
      <p className="lead">{intro}</p>
      {canReplay && <p className="muted mt-3">Choose a step to play it again.</p>}
      <div ref={ref}>
        {/* A new key puts the steps back at the beginning. */}
        <ol key={visit} className="flow">
          {workflow.map(({ name, detail }, i) => (
            <Step
              key={name}
              name={name}
              detail={detail}
              index={i}
              playing={playing}
              canReplay={canReplay}
            />
          ))}
        </ol>
      </div>
    </>
  );
};
