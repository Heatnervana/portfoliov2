import { ArrowRight } from "lucide-react";
import { experience, jobs } from "../data/site";
import { visit, visitProject } from "../library/journey";
import { JobRow } from "./JobDrawings";
import { Stop } from "./Stop";
import "../experience.css";

const Job = ({ id, kind, when, place, location, role, detail, length, tasks, built }) => (
  <JobRow id={id}>
    <p className="job-kind">
      {kind}, {when}
    </p>
    <div>
      <h3>{place}</h3>
      <p className="job-role">
        {role}
        {length && `, ${length}`}
      </p>
      {location && <p>{location}</p>}
      {detail && <p>{detail}</p>}
      {/* The joiner keeps a word like X-ray on one line. */}
      {tasks && (
        <ul>
          {tasks.map((task) => (
            <li key={task}>{task.replaceAll("-", "-\u2060")}</li>
          ))}
        </ul>
      )}
      {built && (
        <div className="job-built">
          <h4>{built.name}</h4>
          <p>{built.detail}</p>
          {built.tech && <p className="job-tech">{built.tech.join(", ")}</p>}
          {built.project && (
            <button type="button" className="link" onClick={() => visitProject(built.project)}>
              See how it works
            </button>
          )}
        </div>
      )}
    </div>
  </JobRow>
);

export const ExperienceStop = () => (
  <Stop
    id="experience"
    name="My experience"
    title="IT support, a fleet system, and three apps of my own."
  >
    <ol className="jobs">
      {jobs.map((job) => (
        <Job key={job.id} {...job} />
      ))}
    </ol>
    <div className="job-rest">
      {experience.map(({ name, detail, projects, go }) => (
        <section key={name}>
          <h3 className="small-title">{name}</h3>
          <p>{detail}</p>
          {projects && (
            <ul>
              {projects.map((project) => (
                <li key={project.id}>
                  <button type="button" className="link" onClick={() => visitProject(project.id)}>
                    {project.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {go && (
            <button type="button" className="link" onClick={() => visit(go.stop)}>
              {go.label}
            </button>
          )}
        </section>
      ))}
    </div>
    <button type="button" className="btn btn-solid mt-8" onClick={() => visit("contact")}>
      Ask about my experience
      <ArrowRight size={18} aria-hidden="true" />
    </button>
  </Stop>
);
