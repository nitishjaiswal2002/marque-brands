import './ServiceCard.css';

export default function ServiceCard({ service, added, onOpen, onToggle }) {
  return (
    <article className="service-tile">
      <div className="service-top">
        <div className="service-header-row">
          <span className="chip">{service.pillarLabel}</span>
          <span className="chip neutral">{service.track}</span>
        </div>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-desc">{service.desc}</p>
      </div>
      <div>
        <div className="service-metric">
          <span className="service-metric-lbl">{service.kpiLabel}</span>
          <span className="service-metric-val">{service.kpi}</span>
        </div>
        <div className="service-actions">
          <button type="button" className="link-more" onClick={() => onOpen(service.id)}>Blueprint</button>
          <button type="button" className={`btn-brief-toggle${added ? ' is-added' : ''}`} onClick={() => onToggle(service.id)}>
            {added ? '✓ In Brief' : '+ Add to Brief'}
          </button>
        </div>
      </div>
    </article>
  );
}
