import Modal from './Modal.jsx';

export default function ServiceModal({ service, open, inBrief, onClose, onToggleBrief, onRequestProposal }) {
  return (
    <Modal
      open={open && !!service}
      onClose={onClose}
      labelledBy="svc-modal-title"
      closeLabel="Close service explorer"
      header={service && (
        <>
          <span className="chip">{service.pillarLabel}</span>
          <h3 id="svc-modal-title" className="modal-title">{service.title}</h3>
        </>
      )}
    >
      {service && (
        <>
          <p className="modal-text">{service.desc}</p>

          <div className="roi-summary-row">
            <div className="roi-mini-stat">
              <div className="roi-mini-val">{service.kpi}</div>
              <div className="roi-mini-lbl">Target Benchmark</div>
            </div>
            <div className="roi-mini-stat">
              <div className="roi-mini-val">{service.timeline}</div>
              <div className="roi-mini-lbl">Typical Sprint</div>
            </div>
            <div className="roi-mini-stat">
              <div className="roi-mini-val">{service.track}</div>
              <div className="roi-mini-lbl">Primary Track</div>
            </div>
          </div>

          <div>
            <div className="modal-subhead">Core Deliverables &amp; Blueprint</div>
            <ul className="modal-deliverables">
              {service.deliverables.map((item) => (
                <li className="modal-deliverable-item" key={item}>
                  <span className="modal-bullet">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onToggleBrief}>
              {inBrief ? '✓ Shortlisted in Brief' : '+ Add to Advisory Brief'}
            </button>
            <button type="button" className="btn-primary" onClick={onRequestProposal}>Request Blueprint Proposal</button>
          </div>
        </>
      )}
    </Modal>
  );
}
