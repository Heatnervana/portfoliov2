import { useVisit } from "../library/useVisit";
import "../job-drawings.css";

// A small drawing of what I did at each job, found by the id of the job. They play in
// src/job-drawings.css: --at is when a part comes in, --for how long it takes, in seconds.
// Everything in them is made up for the drawing.
const at = (start, length) => ({
  "--at": `${start}s`,
  ...(length && { "--for": `${length}s` }),
});

const Wire = ({ d, start, length = 0.35 }) => (
  <>
    <path className="art-wire" d={d} />
    <path className="art-wire is-live" d={d} pathLength="1" style={at(start, length)} />
  </>
);

const Done = ({ x, y, start }) => (
  <g className="pop" style={at(start)}>
    <circle cx={x} cy={y} r="10" className="art-blue" />
    <path className="art-check" d={`M${x - 4.5} ${y + 0.5}l3.2 3.2 5.8-6.4`} />
  </g>
);

const Screen = ({ x, y, children }) => (
  <>
    <path className="art-line" d={`M${x + 14} ${y + 40}h20M${x + 24} ${y + 33}v7`} />
    <rect className="art-line art-ink" x={x} y={y} width="48" height="33" rx="5" />
    {children}
  </>
);

// A voucher is scanned, renamed and uploaded. Then everyone in the office can open it.
const Vouchers = () => (
  <>
    <Wire d="M82 70H120" start={1.6} length={0.25} />
    {[18, 70, 122].map((y) => (
      <Wire key={y} d={`M182 70H204V${y}H228`} start={2.1} />
    ))}
    <rect className="art-white" x="12" y="20" width="72" height="98" rx="6" />
    <path className="art-print" d="M23 36h28M23 54h50M23 68h50M23 82h34" />
    <rect className="art-blue" x="23" y="96" width="30" height="9" rx="2" />
    <rect className="art-scan" x="5" y="18" width="86" height="5" rx="2.5" style={at(0.3, 0.9)} />
    <text className="art-old" x="12" y="146" style={at(1.2)}>
      scan_01.pdf
    </text>
    <text className="type" x="12" y="146" style={at(1.25, 0.35)}>
      1042.pdf
    </text>
    <rect className="art-line" x="120" y="30" width="62" height="80" rx="8" />
    <path className="art-line" d="M120 56.7h62M120 83.3h62M144 43.3h14M144 97h14" />
    <rect className="art-blue pop" x="128" y="62" width="46" height="16" rx="3" style={at(1.85)} />
    {[2, 54, 106].map((y, i) => (
      <Screen key={y} x={228} y={y}>
        <g className="pop" style={at(2.45 + i * 0.12)}>
          <rect className="art-white" x="243" y={y + 6} width="18" height="21" rx="2" />
          <rect className="art-blue" x="246" y={y + 20} width="9" height="4" rx="1" />
        </g>
      </Screen>
    ))}
  </>
);

// The computers, servers, CCTV and X-ray PC of a hospital. The last one has a problem, and gets fixed.
const Hospital = () => (
  <>
    <Wire d="M108 72H82V32H58" start={0.7} />
    <Wire d="M108 98H82V136H58" start={0.95} />
    <Wire d="M172 72H198V32H220" start={1.2} />
    <Wire d="M172 98H198V136H222" start={2.5} />
    <rect className="art-white" x="108" y="42" width="64" height="86" rx="8" />
    <path className="art-blue pop" d="M133 58h14v13h13v14h-13v13h-14V85h-13V71h13z" style={at(0.3)} />
    <path className="art-print" d="M140 128v-16" />
    <Screen x={10} y={14}>
      <path className="art-line" d="M20 25h20M20 33h12" />
    </Screen>
    <g className="art-line art-ink">
      <rect x="16" y="106" width="42" height="17" rx="4" />
      <rect x="16" y="123" width="42" height="17" rx="4" />
      <rect x="16" y="140" width="42" height="17" rx="4" />
      <path d="M24 114.5h12M24 131.5h12M24 148.5h12" />
    </g>
    <g className="art-line art-ink">
      <path d="M262 10v34M262 27h-8" />
      <rect x="220" y="18" width="34" height="19" rx="5" transform="rotate(-8 237 27)" />
      <circle cx="229" cy="29" r="4" />
    </g>
    <Screen x={222} y={116}>
      <path className="art-line" d="M246 121v23M237 127q9 5 18 0M237 134q9 5 18 0M239 141q7 4 14 0" />
    </Screen>
    <Done x={58} y={14} start={1.05} />
    <Done x={58} y={106} start={1.3} />
    <Done x={262} y={46} start={1.55} />
    <g className="art-fault" style={at(1.7)}>
      <circle cx="270" cy="116" r="10" />
      <path d="M270 110.5v6M270 120.8v.1" />
    </g>
    <Done x={270} y={116} start={2.85} />
  </>
);

const Van = ({ name }) => (
  <g className={`art-van ${name}`}>
    <circle className="art-ring" r="19" />
    <rect className="art-white" x="-15" y="-9" width="30" height="18" rx="4" />
    <rect className="art-ink" x="5" y="-6.5" width="4.5" height="13" rx="1" />
  </g>
);

// Vehicles on the road, each followed on the map.
const Fleet = () => (
  <>
    <path className="art-road" d="M0 48H280M0 126H280M72 0V170M200 0V170" />
    <path className="art-wire is-live is-route" d="M22 126H72V48H244" pathLength="1" />
    <path className="art-wire is-live is-route" d="M262 126H136" pathLength="1" />
    <Van name="is-first" />
    <Van name="is-second" />
    <g className="pop" style={at(3)}>
      <path className="art-pin" d="M244 34c-9-10-13-15-13-20a13 13 0 0 1 26 0c0 5-4 10-13 20z" />
      <circle className="art-white" cx="244" cy="14" r="4.5" />
    </g>
  </>
);

const drawings = { ppa: Vouchers, hofilena: Hospital, pia: Fleet };

// One job and its drawing, on the trace that runs from job to job. It plays each time the visitor
// comes to it.
export const JobRow = ({ id, children }) => {
  const [art, { visit, playing }] = useVisit("experience", { threshold: 0.5 });
  const Drawing = drawings[id];
  return (
    <li className={`plays ${playing ? "is-playing" : ""}`}>
      <span key={`trace-${visit}`} className="job-trace" aria-hidden="true">
        <span />
      </span>
      {children}
      <div ref={art} className="job-art" aria-hidden="true">
        <svg key={visit} viewBox="0 0 284 172">
          <Drawing />
        </svg>
      </div>
    </li>
  );
};
