import { useEffect, useState } from 'react';

const CONSENT_KEY = 'exdevx-cookie-consent';
const GA_ID = 'G-596L687V72';
type Choice = 'accepted' | 'rejected';

function setAnalyticsDisabled(disabled: boolean) {
  const analyticsWindow = window as unknown as {
    [key: string]: unknown;
    gtag?: (...args: unknown[]) => void;
  };
  analyticsWindow[`ga-disable-${GA_ID}`] = disabled;
  analyticsWindow.gtag?.('consent', 'update', { analytics_storage: disabled ? 'denied' : 'granted' });
}

function clearAnalyticsCookies() {
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!name.startsWith('_ga')) return;
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.exdevx.in; SameSite=Lax`;
  });
}

export function CookieConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(CONSENT_KEY);
    } catch {
      // Consent controls remain available for the current visit without storage.
    }
    if (saved === 'accepted' || saved === 'rejected') setChoice(saved);
    setAnalyticsDisabled(saved !== 'accepted');

    const openSettings = () => {
      setCustomize(false);
      setAnalyticsEnabled(choice === 'accepted');
      setOpen(true);
    };
    window.addEventListener('exdevx:open-cookie-settings', openSettings);
    return () => window.removeEventListener('exdevx:open-cookie-settings', openSettings);
  }, [choice]);

  useEffect(() => {
    if (choice !== 'accepted') return;
    setAnalyticsDisabled(false);
    if (!document.querySelector('script[data-exdevx-analytics]')) {
      const script = document.createElement('script');
      script.src = '/gtag-init.js';
      script.dataset.exdevxAnalytics = 'true';
      document.head.appendChild(script);
    }
  }, [choice]);

  const saveChoice = (nextChoice: Choice) => {
    setAnalyticsDisabled(nextChoice !== 'accepted');
    if (nextChoice === 'rejected') clearAnalyticsCookies();
    try {
      localStorage.setItem(CONSENT_KEY, nextChoice);
    } catch {
      // The choice still applies for this visit if storage is unavailable.
    }
    setChoice(nextChoice);
    setCustomize(false);
    setOpen(false);
  };

  if (!open && choice !== null) return null;

  return (
    <section
      aria-label="Cookie preferences"
      className="fixed inset-x-[12px] bottom-[12px] z-[70] rounded-[20px] bg-[var(--surface-container-low)] p-[16px] shadow-[var(--shadow-raised)] min-[601px]:inset-x-auto min-[601px]:bottom-[20px] min-[601px]:left-[20px] min-[601px]:max-w-[520px] min-[601px]:px-[20px] min-[601px]:py-[16px]"
    >
      <h2 className="font-display text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">Your privacy choices</h2>
      <p className="mt-[4px] text-[13px] leading-[1.45] text-[var(--on-surface-variant)]">
        This site uses necessary browser storage to remember your choice. Optional Google Analytics helps us understand site visits and loads only if you allow it. See our{' '}
        <a className="font-medium text-[var(--on-surface)] underline underline-offset-4 focus-ring" href="/cookie-policy">Cookie Policy</a>.
      </p>

      {customize && (
        <div className="mt-[12px] rounded-[6px] bg-[var(--background)] p-[12px] shadow-[var(--shadow-outline)]">
          <p className="text-[13px] font-medium text-[var(--on-surface)]">Optional analytics</p>
          <p className="mt-[2px] text-[13px] leading-[1.43] text-[var(--on-surface-variant)]">Google Analytics may use cookies to measure visits. You can change this choice later using Cookie settings in the footer.</p>
          <label className="mt-[10px] flex items-center gap-[8px] text-[13px] text-[var(--on-surface)]">
            <input id="analytics-consent" type="checkbox" checked={analyticsEnabled} onChange={(event) => setAnalyticsEnabled(event.target.checked)} className="size-4 accent-[var(--primary)]" />
            Allow Google Analytics
          </label>
        </div>
      )}

      <div className="mt-[12px] flex flex-wrap items-center gap-[8px] min-[601px]:flex-nowrap">
        {!customize ? (
          <>
            <button type="button" onClick={() => saveChoice('accepted')} className="inline-flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-[6px] bg-[var(--primary)] px-[12px] text-[13px] font-medium text-[var(--on-primary)] transition-[background-color,transform] duration-150 hover:bg-[var(--primary-hover)] active:scale-[0.98] focus-ring">Accept optional cookies</button>
            <button type="button" onClick={() => saveChoice('rejected')} className="inline-flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-[6px] bg-[var(--surface-container-low)] px-[12px] text-[13px] font-medium text-[var(--on-surface)] shadow-[var(--shadow-outline)] transition-[background-color,transform] duration-150 hover:bg-[var(--outline-hover)] active:scale-[0.98] focus-ring">Reject optional cookies</button>
            <button type="button" onClick={() => { setAnalyticsEnabled(choice === 'accepted'); setCustomize(true); }} className="inline-flex h-8 cursor-pointer items-center justify-center whitespace-nowrap px-[6px] text-[13px] font-normal text-[var(--on-surface-variant)] transition-colors duration-150 hover:text-[var(--on-surface)] focus-ring">Customise</button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => saveChoice(analyticsEnabled ? 'accepted' : 'rejected')} className="inline-flex h-8 cursor-pointer items-center justify-center rounded-[6px] bg-[var(--primary)] px-[12px] text-[13px] font-medium text-[var(--on-primary)] transition-[background-color,transform] duration-150 hover:bg-[var(--primary-hover)] active:scale-[0.98] focus-ring">Save preferences</button>
            <button type="button" onClick={() => setCustomize(false)} className="inline-flex h-8 cursor-pointer items-center justify-center rounded-[6px] bg-[var(--surface-container-low)] px-[12px] text-[13px] font-medium text-[var(--on-surface)] shadow-[var(--shadow-outline)] transition-[background-color,transform] duration-150 hover:bg-[var(--outline-hover)] active:scale-[0.98] focus-ring">Back</button>
          </>
        )}
      </div>
    </section>
  );
}
