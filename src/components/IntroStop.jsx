import { ArrowDown } from "lucide-react";
import { bio, profile } from "../data/site";
import { visit } from "../library/journey";
import { BuildRun } from "./BuildRun";
import { CvButton } from "./CvButton";
import { FacebookButton } from "./FacebookButton";
import { SocialLinks } from "./SocialLinks";
import { Stop } from "./Stop";
import { ToolBus } from "./ToolBus";

export const IntroStop = () => (
  <Stop
    id="hero"
    level="h1"
    name={`${profile.firstName} ${profile.middleName} ${profile.lastName}`}
    title={profile.role.replaceAll("-", "-\u2060")}
  >
    <div className="intro-act">
      <div className="intro-actions flex flex-wrap items-center gap-x-4 gap-y-3">
        <button type="button" className="btn btn-solid" onClick={() => visit("projects")}>
          See my projects
          <ArrowDown size={18} aria-hidden="true" />
        </button>
        <FacebookButton />
        <CvButton className="btn-line" />
        <SocialLinks />
      </div>
      <p className="mt-5 flex items-center gap-3 font-semibold">
        <span className="status-dot" aria-hidden="true" />
        Open to opportunities
      </p>
    </div>
    <div className="intro-about">
      <h2 className="small-title">About me</h2>
      <p className="prose mt-2">{bio}</p>
    </div>
    <BuildRun />
    <div className="intro-tools">
      <h2 className="small-title">I build with</h2>
      <ToolBus />
    </div>
  </Stop>
);
