import { useEffect } from "react";
import { ContactStop } from "../components/ContactStop";
import { IntroStop } from "../components/IntroStop";
import { MethodStop } from "../components/MethodStop";
import { ProjectsStop } from "../components/ProjectsStop";
import { ToolkitStop } from "../components/ToolkitStop";
import { TopBar } from "../components/TopBar";
import { startJourney } from "../library/journey";
import { startSmoothScroll } from "../library/motion";
import { BoardScene } from "../scene/BoardScene";

export const Home = () => {
  useEffect(() => {
    const stopScroll = startSmoothScroll();
    const stopJourney = startJourney();
    return () => {
      stopScroll();
      stopJourney();
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <BoardScene />
      <TopBar />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <IntroStop />
        <ProjectsStop />
        <MethodStop />
        <ToolkitStop />
        <ContactStop />
      </main>
    </>
  );
};
