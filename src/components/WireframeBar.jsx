import { Monitor, Smartphone } from 'lucide-react';
import './WireframeBar.css';

export default function WireframeBar({ viewportMode, onChangeMode }) {
  return (
    <div className="wireframe-bar" role="region" aria-label="Wireframe viewport controls">
      <div className="wireframe-bar-inner">
        <div className="wireframe-meta">
          <span className="wireframe-badge">Interactive Wireframe</span>
          <span>Marque Brands Platform Architecture — Interactive Desktop &amp; Mobile Preview</span>
        </div>
        <div className="viewport-controls">
          <div className="segmented" role="group" aria-label="Viewport layout mode">
            <button type="button" className="seg-btn" aria-pressed={viewportMode === 'desktop'} onClick={() => onChangeMode('desktop')}>
              <Monitor aria-hidden="true" size={16} />
              <span>Desktop View</span>
            </button>
            <button type="button" className="seg-btn" aria-pressed={viewportMode === 'mobile'} onClick={() => onChangeMode('mobile')}>
              <Smartphone aria-hidden="true" size={16} />
              <span>Mobile UI View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
