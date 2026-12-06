import { useState } from 'react';
import { ROI_PROFILES } from '../utils/helpers.js';
import SectionHeading from './SectionHeading.jsx';
import RoiChart from './RoiChart.jsx';
import './RoiModeler.css';

const clampBudget = (val) => Math.min(150, Math.max(15, Number(val) || 60));

export default function RoiModeler({ roiPillar, setRoiPillar, roiBudget, setRoiBudget, roiHorizon, setRoiHorizon }) {
  const [budgetInput, setBudgetInput] = useState(String(roiBudget));

  const profile = ROI_PROFILES[roiPillar] || ROI_PROFILES.integrated;
  const horizonFactor = roiHorizon === 12 ? 0.72 : roiHorizon === 36 ? 1.38 : 1.0;
  const scaleBonus = roiBudget >= 75 ? 1.12 : 1.0;
  const multiple = (profile.yieldBase * horizonFactor * scaleBonus).toFixed(1);
  const payback = Math.max(6, Math.round(profile.paybackBase / scaleBonus));

  const onSlider = (val) => {
    const parsed = clampBudget(val);
    setRoiBudget(parsed);
    setBudgetInput(String(parsed));
  };

  const onNumber = (val) => {
    setBudgetInput(val);
    setRoiBudget(clampBudget(val));
  };

  return (
    <section id="roi-section" className="band">
      <div className="page-grid">
        <SectionHeading
          eyebrow="Performance intelligence"
          title="Model multi-pillar ROI before deploying capital."
          lede="Simulate how combining physical expansion with cloud automation and performance acquisition impacts unit payback, pipeline velocity, and 36-month enterprise yield."
        />

        <div className="roi-grid">
          <div className="tile roi-controls-stack">
            <div className="field-group">
              <label className="field-label" htmlFor="roi-pillar">Deployment Architecture</label>
              <select id="roi-pillar" className="field-select" value={roiPillar} onChange={(e) => setRoiPillar(e.target.value)}>
                <option value="integrated">Full-Stack Integrated (Expansion + Tech + Growth)</option>
                <option value="expansion">Franchise &amp; Territory Rollout</option>
                <option value="digital">Digital Transformation &amp; Cloud Automation</option>
                <option value="growth">Performance Media &amp; Funnel Acceleration</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="roi-budget-num">Capital Allocation Band (INR Lakhs)</label>
              <div className="slider-pair">
                <input type="range" className="range-slider" min="15" max="150" step="5" value={roiBudget} onChange={(e) => onSlider(e.target.value)} aria-label="Capital allocation slider" />
                <input type="number" id="roi-budget-num" className="field-input" min="15" max="150" step="5" value={budgetInput} onChange={(e) => onNumber(e.target.value)} />
              </div>
            </div>

            <div className="field-group">
              <span className="field-label">Projection Horizon</span>
              <div className="segmented" role="group" aria-label="Projection horizon">
                {[12, 24, 36].map((m) => (
                  <button key={m} type="button" className="seg-btn" aria-pressed={roiHorizon === m} onClick={() => setRoiHorizon(m)}>{m} Mo</button>
                ))}
              </div>
            </div>

            <div className="roi-summary-row" aria-live="polite">
              <div className="roi-mini-stat">
                <div className="roi-mini-val">{multiple}x</div>
                <div className="roi-mini-lbl">Projected Yield</div>
              </div>
              <div className="roi-mini-stat">
                <div className="roi-mini-val">{payback} Mo</div>
                <div className="roi-mini-lbl">Est. Break-even</div>
              </div>
              <div className="roi-mini-stat">
                <div className="roi-mini-val">-{profile.cacDrop}%</div>
                <div className="roi-mini-lbl">CAC Reduction</div>
              </div>
            </div>
          </div>

          <div className="tile">
            <div className="roi-chart-head">
              <div>
                <h3 className="roi-chart-title">Cumulative Value vs. Baseline Benchmark</h3>
                <p className="roi-chart-sub">Illustrative benchmark model (INR Lakhs) across selected horizon</p>
              </div>
              <span className="chip positive">{profile.label}</span>
            </div>
            <div className="chart-wrap">
              <RoiChart profile={profile} budget={roiBudget} horizon={roiHorizon} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
