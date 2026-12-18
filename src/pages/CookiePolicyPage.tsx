import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SEO } from '../components/ui/SEO';

export const CookiePolicyPage: React.FC = () => (
  <>
    <SEO title="Cookie Policy | ExDevX" description="Cookie and browser storage details for the ExDevX website, including optional analytics preferences." />
    <section className="border-b border-[var(--outline)] bg-[var(--background)] pb-[48px] pt-[56px] min-[601px]:pb-[64px] min-[601px]:pt-[80px]">
      <Container size="narrow">
        <p className="ds-code mb-[12px]">Legal and governance</p>
        <h1 className="font-display text-[length:var(--type-hero)] font-normal leading-[var(--leading-display-mobile)] tracking-[var(--tracking-display)] text-[var(--on-surface)] min-[601px]:leading-[var(--leading-display)]">
          Cookie policy
        </h1>
        <p className="ds-code mt-[16px] text-[var(--on-surface-muted)]">Last updated: October 2026</p>
      </Container>
    </section>
    <Section tone="surface" className="border-t-0 border-b-0">
      <Container size="narrow">
        <div className="max-w-none space-y-[32px] font-sans text-[16px] leading-[1.6] text-[var(--on-surface-variant)]">
          <p>The site does not load Google Analytics until you accept optional analytics. Rejecting or withdrawing consent disables analytics and attempts to clear its cookies. You can change your choice at any time with the “Cookie settings” control in the footer.</p>
          <section>
            <h2 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.25] tracking-[-0.03em] text-[var(--on-surface)]">Storage used by this site</h2>
            <ul className="list-disc space-y-[12px] pl-[20px]">
              <li><strong className="font-medium text-[var(--on-surface)]">Necessary preference storage:</strong> browser local storage key <code className="rounded-[4px] bg-[var(--surface-container)] px-[6px] py-[2px] font-mono text-[12px] font-medium text-[var(--on-surface)]">exdevx-cookie-consent</code> remembers whether you accepted or rejected optional analytics. It is not a cookie and is used only to apply your choice.</li>
              <li><strong className="font-medium text-[var(--on-surface)]">Optional analytics cookies:</strong> after consent, Google Analytics may use first-party cookies such as <code className="rounded-[4px] bg-[var(--surface-container)] px-[6px] py-[2px] font-mono text-[12px] font-medium text-[var(--on-surface)]">_ga</code> and <code className="rounded-[4px] bg-[var(--surface-container)] px-[6px] py-[2px] font-mono text-[12px] font-medium text-[var(--on-surface)]">_ga_*</code> to distinguish users and maintain session state. Google documents a default expiry of two years; property settings and browser limits can change the actual duration. See <a className="font-medium text-[var(--on-surface)] underline underline-offset-4 transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring" href="https://support.google.com/analytics/answer/11397207?hl=en" target="_blank" rel="noopener noreferrer">Google Analytics cookie details</a>.</li>
            </ul>
          </section>
          <section>
            <h2 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.25] tracking-[-0.03em] text-[var(--on-surface)]">Your choices</h2>
            <p>On a first visit, choose “Accept optional cookies,” “Reject optional cookies,” or “Customise.” Customise lets you enable or disable Google Analytics. The choice is saved in your browser. Clearing local storage resets the site to ask again. If browser storage is unavailable, the selection applies for the current page visit only.</p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('exdevx:open-cookie-settings'))}
              className="mt-[20px] inline-flex h-[32px] cursor-pointer items-center justify-center rounded-[6px] bg-[var(--surface-container-low)] px-[12px] font-sans text-[14px] font-medium leading-[1.43] text-[var(--on-surface)] shadow-[var(--shadow-outline)] transition-colors duration-150 hover:bg-[var(--outline-hover)] focus-ring"
            >
              Open cookie settings
            </button>
          </section>
          <p>Read the <Link to="/privacy-policy" className="font-medium text-[var(--on-surface)] underline underline-offset-4 transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring">Privacy Policy</Link> for information about data processing and third-party services.</p>
        </div>
      </Container>
    </Section>
  </>
);

export default CookiePolicyPage;
