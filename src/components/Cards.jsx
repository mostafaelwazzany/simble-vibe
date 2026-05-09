import { Link } from "react-router-dom";

export function InfoCard({ icon, title, text, chips }) {
  return (
    <article className="card">
      <span className="icon-pill">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      {chips ? (
        <div className="chip-row">
          {chips.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function PersonCard({ person, ctaTo, ctaLabel }) {
  return (
    <article className="card person-card">
      <div className="person-row">
        <img className="avatar" src={person.image} alt={person.name} />
        <div>
          <h3>{person.name}</h3>
          <p className="muted">{person.role}</p>
        </div>
      </div>
      <p>{person.bio}</p>
      <div className="chip-row">
        {person.tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>
      <div className="card-footer">
        <span className="metric-inline">{person.meta}</span>
        <Link className="primary-button" to={ctaTo}>
          {ctaLabel}
        </Link>
      </div>
    </article>
  );
}

export function StartupCard({ startup, actionTo }) {
  return (
    <article className="card startup-card">
      <img className="hero-thumb" src={startup.image} alt={startup.name} />
      <div className="person-row startup-header">
        <img className="logo-mark" src={startup.logo} alt={`${startup.name} logo`} />
        <div>
          <h3>{startup.name}</h3>
          <p className="muted">{startup.category}</p>
        </div>
      </div>
      <p>{startup.summary}</p>
      <div className="chip-row">
        {startup.tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>
      <div className="card-footer">
        <span className="metric-inline">{startup.stage}</span>
        <Link className="primary-button" to={actionTo}>
          View Startup
        </Link>
      </div>
    </article>
  );
}
