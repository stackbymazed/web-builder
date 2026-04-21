import { Section } from "@/lib/types";

export function Features({ section }: { section: Section }) {
  return (
    <section id={section.id} className="features-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>{section.title}</h2>
          {section.description && <p style={{ fontSize: '1.125rem', maxWidth: '700px', margin: '1rem auto' }}>{section.description}</p>}
        </div>
        <div className="features-grid">
          {section.items?.map((item, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {/* Fallback icon if none provided */}
                <span style={{ fontSize: '1.5rem' }}>✨</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
