import { profile } from "../data/profile";
import { Icon } from "./Icons";
export default function Hero() {
  return <section className="hero-section" id="top">
    <div className="hero-grid-bg" />
    <div className="hero-content">
      <div className="availability"><span className="status-dot" /> OPEN TO MEANINGFUL ENGINEERING CONVERSATIONS</div>
      <p className="hero-role">{profile.role} <span>— {profile.location}</span></p>
      <h1>{profile.headline.split("complex")[0]}<em>complex ideas.</em></h1>
      <p className="hero-copy">{profile.intro}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#work">Explore selected work <Icon name="arrow" /></a>
        <a className="button button-quiet" href="#contact">Let's connect <Icon name="arrow" /></a>
      </div>
      <div className="hero-meta">
        <div><strong>{profile.experience}</strong><span>Years in software</span></div>
        <div><strong>React + TS</strong><span>Core toolkit</span></div>
        <div><strong>Enterprise UI</strong><span>Engineering focus</span></div>
      </div>
    </div>
    <div className="hero-visual" aria-label="Abstract visual representing frontend systems">
      <div className="visual-topline"><span>INTERFACE / SYSTEMS</span><span>01 — 04</span></div>
      <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
      <div className="visual-core"><div className="core-cross">✳</div><span>UI</span></div>
      <div className="visual-node node-a"><i /> REACT</div>
      <div className="visual-node node-b"><i /> DATA</div>
      <div className="visual-node node-c"><i /> LOGIC</div>
      <div className="visual-node node-d"><i /> SYSTEMS</div>
      <div className="visual-caption">Complexity, made usable.</div>
      <div className="visual-coordinates">19°07' N<br/>72°52' E</div>
    </div>
    <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
  </section>;
}
