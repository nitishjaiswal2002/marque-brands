import { Menu, ChevronRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { scrollToSection } from '../utils/helpers.js';
import './Header.css';

const NAV_LINKS = [
  ['ecosystem-section', 'Ecosystem'],
  ['roi-section', 'ROI Modeler'],
  ['sectors-section', 'Sectors & Network'],
  ['enquiry-section', 'Advisory'],
  ['footer-section', 'Governance']
];

export default function Header({ briefCount, drawerOpen, onToggleDrawer, onMobileNavigate, onOpenBrief, onOpenEnquiry }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button type="button" className="brand-lockup" onClick={() => scrollToSection('hero-section')}>
          <BrandMark />
          <span>
            <span className="brand-name">Marque Brands</span>
            <span className="brand-sub brand-sub-block">Enterprise Growth Platform</span>
          </span>
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map(([id, label]) => (
            <button key={id} type="button" className="nav-link" onClick={() => scrollToSection(id)}>{label}</button>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="btn-secondary" onClick={onOpenBrief}>
            <span>Brief ({briefCount})</span>
          </button>
          <button type="button" className="btn-primary" onClick={onOpenEnquiry}>
            <span>Partner With Us</span>
          </button>
        </div>

        <button type="button" className="mobile-menu-toggle" aria-label="Toggle mobile menu" aria-expanded={drawerOpen} onClick={onToggleDrawer}>
          <Menu aria-hidden="true" size={22} />
        </button>
      </div>

      <div className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`} aria-label="Mobile navigation drawer">
        <div className="mobile-nav-stack">
          <button type="button" className="mobile-nav-item" onClick={() => onMobileNavigate('ecosystem-section')}>
            <span>Consolidated Service Ecosystem (25)</span>
            <ChevronRight aria-hidden="true" size={18} />
          </button>
          <button type="button" className="mobile-nav-item" onClick={() => onMobileNavigate('roi-section')}>
            <span>ROI &amp; Performance Modeler</span>
            <ChevronRight aria-hidden="true" size={18} />
          </button>
          <button type="button" className="mobile-nav-item" onClick={() => onMobileNavigate('sectors-section')}>
            <span>High-Velocity Sectors &amp; Partners</span>
            <ChevronRight aria-hidden="true" size={18} />
          </button>
          <button type="button" className="mobile-nav-item" onClick={onOpenEnquiry}>
            <span>Executive Advisory Enquiry</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </button>
          <button type="button" className="mobile-nav-item" onClick={() => onMobileNavigate('footer-section')}>
            <span>Compliance, Policies &amp; Offices</span>
            <ShieldCheck aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
