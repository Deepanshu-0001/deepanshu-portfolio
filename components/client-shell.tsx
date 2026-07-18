'use client';

import type {
  AnchorHTMLAttributes,
  ReactNode,
} from 'react';
import {
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import {
  ThemeProvider,
  useTheme,
} from 'next-themes';
import {
  ArrowUp,
  CalendarDays,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  navigation,
  siteConfig,
} from '@/data/site';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    _linkedin_partner_id?: string;
    _linkedin_data_partner_ids?: string[];
  }
}

type ConsentChoice = 'accepted' | 'declined' | null;

const CONSENT_STORAGE_KEY = 'analytics-consent';
const CONSENT_CHANGE_EVENT = 'analytics-consent-change';

function subscribeToHydration(): () => void {
  return function unsubscribe() {
    // No external subscription is required.
  };
}

function getHydratedSnapshot(): boolean {
  return true;
}

function getHydratedServerSnapshot(): boolean {
  return false;
}

function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getHydratedServerSnapshot
  );
}

function readConsent(): ConsentChoice {
  if (typeof window === 'undefined') {
    return null;
  }

  const stored = window.localStorage.getItem(
    CONSENT_STORAGE_KEY
  );

  if (stored === 'accepted' || stored === 'declined') {
    return stored;
  }

  return null;
}

function readServerConsent(): ConsentChoice {
  return null;
}

function subscribeToConsent(
  callback: () => void
): () => void {
  function handleChange() {
    callback();
  }

  window.addEventListener('storage', handleChange);
  window.addEventListener(
    CONSENT_CHANGE_EVENT,
    handleChange
  );

  return function unsubscribe() {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(
      CONSENT_CHANGE_EVENT,
      handleChange
    );
  };
}

export function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="deepanshu-portfolio-theme"
    >
      {children}
    </ThemeProvider>
  );
}

export function trackEvent(
  eventName: string,
  parameters: Record<string, unknown> = {}
) {
  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event: eventName,
    ...parameters,
  });

  if (window.gtag) {
    window.gtag('event', eventName, parameters);
  }
}

export function TrackedLink({
  eventName,
  eventData,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName: string;
  eventData?: Record<string, unknown>;
}) {
  return (
    <a
      {...props}
      onClick={function handleClick(event) {
        trackEvent(eventName, eventData);
        onClick?.(event);
      }}
    />
  );
}

export function TrackOnMount({
  eventName,
  eventData,
}: {
  eventName: string;
  eventData?: Record<string, unknown>;
}) {
  useEffect(
    function trackView() {
      trackEvent(eventName, eventData);
    },
    [eventName, eventData]
  );

  return null;
}

