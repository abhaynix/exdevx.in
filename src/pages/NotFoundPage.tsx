import React, { useEffect, useRef } from 'react';
import { Home, Mail } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/ui/SEO';

export const NotFoundPage: React.FC = () => {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    import('../lib/gsap').then(({ gsap }) => {
      if (cancelled || !content.current) return;
      const context = gsap.context(() => {
        gsap.from('[data-404-enter]', {
          autoAlpha: 0,
          y: 12,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
        });
      }, content.current);
      revert = () => context.revert();
    }).catch(() => undefined);
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <>
      <SEO
        title="404: page not found | ExDevX"
        description="The page you're looking for doesn't exist or may have moved. Return to ExDevX or contact our team."
        noindex
      />
      <section className="relative isolate flex min-h-[calc(100svh-9rem)] items-center overflow-hidden bg-[var(--background)] py-[80px] text-center">
        <Container size="narrow" className="w-full">
          <div ref={content}>
            <p data-404-enter className="ds-code text-[var(--on-surface-muted)]">
              Error code: 404
            </p>
            <p
              data-404-enter
              aria-hidden="true"
              className="mt-[20px] font-display text-[clamp(6rem,24vw,14rem)] font-normal leading-[0.82] tracking-[-0.06em] text-[var(--on-surface)]"
            >
              404
            </p>
            <h1
              id="not-found-title"
              data-404-enter
              className="mt-[28px] font-display text-[length:var(--type-section)] font-[450] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--on-surface)] text-balance"
            >
              Lost in the digital space.
            </h1>
            <p
              data-404-enter
              className="mx-auto mt-[20px] max-w-xl font-sans text-[16px] leading-[1.5] text-[var(--on-surface-variant)]"
            >
              The page you’re looking for doesn’t exist, may have moved, or is temporarily unavailable.
            </p>
            <div data-404-enter className="mt-[32px] flex flex-wrap items-center justify-center gap-[12px]">
              <Button to="/" variant="primary" size="lg">
                <Home aria-hidden="true" className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                <Mail aria-hidden="true" className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default NotFoundPage;
