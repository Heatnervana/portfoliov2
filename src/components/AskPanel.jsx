import {
  ArrowLeft,
  ArrowRight,
  Bot,
  BotMessageSquare,
  ExternalLink,
  SendHorizontal,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/site";
import { findQuestion, findReply, greeting, suggest, wordsOf } from "../data/questions";
import { onOpenBot } from "../library/bot";
import { visit, visitProject } from "../library/journey";
import { understand } from "../library/understand";
import "../ask.css";

const title = `${profile.firstName} ${profile.middleName}'s bot`;

const Go = ({ go, onTravel }) =>
  go.href ? (
    <a
      className="btn btn-line"
      href={go.href}
      target={go.href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
    >
      {go.label}
      <ExternalLink size={18} aria-hidden="true" />
    </a>
  ) : (
    <button type="button" className="btn btn-line" onClick={() => onTravel(go)}>
      {go.label}
      <ArrowRight size={18} aria-hidden="true" />
    </button>
  );

// What the bot says, next to its face.
const Says = ({ children }) => (
  <div className="bot-says">
    <span className="bot-face">
      <Bot size={20} aria-hidden="true" />
    </span>
    <div className="bot-bubble">{children}</div>
  </div>
);

const Reply = ({ answer, list, go, onTravel }) => (
  <Says>
    {answer.map((text) => (
      <p key={text}>{text}</p>
    ))}
    {list && (
      <dl>
        {list.map(({ name, detail }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    )}
    {go && <Go go={go} onTravel={onTravel} />}
  </Says>
);

// On a phone the keyboard covers the bottom of the page, so the chat moves above it
// and may cover the header.
function useKeyboardRoom(open, box) {
  useEffect(() => {
    const view = window.visualViewport;
    if (!open || !view) return undefined;
    const fit = () => {
      const covered = window.innerHeight - view.height - view.offsetTop;
      const typing = covered > 120;
      box.current?.style.setProperty("--keys", `${typing ? Math.round(covered) : 0}px`);
      box.current?.classList.toggle("is-typing", typing);
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
    };
  }, [open, box]);
}

// A chat with prepared replies. They are in src/data/questions.js and src/data/chatter.js, and
// src/library/understand.js finds the one that fits a typed question.
export const AskPanel = () => {
  const [open, setOpen] = useState(false);
  // One turn for each question: { text, typed, reply, answer, options }.
  const [turns, setTurns] = useState([]);
  const [draft, setDraft] = useState("");
  const box = useRef(null);
  const panel = useRef(null);
  const launcher = useRef(null);
  const log = useRef(null);
  const field = useRef(null);
  const latest = useRef(null);
  const wasOpen = useRef(false);
  const opener = useRef(null);
  useKeyboardRoom(open, box);

  useEffect(
    () =>
      onOpenBot(() => {
        opener.current = document.activeElement;
        setOpen(true);
      }),
    [],
  );

  useEffect(() => {
    if (open) {
      // On a touch screen, focus in the field would bring up the keyboard before it is wanted.
      const typing = window.matchMedia("(pointer: fine)").matches;
      (typing ? field : panel).current.focus({ preventScroll: true });
    }
    // Opening a project moves focus to its title. Otherwise it goes back to the button pressed.
    else if (wasOpen.current && document.activeElement === document.body) {
      const from = opener.current?.isConnected ? opener.current : launcher.current;
      from.focus({ preventScroll: true });
      opener.current = null;
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!latest.current) return;
    log.current.scrollTop = latest.current.offsetTop;
    // While typing, focus stays in the field and the status line reads out the reply.
    if (document.activeElement !== field.current) latest.current.focus({ preventScroll: true });
  }, [turns]);

  const travel = ({ stop, project }) => {
    setOpen(false);
    if (project) visitProject(project);
    else visit(stop);
  };

  const say = (turn) => {
    const before = turns.filter(({ reply }) => reply === turn.reply).length;
    setTurns([...turns, { ...turn, answer: wordsOf(turn.reply, turn.text, before) }]);
  };

  const pick = (id) => say({ text: findQuestion(id).question, reply: id });

  const send = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    say({ text, typed: true, ...understand(text, turns.at(-1)?.reply) });
    setDraft("");
    field.current.focus({ preventScroll: true });
  };

  // One question back. Before the first one is the greeting.
  const back = () => {
    setTurns(turns.slice(0, -1));
    if (turns.length > 1) return;
    log.current.scrollTop = 0;
    panel.current.focus({ preventScroll: true });
  };

  // The page has its own uses for these keys, so they stop here.
  const onKeyDown = (event) => {
    if (!["Escape", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.stopPropagation();
    if (event.key === "Escape") setOpen(false);
  };

  const last = turns.at(-1);
  const answered = turns.map(({ reply }) => reply).filter(findReply);
  const offers = last?.options ?? suggest(answered, last ? 3 : 6);
  return (
    <div ref={box} data-panel className="ask">
      {!open && (
        <button
          ref={launcher}
          type="button"
          className="ask-open"
          aria-label="Chat with my bot"
          title="Chat with my bot"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <BotMessageSquare size={28} aria-hidden="true" />
        </button>
      )}
      {open && (
        <div
          ref={panel}
          role="dialog"
          aria-labelledby="ask-title"
          aria-describedby="ask-greeting"
          tabIndex={-1}
          className="ask-panel"
          onKeyDown={onKeyDown}
        >
          <div className="ask-head">
            {turns.length > 0 && (
              <button type="button" aria-label="Back" title="Back" onClick={back}>
                <ArrowLeft size={22} aria-hidden="true" />
              </button>
            )}
            <h2 id="ask-title">{title}</h2>
            <button type="button" aria-label="Close" title="Close" onClick={() => setOpen(false)}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div ref={log} className="ask-log" data-lenis-prevent>
            <Says>
              <p id="ask-greeting">{greeting}</p>
            </Says>
            {turns.map((turn, i) => (
              <article
                key={i}
                ref={i === turns.length - 1 ? latest : undefined}
                tabIndex={-1}
                className="ask-exchange"
              >
                <h3 className="ask-question">{turn.text}</h3>
                <Reply {...findReply(turn.reply)} answer={turn.answer} onTravel={travel} />
              </article>
            ))}
            {offers.length > 0 && (
              <ul className="ask-offers" aria-label="Questions to pick from">
                {offers.map((id) => (
                  <li key={id}>
                    <button type="button" onClick={() => pick(id)}>
                      {findQuestion(id).question}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <form className="ask-form" onSubmit={send}>
            <label htmlFor="ask-field">Type a question</label>
            <input
              ref={field}
              id="ask-field"
              className="field"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={200}
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" aria-label="Send" title="Send" disabled={!draft.trim()}>
              <SendHorizontal size={20} aria-hidden="true" />
            </button>
          </form>
          <p role="status" className="ask-status">
            {last?.typed && last.answer.join(" ")}
          </p>
        </div>
      )}
    </div>
  );
};
