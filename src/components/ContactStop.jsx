import { availability, canReceiveMessages, profile } from "../data/site";
import { ContactForm } from "./ContactForm";
import { FacebookCard } from "./FacebookButton";
import { HelloBoard } from "./HelloBoard";
import { SocialLinks } from "./SocialLinks";
import { Stop } from "./Stop";

export const ContactStop = () => (
  <Stop id="contact" name="Contact" title="Hire me, or ask about a project.">
    <div className="columns">
      <div>
        <p className="lead">{availability}</p>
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
        {!canReceiveMessages && <SocialLinks className="mt-3" linkClass="btn btn-line" />}
      </div>
      {/* Without somewhere to send a message, there is no form to fill in for nothing. */}
      {canReceiveMessages ? <ContactForm /> : <HelloBoard />}
    </div>
  </Stop>
);
