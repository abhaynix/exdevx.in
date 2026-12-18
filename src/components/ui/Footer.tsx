import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { Container } from './Container';

const footerLinkClass =
  'text-[14px] leading-[1.43] text-[var(--on-surface-variant)] transition-colors duration-150 hover:text-[var(--on-surface)] focus-ring';

export const Footer: React.FC = () => (
  <footer className="border-t border-[var(--outline)] bg-[var(--background)] py-[40px] min-[601px]:py-[56px] text-[var(--on-surface)]">
    <Container>
      <div className="grid gap-[32px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[20px]">
        <div>
          <Link to="/" className="font-display text-[16px] font-medium tracking-[-0.04em] text-[var(--on-surface)] focus-ring">
            ExDevX
          </Link>
          <p className="mt-[12px] max-w-xs text-[14px] leading-[1.43] text-[var(--on-surface-variant)]">
            Web, mobile and AI software development. Based in {siteConfig.address.locality}, {siteConfig.address.region}.
          </p>
        </div>
        <nav aria-label="Footer services">
          <h2 className="mb-[12px] text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">Company</h2>
          <ul className="space-y-[8px]">
            {siteConfig.navItems.slice(0, 2).map((item) => (
              <li key={item.href}>
                <Link className={footerLinkClass} to={item.href}>{item.label}</Link>
              </li>
            ))}
            <li><Link className={footerLinkClass} to="/about">About</Link></li>
          </ul>
        </nav>
        <nav aria-label="Footer projects">
          <h2 className="mb-[12px] text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">Resources</h2>
          <ul className="space-y-[8px]">
            <li><Link className={footerLinkClass} to="/work">Selected projects</Link></li>
            <li><Link className={footerLinkClass} to="/privacy-policy">Privacy policy</Link></li>
            <li><Link className={footerLinkClass} to="/terms-and-conditions">Terms and conditions</Link></li>
            <li><Link className={footerLinkClass} to="/cookie-policy">Cookie policy</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-[12px] text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">Contact</h2>
          <ul className="space-y-[8px]">
            <li><a className={footerLinkClass} href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>
            <li><a className={footerLinkClass} href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}>{siteConfig.contact.phone}</a></li>
            <li><a className={footerLinkClass} href={siteConfig.contact.whatsappFormatted} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li className="flex flex-wrap gap-x-[12px] pt-[4px]">
              <a className={footerLinkClass} href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className={footerLinkClass} href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className={footerLinkClass} href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-[40px] flex flex-wrap items-center justify-between gap-[12px] border-t border-[var(--outline)] pt-[20px]">
        <p className="text-[14px] text-[var(--on-surface-variant)]">
          © {new Date().getFullYear()} ExDevX
        </p>
        <button
          type="button"
          className="cursor-pointer text-[14px] text-[var(--on-surface-variant)] transition-colors duration-150 hover:text-[var(--on-surface)] focus-ring"
          onClick={() => window.dispatchEvent(new Event('exdevx:open-cookie-settings'))}
        >
          Cookie settings
        </button>
      </div>
    </Container>
  </footer>
);
