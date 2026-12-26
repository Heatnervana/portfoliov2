import { useEffect, useRef, useState } from "react";
import { projects } from "../data/site";
import { journey, previewProject, visitProject } from "../library/journey";
import { useVisit } from "../library/useVisit";
import { ProjectDemo } from "./ProjectDemos";
import "../showcase.css";

const highlightsOf = ({ facts, kinds = [] }) =>
  facts.length ? facts : kinds.map(({ name, sample }) => ({
        value: name,
        label: `${sample.live ? "Live" : "Planned"}: ${sample.name}`,
      }));

const Info = ({ project, chosen }) => (
  <div className={`stage-info ${chosen ? "is-chosen" : ""}`}>
    <div>
      <p className="stage-line">{project.tagline}</p>
      <p className="muted mt-2">{project.tech.join(", ")}</p>
      <button
        type="button"
        className="btn btn-solid mt-5"
        onClick={() => visitProject(project.id)}
        aria-label={`View project: ${project.name}`}
      >
        View project
      </button>
    </div>
    <dl className="stage-facts">
      {highlightsOf(project).map(({ value, label }) => (
        <div key={value}>
          <dt>{value}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  </div>
);

// The projects on one circuit: a list on the left, wired to a stage that acts out the chosen one.
export const ProjectShowcase = () => {
  const [index, setIndex] = useState(() =>
    Math.max(0, projects.findIndex(({ id }) => id === journey.preview)),
  );
  const [run, setRun] = useState(0);
  const [stage, { visit, playing }] = useVisit("projects");
  const tabs = useRef([]);
  const project = projects[index];

  // Its model lifts off the board, also before anything is chosen.
  useEffect(() => previewProject(project.id), [project.id]);

  const choose = (next) => {
    setIndex(next);
    setRun((n) => n + 1);
  };

  const onKeyDown = (event) => {
    const last = projects.length - 1;
    const next = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs.current[next].focus();
  };

  return (
    <div className={`showcase plays ${playing ? "is-playing" : ""}`} style={{ "--chosen": index }}>
      <div
        role="tablist"
        aria-label="Projects"
        aria-orientation="vertical"
        className="picker"
        style={{ "--count": projects.length }}
        onKeyDown={onKeyDown}
      >
        {projects.map(({ id, name, category }, i) => (
          <button
            key={id}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={i === index}
            aria-controls="project-stage"
            tabIndex={i === index ? 0 : -1}
            className="picker-tab"
            onClick={() => choose(i)}
          >
            <span className="picker-name">{name}</span>
            <span className="picker-kind">{category}</span>
          </button>
        ))}
        {/* The signal that runs along the trace to the chosen project. */}
        <span className="picker-signal" aria-hidden="true" />
      </div>

      <div
        role="tabpanel"
        id="project-stage"
        aria-labelledby={`tab-${project.id}`}
        className="stage-card"
      >
        <div ref={stage} className="stage">
          {/* A new key starts the drawing again, and drops whatever was still playing. */}
          <div key={`${visit}-${run}`} className="stage-reveal">
            <ProjectDemo project={project} />
          </div>
          <span key={`sweep-${visit}-${run}`} className="stage-sweep" aria-hidden="true" />
          {!project.image && (
            <div className="stage-foot">
              <span>Illustration of how it works</span>
            </div>
          )}
        </div>

        <div className="stage-infos">
          {projects.map((each) => (
            <Info key={each.id} project={each} chosen={each === project} />
          ))}
        </div>
      </div>
    </div>
  );
};
