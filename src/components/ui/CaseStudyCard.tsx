import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioProject } from '../../data/projects';
import { Card } from '../../../components/ui/card';

interface CaseStudyCardProps {
  project: PortfolioProject;
  featured?: boolean;
  headingLevel?: 2 | 3;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ project, headingLevel = 3 }) => {
  const Heading: React.ElementType = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <Card role="article" className="editorial-card flex h-full flex-col justify-between p-[24px] min-[601px]:p-[32px]">
      <div>
        <p className="ds-code mb-[12px]">{project.category}</p>
        <Heading className="mb-[8px] font-display text-[24px] font-[450] leading-[1.33] tracking-[-0.04em] text-[var(--on-surface)]">
          {project.title}
        </Heading>
        <p className="mb-[24px] font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]">
          {project.summary}
        </p>
      </div>

      <div className="flex items-center justify-between gap-[12px] border-t border-[var(--outline)] pt-[16px]">
        {project.caseStudyUrl ? (
          <Link
            to={project.caseStudyUrl}
            className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--on-surface)] transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring"
          >
            <span>Read case study</span>
            <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        ) : project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} project (opens in a new tab)`}
            className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--on-surface)] transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring"
          >
            <span>View project</span>
            <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        ) : null}

        {project.caseStudyUrl && project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] text-[var(--on-surface-variant)] transition-colors duration-150 hover:text-[var(--on-surface)] focus-ring"
          >
            Live site
          </a>
        )}
      </div>
    </Card>
  );
};
