import {
  Banknote,
  Bookmark,
  Bot,
  Bus,
  CalendarDays,
  Car,
  Check,
  FileText,
  Flag,
  Mail,
  MapPin,
  Search,
  Trash2,
  UserRound,
  WifiOff,
  Zap,
} from "lucide-react";
import { Barcode, Receipt, RouteDemo, VoucherDemo } from "./ProjectDemos";

// One drawing for each step of each project, found by the step's title. They play once, in
// src/walkthrough.css. --at is when a part comes in, in seconds. All the data in them is made up.
const at = (seconds) => ({ "--at": `${seconds}s` });

const Result = ({ start, children, ...props }) => {
  const Icon = props.Icon ?? Check;
  return (
    <p className="demo-result pop" style={at(start)}>
      <Icon size={18} strokeWidth={2.75} />
      {children}
    </p>
  );
};

const Bubble = ({ from, start, children }) => (
  <p className={`bubble bubble-${from} pop`} style={at(start)}>
    {children}
  </p>
);

/* Voucher Library Tracking System */

const vouchers = [
  { name: "Voucher 1041", amount: "₱4,250" },
  { name: "Voucher 1042", amount: "₱1,800" },
  { name: "Voucher 1043", amount: "₱960" },
];

const Upload = () => (
  <div className="act">
    <div className="act-row">
      {vouchers.map(({ name }, i) => (
        <div key={name} className="file drop" style={at(0.35 + i * 0.25)}>
          <FileText size={30} />
          <b>PDF</b>
          <span className="track">
            <span className="fill" style={at(1 + i * 0.35)} />
          </span>
        </div>
      ))}
    </div>
    <Result start={2.7}>3 vouchers uploaded</Result>
  </div>
);

const Read = () => (
  <div className="act act-split">
    <div className="page rise" style={at(0.3)}>
      <span className="page-head" />
      <span />
      <span />
      <span className="page-short" />
      <span className="page-amount" />
      <span className="page-scan" style={at(0.8)} />
    </div>
    <ul className="table rise" style={at(0.4)}>
      {vouchers.map(({ name, amount }, i) => (
        <li key={name}>
          <span>{name}</span>
          {i < 2 ? (
            <b className="type" style={at(1.3 + i * 0.6)}>
              {amount}
            </b>
          ) : (
            <b className="flag pop" style={at(2.6)}>
              <Flag size={15} strokeWidth={3} />
              Unclear
            </b>
          )}
        </li>
      ))}
    </ul>
  </div>
);

const Review = () => (
  <div className="act">
    <ul className="table table-wide rise" style={at(0.3)}>
      {vouchers.map(({ name, amount }, i) => (
        <li key={name} className={i === 2 ? "picked" : ""} style={at(0.9)}>
          <span>{name}</span>
          <b className="swap">
            {i === 2 && (
              <span className="flag swap-old" style={at(1.5)}>
                <Flag size={15} strokeWidth={3} />
                Unclear
              </span>
            )}
            <span className={i === 2 ? "type" : ""} style={at(1.75)}>
              {amount}
            </span>
          </b>
        </li>
      ))}
    </ul>
    <Result start={2.8}>Batch checked and saved</Result>
  </div>
);

const KeepTrack = () => (
  <div className="act act-split">
    <div className="bin">
      <span className="bin-file" style={at(0.6)}>
        <FileText size={34} />
      </span>
      <span className="bin-can rise" style={at(0.25)}>
        <Trash2 size={64} strokeWidth={1.5} />
      </span>
      <b className="slide" style={at(1.4)}>
        Recycle bin
      </b>
    </div>
    <ul className="table rise" style={at(0.35)}>
      {["Voucher added", "Amount corrected", "Moved to recycle bin"].map((line, i) => (
        <li key={line} className="slide" style={at(0.7 + i * 0.6)}>
          <span className="dot" />
          <span className="table-main">{line}</span>
        </li>
      ))}
    </ul>
  </div>
);

/* TindahanPOS */

const OpenShift = () => (
  <div className="act">
    <div className="act-row">
      {[0, 1, 2].map((i) => (
        <span key={i} className="note drop" style={at(0.35 + i * 0.2)}>
          <Banknote size={40} strokeWidth={1.5} />
        </span>
      ))}
    </div>
    <p className="amount-card rise" style={at(0.9)}>
      <span>Starting cash</span>
      <b className="type" style={at(1.3)}>
        ₱500
      </b>
    </p>
    <Result start={2.4}>Shift open</Result>
  </div>
);

