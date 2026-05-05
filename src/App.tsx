import { useEffect, useMemo, useState } from "react";
import { normalizePath, slidePaths } from "./presentation/navigation";
import AitionSlide from "./slides/AitionSlide";
import AnalysisSlide from "./slides/AnalysisSlide";
import AnalysisStyleSlide from "./slides/AnalysisStyleSlide";
import CharactersSlide from "./slides/CharactersSlide";
import ComicSlide from "./slides/ComicSlide";
import IntroSlide from "./slides/IntroSlide";
import MetamorphosisSlide from "./slides/MetamorphosisSlide";
import OutlineSlide from "./slides/OutlineSlide";
import PoetaSlide from "./slides/PoetaSlide";
import QuestionsSlide from "./slides/QuestionsSlide";
import QuoteSlide from "./slides/QuoteSlide";
import SourcesSlide from "./slides/SourcesSlide";
import TitleSlide from "./slides/TitleSlide";

type SlideComponentProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const slideMap: Record<string, (props: SlideComponentProps) => React.ReactNode> = {
  "/slides/1-intro": IntroSlide,
  "/slides/2-quote": QuoteSlide,
  "/slides/3-title": TitleSlide,
  "/slides/4-outline": OutlineSlide,
  "/slides/5-characters": CharactersSlide,
  "/slides/6-comic": ComicSlide,
  "/slides/7-analysis": AnalysisSlide,
  "/slides/8-analysis-style": AnalysisStyleSlide,
  "/slides/9-metamorphosis": MetamorphosisSlide,
  "/slides/10-poeta": PoetaSlide,
  "/slides/11-aition": AitionSlide,
  "/slides/12-questions": QuestionsSlide,
  "/slides/13-sources": SourcesSlide,
};

function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    const path = normalizePath(window.location.pathname);
    return slidePaths.includes(path) ? path : "/slides/1-intro";
  });

  const navigate = useMemo(
    () => (path: string) => {
      window.history.pushState(null, "", path);
      setCurrentPath(path);
    },
    [],
  );

  useEffect(() => {
    const normalizedPath = normalizePath(window.location.pathname);

    if (normalizedPath !== window.location.pathname) {
      window.history.replaceState(null, "", normalizedPath);
      setCurrentPath(normalizedPath);
    } else if (!slidePaths.includes(window.location.pathname)) {
      window.history.replaceState(null, "", "/slides/1-intro");
    }

    function handlePopState() {
      const path = normalizePath(window.location.pathname);
      setCurrentPath(slidePaths.includes(path) ? path : "/slides/1-intro");
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const Slide = slideMap[currentPath] ?? IntroSlide;

  return <Slide currentPath={currentPath} navigate={navigate} />;
}

export default App;
