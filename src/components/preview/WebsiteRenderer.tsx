import React from 'react';
import { Hero } from './Hero';
import { Features } from './Features';
import { Testimonials } from './Testimonials';
import { CTA } from './CTA';
import { Footer } from './Footer';
import { About, Services } from './AboutServices';
import { WebsiteData, Section } from '@/lib/types';
import './preview.css';

const components: Record<string, React.FC<{ section: Section }>> = {
  hero: Hero,
  features: Features,
  services: Services,
  about: About,
  testimonials: Testimonials,
  cta: CTA,
  footer: Footer,
  pricing: Features, 
};

export function WebsiteRenderer({ data, activePageId }: { data: WebsiteData, activePageId: string }) {
  const activePage = data.pages.find(p => p.id === activePageId) || data.pages[0];

  if (!activePage) return <div>No page found</div>;

  return (
    <div className="preview-container">
      {activePage.sections.map((section) => {
        const Component = components[section.type] || (() => <div>Component {section.type} not found</div>);
        return <Component key={section.id} section={section} />;
      })}
    </div>
  );
}
