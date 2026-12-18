import React, { useState } from 'react';
import { processSteps } from '../../data/process';
import { SectionHeading } from '../ui/SectionHeading';
import { Check } from 'lucide-react';
import { cn } from '../../lib/cn';

export const ProcessStepper: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="w-full">
      <SectionHeading
        tag="Process"
        title="From idea to delivery"
        description="A straightforward process for planning, building and handing over your product."
      />

      <div
        className="mb-[20px] grid grid-cols-2 gap-[6px] rounded-[6px] bg-[var(--surface-container)] p-[4px] min-[601px]:grid-cols-4"
        role="tablist"
        aria-label="Delivery phases"
      >
        {processSteps.map((item, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={item.step}
              id={`process-tab-${item.step}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`process-panel-${item.step}`}
              onClick={() => setActiveStep(idx)}
              className={cn(
                'cursor-pointer rounded-[4px] px-[12px] py-[10px] text-left transition-[background-color,color,box-shadow,transform] duration-150 active:scale-[0.99] focus-ring',
                isSelected
                  ? 'bg-[var(--surface-container-low)] text-[var(--on-surface)] shadow-[var(--shadow-raised)]'
                  : 'text-[var(--on-surface-variant)] hover:bg-[var(--outline-hover)]/60 hover:text-[var(--on-surface)]'
              )}
            >
              <div className="font-mono text-[12px] font-medium leading-[1.67] uppercase tabular-nums text-[var(--on-surface-muted)]">
                {item.step}
              </div>
              <div className="font-display text-[14px] font-medium leading-[1.43] min-[601px]:text-[16px]">
                {item.name}
              </div>
            </button>
          );
        })}
      </div>

      <div
        key={processSteps[activeStep].step}
        id={`process-panel-${processSteps[activeStep].step}`}
        role="tabpanel"
        aria-labelledby={`process-tab-${processSteps[activeStep].step}`}
        className="form-feedback rounded-[20px] bg-[var(--surface-container-low)] p-[24px] shadow-[var(--shadow-raised)] min-[601px]:p-[40px]"
      >
        <div className="max-w-[720px]">
          <div className="ds-code mb-[12px] flex items-center gap-[8px]">
            <span>Phase {processSteps[activeStep].step}</span>
            <span aria-hidden="true">·</span>
            <span>{processSteps[activeStep].tagline}</span>
          </div>

          <h3 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.33] tracking-[-0.04em] text-[var(--on-surface)] min-[601px]:text-[32px] min-[601px]:leading-[1.15]">
            {processSteps[activeStep].name}: {processSteps[activeStep].tagline}
          </h3>

          <p className="mb-[28px] font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]">
            {processSteps[activeStep].description}
          </p>
        </div>

        <div className="border-t border-[var(--outline)] pt-[20px]">
          <h4 className="ds-code mb-[12px]">
            Phase deliverables
          </h4>
          <div className="grid grid-cols-1 gap-[12px] min-[601px]:grid-cols-3 min-[601px]:gap-[20px]">
            {processSteps[activeStep].deliverables.map((del) => (
              <div
                key={del}
                className="flex items-start gap-[10px] rounded-[6px] bg-[var(--background)] p-[16px] text-[14px] leading-[1.43] text-[var(--on-surface)] shadow-[var(--shadow-outline)]"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-[var(--on-surface-variant)]" aria-hidden="true" />
                <span>{del}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
