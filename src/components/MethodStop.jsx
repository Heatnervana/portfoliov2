import { method } from "../data/site";
import { BuildSteps } from "./BuildSteps";
import { Stop } from "./Stop";

export const MethodStop = () => (
  <Stop
    id="about"
    name="How I build"
    title={"AI-\u2060driven development, in five steps."}
  >
    <BuildSteps intro={method} />
  </Stop>
);
