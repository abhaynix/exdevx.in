import { Link, useLocation } from 'react-router-dom';
import { Navbar as SiteNavbar } from '../../../components/navbar';
import { Button } from './Button';
import { siteConfig } from '../../data/site';

export function Navbar() {
  const location = useLocation();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-[20px] focus:top-[12px] focus:z-[100] focus:rounded-[6px] focus:bg-[var(--surface-container-low)] focus:px-[12px] focus:py-[6px] focus:text-[14px] focus:font-medium focus:text-[var(--on-surface)] focus:shadow-[var(--shadow-raised)] focus-ring"
      >
        Skip to main content
      </a>
      <SiteNavbar
        layout="inline"
        className="site-navbar"
        logo={
          <Link to="/" className="site-navbar-brand focus-ring" aria-label="ExDevX home">
            ExDevX
          </Link>
        }
        groups={siteConfig.navItems.map((item) => ({
          label: item.label,
          href: item.href,
          active:
            location.pathname === item.href ||
            (item.href !== '/' && location.pathname.startsWith(`${item.href}/`)),
        }))}
        actions={
          <div className="hidden min-[880px]:block">
            <Button to="/contact" size="sm" variant="primary" className="site-navbar-cta">
              Let’s talk
            </Button>
          </div>
        }
      />
    </>
  );
}
