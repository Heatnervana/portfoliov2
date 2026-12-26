import { ArrowUp } from "lucide-react";
import { profile, socials } from "../data/site";
import { visit } from "../library/journey";

const facebook = socials.find(({ name }) => name === "Facebook")?.url;
const contact = profile.email
  ? { href: `mailto:${profile.email}`, label: "Email me" }
  : facebook && { href: facebook, label: "Message me on Facebook", target: "_blank", rel: "noreferrer" };

export const Footer = () => (
  <footer className="foot">
    <div className="foot-inner">
      <p>
        {profile.firstName} {profile.middleName} {profile.lastName}
      </p>
      {contact && (
        <a className="link" href={contact.href} target={contact.target} rel={contact.rel}>
          {contact.label}
        </a>
      )}
      <button type="button" className="btn btn-line" onClick={() => visit("hero")}>
        <ArrowUp size={18} aria-hidden="true" />
        Back to top
      </button>
    </div>
  </footer>
);
