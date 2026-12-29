import { skillGroups, principles } from "../data/profile";
import SectionHeading from "./SectionHeading";
export default function Skills() {
  return <section className="section skills-section" id="skills">
    <div className="container">
      <SectionHeading eyebrow="TOOLS OF THE TRADE" title="Where I’m strongest, and what I’ve also used." intro="A practical toolkit built around complex React interfaces, data-heavy workflows and maintainable frontend systems." number="05" />
      <div className="skills-grid">{skillGroups.map((group, index) => <article className={`skill-card ${index === 0 ? "skill-card-featured" : ""}`} key={group.title}>
        <span className="skill-index">0{index + 1} / 06</span><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
      </article>)}</div>
      <div className="principles-block"><div><span className="eyebrow"><span className="eyebrow-line" />ENGINEERING PRINCIPLES</span><h3>How I think about engineering.</h3></div><ul>{principles.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul></div>
    </div>
  </section>;
}
