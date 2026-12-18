import React from 'react';
import { portfolioProjectsData } from '../data/projects';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { CaseStudyCard } from '../components/ui/CaseStudyCard';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { SEO } from '../components/ui/SEO';
import { getBreadcrumbSchema } from '../lib/seo';

export const WorkPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Selected Work & Case Studies | ExDevX Engineering"
        description="Explore production case studies by ExDevX across agri-tech logistics, high-traffic institutional education, bespoke design engineering, and quantitative AI systems."
        schema={getBreadcrumbSchema([
          { name: 'Home', url: 'https://exdevx.in' },
          { name: 'Work', url: 'https://exdevx.in/work' },
        ])}
      />

      <section className="border-b border-[var(--outline)] bg-[var(--background)] pb-[56px] pt-[56px] min-[601px]:pb-[80px] min-[601px]:pt-[80px]">
        <Container>
          <Reveal>
            <p className="ds-code mb-[12px]">Selected work</p>
            <h1 className="max-w-[820px] font-display text-[length:var(--type-hero)] font-normal leading-[var(--leading-display-mobile)] tracking-[var(--tracking-display)] text-[var(--on-surface)] text-balance min-[601px]:leading-[var(--leading-display)]">
              Projects across web, mobile and AI.
            </h1>
            <p className="mt-[20px] max-w-[640px] font-sans text-[length:var(--type-body-lg)] font-[450] leading-[var(--leading-body-lg)] tracking-[var(--tracking-body-lg)] text-[var(--on-surface-variant)]">
              A selection of projects from our portfolio.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section tone="surface" className="border-t-0">
        <Container>
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2">
            {portfolioProjectsData.map((project, idx) => (
              <Reveal key={project.slug} delay={idx}>
                <CaseStudyCard project={project} headingLevel={2} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="default">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-[24px] rounded-[20px] bg-[var(--surface-container-low)] p-[24px] shadow-[var(--shadow-raised)] min-[601px]:p-[40px] lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="ds-code mb-[12px]">Code ownership</p>
                <h2 className="mb-[8px] font-display text-[28px] font-[450] leading-[1.15] tracking-[-0.04em] text-[var(--on-surface)] min-[601px]:text-[36px]">
                  Your project, in your hands.
                </h2>
                <p className="font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]">
                  We aim to build with familiar tools and clear handover, so your team can continue working with the code.
                </p>
              </div>

              <div className="shrink-0">
                <Button to="/contact" variant="primary" size="lg">
                  Start your project
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};

export default WorkPage;
