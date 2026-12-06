import { useMemo } from 'react';
import { Layers } from 'lucide-react';
import { SERVICES } from '../data.js';
import { titlesFor } from '../utils/helpers.js';
import SectionHeading from './SectionHeading.jsx';
import ServiceCard from './ServiceCard.jsx';
import './Ecosystem.css';

const PILLARS = [
  ['all', 'All Solutions (25)'],
  ['expansion', 'Franchise & Expansion (9)'],
  ['digital', 'Digital & Tech (7)'],
  ['growth', 'Performance Marketing (5)'],
  ['media', 'Media & Events (4)']
];

export default function Ecosystem({
  pillarFilter, setPillarFilter,
  audienceFilter, setAudienceFilter,
  searchQuery, setSearchQuery,
  shortlistedIds, onToggleShortlist, onOpenService, onReset, onOpenEnquiry
}) {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const matchPillar = pillarFilter === 'all' || svc.pillar === pillarFilter;
      const matchAud = audienceFilter === 'all' || svc.track === audienceFilter;
      const matchQuery = !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.desc.toLowerCase().includes(q) ||
        svc.pillarLabel.toLowerCase().includes(q) ||
        svc.deliverables.some((d) => d.toLowerCase().includes(q));
      return matchPillar && matchAud && matchQuery;
    });
  }, [pillarFilter, audienceFilter, searchQuery]);

  const count = shortlistedIds.length;
  const briefText = count === 0
    ? 'Advisory Brief: 0 capabilities shortlisted. Select "+ Add to Brief" on any solution to bundle your roadmap.'
    : `Advisory Brief (${count} selected): ${titlesFor(shortlistedIds).slice(0, 3).join(', ')}${count > 3 ? ` +${count - 3} more` : ''}`;

  return (
    <section id="ecosystem-section" className="band alt">
      <div className="page-grid">
        <SectionHeading
          eyebrow="Consolidated ecosystem"
          title="Four integrated pillars engineered for compounding enterprise value."
          lede="Filter across Expansion, Digital Transformation, Performance Marketing, and Media Networks. Inspect deliverables or add capabilities to your advisory brief."
        />

        <div className="ecosystem-controls">
          <div className="filter-pills" role="group" aria-label="Service pillar filter">
            {PILLARS.map(([key, label]) => (
              <button key={key} type="button" className="filter-pill" aria-pressed={pillarFilter === key} onClick={() => setPillarFilter(key)}>
                {label}
              </button>
            ))}
          </div>

          <div className="search-filter-row">
            <div className="field-group">
              <label className="field-label" htmlFor="service-search">Search capabilities, tech stacks, or outcomes</label>
              <input type="search" id="service-search" className="field-input" placeholder="e.g. Cloud Architecture, M&A, SEO, Valuation" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="audience-filter">Executive Track</label>
              <select id="audience-filter" className="field-select" value={audienceFilter} onChange={(e) => setAudienceFilter(e.target.value)}>
                <option value="all">All Executive Tracks</option>
                <option value="Brands">For Scaling Brands</option>
                <option value="Investors">For Capital &amp; Investors</option>
                <option value="Enterprise">For Enterprise Digital Teams</option>
              </select>
            </div>
            <button type="button" className="btn-secondary" onClick={onReset}>Reset Filters</button>
          </div>
        </div>

        <div className="brief-bar">
          <div className="brief-bar-info">
            <Layers aria-hidden="true" size={18} />
            <span>{briefText}</span>
          </div>
          <div className="brief-bar-actions">
            <button type="button" className="btn-primary" onClick={onOpenEnquiry}>Submit Brief for Advisory</button>
          </div>
        </div>

        <div className="card-grid" aria-live="polite">
          {filtered.length === 0 ? (
            <div className="tile services-empty">
              <h3>No matching capabilities found</h3>
              <p>Try clearing your keyword search or switching back to All Solutions.</p>
              <button type="button" className="btn-primary" onClick={onReset}>Show All 25 Solutions</button>
            </div>
          ) : filtered.map((svc) => (
            <ServiceCard
              key={svc.id}
              service={svc}
              added={shortlistedIds.includes(svc.id)}
              onOpen={onOpenService}
              onToggle={onToggleShortlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
