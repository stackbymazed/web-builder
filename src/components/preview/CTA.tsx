import { Section } from "@/lib/types";

export function CTA({ section }: { section: Section }) {
  return (
    <section id={section.id} className="cta-section">
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{section.title}</h2>
        {section.description && <p>{section.description}</p>}
        {section.buttonText && (
          <a href={section.buttonLink || "#"} className="btn btn-secondary" style={{ background: 'white', color: '#6366f1', padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
            {section.buttonText}
          </a>
        )}
      </div>
    </section>
  );
}
