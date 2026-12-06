import { scrollToSection } from '../utils/helpers.js';
import './Hero.css';

const KPIS = [
  ['Brand & Investor Directory', '18,000+', 'Vetted brands across global corridors'],
  ['Operating Heritage', '27+ Yrs', 'Integrated retail & licensing since 1999'],
  ['Consolidated Capabilities', '4 Pillars', 'Expansion, Tech, Growth & Media'],
  ['Core Industry Verticals', '10+', 'Tier-1, Tier-2 & Tier-3 city coverage']
];

export default function Hero({ onOpenEnquiry }) {
  return (
    <section id="hero-section" className="band">
      <div className="page-grid">
        <div className="headline-stack">
          <span className="eyebrow">Next-generation enterprise architecture</span>
          <h1>Scale ambitious brands with precision capital, tech, and market reach.</h1>
          <p className="lede">
            Marque Brands unites franchise expansion, cloud &amp; AI modernization, performance growth, and executive media into one integrated operating platform for modern founders and institutional investors.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={() => scrollToSection('ecosystem-section')}>Explore 25 Ecosystem Solutions</button>
            <button type="button" className="link-more" onClick={onOpenEnquiry}>Schedule an Executive Briefing</button>
          </div>
        </div>

        <div className="kpi-grid" aria-label="Platform scale indicators">
          {KPIS.map(([label, value, caption]) => (
            <div className="tile figure" key={label}>
              <div className="label">{label}</div>
              <div className="value">{value}</div>
              <div className="caption">{caption}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