function ThemeToggle() {
  const {
    resolvedTheme,
    setTheme,
  } = useTheme();

  const hydrated = useHydrated();

  if (!hydrated) {
    return (
      <button
        type="button"
        className="icon-button"
        aria-label="Loading theme preference"
        disabled
      >
        <Sun
          className="size-5"
          aria-hidden="true"
        />
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      className="icon-button"
      aria-label={
        isDark
          ? 'Use light theme'
          : 'Use dark theme'
      }
      onClick={function toggleTheme() {
        setTheme(isDark ? 'light' : 'dark');
      }}
    >
      {isDark ? (
        <Sun
          className="size-5"
          aria-hidden="true"
        />
      ) : (
        <Moon
          className="size-5"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();

  /*
   * Store the pathname for which the menu was opened.
   * When navigation changes the pathname, the menu is
   * automatically considered closed without an Effect.
   */
  const [
    openForPath,
    setOpenForPath,
  ] = useState<string | null>(null);

  const open = openForPath === pathname;

  function closeMenu() {
    setOpenForPath(null);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color:var(--background-translucent)] backdrop-blur-xl">
      <div className="container-shell flex min-h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 font-bold"
          aria-label="Deepanshu Kumar Prajapati home"
          onClick={closeMenu}
        >
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-red-500 text-sm font-black text-slate-950">
            DKP
          </span>

          <span className="hidden text-sm leading-tight sm:block">
            Deepanshu

            <span className="block text-xs font-medium text-[var(--muted)]">
              Entrepreneur · Developer
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary navigation"
        >
          {navigation.map(function renderNavigation(
            item
          ) {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActive ? 'page' : undefined
                }
                className={
                  'rounded-lg px-3 py-2 text-sm font-medium transition ' +
                  (isActive
                    ? 'bg-sky-400/12 text-[var(--accent)]'
                    : 'text-[var(--muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--foreground)]')
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Link
            href="/resume"
            className="btn-secondary hidden sm:inline-flex"
          >
            Resume
          </Link>

          <button
            type="button"
            className="icon-button xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={
              open
                ? 'Close navigation'
                : 'Open navigation'
            }
            onClick={function toggleMenu() {
              setOpenForPath(function updateMenu(
                current
              ) {
                return current === pathname
                  ? null
                  : pathname;
              });
            }}
          >
            {open ? (
              <X
                className="size-5"
                aria-hidden="true"
              />
            ) : (
              <Menu
                className="size-5"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--background)] px-4 py-4 xl:hidden"
        >
          <div className="container-shell grid gap-1 px-0">
            {navigation.map(function renderMobileItem(
              item
            ) {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    isActive ? 'page' : undefined
                  }
                  className={
                    'rounded-xl px-4 py-3 font-medium ' +
                    (isActive
                      ? 'bg-sky-400/12 text-[var(--accent)]'
                      : 'hover:bg-[var(--surface)]')
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/resume"
              className="btn-primary mt-3 justify-center"
              onClick={closeMenu}
            >
              Resume
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function MobileCta() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-2xl border border-[var(--border)] bg-[color:var(--background-translucent)] p-2 shadow-2xl backdrop-blur-xl sm:hidden">
      <Link
        href="/contact"
        className="btn-primary flex-1 justify-center"
      >
        Discuss a project
      </Link>

      {siteConfig.calendly ? (
        <TrackedLink
          href={siteConfig.calendly}
          target="_blank"
          rel="noopener noreferrer"
          eventName="consultation_booking"
          className="icon-button"
          aria-label="Book a consultation"
        >
          <CalendarDays
            className="size-5"
            aria-hidden="true"
          />
        </TrackedLink>
      ) : null}
    </div>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Back to top"
      onClick={function scrollToTop() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      }}
    >
      <ArrowUp
        className="size-5"
        aria-hidden="true"
      />
    </button>
  );
}

export function ConsentAnalytics() {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    readConsent,
    readServerConsent
  );

  function saveConsent(
    value: Exclude<ConsentChoice, null>
  ) {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      value
    );

    window.dispatchEvent(
      new Event(CONSENT_CHANGE_EVENT)
    );
  }

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const clarityId =
    process.env.NEXT_PUBLIC_CLARITY_ID;
  const linkedinId =
    process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID;

  return (
    <>
      {consent === null ? (
        <aside
          aria-label="Analytics consent"
          className="fixed bottom-24 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl sm:bottom-5"
        >
          <p className="font-semibold">
            Privacy-conscious analytics
          </p>

          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Optional analytics help improve the
            portfolio. No optional analytics script
            loads until you accept.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              className="btn-primary"
              onClick={function acceptAnalytics() {
                saveConsent('accepted');
              }}
            >
              Accept analytics
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={function declineAnalytics() {
                saveConsent('declined');
              }}
            >
              Decline
            </button>
          </div>
        </aside>
      ) : null}

      {consent === 'accepted' && gaId ? (
        <>
          <Script
            src={
              'https://www.googletagmanager.com/gtag/js?id=' +
              gaId
            }
            strategy="afterInteractive"
          />

          <Script
            id="ga4"
            strategy="afterInteractive"
          >
            {
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','" +
              gaId +
              "',{anonymize_ip:true});"
            }
          </Script>
        </>
      ) : null}

      {consent === 'accepted' && gtmId ? (
        <Script
          id="gtm"
          strategy="afterInteractive"
        >
          {
            "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','" +
            gtmId +
            "');"
          }
        </Script>
      ) : null}

      {consent === 'accepted' && clarityId ? (
        <Script
          id="clarity"
          strategy="afterInteractive"
        >
          {
            "(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','" +
            clarityId +
            "');"
          }
        </Script>
      ) : null}

      {consent === 'accepted' &&
      linkedinId ? (
        <>
          <Script
            id="linkedin-partner"
            strategy="afterInteractive"
          >
            {
              "window._linkedin_partner_id='" +
              linkedinId +
              "';window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];window._linkedin_data_partner_ids.push(window._linkedin_partner_id);"
            }
          </Script>

          <Script
            src="https://snap.licdn.com/li.lms-analytics/insight.min.js"
            strategy="afterInteractive"
          />
        </>
      ) : null}
    </>
  );
}