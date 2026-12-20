import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO_PROJECTS, type LocaleCode } from '../data/portfolioContent';
import { TRANSLATIONS, type TranslationSchema } from '../i18n/translations';

export type ThemeMode = 'light' | 'dark';
export type RouteName = 'home' | 'work' | 'about' | 'resume' | 'contact' | 'project';

export interface CursorState {
  variant: 'default' | 'pointer' | 'view' | 'hidden';
  label?: string;
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  t: TranslationSchema;
  route: RouteName;
  projectSlug: string | null;
  navigate: (target: RouteName, slug?: string) => void;
  isTransitioning: boolean;
  transitionLabel: string;
  cursor: CursorState;
  setCursor: (next: CursorState) => void;
  resetCursor: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseLocation(): { route: RouteName; slug: string | null } {
  if (typeof window === 'undefined') return { route: 'home', slug: null };
  const raw = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!raw) return { route: 'home', slug: null };
  if (raw === 'work' || raw === 'about' || raw === 'resume' || raw === 'contact') {
    return { route: raw, slug: null };
  }
  if (raw.startsWith('work/')) {
    const slug = raw.slice(5);
    const exists = PORTFOLIO_PROJECTS.some((p) => p.slug === slug);
    if (exists) return { route: 'project', slug };
    return { route: 'work', slug: null };
  }
  return { route: 'home', slug: null };
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('portfolio_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage access issues
  }
  return 'light';
}

function getInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('portfolio_locale') as LocaleCode | null;
    if (saved && ['en', 'nl', 'de', 'es'].includes(saved)) return saved;
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [locale, setLocaleState] = useState<LocaleCode>(getInitialLocale);
  const initialRoute = useMemo(() => parseLocation(), []);
  const [route, setRoute] = useState<RouteName>(initialRoute.route);
  const [projectSlug, setProjectSlug] = useState<string | null>(initialRoute.slug);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState('');
  const [cursor, setCursor] = useState<CursorState>({ variant: 'default' });
  const [menuOpen, setMenuOpen] = useState(false);

  const transitionTimers = useRef<number[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('portfolio_locale', locale);
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocation();
      setRoute(parsed.route);
      setProjectSlug(parsed.slug);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    return () => {
      transitionTimers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => setThemeState(mode), []);
  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setLocale = useCallback((code: LocaleCode) => setLocaleState(code), []);

  const resetCursor = useCallback(() => setCursor({ variant: 'default' }), []);

  const t = TRANSLATIONS[locale];

  const navigate = useCallback(
    (target: RouteName, slug?: string) => {
      const nextSlug = target === 'project' ? slug ?? null : null;
      if (target === route && nextSlug === projectSlug) {
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const label =
        target === 'project' && nextSlug
          ? PORTFOLIO_PROJECTS.find((p) => p.slug === nextSlug)?.title ?? t.routes.work
          : t.routes[target === 'project' ? 'work' : target];

      const nextUrl =
        target === 'home'
          ? '/'
          : target === 'project' && nextSlug
            ? `/work/${nextSlug}`
            : `/${target}`;

      transitionTimers.current.forEach((id) => window.clearTimeout(id));
      transitionTimers.current = [];
      setMenuOpen(false);
      setCursor({ variant: 'default' });

      if (prefersReduced) {
        setRoute(target);
        setProjectSlug(nextSlug);
        try {
          window.history.pushState({}, '', nextUrl);
        } catch {
          // ignore pushState restrictions in sandboxed frames
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setTransitionLabel(label);
      setIsTransitioning(true);

      const swapTimer = window.setTimeout(() => {
        setRoute(target);
        setProjectSlug(nextSlug);
        try {
          window.history.pushState({}, '', nextUrl);
        } catch {
          // ignore pushState restrictions
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 380);

      const endTimer = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 820);

      transitionTimers.current.push(swapTimer, endTimer);
    },
    [route, projectSlug, t.routes]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      locale,
      setLocale,
      t,
      route,
      projectSlug,
      navigate,
      isTransitioning,
      transitionLabel,
      cursor,
      setCursor,
      resetCursor,
      menuOpen,
      setMenuOpen,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      locale,
      setLocale,
      t,
      route,
      projectSlug,
      navigate,
      isTransitioning,
      transitionLabel,
      cursor,
      resetCursor,
      menuOpen,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
