export function Section({ eyebrow, title, description, children, className = "" }) {
  return (
    <section className={`section ${className}`.trim()}>
      {(eyebrow || title || description) && (
        <div className="section-copy">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          {title ? <h2>{title}</h2> : null}
          {description ? <p className="section-description">{description}</p> : null}
        </div>
      )}
      {children}
    </section>
  );
}
