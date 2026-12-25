import { aiTools } from "../data/site";
import { useSeen } from "../library/useSeen";

// The tools, plugged into one trace. Each lands as the signal reaches its pad.
export const ToolBus = () => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className={`bus plays ${seen ? "is-playing" : ""}`}>
      <span className="bus-trace" aria-hidden="true">
        <span />
      </span>
      <ul style={{ "--count": aiTools.length }}>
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
