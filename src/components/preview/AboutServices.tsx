import { Section } from "@/lib/types";

export function About({ section }: { section: Section }) {
  return (
    <section id={section.id} className="about-section">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        {section.image && (
           <div className="about-image">
             <img src={section.image} alt={section.title} style={{ width: '100%', borderRadius: '1.5rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
           </div>
        )}
        <div className="about-content">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>{section.title}</h2>
          <p style={{ fontSize: '1.125rem', marginBottom: '2rem', color: '#475569' }}>{section.description}</p>
          {section.content && <p style={{ color: '#64748b' }}>{section.content}</p>}
        </div>
      </div>
    </section>
  );
}

export function Services({ section }: { section: Section }) {
  return (
    <section id={section.id} className="services-section" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{section.title}</h2>
          <p style={{ fontSize: '1.125rem', color: '#64748b' }}>{section.description}</p>
        </div>
        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {section.items?.map((service, index) => (
            <div key={index} className="service-card" style={{ background: 'white', padding: '2.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
              <div style={{ width: '3.5rem', height: '3.5rem', background: '#eef2ff', color: '#6366f1', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>
                ⭐
              </div>
              <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>{service.title}</h3>
              <p style={{ color: '#64748b' }}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
