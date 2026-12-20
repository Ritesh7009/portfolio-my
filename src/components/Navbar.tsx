import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioContent';
import { SUPPORTED_LOCALES } from '../i18n/translations';
import { useApp, type RouteName } from '../context/AppContext';
import { Magnetic } from './Magnetic';

export function Navbar() {
  const {
    route,
    navigate,
    t,
    theme,
    toggleTheme,
    locale,
    setLocale,
    menuOpen,
    setMenuOpen,
    setCursor,
    resetCursor,
  } = useApp();

  const { scrollY } = useScroll();
  const [showFloatingTrigger, setShowFloatingTrigger] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowFloatingTrigger(latest > 160);
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  const isHeroDarkOverlay = route === 'home';

  const navItems: { key: RouteName; label: string }[] = [
    { key: 'work', label: t.nav.work },
    { key: 'about', label: t.nav.about },
    { key: 'resume', label: t.nav.resume },
    { key: 'contact', label: t.nav.contact },
  ];

  const headerTextColor = isHeroDarkOverlay
    ? 'text-white'
    : 'text-[#1C1D20] dark:text-[#F4F5F6]';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-[#455CE9] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.skipToContent}
      </a>

      {/* Strict 3-Zone Top Bar Contract */}
      <header
        className={`${
          isHeroDarkOverlay ? 'absolute left-0 top-0 z-30 w-full' : 'relative z-30 w-full border-b border-neutral-200 dark:border-neutral-800/80'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-6 sm:px-10 ${headerTextColor}`}
        >
          {/* Zone 1: Single text wordmark */}
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => navigate('home')}
              onMouseEnter={() => setCursor({ variant: 'pointer' })}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-1.5 font-display text-base font-medium tracking-tight whitespace-nowrap shrink-0 cursor-pointer py-2"
            >
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-[360deg]"
              >
                ©
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                {PORTFOLIO_PROFILE.brandMark}
              </span>
            </button>
          </Magnetic>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label={t.nav.navigationLabel}
            className="hidden md:flex items-center gap-8 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active =
                route === item.key || (route === 'project' && item.key === 'work');
              return (
                <Magnetic key={item.key} strength={0.22}>
                  <button
                    type="button"
                    onClick={() => navigate(item.key)}
                    onMouseEnter={() => setCursor({ variant: 'pointer' })}
                    onMouseLeave={resetCursor}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0.5 left-0 h-[1.5px] w-full origin-left bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                </Magnetic>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <div className="hidden md:block">
              <Magnetic strength={0.24}>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  onMouseEnter={() => setCursor({ variant: 'pointer' })}
                  onMouseLeave={resetCursor}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                    isHeroDarkOverlay
                      ? 'bg-[#1C1D20] text-white hover:bg-[#455CE9]'
                      : 'bg-[#1C1D20] text-white hover:bg-[#455CE9] dark:bg-white dark:text-[#141517] dark:hover:bg-[#455CE9] dark:hover:text-white'
                  }`}
                >
                  {t.nav.cta}
                </button>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
              className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full px-4 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer border border-current/25"
            >
              {t.nav.menu}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Circular Menu Trigger (Dennis Snellenberg signature on scroll) */}
      <AnimatePresence>
        {(showFloatingTrigger || menuOpen) && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-5 top-5 z-[70] no-print"
          >
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? t.nav.close : t.nav.menu}
                aria-expanded={menuOpen}
                onMouseEnter={() => setCursor({ variant: 'pointer' })}
                onMouseLeave={resetCursor}
                className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full shadow-lg cursor-pointer transition-colors duration-300 ${
                  menuOpen
                    ? 'bg-[#455CE9] text-white'
                    : 'bg-[#1C1D20] text-white hover:bg-[#455CE9] dark:bg-[#23252A] dark:border dark:border-neutral-700'
                }`}
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <span className="flex flex-col gap-1.5" aria-hidden="true">
                    <span className="block h-[1.5px] w-6 bg-current" />
                    <span className="block h-[1.5px] w-6 bg-current" />
                  </span>
                )}
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Curved SVG Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.aside
              key="drawer-panel"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.navigationLabel}
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              className="fixed right-0 top-0 z-[65] flex h-full w-full max-w-[460px] flex-col justify-between bg-[#1C1D20] px-8 pb-10 pt-24 text-white sm:px-14"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 100 1000"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -left-[79px] top-0 hidden h-full w-[80px] fill-[#1C1D20] sm:block"
              >
                <path d="M100,0 L100,1000 L80,1000 Q-20,500 80,0 Z" />
              </svg>

              <div>
                <p className="border-b border-white/15 pb-4 text-xs font-medium text-neutral-400">
                  {t.nav.navigationLabel}
                </p>
                <nav className="mt-6 flex flex-col gap-2">
                  {[
                    { key: 'home' as RouteName, label: t.routes.home },
                    ...navItems,
                  ].map((item, idx) => {
                    const active =
                      route === item.key || (route === 'project' && item.key === 'work');
                    return (
                      <motion.button
                        key={item.key}
                        type="button"
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{
                          delay: 0.06 * idx,
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        onClick={() => navigate(item.key)}
                        className={`group flex items-center justify-between py-2 text-left font-display text-4xl font-medium tracking-tight cursor-pointer transition-colors sm:text-5xl ${
                          active ? 'text-[#7A8DFF]' : 'text-white hover:text-neutral-300'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="text-xs font-sans font-normal text-neutral-400">
                            0{idx + 1}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              {/* Appearance & Language Controls inside Drawer */}
              <div className="space-y-6 border-t border-white/15 pt-6">
                <div>
                  <p className="mb-3 text-xs text-neutral-400">{t.nav.preferencesLabel}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-label={theme === 'dark' ? t.theme.switchToLight : t.theme.switchToDark}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:border-white cursor-pointer transition-colors"
                    >
                      {theme === 'dark' ? (
                        <>
                          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.theme.light}</span>
                        </>
                      ) : (
                        <>
                          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.theme.dark}</span>
                        </>
                      )}
                    </button>

                    <div
                      role="group"
                      aria-label={t.localeLabel}
                      className="inline-flex items-center rounded-full border border-white/20 p-1"
                    >
                      {SUPPORTED_LOCALES.map((loc) => (
                        <button
                          key={loc.code}
                          type="button"
                          onClick={() => setLocale(loc.code)}
                          aria-pressed={locale === loc.code}
                          className={`min-h-[36px] min-w-[36px] rounded-full px-2.5 text-xs font-medium cursor-pointer transition-colors ${
                            locale === loc.code
                              ? 'bg-white text-[#141517]'
                              : 'text-neutral-300 hover:text-white'
                          }`}
                        >
                          {loc.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs text-neutral-400">{t.nav.socialsLabel}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-200">
                    {PORTFOLIO_PROFILE.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white underline-offset-4 hover:underline"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
