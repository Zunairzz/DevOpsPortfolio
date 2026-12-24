import { Suspense, lazy, useEffect, useLayoutEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Impact from "./components/Impact";
import Experience from "./components/Experience";
import WorkTogether from "./components/WorkTogether";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import GithubRepos from "./components/GithubRepos";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import { ScrollProgress } from "./components/Motion";
import { useTheme } from "./context/theme";
import { use3D } from "./three/support";
import { useSmoothScroll } from "./three/useSmoothScroll";
import "./App.css";

// three.js loads after first paint, so text shows up instantly.
// If it cannot load, the page simply goes on without 3D.
const ParticleField = lazy(() =>
  import("./three/ParticleField").catch(() => {
    document.documentElement.removeAttribute("data-3d");
    return { default: () => null };
  }),
);

function App() {
  const { theme } = useTheme();
  const { enabled, mobile } = use3D();
  const [ready, setReady] = useState(false);
  useSmoothScroll();

  // Section headers make room for their 3D model only when 3D runs.
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-3d", enabled);
  }, [enabled]);

  useEffect(() => {
    const id = (window.requestIdleCallback ?? setTimeout)(() => setReady(true));
    return () => (window.cancelIdleCallback ?? clearTimeout)(id);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main" onClick={() => document.getElementById("main").focus()}>Skip to content</a>
      <ScrollProgress />
      <div className={`bg-layer ${ready ? "is-ready" : ""}`} aria-hidden="true">
        <div className="bg-glow" />
        {enabled && ready && (
          <Suspense fallback={null}>
            <ParticleField theme={theme} mobile={mobile} />
          </Suspense>
        )}
      </div>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Impact />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <GithubRepos />
        <WorkTogether />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
