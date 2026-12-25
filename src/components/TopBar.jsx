import { profile } from "../data/site";
import { stops } from "../data/stops";
import { useActiveStop, visit } from "../library/journey";
import { CvButton } from "./CvButton";
import { FacebookButton } from "./FacebookButton";

const go = (id) => (event) => {
  event.preventDefault();
  visit(id);
};

export const TopBar = () => {
  const active = useActiveStop();
  return (
    <header className="top-bar">
      <div className="top-bar-inner">
        <a href="#hero" onClick={go("hero")} className="brand">
          {profile.firstName} {profile.middleName} {profile.lastName}
        </a>
        <nav aria-label="Main" className="menu">
          <ol>
            {stops.map(({ id, label }, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={go(id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <CvButton className="btn-line" />
        <FacebookButton className="top-facebook" />
      </div>
    </header>
  );
};
