import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";
import { projects } from "../data/site";
import { useProject, visit, visitProject } from "../library/journey";
import { ProjectShowcase } from "./ProjectShowcase";
import { Samples } from "./Samples";
import { Stop } from "./Stop";
import { Walkthrough } from "./Walkthrough";

const kindOf = ({ category, status }) => [category, status].filter(Boolean).join(", ");

// Three things worth knowing.
const Highlights = ({ facts }) => (
  <dl className="highlights">
    {facts.map(({ value, label }) => (
      <div key={value}>
        <dt>{value}</dt>
        <dd>{label}</dd>
      </div>
    ))}
  </dl>
);

const Tech = ({ tech, className = "" }) => (
  <ul className={`tag-list ${className}`} aria-label="Tools">
    {tech.map((name) => (
      <li key={name}>{name}</li>
    ))}
  </ul>
);

const Overview = () => (
  <>
    <p className="lead">
      The apps are for the web, the desktop and phones. I built each one on my
      own, with AI coding agents. AI Agents has a chatbot you can try now, and a
      RAG chatbot and an AI agent that I plan to build.
    </p>
    <ProjectShowcase />
  </>
);

// One project, opened. Anything it has not been given yet is left out.
const Detail = ({ project }) => (
  <>
    <p className="project-tagline">{project.tagline}</p>
    {project.steps.length > 0 && <Walkthrough project={project} />}
    {project.kinds && <Samples kinds={project.kinds} />}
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
        <h3 className="small-title mt-6">{project.techTitle ?? "Built with"}</h3>
        <Tech tech={project.tech} className="mt-3" />
      </div>
    </div>
    {project.facts.length > 0 && <Highlights facts={project.facts} />}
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
        title="Three apps and a chatbot, with AI agents next."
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
