import { socials } from "../data/site";

// Only the profiles that have a link are listed.
const linked = socials.filter(({ url }) => url);

export const SocialLinks = ({ className = "", linkClass = "link" }) =>
  linked.length > 0 && (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {linked.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noreferrer" className={linkClass}>
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
