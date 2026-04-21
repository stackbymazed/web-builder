import { Section } from "@/lib/types";

export function Hero({ section }: { section: Section }) {
  return (
    <section id={section.id} className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          {section.subtitle && <p className="hero-subtitle">{section.subtitle}</p>}
          <h1 className="hero-title">{section.title}</h1>
          {section.description && <p className="description">{section.description}</p>}
          <div className="button-group" style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
            {section.buttonText && (
              <a href={section.buttonLink || "#"} className="btn btn-primary">
                {section.buttonText}
              </a>
            )}
          </div>
        </div>
        {section.image && (
          <div className="hero-image">
            <img src={section.image} alt={section.title} style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
          </div>
        )}
      </div>
    </section>
  );
}