const Scan = () => (
  <div className="act act-split">
    <Barcode />
    <Receipt total={false} />
  </div>
);

const TakePayment = () => (
  <div className="act">
    <div className="act-row">
      {["Cash", "GCash", "Maya"].map((name, i) => (
        <span key={name} className="rise" style={at(0.3 + i * 0.1)}>
          <span className={`option ${i === 0 ? "picked" : ""}`} style={at(0.9)}>
            {name}
          </span>
        </span>
      ))}
    </div>
    <ul className="table table-wide rise" style={at(0.5)}>
      <li>
        <span>Total</span>
        <b>₱113</b>
      </li>
      <li className="slide" style={at(1.3)}>
        <span>Cash given</span>
        <b>₱200</b>
      </li>
      <li className="table-sum slide" style={at(2)}>
        <span>Change</span>
        <b>₱87</b>
      </li>
    </ul>
  </div>
);

const Save = () => (
  <div className="act">
    <div className="join">
      {["Items", "Payment", "Change"].map((name, i) => (
        <span key={name} className="join-part" style={{ ...at(0.3), "--from": `${(i - 1) * 2.2}em` }}>
          {name}
        </span>
      ))}
    </div>
    <p className="outage pop" style={at(1.6)}>
      <Zap size={20} strokeWidth={2.5} />
      Power cut
    </p>
    <Result start={2.5}>The whole sale is safe</Result>
  </div>
);

const PrintAndClose = () => (
  <div className="act act-split">
    <div className="printer">
      <span className="printer-slot" />
      <div className="printer-window">
        <div className="printer-paper" style={at(0.4)}>
          <b>Receipt</b>
          <span />
          <span />
          <span />
          <b>₱113</b>
        </div>
      </div>
    </div>
    <ul className="table rise" style={at(1.2)}>
      <li>
        <span>Expected</span>
        <b>₱613</b>
      </li>
      <li>
        <span>Counted</span>
        <b className="type" style={at(1.8)}>
          ₱613
        </b>
      </li>
      <li className="table-sum pop" style={at(2.6)}>
        <span>Shift closed</span>
        <Check size={20} strokeWidth={3} />
      </li>
    </ul>
  </div>
);

/* Sakay Lakad */

const FindPlace = () => (
  <div className="act">
    <p className="demo-search rise" style={at(0.3)}>
      <Search size={18} />
      <span className="type" style={at(0.7)}>
        Blue Lagoon Park
      </span>
    </p>
    <div className="act-row">
      {["Beaches", "Parks", "Food"].map((name, i) => (
        <span key={name} className="rise" style={at(0.45 + i * 0.1)}>
          <span className={`option ${i === 1 ? "picked" : ""}`} style={at(1.5)}>
            {name}
          </span>
        </span>
      ))}
    </div>
    <Result start={2.2} Icon={MapPin}>
      Blue Lagoon Park
    </Result>
  </div>
);

const PickWay = () => (
  <div className="act">
    <div className="act-row">
      {[
        { Icon: Bus, name: "Commute" },
        { Icon: Car, name: "Own vehicle" },
      ].map((way, i) => (
        <span key={way.name} className="rise" style={at(0.3 + i * 0.15)}>
          <span className={`way ${i === 0 ? "picked" : "faded"}`} style={at(1.4)}>
            <way.Icon size={52} strokeWidth={1.5} />
            {way.name}
          </span>
        </span>
      ))}
    </div>
    <Result start={2.1}>Going by commute</Result>
  </div>
);

const CheckTrip = () => (
  <div className="act">
    <ul className="gauges">
      {[
        { name: "Fare", value: "₱45", full: 0.35 },
        { name: "Time", value: "50 min", full: 0.6 },
        { name: "Effort", value: "Easy", full: 0.25 },
      ].map(({ name, value, full }, i) => (
        <li key={name} className="rise" style={at(0.3 + i * 0.12)}>
          <span>{name}</span>
          <span className="track">
            <span className="fill" style={{ ...at(0.9 + i * 0.5), width: `${full * 100}%` }} />
          </span>
          <b className="pop" style={at(1.3 + i * 0.5)}>
            {value}
          </b>
        </li>
      ))}
    </ul>
  </div>
);

