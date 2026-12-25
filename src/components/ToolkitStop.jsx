import { SkillStack } from "./SkillStack";
import { Stop } from "./Stop";

export const ToolkitStop = () => (
  <Stop
    id="skills"
    name="The toolkit"
    title="Coding agents, the web, and the systems underneath."
  >
    <p className="lead">
      I use AI tools to build, web tools to ship, and IT skills to keep it
      running.
    </p>
    <SkillStack />
  </Stop>
);
