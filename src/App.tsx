import { useState, useEffect } from "react";
import {
  Main,
  Timeline,
  Expertise,
  Education,
  Publications,
  Navigation,
  Footer,
} from "./components";
import FadeIn from "./components/FadeIn";
import "./index.scss";

type Mode = "dark" | "light";

// Browsers can block storage for privacy, so reading or saving the theme must not break the page.
function loadMode(): Mode {
  try {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function saveMode(mode: Mode) {
  try {
    localStorage.setItem("theme", mode);
  } catch {
    // Not saved, but the toggle still works for this visit.
  }
}

function App() {
  const [mode, setMode] = useState<Mode>(loadMode);

  const handleModeChange = () => {
    const nextMode = mode === "dark" ? "light" : "dark";
    setMode(nextMode);
    saveMode(nextMode);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  return (
    <div
      className={`main-container ${mode === "dark" ? "dark-mode" : "light-mode"}`}
    >
      <Navigation parentToChild={{ mode }} modeChange={handleModeChange} />
      <FadeIn transitionDuration={700}>
        <Main />
        <Expertise />
        <Timeline />
        <Education />
        <Publications />
      </FadeIn>
      <Footer />
    </div>
  );
}

export default App;
