import React from 'react';
import { cn } from '../../lib/cn';

interface SectionHeadingProps {
  tag?: string;
  title: string | React.ReactNode;
  description?: string | React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  tag,
  title,
  description,
  align = 'left',
  className,
}) => {
  return (
    <div
      className={cn(
        'mb-[40px] max-w-[720px]',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {tag && (
        <p className="ds-code mb-[12px]">
          {tag}
        </p>
      )}

      <h2 className="font-display text-[length:var(--type-section)] font-[450] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--on-surface)] text-balance">
        {title}
      </h2>

      {description && (
        <p className="mt-[12px] font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)] text-pretty">
          {description}
        </p>
      )}
    </div>
  );
};
