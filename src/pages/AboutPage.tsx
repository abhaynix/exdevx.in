import React from 'react';
import { siteConfig } from '../data/site';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { SEO } from '../components/ui/SEO';
import { getBreadcrumbSchema } from '../lib/seo';
import { ArrowUpRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEO
        title="About ExDevX | Engineering Agency Founded in 2022"
        description="Learn about ExDevX, founded in 2022 by Abhay Jadhav in Maharashtra, India. Our values: execution over theory, automation first, and self-hosted infrastructure."
        schema={getBreadcrumbSchema([
          { name: 'Home', url: 'https://exdevx.in' },
          { name: 'About', url: 'https://exdevx.in/about' },
        ])}
      />

      <section className="border-b border-[var(--outline)] bg-[var(--background)] pb-[56px] pt-[56px] min-[601px]:pb-[80px] min-[601px]:pt-[80px]">
        <Container>
          <Reveal>
            <p className="ds-code mb-[12px]">Agency origins and ethos</p>
            <h1 className="max-w-[920px] font-display text-[length:var(--type-hero)] font-normal leading-[var(--leading-display-mobile)] tracking-[var(--tracking-display)] text-[var(--on-surface)] text-balance min-[601px]:leading-[var(--leading-display)]">
              Working software, automated pipelines, and direct engineering accountability.
            </h1>
            <p className="mt-[20px] max-w-[680px] font-sans text-[length:var(--type-body-lg)] font-[450] leading-[var(--leading-body-lg)] tracking-[var(--tracking-body-lg)] text-[var(--on-surface-variant)]">
              Founded in 2022 in Maharashtra, India by engineer Abhay Jadhav, ExDevX was built to escape bureaucratic software development cycles and ship high-leverage products.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section tone="surface" className="border-t-0">
        <Container>
          <div className="grid grid-cols-1 items-start gap-[40px] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-[20px] bg-[var(--background)] p-[24px] shadow-[var(--shadow-raised)] min-[601px]:p-[32px]">
                  <p className="ds-code mb-[8px]">Founder profile</p>
                  <h2 className="mb-[6px] font-display text-[28px] font-[450] leading-[1.15] tracking-[-0.04em] text-[var(--on-surface)]">
                    {siteConfig.founder.name}
                  </h2>
                  <p className="mb-[20px] text-[14px] text-[var(--on-surface-variant)]">
                    {siteConfig.founder.role} · Based in Maharashtra, India
                  </p>

                  <p className="mb-[20px] font-sans text-[15px] leading-[1.5] text-[var(--on-surface-variant)]">
                    “{siteConfig.founder.bio}”
                  </p>

                  <div className="flex items-center gap-[16px] border-t border-[var(--outline)] pt-[16px] text-[14px]">
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--on-surface)] transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring"
                    >
                      GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--on-surface)] transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring"
                    >
                      LinkedIn <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="space-y-[20px] lg:col-span-7">
              <Reveal delay={1}>
                <h2 className="mb-[16px] font-display text-[32px] font-[450] leading-[1.1] tracking-[-0.04em] text-[var(--on-surface)]">
                  Built to build things that actually work.
                </h2>
                <div className="space-y-[16px] font-sans text-[16px] leading-[1.6] text-[var(--on-surface-variant)]">
                  <p>
                    Most web and software projects fail not because of insufficient frameworks, but because of poor taste, unnecessary layers of abstraction, and a lack of direct engineering accountability.
                  </p>
                  <p>
                    At ExDevX, clients collaborate directly with systems engineers, never account managers or outsourced junior subcontractors. We scope tightly, eliminate speculative features, write strict TypeScript, and deploy self-healing automated pipelines.
                  </p>
                  <p>
                    Our portfolio includes agricultural logistics and institutional web platforms such as KisanPool and ssnlc.in.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="default">
        <Container>
          <Reveal>
            <SectionHeading
              tag="Core principles"
              title="Three pillars that govern every engagement"
              description="These aren't marketing slogans. They are architectural guidelines applied to every line of code we ship."
            />

            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
              {[
                {
                  index: '01',
                  title: 'Working software first',
                  body: 'We focus on clear scope, working prototypes and useful feedback during development.',
                },
                {
                  index: '02',
                  title: 'Automation first',
                  body: 'If an operational task repeats more than twice, it gets codified into an automated worker, cron schedule, or LLM agent. Humans should make decisions; machines should run the loops.',
                },
                {
                  index: '03',
                  title: 'Self-hosted and resilient infrastructure',
                  body: 'We architect systems that can run anywhere: Docker, Dokploy, VPS, AWS, or bare metal. No lock-in traps or unpredictable runaway billings.',
                },
              ].map((item) => (
                <div key={item.index} className="rounded-[20px] bg-[var(--surface-container-low)] p-[24px] shadow-[var(--shadow-raised)]">
                  <p className="ds-code mb-[12px] tabular-nums">{item.index}</p>
                  <h3 className="mb-[8px] font-display text-[24px] font-[450] leading-[1.33] tracking-[-0.04em] text-[var(--on-surface)]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.5] text-[var(--on-surface-variant)]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="surface" className="border-b-0">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              tag="Chronology"
              title="Milestones since inception"
            />

            <ol className="border-t border-[var(--outline)]">
              {[
                {
                  year: '2022',
                  title: 'Founding in Maharashtra, India',
                  body: 'ExDevX established by Abhay Jadhav to build custom web and mobile applications for local businesses and early-stage innovators.',
                },
                {
                  year: '2023',
                  title: 'Institutional & large scale platforms',
                  body: 'Designed and deployed institutional web platforms, including ssnlc.in.',
                },
                {
                  year: '2024 – Present',
                  title: 'AI agent workflows and quantitative automation',
                  body: 'Expanded core practice to include Gemini API reasoning agents, autonomous data ingestion, and agricultural logistics networks (KisanPool).',
                },
              ].map((milestone) => (
                <li key={milestone.year} className="grid grid-cols-1 gap-[8px] border-b border-[var(--outline)] py-[24px] min-[601px]:grid-cols-[160px_minmax(0,1fr)] min-[601px]:gap-[20px]">
                  <span className="ds-code pt-[4px] tabular-nums">{milestone.year}</span>
                  <div>
                    <h3 className="font-display text-[20px] font-[450] leading-[1.33] tracking-[-0.03em] text-[var(--on-surface)]">
                      {milestone.title}
                    </h3>
                    <p className="mt-[6px] font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]">
                      {milestone.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};

export default AboutPage;
