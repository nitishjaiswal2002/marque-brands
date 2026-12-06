export default function SectionHeading({ eyebrow, title, lede }) {
  return (
    <div className="headline-stack headline-stack-flush">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p className="lede">{lede}</p>
    </div>
  );
}
