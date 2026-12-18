import React from 'react';
import { siteConfig } from '../data/site';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ContactForm } from '../components/sections/ContactForm';
import { Reveal } from '../components/ui/Reveal';
import { SEO } from '../components/ui/SEO';
import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react';

export const ContactPage: React.FC = () => (
  <>
    <SEO
      title="Contact ExDevX | Start a Web, Mobile or AI Project"
      description="Tell us about your project requirements. Contact ExDevX for custom web platforms, mobile apps, and AI integrations via WhatsApp or direct email."
      schema={{
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact ExDevX',
        url: 'https://exdevx.in/contact',
        description: 'Contact ExDevX to discuss web, mobile, and AI development projects.',
        mainEntity: {
          '@type': 'Organization',
          name: 'ExDevX',
          url: 'https://exdevx.in',
          email: siteConfig.contact.email,
        },
      }}
    />
    <section className="border-b border-[var(--outline)] bg-[var(--background)] pb-[56px] pt-[56px] min-[601px]:pb-[80px] min-[601px]:pt-[80px]">
      <Container>
        <Reveal>
          <p className="ds-code mb-[12px]">Contact</p>
          <h1 className="max-w-[820px] font-display text-[length:var(--type-hero)] font-normal leading-[var(--leading-display-mobile)] tracking-[var(--tracking-display)] text-[var(--on-surface)] text-balance min-[601px]:leading-[var(--leading-display)]">
            Let’s build something great.
          </h1>
          <p className="mt-[20px] max-w-[640px] font-sans text-[length:var(--type-body-lg)] font-[450] leading-[var(--leading-body-lg)] tracking-[var(--tracking-body-lg)] text-[var(--on-surface-variant)]">
            Share a few project details and review the prefilled message in WhatsApp before sending. Prefer email? Use the address below.
          </p>
        </Reveal>
      </Container>
    </section>
    <Section tone="surface" className="border-t-0 border-b-0">
      <Container>
        <div className="grid grid-cols-1 items-start gap-[40px] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="space-y-[12px] rounded-[20px] bg-[var(--background)] p-[20px] shadow-[var(--shadow-raised)] min-[601px]:p-[24px]">
                <a
                  href={siteConfig.contact.whatsappFormatted}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-[6px] bg-[var(--surface-container-low)] p-[16px] shadow-[var(--shadow-outline)] transition-colors duration-150 hover:bg-[var(--outline-hover)] focus-ring"
                >
                  <span className="flex items-center gap-[12px]">
                    <MessageSquare className="h-[18px] w-[18px] shrink-0 text-[var(--on-surface)]" aria-hidden="true" />
                    <span>
                      <span className="ds-code block text-[var(--on-surface-muted)]">WhatsApp</span>
                      <span className="block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
                        {siteConfig.contact.phone}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--on-surface-variant)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--on-surface)]" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group flex items-center justify-between rounded-[6px] bg-[var(--surface-container-low)] p-[16px] shadow-[var(--shadow-outline)] transition-colors duration-150 hover:bg-[var(--outline-hover)] focus-ring"
                >
                  <span className="flex items-center gap-[12px]">
                    <Mail className="h-[18px] w-[18px] shrink-0 text-[var(--on-surface)]" aria-hidden="true" />
                    <span>
                      <span className="ds-code block text-[var(--on-surface-muted)]">Email</span>
                      <span className="block font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
                        {siteConfig.contact.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--on-surface-variant)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--on-surface)]" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={1}><ContactForm headingLevel={2} /></Reveal>
          </div>
        </div>
      </Container>
    </Section>
  </>
);

export default ContactPage;
