import { useState } from "react";
import { profile } from "../data/profile";
import { Icon } from "./Icons";
type Props = { theme: "dark" | "light"; onToggleTheme: () => void };
const links = [["About", "#about"], ["Journey", "#journey"], ["Work", "#work"], ["Lab", "#lab"], ["Skills", "#skills"], ["Contact", "#contact"]];
export default function Header({ theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-shell">
      <a className="wordmark" href="#top" aria-label={`${profile.name} home`}><span className="wordmark-mark">A.</span><span>ANANDA<span className="wordmark-muted"> / ENGINEER</span></span></a>
      <button className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}><Icon name={open ? "close" : "menu"} /></button>
      <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}><Icon name={theme === "dark" ? "sun" : "moon"} /><span>{theme === "dark" ? "Light" : "Dark"}</span></button>
      </nav>
    </div>
  </header>;
}
