import React from 'react';
import { Globe, Moon, Sun } from 'lucide-react';
import { SUPPORTED_LOCALES } from '../i18n/translations';
import { useApp } from '../context/AppContext';

interface PreferencesStripProps {
  tone?: 'hero' | 'surface' | 'footer';
}

export function PreferencesStrip({ tone = 'surface' }: PreferencesStripProps) {
  const { theme, toggleTheme, locale, setLocale, t, setCursor, resetCursor } = useApp();

  const isHero = tone === 'hero';
  const isFooter = tone === 'footer';

  const containerClasses = isHero
    ? 'bg-[#1C1D20]/85 text-white border border-white/15 backdrop-blur-md'
    : isFooter
      ? 'bg-white/5 text-neutral-200 border border-white/15'
      : 'bg-neutral-100 dark:bg-[#1A1C20] text-[#1C1D20] dark:text-[#F4F5F6] border border-neutral-200 dark:border-neutral-800';

  const activeLocaleClasses = isHero || isFooter
    ? 'bg-white text-[#141517]'
    : 'bg-[#1C1D20] text-white dark:bg-white dark:text-[#141517]';

  const inactiveLocaleClasses = isHero || isFooter
    ? 'text-neutral-300 hover:text-white'
    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#1C1D20] dark:hover:text-white';

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-full px-2 py-1.5 text-xs font-medium ${containerClasses}`}
    >
      <button
        type="button"
        onClick={toggleTheme}
        onMouseEnter={() => setCursor({ variant: 'pointer' })}
        onMouseLeave={resetCursor}
        aria-label={theme === 'dark' ? t.theme.switchToLight : t.theme.switchToDark}
        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-white/10 dark:hover:bg-white/10"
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

      <span
        aria-hidden="true"
        className={`h-4 w-px ${isHero || isFooter ? 'bg-white/20' : 'bg-neutral-300 dark:bg-neutral-700'}`}
      />

      <div
        role="group"
        aria-label={t.localeLabel}
        className="inline-flex items-center gap-0.5 pr-1"
      >
        <Globe className="mx-1.5 h-3.5 w-3.5 opacity-70" aria-hidden="true" />
        {SUPPORTED_LOCALES.map((loc) => (
          <button
            key={loc.code}
            type="button"
            onClick={() => setLocale(loc.code)}
            onMouseEnter={() => setCursor({ variant: 'pointer' })}
            onMouseLeave={resetCursor}
            aria-pressed={locale === loc.code}
            title={loc.nativeName}
            className={`min-h-[34px] min-w-[34px] rounded-full px-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              locale === loc.code ? activeLocaleClasses : inactiveLocaleClasses
            }`}
          >
            {loc.label}
          </button>
        ))}
      </div>
    </div>
  );
}
