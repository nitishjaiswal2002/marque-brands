import { Linkedin, AtSign, Instagram, Youtube } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { scrollToSection } from '../utils/helpers.js';
import './Footer.css';

const SOCIALS = [
  [Linkedin, 'LinkedIn', 'LinkedIn — @marquebrands-global'],
  [AtSign, 'X', 'X — @marquebrands'],
  [Instagram, 'Instagram', 'Instagram — @marquebrands.official'],
  [Youtube, 'YouTube', 'YouTube — Marque Brands Studio']
];

const SOLUTIONS = [
  ['expansion', 'Franchise & Business Expansion'],
  ['digital', 'Digital Transformation & Cloud'],
  ['growth', 'Performance Marketing & ML'],
  ['media', 'Media, Influencers & Expos']
];

const POLICY_LINKS = [
  ['terms', 'Terms & Conditions'],
  ['privacy', 'Privacy Policy'],
  ['disclaimers', 'Disclaimers & Risk Notice'],
  ['cookies', 'Cookie Policy'],
  ['security', 'Security & Compliance']
];

const BOTTOM_LINKS = [
  ['terms', 'Terms'],
  ['privacy', 'Privacy'],
  ['cookies', 'Cookies'],
  ['disclaimers', 'Disclaimers'],
  ['security', 'Security']
];

export default function Footer({ onJumpToPillar, onOpenPolicy, onSocial }) {
  return (
    <footer id="footer-section" className="site-footer">
      <div className="footer-inner">
        <div className="footer-top-grid">
          <div>
            <div className="footer-brand">
              <BrandMark size={26} rx={9} />
              <span className="brand-name footer-brand-name">Marque Brands</span>
            </div>
            <p className="footer-about">
              Integrated enterprise expansion, digital architecture, performance growth, and executive media network serving next-generation business leaders since 1999.
            </p>
            <div className="social-row" aria-label="Marque Brands social channels">
              {SOCIALS.map(([Icon, label, handle]) => (
                <button key={label} type="button" className="social-pill" onClick={() => onSocial(handle)}>
                  <Icon aria-hidden="true" size={14} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="footer-col-title">Solutions</h3>
            <ul className="footer-list">
              {SOLUTIONS.map(([pillar, label]) => (
                <li key={pillar}><button type="button" className="footer-link-btn" onClick={() => onJumpToPillar(pillar)}>{label}</button></li>
              ))}
              <li><button type="button" className="footer-link-btn" onClick={() => scrollToSection('roi-section')}>ROI &amp; Capital Modeler</button></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Legal &amp; Governance</h3>
            <ul className="footer-list">
              {POLICY_LINKS.map(([key, label]) => (
                <li key={key}><button type="button" className="footer-link-btn" onClick={() => onOpenPolicy(key)}>{label}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Contact &amp; Offices</h3>
            <div className="footer-contact">
              <div>
                <strong>Global Headquarters</strong>
                Unit No. 601, 6th Floor, Pinnacle Tower, Suraj Kund Rd, Behind The Atrium, Block C, Lal Kuan, Faridabad, Haryana 121009
              </div>
              <div>
                <strong>Regional Executive Hubs</strong>
                Mumbai (BKC) · Bengaluru (Koramangala) · Dubai (DIFC) · Singapore (Marina Bay)
              </div>
              <div>
                <strong>Advisory Desk</strong>
                Phone: +91 97176 83838<br />
                Email: advisory@marquebrands.io
              </div>
            </div>
          </div>
        </div>

        <div className="footer-compliance-band">
          <div>
            <div className="compliance-title">Enterprise Security &amp; Regulatory Compliance Notice</div>
            <p className="compliance-text">
              All Marque Brands deal rooms, investor telemetry, and advisory workflows operate under TLS 1.3 transport encryption, ISO/IEC 27001 information security controls, SOC 2 Type II audit readiness, and regional data protection compliance (DPDPA &amp; GDPR).
            </p>
          </div>
          <div className="compliance-badges">
            <span className="chip">ISO 27001 Aligned</span>
            <span className="chip">SOC 2 Type II Ready</span>
            <span className="chip">TLS 1.3 Encrypted</span>
            <span className="chip">DPDPA / GDPR</span>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 Marque Brands Global Pvt. Ltd. All rights reserved.</span>
          <div className="legal-links-inline">
            {BOTTOM_LINKS.map(([key, label]) => (
              <button key={key} type="button" className="footer-link-btn" onClick={() => onOpenPolicy(key)}>{label}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
