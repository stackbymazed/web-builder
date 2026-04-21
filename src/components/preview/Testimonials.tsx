import { Section } from "@/lib/types";

export function Testimonials({ section }: { section: Section }) {
  return (
    <section id={section.id} className="testimonials-section">
      <div className="container">
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 700, marginBottom: '4rem' }}>{section.title}</h2>
        <div className="testimonials-grid">
          {section.items?.map((item, index) => (
            <div key={index} className="testimonial-card">
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', fontSize: '1.1rem' }}>"{item.content}"</p>
              <div className="testimonial-author" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', background: '#e2e8f0' }}></div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>{item.author}</h4>
                  <p style={{ fontSize: '0.875rem' }}>{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
