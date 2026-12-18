import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, ContactFormData } from '../../lib/validators';
import { siteConfig } from '../../data/site';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from 'lucide-react';

interface ContactFormProps {
  initialService?: string;
  headingLevel?: 2 | 3;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialService, headingLevel = 3 }) => {
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [whatsappLink, setWhatsappLink] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: initialService || '',
      budget: '',
      message: '',
      honeypot: '',
    },
  });
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot check
    if (data.honeypot && data.honeypot.length > 0) {
      setSubmissionStatus('error');
      setStatusMessage('Spam submission detected.');
      return;
    }

    setSubmissionStatus('loading');
    setStatusMessage('Preparing your WhatsApp message…');
    setWhatsappLink('');
    const message = [
      'Hi EXDEV X team, I just submitted a project inquiry.',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      ...(data.phone ? [`WhatsApp: ${data.phone}`] : []),
      `Service: ${data.service}`,
      `Timeline / Budget: ${data.budget || 'Not specified'}`,
      `Project: ${data.message}`,
    ].join('\n');
    const link = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    try {
      window.open(link, '_blank', 'noopener,noreferrer');
      setWhatsappLink(link);
      setSubmissionStatus('success');
      setStatusMessage('Review and send your prefilled message. If WhatsApp did not open automatically, use the link below. Your form entries remain here.');
    } catch {
      setWhatsappLink(link);
      setSubmissionStatus('error');
      setStatusMessage('WhatsApp could not open automatically. Use the link below to review and send your message. Your form entries remain here.');
    }
  };

  const fieldClass =
    'w-full min-h-10 rounded-[6px] bg-[var(--surface-container-low)] px-[12px] py-[8px] text-[14px] leading-[1.43] text-[var(--on-surface)] shadow-[var(--shadow-outline)] transition-shadow duration-150 placeholder:text-[var(--on-surface-muted)] hover:shadow-[0_0_0_1px_rgba(0,0,0,0.2)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--focus-ring)]';

  return (
    <div className="rounded-[20px] bg-[var(--surface-container-low)] p-[24px] shadow-[var(--shadow-raised)] min-[601px]:p-[32px]">
      <div className="mb-[24px] border-b border-[var(--outline)] pb-[20px]">
        <Heading className="mb-[6px] font-display text-[24px] font-[450] leading-[1.33] tracking-[-0.04em] text-[var(--on-surface)]">
          Project inquiry
        </Heading>
        <p className="font-sans text-[14px] leading-[1.43] text-[var(--on-surface-variant)]">
          Name · contact details · service · project overview
        </p>
      </div>

      <div aria-live="polite" className="mb-[16px]">
        {submissionStatus === 'success' && (
          <div className="form-feedback flex items-start gap-[12px] rounded-[6px] bg-[var(--success-bg)] p-[16px] text-[14px] text-[var(--on-surface)] shadow-[var(--shadow-outline)]">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--success)]" aria-hidden="true" />
            <div>
              <p className="font-medium text-[var(--on-surface)]">Continue in WhatsApp</p>
              <p className="mt-[4px] text-[14px] leading-[1.43] text-[var(--on-surface-variant)]">
                {statusMessage || 'Review and send your prefilled message. If WhatsApp did not open automatically, use the link below. Your form entries remain here.'}
              </p>
              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-[8px] inline-flex items-center gap-1 text-[14px] font-medium text-[var(--on-surface)] underline underline-offset-4 focus-ring"
                >
                  Open WhatsApp conversation <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}

        {submissionStatus === 'error' && (
          <div className="form-feedback flex items-start gap-[12px] rounded-[6px] border border-[var(--error-border)] bg-[var(--error-bg)] p-[16px] text-[14px] text-[var(--on-surface)]">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-[var(--error)]" aria-hidden="true" />
            <div>
              <p className="font-medium text-[var(--error)]">Notice</p>
              <p className="mt-[4px] text-[14px] leading-[1.43] text-[var(--on-surface-variant)]">{statusMessage}</p>
              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-[8px] inline-flex items-center gap-1 text-[14px] font-medium text-[var(--on-surface)] underline underline-offset-4 focus-ring"
                >
                  Open WhatsApp conversation <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-[20px]" noValidate>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_url_honeypot">Leave blank</label>
          <input
            id="website_url_honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('honeypot')}
          />
        </div>

        <div className="grid grid-cols-1 gap-[16px] min-[601px]:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-[6px] block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
              Your name <span aria-hidden="true" className="text-[var(--on-surface-variant)]">*</span><span className="sr-only"> (required)</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Abhay Jadhav"
              className={fieldClass}
              {...register('name')}
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'name-error' : undefined}
              required
            />
            {errors.name && (
              <p id="name-error" role="alert" className="form-feedback mt-[4px] font-sans text-[12px] text-[var(--error)]">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-[6px] block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
              Work email <span aria-hidden="true" className="text-[var(--on-surface-variant)]">*</span><span className="sr-only"> (required)</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="e.g. abhay@exdevx.in"
              className={fieldClass}
              {...register('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              required
            />
            {errors.email && (
              <p id="email-error" role="alert" className="form-feedback mt-[4px] font-sans text-[12px] text-[var(--error)]">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="mb-[6px] block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
            WhatsApp number <span className="font-normal text-[var(--on-surface-variant)]">(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 70204 01094"
            className={fieldClass}
            {...register('phone', { setValueAs: (value: string) => value.replace(/[\s()-]/g, '') })}
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="form-feedback mt-[4px] font-sans text-[12px] text-[var(--error)]">{errors.phone.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-[16px] min-[601px]:grid-cols-2">
          <div>
            <label htmlFor="service" className="mb-[6px] block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
              Service <span aria-hidden="true" className="text-[var(--on-surface-variant)]">*</span><span className="sr-only"> (required)</span>
            </label>
            <select
              id="service"
              className={fieldClass}
              {...register('service')}
              aria-invalid={errors.service ? 'true' : 'false'}
              aria-describedby={errors.service ? 'service-error' : undefined}
              required
            >
              <option value="">Select scope…</option>
              <option value="Web Development">Web Development</option>
              <option value="Mobile Apps">Mobile Apps</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Backend & APIs">Backend &amp; APIs</option>
              <option value="AI & Automation">AI &amp; Automation</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Full Digital Overhaul">Full Digital Overhaul</option>
            </select>
            {errors.service && (
              <p id="service-error" role="alert" className="form-feedback mt-[4px] font-sans text-[12px] text-[var(--error)]">{errors.service.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="budget" className="mb-[6px] block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
              Indicative budget
            </label>
            <select
              id="budget"
              className={fieldClass}
              {...register('budget')}
            >
              <option value="Not specified">Flexible / Scoping</option>
              <option value="₹8k–₹25k">₹8k–₹25k</option>
              <option value="₹25k–₹75k">₹25k–₹75k</option>
              <option value="₹75k–₹1.5L">₹75k–₹1.5L</option>
              <option value="₹1.5L–₹3.5L">₹1.5L–₹3.5L</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-[6px] block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
            Project overview <span aria-hidden="true" className="text-[var(--on-surface-variant)]">*</span><span className="sr-only"> (required)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about the product challenge, technical expectations, or current bottlenecks…"
            className={`${fieldClass} min-h-28 resize-y py-[10px] leading-[1.5]`}
            {...register('message')}
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={errors.message ? 'message-error' : undefined}
            required
          />
          {errors.message && (
            <p id="message-error" role="alert" className="form-feedback mt-[4px] font-sans text-[12px] text-[var(--error)]">{errors.message.message}</p>
          )}
        </div>

        <div className="flex flex-col items-start gap-[12px] border-t border-[var(--outline)] pt-[20px]">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submissionStatus === 'loading'}
            className="w-full min-[601px]:w-auto"
          >
            {submissionStatus === 'loading' ? (
              <span className="flex items-center gap-[8px]">
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Opening WhatsApp…
              </span>
            ) : (
              'Continue with WhatsApp'
            )}
          </Button>
          <p className="max-w-prose text-[14px] leading-[1.43] text-[var(--on-surface-variant)]">
            Your inquiry opens in WhatsApp for you to review and send. No form details are emailed automatically. Budget ranges are indicative. See our{' '}
            <Link to="/privacy-policy" className="font-medium text-[var(--on-surface)] underline underline-offset-4 focus-ring">Privacy Policy</Link>.
          </p>
        </div>
      </form>
    </div>
  );
};
