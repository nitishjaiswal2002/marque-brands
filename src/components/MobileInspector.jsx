import { Menu, LayoutGrid, Navigation, Smartphone } from 'lucide-react';
import './MobileInspector.css';

const ITEMS = [
  [Menu, 'Responsive Hamburger Drawer', 'Collapsible 5-item streamlined navigation stack with 44px touch targets.'],
  [LayoutGrid, 'Touch-Friendly Service Cards', 'Single-column 20px Showroom tiles with spacious tap targets and pill filters.'],
  [Navigation, 'Quick-Action Floating Dock', 'Sticky bottom pill dock inside the mobile viewport for Services, ROI Sim, and Enquire.'],
  [Smartphone, 'Mobile Enquiry Modal', 'Dedicated compact enquiry modal triggered from the floating dock or drawer.']
];

export default function MobileInspector({ onToggleDrawer, onOpenEnquiry }) {
  return (
    <aside className="mobile-inspector" aria-label="Mobile UI wireframe specifications">
      <span className="eyebrow">Mobile UI Architecture</span>
      <h2 className="inspector-title">Touch-First Executive Experience</h2>
      <p className="inspector-text">
        The live 390px viewport on the left renders the exact mobile interface automatically using CSS container queries—no duplicated screens.
      </p>

      <ul className="inspector-list">
        {ITEMS.map(([Icon, title, text]) => (
          <li className="inspector-item" key={title}>
            <Icon className="inspector-item-icon" aria-hidden="true" size={18} />
            <div>
              <strong className="inspector-item-title">{title}</strong>
              <span className="inspector-item-text">{text}</span>
            </div>
          </li>
        ))}
      </ul>

      <div className="inspector-actions">
        <button type="button" className="btn-primary" onClick={onToggleDrawer}>Test Hamburger Menu</button>
        <button type="button" className="btn-secondary" onClick={onOpenEnquiry}>Open Mobile Enquiry Modal</button>
      </div>
    </aside>
  );
}
