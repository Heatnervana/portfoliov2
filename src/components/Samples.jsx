import { BotMessageSquare } from "lucide-react";
import { openBot } from "../library/bot";

// One example of each kind of assistant. A planned one hangs on a dashed line: its trace is not
// laid yet.
export const Samples = ({ kinds }) => (
  <section aria-labelledby="samples-title" className="samples">
    <h3 id="samples-title" className="walk-title">
      One of each
    </h3>
    <ul>
      {kinds.map(({ name, sample }) => (
        <li key={name} className={sample.live ? "is-live" : ""}>
          <p className="sample-kind">
            {name}
            <strong>{sample.live ? "Live" : "Planned"}</strong>
          </p>
          <h4>{sample.name}</h4>
          <p>{sample.detail}</p>
          <figure className="sample-chat">
            <figcaption>{sample.live ? "Example" : "Made-up example"}</figcaption>
            <p className="sample-ask">{sample.ask}</p>
            <div className="sample-reply">
              <p>{sample.reply}</p>
              {sample.source && <p className="sample-source">{sample.source}</p>}
            </div>
          </figure>
          <p className="muted">
            {sample.live ? "Built with" : "To be built with"} {sample.tech}.
          </p>
          {sample.live && (
            <button type="button" className="btn btn-solid" onClick={openBot}>
              <BotMessageSquare size={20} aria-hidden="true" />
              Chat with the bot
            </button>
          )}
        </li>
      ))}
    </ul>
  </section>
);