const KeepRoute = () => (
  <div className="act">
    <div className="saved rise" style={at(0.3)}>
      <span className="saved-mark">
        <Bookmark size={34} strokeWidth={2} />
        <span className="saved-full" style={at(1)}>
          <Bookmark size={34} strokeWidth={2} fill="currentColor" />
        </span>
      </span>
      <p>
        <b>Blue Lagoon Park</b>
        <span>Walk, jeepney, bus</span>
      </p>
    </div>
    <Result start={2} Icon={WifiOff}>
      Opens without signal
    </Result>
  </div>
);

/* AI Agents */

const Ask = () => (
  <div className="act act-chat">
    <Bubble from="ask" start={0.3}>
      Where is the leave form?
    </Bubble>
    <Bubble from="ask" start={1.2}>
      Can you email it to me?
    </Bubble>
    <p className="thinking pop" style={at(2)}>
      <Bot size={22} />
      <i style={at(2.2)} />
      <i style={at(2.35)} />
      <i style={at(2.5)} />
    </p>
  </div>
);

const LookUp = () => (
  <div className="act act-split">
    <div className="shelf">
      {["Policies", "Payroll", "Handbook", "Travel"].map((name, i) => (
        <span key={name} className="rise" style={at(0.3 + i * 0.1)}>
          <span className={`doc ${i === 2 ? "doc-found" : "doc-other"}`} style={at(1.3)}>
            <FileText size={18} />
            {name}
          </span>
        </span>
      ))}
    </div>
    <div className="page rise" style={at(1.6)}>
      <span className="page-head" />
      <span />
      <span className="page-hit" style={at(2.3)} />
      <span />
      <span className="page-short" />
    </div>
  </div>
);

const Act = () => (
  <div className="act">
    <div className="tools">
      <span className="tools-bot pop" style={at(0.3)}>
        <Bot size={40} strokeWidth={1.75} />
      </span>
      <span className="tools-wire" style={at(1.3)} />
      <div className="tools-list">
        {[
          { Icon: CalendarDays, name: "Calendar" },
          { Icon: Mail, name: "Email" },
          { Icon: Search, name: "Search" },
        ].map((tool, i) => (
          <span key={tool.name} className="rise" style={at(0.5 + i * 0.12)}>
            <span className={`option ${i === 1 ? "picked" : "faded"}`} style={at(1.6)}>
              <tool.Icon size={18} />
              {tool.name}
            </span>
          </span>
        ))}
      </div>
    </div>
    <Result start={2.4}>Leave form emailed</Result>
  </div>
);

const Answer = () => (
  <div className="act act-chat">
    <Bubble from="ask" start={0.3}>
      Where is the leave form?
    </Bubble>
    <div className="bubble bubble-answer pop" style={at(1)}>
      <span className="type" style={at(1.2)}>
        It&apos;s on page 2 of the handbook.
      </span>
      <span className="source slide" style={at(2.2)}>
        <Check size={16} strokeWidth={3} />
        Source: Handbook
      </span>
    </div>
  </div>
);

const HandOver = () => (
  <div className="act act-chat">
    <Bubble from="ask" start={0.3}>
      Can I share leave with a coworker?
    </Bubble>
    <Bubble from="answer" start={1.1}>
      I couldn&apos;t find that, so I&apos;m asking a person.
    </Bubble>
    <p className="person pop" style={at(2.2)}>
      <UserRound size={22} strokeWidth={2.25} />
      Passed to the office team
    </p>
  </div>
);

const drawings = {
  "voucher-tracking": {
    Upload,
    Read,
    Review,
    Search: VoucherDemo,
    "Keep track": KeepTrack,
  },
  "tindahan-pos": {
    "Open the shift": OpenShift,
    Scan,
    "Take payment": TakePayment,
    Save,
    "Print and close": PrintAndClose,
  },
  "sakay-lakad": {
    "Find a place": FindPlace,
    "Pick how to go": PickWay,
    "Check the trip": CheckTrip,
    "Ride by ride": RouteDemo,
    "Keep the route": KeepRoute,
  },
  "ai-agents": {
    Ask,
    "Look up": LookUp,
    Act,
    Answer,
    "Hand over": HandOver,
  },
};

export const StepDrawing = ({ project, title }) => {
  const Drawing = drawings[project]?.[title];
  return Drawing ? <Drawing /> : <p className="walk-name">{title}</p>;
};
