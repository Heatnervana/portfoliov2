import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";
import { projects } from "../data/site";
import { useProject, visit, visitProject } from "../library/journey";
import { useSeen } from "../library/useSeen";
import { ProjectShowcase } from "./ProjectShowcase";
import { Stop } from "./Stop";
import { Walkthrough } from "./Walkthrough";

const kindOf = ({ category, status }) => [category, status].filter(Boolean).join(", ");

// Three things worth knowing: its facts, or else the kinds of work it covers.
const Highlights = ({ facts, kinds = [] }) => {
  const [ref, seen] = useSeen();
  const highlights = facts.length
    ? facts
    : kinds.map(({ name, detail }) => ({ value: name, label: detail }));
  return (
    <dl ref={ref} className={`highlights plays ${seen ? "is-playing" : ""}`}>
      {highlights.map(({ value, label }, i) => (
        <div key={value} style={{ "--at": `${i * 0.15}s` }}>
          <dt className="rise">{value}</dt>
          <dd className="rise">{label}</dd>
        </div>
      ))}
    </dl>
  );
};

const Tech = ({ tech, className = "" }) => (
  <ul className={`tag-list ${className}`} aria-label="Built with">
    {tech.map((name) => (
      <li key={name}>{name}</li>
    ))}
  </ul>
);

const Overview = () => (
  <>
    <p className="lead">
      The apps are for the web, the desktop and phones. I built each one on my
      own with AI-{"\u2060"}driven development. AI Agents covers chatbots, agents
      and RAG.
    </p>
    <ProjectShowcase />
  </>
);

// One project, opened. Anything it has not been given yet is left out.
const Detail = ({ project }) => (
  <>
    <p className="project-tagline">{project.tagline}</p>
    {project.steps.length > 0 && <Walkthrough project={project} />}
    <div className="columns mt-12">
      <div>
        <h3 className="small-title">What it is</h3>
        <p className="prose mt-2">{project.summary}</p>
        {project.liveUrl && (
          <a className="btn btn-solid mt-6" href={project.liveUrl} target="_blank" rel="noreferrer">
            Open live site
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        )}
      </div>
      <div>
        <h3 className="small-title">My role</h3>
        <p className="mt-2">{project.role}</p>
        <h3 className="small-title mt-6">Built with</h3>
        <Tech tech={project.tech} className="mt-3" />
      </div>
    </div>
    <Highlights facts={project.facts} kinds={project.kinds} />
    {project.image && (
      <img
        src={project.wideImage || project.image}
        alt={`${project.name} screenshot`}
        loading="lazy"
        className="mt-10 w-full rounded-xl border border-(--line)"
      />
    )}
  </>
);

export const ProjectsStop = () => {
  const opened = useProject();
  const index = projects.findIndex(({ id }) => id === opened);
  const title = useRef(null);
  const shown = useRef(opened);

  // The button that was pressed is gone after a switch, so focus moves to the new title.
  useEffect(() => {
    if (shown.current === opened) return;
    shown.current = opened;
    title.current.focus({ preventScroll: true });
  }, [opened]);

  useEffect(() => {
    if (!opened) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") visit("projects");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [opened]);

  if (index < 0) {
    return (
      <Stop
        id="projects"
        view="all"
        titleRef={title}
        name="My projects"
        title="Three apps, plus chatbots and AI agents."
      >
        <Overview />
      </Stop>
    );
  }

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <Stop
      id="projects"
      view={project.id}
      titleRef={title}
      title={project.name}
      className="is-project"
      top={
        <div className="project-top">
          <p className="muted">{kindOf(project)}</p>
          <nav aria-label="Projects" className="flex gap-3">
            <button type="button" className="btn btn-line" onClick={() => visit("projects")}>
              <ArrowLeft size={18} aria-hidden="true" />
              All projects
            </button>
            <button
              type="button"
              className="btn btn-line"
              onClick={() => visitProject(next.id)}
              aria-label={`Next project: ${next.name}`}
            >
              Next
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </nav>
        </div>
      }
    >
      <Detail project={project} />
    </Stop>
  );
};
