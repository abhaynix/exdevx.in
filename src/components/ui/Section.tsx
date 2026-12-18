import React from 'react';
import { cn } from '../../lib/cn';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  tone?: 'default' | 'surface' | 'dark';
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  tone = 'default',
  className,
  id,
  ...props
}) => {
  const toneClasses = {
    default: 'bg-[var(--background)] text-[var(--on-background)]',
    surface: 'bg-[var(--surface-container-low)] text-[var(--on-surface)] border-y border-[var(--outline)]',
    dark: 'bg-[var(--background)] text-[var(--on-background)]',
  };

  return (
    <section
      id={id}
      className={cn('py-[56px] min-[601px]:py-[80px] transition-colors duration-150', toneClasses[tone], className)}
      {...props}
    >
      {children}
    </section>
  );
};
