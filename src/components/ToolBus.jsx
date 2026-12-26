import { aiTools } from "../data/site";
import { useVisit } from "../library/useVisit";

// The tools, plugged into one trace. Each lands as the signal reaches its pad.
export const ToolBus = () => {
  const [ref, { visit, playing }] = useVisit("hero");
  return (
    <div ref={ref} className={`bus plays ${playing ? "is-playing" : ""}`}>
      {/* New keys put the trace and the tools back at the beginning. */}
      <span key={`trace-${visit}`} className="bus-trace" aria-hidden="true">
        <span />
      </span>
      <ul key={visit} style={{ "--count": aiTools.length }}>
        {aiTools.map(({ name, logo }, i) => (
          <li key={name} style={{ "--at": `${0.12 + i * 0.13}s` }}>
            <span className="bus-pad pop" aria-hidden="true" />
            <span className="bus-tool rise">
              <img src={logo} alt="" width="28" height="28" />
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
