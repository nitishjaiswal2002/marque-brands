import { Grid, TrendingUp, MessageSquare } from 'lucide-react';
import { scrollToSection } from '../utils/helpers.js';
import './FabDock.css';

export default function FabDock({ onOpenEnquiry }) {
  return (
    <div className="mobile-fab-dock" role="navigation" aria-label="Mobile quick actions">
      <button type="button" className="fab-btn" onClick={() => scrollToSection('ecosystem-section')}>
        <Grid aria-hidden="true" size={18} />
        <span>Services</span>
      </button>
      <button type="button" className="fab-btn" onClick={() => scrollToSection('roi-section')}>
        <TrendingUp aria-hidden="true" size={18} />
        <span>ROI Sim</span>
      </button>
      <button type="button" className="fab-btn is-accent" onClick={onOpenEnquiry}>
        <MessageSquare aria-hidden="true" size={18} />
        <span>Enquire</span>
      </button>
    </div>
  );
}
