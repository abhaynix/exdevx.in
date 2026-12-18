import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SEO } from '../components/ui/SEO';
import { siteConfig } from '../data/site';

export const PrivacyPolicyPage: React.FC = () => (
  <>
    <SEO title="Privacy Policy | ExDevX" description="Learn what information the ExDevX website processes, why it is used, and how to contact us about privacy." />
    <section className="border-b border-[var(--outline)] bg-[var(--background)] pb-[48px] pt-[56px] min-[601px]:pb-[64px] min-[601px]:pt-[80px]">
      <Container size="narrow">
        <p className="ds-code mb-[12px]">Legal and governance</p>
        <h1 className="font-display text-[length:var(--type-hero)] font-normal leading-[var(--leading-display-mobile)] tracking-[var(--tracking-display)] text-[var(--on-surface)] min-[601px]:leading-[var(--leading-display)]">
          Privacy policy
        </h1>
        <p className="ds-code mt-[16px] text-[var(--on-surface-muted)]">Last updated: October 2026 · ExDevX, Maharashtra, India</p>
      </Container>
    </section>
    <Section tone="surface" className="border-t-0 border-b-0">
      <Container size="narrow">
        <div className="max-w-none space-y-[32px] font-sans text-[16px] leading-[1.6] text-[var(--on-surface-variant)]">
          <p>This notice describes data handling visible in the ExDevX website code. It is not a statement that ExDevX or this website is legally compliant. The legal entity operating the site and its registered address are not identified here.</p>
          <section>
            <h2 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.25] tracking-[-0.03em] text-[var(--on-surface)]">Information and purposes</h2>
            <p>The project inquiry form asks for your name, email address, WhatsApp/mobile number, selected service, optional budget or timeline, and project description. The form opens a prefilled WhatsApp conversation with EXDEV X. The form does not email your details. Opening the link transfers the prefilled text to WhatsApp; it is sent to EXDEV X only if you choose to send it there.</p>
            <p className="mt-[12px]">Please avoid including sensitive personal information in an inquiry.</p>
            <p className="mt-[12px]">The AI chat sends the message you submit and up to 20 earlier messages in that chat to the website's server. When the Gemini integration is enabled, the server sends that conversation to Google's Gemini API to generate a reply. Chat history is held in page memory and is not saved by the website code to browser storage.</p>
          </section>
          <section>
            <h2 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.25] tracking-[-0.03em] text-[var(--on-surface)]">Analytics and technical information</h2>
            <p>Google Analytics is available but is loaded only after you choose “Accept optional cookies.” If you reject or withdraw that choice, analytics is disabled and Google Analytics cookies are cleared where the browser permits. The hosting platform may process standard request and security logs; the hosting provider and log retention depend on the deployment. The website code does not set a retention period for those logs.</p>
            <p className="mt-[12px]">The site uses local storage to remember your analytics choice. It does not use advertising pixels or embedded video, map, or social media widgets. Google Analytics and Gemini are third-party services; their processing is subject to their own terms and privacy documentation.</p>
            <p className="mt-[12px]">The page references an Apple touch icon and social-share image hosted by ImageKit. A browser or social platform may request those files from ImageKit and disclose ordinary connection data such as an IP address. Website fonts are served from the site's own assets.</p>
          </section>
          <section>
            <h2 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.25] tracking-[-0.03em] text-[var(--on-surface)]">Sharing and retention</h2>
            <p>Information is sent to the services described above only when the relevant feature is used or enabled. The codebase does not include a contact database or define retention periods for email, configured webhook, hosting, analytics, or Gemini records. Retention by those systems depends on the account and deployment settings and needs confirmation by the site operator.</p>
          </section>
          <section>
            <h2 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.25] tracking-[-0.03em] text-[var(--on-surface)]">Your requests and contact</h2>
            <p>You may contact us to ask about information associated with an inquiry, request correction or deletion where applicable, or raise a privacy concern. Write to{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-[var(--on-surface)] underline underline-offset-4 transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring">{siteConfig.contact.email}</a>.
              Please include enough context for us to locate the request, and do not send identity documents unless we ask through an appropriate channel. This email is the listed contact; no separate Data Protection Officer is identified on the site.
            </p>
          </section>
          <section>
            <h2 className="mb-[12px] font-display text-[24px] font-[450] leading-[1.25] tracking-[-0.03em] text-[var(--on-surface)]">Indian privacy law</h2>
            <p>The Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 have phased commencement provisions. Which requirements apply to the operator and each processing activity depends on the facts and applicable commencement dates. See the <a href="https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--on-surface)] underline underline-offset-4 transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring">Act</a> and the <a href="https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025" target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--on-surface)] underline underline-offset-4 transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring">Rules</a>. This policy is not a legal opinion; the operator should obtain qualified Indian legal advice and update this notice and its operational processes accordingly.</p>
          </section>
          <p>For cookie details or to change your optional analytics choice, see the <Link to="/cookie-policy" className="font-medium text-[var(--on-surface)] underline underline-offset-4 transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring">Cookie Policy</Link> or use “Cookie settings” in the site footer.</p>
        </div>
      </Container>
    </Section>
  </>
);

export default PrivacyPolicyPage;
