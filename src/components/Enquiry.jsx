import EnquiryForm from './EnquiryForm.jsx';
import './Enquiry.css';

const ONBOARDING = [
  'Dedicated Key Account & Deal Structuring Lead',
  'Territory Feasibility & Competitive Intelligence Brief',
  'Priority Pass to Marque Brands Expos & Executive Webinars'
];

export default function Enquiry({ notes, onNotesChange, feedback, onSubmit }) {
  return (
    <section id="enquiry-section" className="band">
      <div className="page-grid">
        <div className="enquiry-grid">
          <div>
            <span className="eyebrow">Direct advisory desk</span>
            <h2 className="enquiry-title">Launch your next growth mandate with Marque Brands.</h2>
            <p className="enquiry-text">
              Whether structuring a national franchise rollout, modernizing cloud architecture, or engineering performance acquisition, a dedicated key account director responds within one business day.
            </p>
            <div className="tile onboarding-list">
              <div className="onboarding-title">Included with Executive Onboarding</div>
              {ONBOARDING.map((item) => (
                <div className="onboarding-item" key={item}>• {item}</div>
              ))}
            </div>
          </div>

          <EnquiryForm notes={notes} onNotesChange={onNotesChange} feedback={feedback} onSubmit={onSubmit} />
        </div>
      </div>
    </section>
  );
}
