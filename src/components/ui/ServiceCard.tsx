import React from 'react';
import { Link } from 'react-router-dom';
import { ServiceItem } from '../../data/services';
import { Card } from '../../../components/ui/card';

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <Card role="article" className="editorial-card flex h-full flex-col justify-between p-[24px] min-[601px]:p-[32px]">
      <div>
        <h3 className="mb-[8px] font-display text-[24px] font-[450] leading-[1.33] tracking-[-0.04em] text-[var(--on-surface)]">
          {service.title}
        </h3>

        <p className="mb-[20px] font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]">
          {service.shortDescription}
        </p>

        <ul className="mb-[20px] space-y-[6px] border-t border-[var(--outline)] pt-[16px]">
          {service.deliverables.slice(0, service.id === 'whatsapp-crm-ai' ? 4 : 3).map((item) => (
            <li key={item} className="text-[14px] leading-[1.43] text-[var(--on-surface-variant)]">{item}</li>
          ))}
        </ul>
      </div>

      <div>
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center text-[14px] font-medium text-[var(--on-surface)] underline-offset-4 transition-colors duration-150 hover:text-[var(--on-surface-variant)] hover:underline focus-ring"
        >
          View service
        </Link>
      </div>
    </Card>
  );
};
