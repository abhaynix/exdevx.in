import React from 'react';
import { servicesData } from '../data/services';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { SEO } from '../components/ui/SEO';
import { getServicesSchema } from '../lib/seo';
import { Check } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Engineering Services & Capabilities | ExDevX"
        description="Explore ExDevX software engineering services: custom web platforms, React Native mobile apps, backend automations, and production AI integrations in India."
        schema={getServicesSchema()}
      />

      <section className="border-b border-[var(--outline)] bg-[var(--background)] pb-[56px] pt-[56px] min-[601px]:pb-[80px] min-[601px]:pt-[80px]">
        <Container>
          <Reveal>
            <p className="ds-code mb-[12px]">Services</p>
            <h1 className="max-w-[820px] font-display text-[length:var(--type-hero)] font-normal leading-[var(--leading-display-mobile)] tracking-[var(--tracking-display)] text-[var(--on-surface)] text-balance min-[601px]:leading-[var(--leading-display)]">
              Software for your product and business.
            </h1>
            <p className="mt-[20px] max-w-[640px] font-sans text-[length:var(--type-body-lg)] font-[450] leading-[var(--leading-body-lg)] tracking-[var(--tracking-body-lg)] text-[var(--on-surface-variant)]">
              We design and build web applications, mobile apps, automation systems and AI integrations.
            </p>
          </Reveal>
        </Container>
      </section>

      <div>
        {servicesData.map((service, index) => {
          const isAlternate = index % 2 === 1;

          return (
            <Section
              key={service.id}
              id={service.id}
              tone={isAlternate ? 'default' : 'surface'}
              className="border-t-0 border-b border-[var(--outline)]"
            >
              <Container>
                <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-12 lg:gap-[40px]">
                  <div className="lg:col-span-5">
                    <Reveal>
                      <h2 className="mb-[12px] font-display text-[32px] font-[450] leading-[1.1] tracking-[-0.04em] text-[var(--on-surface)] min-[601px]:text-[40px]">
                        {service.title}
                      </h2>

                      <p className="mb-[20px] font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]">
                        {service.fullDescription}
                      </p>

                      <div className="mb-[24px] rounded-[6px] bg-[var(--background)] p-[16px] shadow-[var(--shadow-outline)]">
                        <p className="ds-code mb-[6px]">Technologies</p>
                        <p className="text-[14px] leading-[1.5] text-[var(--on-surface)]">
                          {service.techStack.join(' · ')}
                        </p>
                      </div>

                      <Button to="/contact" variant="primary" size="md">
                        Discuss {service.title}
                      </Button>
                    </Reveal>
                  </div>

                  <div className="lg:col-span-7">
                    <Reveal delay={1}>
                      <div className="rounded-[20px] bg-[var(--surface-container-low)] p-[24px] shadow-[var(--shadow-raised)] min-[601px]:p-[32px]">
                        <h3 className="ds-code mb-[20px] border-b border-[var(--outline)] pb-[12px]">
                          What we can build
                        </h3>

                        <ul className="space-y-[12px]">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--on-surface)]">
                              <Check className="mt-1 size-4 shrink-0 text-[var(--on-surface-variant)]" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </Container>
            </Section>
          );
        })}
      </div>

      <Section tone={servicesData.length % 2 === 1 ? 'default' : 'surface'} className="border-t-0">
        <Container>
          <Reveal>
            <SectionHeading
              tag="Architectural standard"
              title="How we work"
              description="A practical approach to building and maintaining software."
            />

            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
              {[
                {
                  title: 'Zero lock-in',
                  body: 'We use familiar tools and open standards, with clear handover so your team can continue working with the code.',
                },
                {
                  title: 'Performance',
                  body: 'We consider loading speed, responsive behavior and accessibility as part of implementation.',
                },
                {
                  title: 'Deterministic AI output',
                  body: 'We constrain LLMs via strict Pydantic and JSON schemas, assertive fallbacks, and bounded agent memory. We design AI integrations around the needs and constraints of each use case.',
                },
              ].map((pillar) => (
                <div key={pillar.title} className="rounded-[20px] bg-[var(--surface-container-low)] p-[24px] shadow-[var(--shadow-raised)]">
                  <h3 className="mb-[8px] font-display text-[20px] font-[450] leading-[1.33] tracking-[-0.03em] text-[var(--on-surface)]">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.5] text-[var(--on-surface-variant)]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone={servicesData.length % 2 === 1 ? 'surface' : 'default'} className="border-t-0">
        <Container>
          <div className="mx-auto max-w-[760px] rounded-[20px] bg-[var(--surface-container-low)] p-[32px] text-center shadow-[var(--shadow-raised)] min-[601px]:p-[48px]">
            <h2 className="mb-[12px] font-display text-[32px] font-[450] leading-[1.1] tracking-[-0.04em] text-[var(--on-surface)] min-[601px]:text-[40px]">
              Need a custom engineering scope?
            </h2>
            <p className="mx-auto mb-[24px] max-w-lg font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]">
              We offer technical architecture reviews, code audits, and full-cycle development sprints tailored to your exact milestones.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[12px]">
              <Button to="/contact" variant="primary" size="lg">
                Discuss your scope
              </Button>
              <Button to="/work" variant="outline" size="lg">
                View projects
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default ServicesPage;
