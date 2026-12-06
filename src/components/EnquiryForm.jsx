import './Enquiry.css';

export default function EnquiryForm({ notes, onNotesChange, feedback, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.currentTarget.elements['eq-name'].value.trim() || 'Executive Partner';
    onSubmit(name);
  };

  return (
    <form className="tile" onSubmit={handleSubmit}>
      <div className="enquiry-form-stack">
        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="eq-name">Full Name</label>
            <input type="text" id="eq-name" name="eq-name" className="field-input" required placeholder="Aarav Mehta" />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="eq-email">Work Email</label>
            <input type="email" id="eq-email" className="field-input" required placeholder="aarav@enterprise.co" />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="eq-phone">Mobile Number</label>
            <input type="tel" id="eq-phone" className="field-input" required placeholder="+91 98100 00000" />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="eq-state">Primary Region / State</label>
            <select id="eq-state" className="field-select" required defaultValue="">
              <option value="">Select Region</option>
              <option value="Delhi/NCR">Delhi / NCR</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Haryana">Haryana</option>
              <option value="Gujarat">Gujarat</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Telangana">Telangana</option>
              <option value="West Bengal">West Bengal</option>
              <option value="International (MENA / APAC)">International (MENA / APAC)</option>
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="eq-mandate">Mandate Type</label>
            <select id="eq-mandate" className="field-select">
              <option value="Brand Expansion">Brand Expansion &amp; Franchising</option>
              <option value="Investor Portfolio">Investor Portfolio Acquisition</option>
              <option value="Digital Transformation">Digital Transformation &amp; Cloud</option>
              <option value="Performance Growth">Performance Marketing &amp; Leads</option>
              <option value="M&A / Capital">M&amp;A, Valuation &amp; Capital</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="eq-range">Investment / Budget Range</label>
            <select id="eq-range" className="field-select">
              <option value="INR 15 - 50 Lakh">INR 15 – 50 Lakh</option>
              <option value="INR 50 - 75 Lakh">INR 50 – 75 Lakh</option>
              <option value="INR 1 Cr - Above">INR 1 Cr &amp; Above</option>
            </select>
          </div>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="eq-notes">Shortlisted Services &amp; Objectives</label>
          <textarea id="eq-notes" className="field-textarea" placeholder="Describe target cities, tech stack goals, or expansion timeline..." value={notes} onChange={(e) => onNotesChange(e.target.value)} />
        </div>

        <label className="checkbox-row">
          <input type="checkbox" id="eq-consent" required />
          <span>I authorize Marque Brands to contact me regarding executive advisory, service proposals, and scheduled briefings.</span>
        </label>

        <div className={`form-feedback${feedback ? ' is-success' : ''}`} role="status" aria-live="polite">{feedback}</div>

        <button type="submit" className="btn-primary btn-block">Submit Advisory Request</button>
      </div>
    </form>
  );
}
