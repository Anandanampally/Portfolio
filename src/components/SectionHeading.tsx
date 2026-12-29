type Props = { eyebrow: string; title: string; intro?: string; number?: string };
export default function SectionHeading({ eyebrow, title, intro, number }: Props) {
  return <div className="section-heading">
    <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}{number && <span className="section-number">{number}</span>}</div>
    <h2>{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
  </div>;
}
