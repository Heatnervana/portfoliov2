import { ArrowUp } from "lucide-react";
import { canReceiveMessages, profile } from "../data/site";
import { visit } from "../library/journey";
import { ContactForm } from "./ContactForm";
import { FacebookCard } from "./FacebookButton";
import { HelloBoard } from "./HelloBoard";
import { SocialLinks } from "./SocialLinks";
import { Stop } from "./Stop";

export const ContactStop = () => (
  <Stop id="contact" name="Contact" title="Let's build something.">
    <div className="columns">
      <div>
        <p className="lead">
          Available for full-time roles, freelance, and collaborations.
        </p>
        {profile.email && (
          <a className="link mt-4 break-all" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        )}
        {/* Without a form, the profiles are the way to get in touch. */}
        {canReceiveMessages && <SocialLinks className="mt-2" />}
        <div className="mt-6">
          <FacebookCard />
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          {!canReceiveMessages && <SocialLinks linkClass="btn btn-line" />}
          <button type="button" className="btn btn-line" onClick={() => visit("hero")}>
            <ArrowUp size={18} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
      {/* Without somewhere to send a message, there is no form to fill in for nothing. */}
      {canReceiveMessages ? <ContactForm /> : <HelloBoard />}
    </div>
  </Stop>
);
