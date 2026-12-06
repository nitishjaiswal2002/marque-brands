import Modal from './Modal.jsx';
import './Enquiry.css';

export default function EnquiryModal({ open, onClose, notes, onNotesChange, feedback, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.currentTarget.elements['m-eq-name'].value.trim() || 'Executive Partner';
    onSubmit(name);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="eq-modal-title"
      closeLabel="Close enquiry modal"
      header={(
        <>
          <span className="eyebrow modal-eyebrow">Fast-track executive desk</span>
          <h3 id="eq-modal-title" className="modal-title modal-title-tight">Request a Marque Brands Consultation</h3>
        </>
      )}
    >
      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label className="field-label" htmlFor="m-eq-name">Full Name</label>
          <input type="text" id="m-eq-name" name="m-eq-name" className="field-input" required placeholder="Priya Nair" />
        </div>
        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="m-eq-email">Work Email</label>
            <input type="email" id="m-eq-email" className="field-input" required placeholder="priya@venture.in" />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="m-eq-phone">Mobile Number</label>
            <input type="tel" id="m-eq-phone" className="field-input" required placeholder="+91 97176 83838" />
          </div>
        </div>
        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="m-eq-mandate">Focus Pillar</label>
            <select id="m-eq-mandate" className="field-select">
              <option value="Franchise & Expansion">Franchise &amp; Expansion</option>
              <option value="Digital & Cloud Tech">Digital &amp; Cloud Tech</option>
              <option value="Performance Marketing">Performance Marketing</option>
              <option value="Media & Events">Media &amp; Events</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="m-eq-range">Capital / Budget Band</label>
            <select id="m-eq-range" className="field-select">
              <option value="INR 15 - 50 Lakh">INR 15 – 50 Lakh</option>
              <option value="INR 50 - 75 Lakh">INR 50 – 75 Lakh</option>
              <option value="INR 1 Cr - Above">INR 1 Cr &amp; Above</option>
            </select>
          </div>
        </div>
        <div className="field-group">
          <label className="field-label" htmlFor="m-eq-notes">Shortlisted Capabilities</label>
          <textarea id="m-eq-notes" className="field-textarea" placeholder="Key objectives or target markets..." value={notes} onChange={(e) => onNotesChange(e.target.value)} />
        </div>

        <div className={`form-feedback${feedback ? ' is-success' : ''}`} role="status" aria-live="polite">{feedback}</div>

        <button type="submit" className="btn-primary btn-block">Confirm Advisory Request</button>
      </form>
    </Modal>
  );
}
