import {
  Bus,
  Check,
  FileText,
  Footprints,
  MapPin,
  Search,
  WifiOff,
} from "lucide-react";

// A short drawing of what each project does. They play once, in src/showcase.css:
// --at is when a part comes in, in seconds. Everything in them is made up for the drawing.
const at = (seconds) => ({ "--at": `${seconds}s` });

export const VoucherDemo = () => (
  <div className="demo demo-vouchers">
    <div className="demo-search rise" style={at(0.15)}>
      <Search size={18} />
      <span className="type" style={at(0.7)}>
        Check no. 1042
      </span>
    </div>
    <div className="sheets">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="rise" style={at(0.25 + i * 0.07)}>
          <div className={i === 2 ? "sheet sheet-found" : "sheet sheet-other"} style={at(1.7)}>
            <span className="sheet-head" />
            <span />
            <span />
            <span className="sheet-short" />
            <span className="sheet-amount" />
            {i === 2 && <span className="sheet-scan" style={at(2.2)} />}
          </div>
        </div>
      ))}
    </div>
    <div className="demo-result pop" style={at(3.1)}>
      <Check size={18} strokeWidth={3} />
      Voucher found, amount read
    </div>
  </div>
);

const items = [
  { name: "Soap", unit: "1 piece", price: "₱25" },
  { name: "Coffee", unit: "1 pack", price: "₱60" },
  { name: "Rice", unit: "0.5 kg", price: "₱28" },
];
const BARS = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 3, 1];

export const Barcode = () => (
  <div className="barcode rise" style={at(0.15)}>
    <span className="bars">
      {BARS.map((width, i) => (
        <i key={i} style={{ flexGrow: width }} />
      ))}
    </span>
    <span className="laser" style={at(0.6)} />
  </div>
);

export const Receipt = ({ total = true }) => (
  <div className="receipt rise" style={at(0.25)}>
    {items.map(({ name, unit, price }, i) => (
      <p key={name} className="slide" style={at(0.95 + i * 0.6)}>
        <b>{name}</b>
        <span>{unit}</span>
        <b>{price}</b>
      </p>
    ))}
    {total && (
      <p className="receipt-total slide" style={at(2.8)}>
        <b>Total</b>
        <b>₱113</b>
      </p>
    )}
  </div>
);

const StoreDemo = () => (
  <div className="demo demo-store">
    <Barcode />
    <Receipt />
    <div className="demo-result pop" style={at(3.3)}>
      <WifiOff size={18} strokeWidth={2.5} />
      No internet, sale saved
    </div>
  </div>
);

const ROUTE = "M50 176 L120 176 L160 136 L160 96 L196 60 L330 60 L370 100 L370 132 L402 164 L510 164";
const legs = [
  { Icon: Footprints, name: "Walk" },
  { Icon: Bus, name: "Jeepney" },
  { Icon: Bus, name: "Bus" },
  { Icon: MapPin, name: "Arrive" },
];

export const RouteDemo = () => (
  <div className="demo demo-route">
    <svg viewBox="0 0 560 230" className="map">
      <g className="streets">
        <path d="M0 176H560M0 60H560M0 118H560M160 0V230M270 0V230M370 0V230M470 0V230M60 0V230" />
        <path d="M0 20L210 230M340 0L560 220" />
      </g>
      <path className="route-plan" d={ROUTE} />
      <path className="route-line" d={ROUTE} pathLength="1" />
      <path className="route-dot" d={ROUTE} pathLength="1" />
      {[
        [50, 176, 0.3],
        [160, 116, 1.25],
        [330, 60, 2.05],
        [510, 164, 3.1],
      ].map(([x, y, start]) => (
        <circle key={x} className="route-stop" cx={x} cy={y} r="9" style={at(start)} />
      ))}
    </svg>
    <ol className="legs">
      {legs.map((leg, i) => (
        <li key={leg.name} className="pop" style={at([0.5, 1.35, 2.15, 3.2][i])}>
          <leg.Icon size={18} />
          {leg.name}
        </li>
      ))}
    </ol>
  </div>
);

const AgentDemo = () => (
  <div className="demo demo-agent">
    <p className="bubble bubble-ask pop" style={at(0.2)}>
      Where is the leave form?
    </p>
    <div className="lookup">
      {["Policies", "Handbook", "Payroll"].map((name, i) => (
        <span key={name} className="rise" style={at(0.9 + i * 0.12)}>
          <span className={i === 1 ? "doc doc-found" : "doc doc-other"} style={at(1.9)}>
            <FileText size={18} />
            {name}
          </span>
        </span>
      ))}
    </div>
    <div className="bubble bubble-answer pop" style={at(2.4)}>
      <span className="type" style={at(2.6)}>
        It&apos;s on page 2 of the handbook.
      </span>
      <span className="source slide" style={at(3.4)}>
        <Check size={16} strokeWidth={3} />
        Source: Handbook
      </span>
    </div>
  </div>
);

const demos = {
  "voucher-tracking": VoucherDemo,
  "tindahan-pos": StoreDemo,
  "sakay-lakad": RouteDemo,
  "ai-agents": AgentDemo,
};

// A project with a real picture shows that. One with neither shows nothing.
export const ProjectDemo = ({ project }) => {
  if (project.image) {
    return <img src={project.image} alt={`${project.name} screenshot`} className="demo-image" />;
  }
  const Demo = demos[project.id];
  return Demo ? (
    <div aria-hidden="true" className="contents">
      <Demo />
    </div>
  ) : null;
};
