import { useState } from "react";
import { career } from "../data/profile";
import SectionHeading from "./SectionHeading";
import { Icon } from "./Icons";
export default function Career() {
  const [active, setActive] = useState("mediaocean");
  const selected = career.find(item => item.id === active)!;
  return <section className="section career-section" id="journey">
    <div className="container">
      <SectionHeading eyebrow="THE JOURNEY" title="From operations to enterprise frontend." intro="Different chapters, one continuous curiosity about how products work." number="02" />
      <div className="career-layout">
        <div className="career-tabs" role="tablist" aria-label="Career timeline">
          {career.map((item, index) => <button key={item.id} role="tab" aria-selected={active === item.id} className={`career-tab ${active === item.id ? "active" : ""}`} onClick={() => setActive(item.id)}>
            <span className="career-index">0{index + 1}</span><span className="career-tab-main"><strong>{item.company}</strong><small>{item.period}</small></span><Icon name="arrow" />
          </button>)}
        </div>
        <article className="career-detail" role="tabpanel">
          <div className="detail-topline"><span>CAREER CHAPTER / {selected.id.toUpperCase()}</span><span className="detail-period">{selected.period}</span></div>
          <h3>{selected.company}</h3><p className="career-role">{selected.role}</p><p className="career-description">{selected.description}</p>
          {selected.chapters && <div className="career-chapters">{selected.chapters.map(chapter => <div className="chapter" key={chapter.label}><div><span className="chapter-dot" /><strong>{chapter.label}</strong></div><small>{chapter.dates}</small><p>{chapter.detail}</p></div>)}</div>}
          <div className="tag-list">{selected.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        </article>
      </div>
    </div>
  </section>;
}
