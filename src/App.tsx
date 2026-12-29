import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Career from "./components/Career";
import Projects from "./components/Projects";
import Playground from "./components/Playground";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { profile } from "./data/profile";

type Theme = "dark" | "light";
export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("ananda-portfolio-theme");
    return saved === "light" ? "light" : "dark";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ananda-portfolio-theme", theme);
  }, [theme]);
  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />
      <main>
        <Hero />
        <About />
        <Career />
        <Projects />
        {/* <Playground /> */}
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="wordmark" href="#top">
            <span className="wordmark-mark">A.</span>
            <span>
              ANANDA <span className="wordmark-muted"> / ENGINEER</span>
            </span>
          </a>
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top" className="back-top">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
