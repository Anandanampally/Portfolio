import SectionHeading from "./SectionHeading";
export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-layout">
        <SectionHeading
          eyebrow="A LITTLE CONTEXT"
          title="Frontend work where the details matter."
          number="01"
        />
        <div className="about-copy">
          <p className="large-copy">
            I started in operations at Hudl, moved into frontend development at
            Cybage in 2019, and have spent the years since building React
            applications.
          </p>
          <p>
            From 2022 ANAND that has meant Mediaocean’s enterprise media
            planning and buying products, first through QBurst and now as a
            Mediaocean employee.
          </p>
          <p>
            What keeps me interested is the hard middle of enterprise UI:
            data-heavy screens, interdependent business rules, performance under
            load, and code the next engineer can read.
          </p>
          <p>
            I work closely with product, QA and backend teams, take ownership of
            the modules I touch, and try to leave each one a little cleaner than
            I found it.
          </p>
          <div className="about-note">
            <IconMark />{" "}
            <span>
              Curiosity for the edge cases. Respect for the fundamentals.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
function IconMark() {
  return <span className="note-mark">↗</span>;
}
