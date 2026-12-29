import { useState } from "react";
import { projects } from "../data/profile";
import SectionHeading from "./SectionHeading";
import { Icon } from "./Icons";
export default function Projects() {
  const [expanded, setExpanded] = useState("01");
  return <section className="section work-section" id="work">
    <div className="container">
      <SectionHeading eyebrow="SELECTED ENGINEERING WORK" title="Hard frontend problems, solved in production." intro="Anonymized case studies from enterprise media-planning products. No proprietary code, data or internal names; outcomes are described without invented numbers." number="03" />
      <div className="project-list">
        {projects.map(project => {
          const isOpen = expanded === project.number;
          return <article className={`project-card ${isOpen ? "expanded" : ""}`} key={project.number}>
            <button className="project-trigger" aria-expanded={isOpen} onClick={() => setExpanded(isOpen ? "" : project.number)}>
              <span className="project-number">{project.number}</span>
              <span className="project-title-wrap"><small>{project.category}</small><strong>{project.title}</strong></span>
              <span className="project-plus">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <div className="project-content">
              <p className="project-summary">{project.summary}</p>
              <div className="project-detail-grid">
                <div><span className="detail-label">THE CHALLENGE</span><p>{project.challenge}</p></div>
                <div><span className="detail-label">THE APPROACH</span><p>{project.approach}</p></div>
              </div>
              <div className="project-bottom"><div><span className="detail-label">ENGINEERING TOOLKIT</span><div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
                <div className="outcome"><span className="detail-label">OUTCOME</span><p>{project.outcome}</p></div></div>
            </div>}
          </article>;
        })}
      </div>
      <p className="work-footnote"><Icon name="spark" /> The examples describe the type of engineering work and ownership involved, while keeping confidential product details private.</p>
    </div>
  </section>;
}
