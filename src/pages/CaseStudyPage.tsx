import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { SEO } from '../components/ui/SEO';
import { getBreadcrumbSchema, getCaseStudySchema } from '../lib/seo';
import NotFoundPage from './NotFoundPage';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <>
      <SEO
        title={`${project.title} Case Study | ExDevX Engineering`}
        description={`${project.summary} Engineered by ExDevX with ${project.stack.slice(0, 3).join(', ')}.`}
        ogType="article"
        schema={[
          getCaseStudySchema(project),
          getBreadcrumbSchema([
            { name: 'Home', url: 'https://exdevx.in' },
            { name: 'Work', url: 'https://exdevx.in/work' },
            { name: project.title, url: `https://exdevx.in/work/${project.slug}` },
          ]),
        ]}
      />

      <section className="border-b border-[var(--outline)] bg-[var(--background)] pb-[56px] pt-[40px] min-[601px]:pb-[80px] min-[601px]:pt-[64px]">
        <Container>
          <Reveal>
            <div className="mb-[28px]">
              <Link
                to="/work"
                className="inline-flex items-center gap-[6px] text-[14px] text-[var(--on-surface-variant)] transition-colors duration-150 hover:text-[var(--on-surface)] focus-ring"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to all work</span>
              </Link>
            </div>

            <div className="ds-code mb-[12px] flex flex-wrap items-center gap-[8px]">
              <span>{project.category}</span>
              {project.client && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.client}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>

            <h1 className="mb-[12px] max-w-[820px] font-display text-[length:var(--type-hero)] font-normal leading-[var(--leading-display-mobile)] tracking-[var(--tracking-display)] text-[var(--on-surface)] text-balance min-[601px]:leading-[var(--leading-display)]">
              {project.title}
            </h1>

            <p className="max-w-[680px] font-sans text-[length:var(--type-body-lg)] font-[450] leading-[var(--leading-body-lg)] tracking-[var(--tracking-body-lg)] text-[var(--on-surface-variant)]">
              {project.subtitle}
            </p>

            {project.liveUrl && (
              <div className="mt-[28px]">
                <Button href={project.liveUrl} variant="primary" size="md" iconRight={<ArrowUpRight className="size-4" />}>
                  Visit project
                </Button>
              </div>
            )}
          </Reveal>
        </Container>
      </section>

      <Section tone="surface" className="border-t-0">
        <Container size="narrow">
          <Reveal>
            <div className="space-y-[40px]">
              <div>
                <h2 className="ds-code mb-[12px]">01. The core challenge</h2>
                <h3 className="mb-[12px] font-display text-[28px] font-[450] leading-[1.15] tracking-[-0.04em] text-[var(--on-surface)] min-[601px]:text-[32px]">
                  Overcoming bottlenecks & infrastructural instability
                </h3>
                <p className="font-sans text-[16px] leading-[1.6] text-[var(--on-surface-variant)]">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-[var(--outline)] pt-[40px]">
                <h2 className="ds-code mb-[12px]">02. Engineered solution</h2>
                <h3 className="mb-[12px] font-display text-[28px] font-[450] leading-[1.15] tracking-[-0.04em] text-[var(--on-surface)] min-[601px]:text-[32px]">
                  Type-safe implementation designed for resilient scale
                </h3>
                <p className="font-sans text-[16px] leading-[1.6] text-[var(--on-surface-variant)]">
                  {project.solution}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="default">
        <Container size="narrow">
          <Reveal>
            <p className="ds-code mb-[12px]">03. Technical architecture</p>
            <h2 className="mb-[24px] font-display text-[28px] font-[450] leading-[1.15] tracking-[-0.04em] text-[var(--on-surface)] min-[601px]:text-[36px]">
              Engineering specs and architectural invariants
            </h2>

            <ol className="mb-[32px] space-y-[12px]">
              {project.architecture.map((arch, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-[12px] rounded-[6px] bg-[var(--surface-container-low)] p-[16px] shadow-[var(--shadow-outline)]"
                >
                  <span className="ds-code pt-[2px] tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="font-mono text-[13px] leading-[1.6] text-[var(--on-surface)]">
                    {arch}
                  </span>
                </li>
              ))}
            </ol>

            <div className="border-t border-[var(--outline)] pt-[20px]">
              <p className="ds-code mb-[8px]">Technologies utilized</p>
              <p className="text-[14px] leading-[1.6] text-[var(--on-surface-variant)]">
                {project.stack.join(' · ')}
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="surface" className="border-b-0 py-[40px]">
        <Container>
          <div className="flex flex-col items-start justify-between gap-[20px] sm:flex-row sm:items-center">
            <div>
              <p className="ds-code">Next case study</p>
              <h3 className="mt-[4px] font-display text-[24px] font-[450] leading-[1.33] tracking-[-0.04em] text-[var(--on-surface)]">
                {nextProject.title}
              </h3>
            </div>

            <Button to={`/work/${nextProject.slug}`} variant="outline" size="md" iconRight={<ArrowUpRight className="size-4" />}>
              Read next case study
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default CaseStudyPage;
