import { SECTORS } from '../data.js';
import SectionHeading from './SectionHeading.jsx';
import Testimonials from './Testimonials.jsx';
import './Sectors.css';

export default function Sectors({ selectedSectorId, onSelectSector, onOpenEnquiry }) {
  const sector = SECTORS.find((s) => s.id === selectedSectorId) || SECTORS[0];

  return (
    <section id="sectors-section" className="band alt">
      <div className="page-grid">
        <SectionHeading
          eyebrow="Market intelligence"
          title="Sector depth from Tier-1 metros to Tier-3 growth corridors."
          lede="Select an industry vertical to inspect investment bands, regional momentum, and recommended Marque Brands expansion tracks."
        />

        <div className="sector-pills" role="group" aria-label="Industry sectors">
          {SECTORS.map((sec) => (
            <button key={sec.id} type="button" className="sector-pill" aria-pressed={sec.id === sector.id} onClick={() => onSelectSector(sec.id)}>
              <span>{sec.name}</span>
            </button>
          ))}
        </div>

        <div className="sector-detail-banner" aria-live="polite">
          <div>
            <span className="chip">{sector.badge}</span>
            <h3 className="sector-title">{sector.title}</h3>
            <p className="sector-summary">{sector.summary}</p>
          </div>
          <div className="tile sector-facts">
            <div className="sector-fact-row">
              <span className="sector-fact-label">Typical Capital Band</span>
              <strong className="sector-fact-value">{sector.capex}</strong>
            </div>
            <div className="sector-fact-row sector-fact-row-last">
              <span className="sector-fact-label">Priority Corridors</span>
              <strong className="sector-fact-value">{sector.corridors}</strong>
            </div>
            <button type="button" className="btn-primary btn-block" onClick={onOpenEnquiry}>Request Sector Dossier</button>
          </div>
        </div>

        <Testimonials />
      </div>
    </section>
  );
}
