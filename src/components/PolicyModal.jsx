import { POLICIES } from '../data.js';
import Modal from './Modal.jsx';

export default function PolicyModal({ policyKey, onClose }) {
  const policy = policyKey ? POLICIES[policyKey] : null;

  return (
    <Modal
      open={!!policy}
      onClose={onClose}
      labelledBy="policy-modal-title"
      closeLabel="Close policy modal"
      header={policy && (
        <>
          <span className="chip">{policy.tag}</span>
          <h3 id="policy-modal-title" className="modal-title">{policy.title}</h3>
        </>
      )}
    >
      {policy && (
        <>
          <div className="policy-body">
            {policy.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="modal-footer modal-footer-end">
            <button type="button" className="btn-primary" onClick={onClose}>Acknowledge &amp; Close</button>
          </div>
        </>
      )}
    </Modal>
  );
}
