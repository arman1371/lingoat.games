import { Suspense, useEffect } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router';
import { ContentProvider, useContentState } from '@/content/ContentProvider';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatPill } from '@/components/ui/StatPill';
import { StatePanel } from '@/components/ui/StatePanel';
import { t } from '@/i18n';
import { useSettingsStore } from '@/store/settingsStore';
import { dayNumber } from '@/lib/srs';
import { availableLanguages, DEFAULT_LANGUAGE, getLanguage, type LanguageId } from '@/content/languages';
import { levelsOf } from '@/content/levels';
import { setSpeechLanguage } from '@/lib/tts';
import { visibleStreak } from '@/store/progressStore';
import { goToLanguage, LanguageContext, useProgress } from './language';
import { useApplySettings } from './theme';

function Loading() {
  return (
    <div role="status" className="flex flex-col gap-4 py-8">
      <p className="sr-only">{t('common.loading')}</p>
      <Skeleton className="h-40" />
      <Skeleton className="h-24" />
      <Skeleton className="h-24" />
    </div>
  );
}

function Gate() {
  const state = useContentState();
  if (state.status === 'loading') return <Loading />;
  if (state.status === 'error') {
    return (
      <StatePanel kind="error" title="Could not load the lessons">
        {state.message}
      </StatePanel>
    );
  }
  return (
    <Suspense fallback={<Loading />}>
      <Outlet />
    </Suspense>
  );
}

const NAV = [
  { to: '/', label: 'nav.home', icon: 'map', end: true },
  { to: '/library', label: 'nav.library', icon: 'grid', end: false },
  { to: '/review', label: 'nav.review', icon: 'book', end: false },
  { to: '/progress', label: 'nav.progress', icon: 'chart', end: false },
  { to: '/profile', label: 'nav.profile', icon: 'user', end: false },
] as const;

function MainNav({ mistakeCount }: { mistakeCount: number }) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t-2 border-line bg-surface pb-[env(safe-area-inset-bottom)] pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] md:static md:flex md:flex-col md:gap-1 md:border-0 md:bg-transparent md:p-0"
    >
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.end}
          className={({ isActive }) =>
            `relative flex min-h-16 flex-col items-center justify-center gap-1 pb-1.5 pt-2 font-display text-xs font-extrabold md:min-h-12 md:flex-row md:justify-start md:gap-3 md:rounded-2xl md:border-2 md:px-4 md:py-0 md:text-base ${
              isActive
                ? 'text-on-primary-soft md:border-primary-soft-line md:bg-primary-soft'
                : 'text-muted hover:text-ink md:border-transparent md:hover:bg-surface-2'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`flex h-8 w-14 items-center justify-center rounded-full md:h-auto md:w-auto ${
                  isActive ? 'bg-primary-soft md:bg-transparent' : ''
                }`}
              >
                <Icon name={n.icon} size={24} />
              </span>
              {t(n.label)}
              {n.to === '/review' && mistakeCount > 0 ? (
                <span
                  className="absolute end-[calc(50%-1.75rem)] top-1 min-w-5 rounded-full bg-danger px-1.5 text-center text-[11px] leading-5 text-on-primary md:static md:ms-auto"
                  aria-label={`${mistakeCount} items to review`}
                >
                  {mistakeCount}
                </span>
              ) : null}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

/** Legal links stay out of the game screen; every other screen is one tap from them. */
function LegalFooter() {
  const link = 'inline-flex min-h-11 items-center px-3 font-bold underline';
  return (
    <nav
      aria-label={t('legal.footerLabel')}
      className="mt-6 flex flex-col items-center text-sm text-muted"
    >
      <Link to="/haftungsausschluss" className={`${link} py-2 text-center`}>
        {t('legal.footerAiNotice')}
      </Link>
      <div className="flex justify-center">
        <Link to="/impressum" rel="nofollow" className={link}>
          {t('legal.footerImprint')}
        </Link>
        <Link to="/datenschutz" rel="nofollow" className={link}>
          {t('legal.footerPrivacy')}
        </Link>
      </div>
    </nav>
  );
}

function Shell() {
  useApplySettings();
  const { pathname } = useLocation();
  const playing = pathname.startsWith('/play');
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => visibleStreak(s.streak, dayNumber()));
  const mistakeCount = useProgress((s) => Object.keys(s.mistakes).length);

  useEffect(() => {
    window.scrollTo?.(0, 0);
  }, [pathname]);

  return (
    <div
      className={`flex-1 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] md:pl-0 md:pr-0 ${playing ? 'flex flex-col' : 'md:grid md:grid-cols-[16.5rem_minmax(0,1fr)]'}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        {t('common.skipToContent')}
      </a>
      {!playing ? (
        <div className="md:sticky md:top-0 md:flex md:h-dvh md:flex-col md:gap-6 md:border-e-2 md:border-line md:bg-surface md:px-4 md:py-6">
          <Link to="/" className="hidden px-2 md:inline-flex">
            <Logo />
          </Link>
          <MainNav mistakeCount={mistakeCount} />
          <div className="hidden md:mt-auto md:block">
            <LanguageSwitcher variant="sidebar" />
          </div>
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col">
        {playing ? null : (
          <header className="sticky top-0 z-30 border-b-2 border-line bg-bg pt-[env(safe-area-inset-top)] md:static md:border-b-0">
            <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-5 md:justify-end lg:px-6">
              <Link to="/" className="inline-flex md:hidden">
                <Logo />
              </Link>
              <div className="ms-auto flex items-center gap-2 md:ms-0">
                <StatPill
                  icon="flame"
                  tone="streak"
                  value={streak}
                  label={t('home.streak', { n: streak })}
                  data-testid="streak"
                />
                <StatPill
                  icon="zap"
                  tone="xp"
                  value={xp}
                  label={t('home.xp', { n: xp })}
                  data-testid="xp"
                />
              </div>
            </div>
          </header>
        )}
        {/* a game owns the whole screen: no tab bar below it, so no bottom padding either */}
        <main
          id="main"
          tabIndex={-1}
          className={`mx-auto w-full max-w-5xl flex-1 px-4 ${
            playing
              ? 'flex flex-col pt-[max(0.75rem,env(safe-area-inset-top))]'
              : 'pb-28 pt-4 sm:px-5 md:pb-10 lg:px-6'
          }`}
        >
          <Gate />
          {playing ? null : <LegalFooter />}
        </main>
      </div>
    </div>
  );
}

export function AppLayout({ language }: { language: LanguageId }) {
  // speech is a module-level voice setting, so it must follow the language before any game renders
  setSpeechLanguage(getLanguage(language).bcp47);
  const uiLang = useSettingsStore((s) => s.uiLang);
  // a deep link to /en with the English app, or switching the app to English while on /en
  const allowed = availableLanguages(uiLang).includes(language);
  useEffect(() => {
    if (!allowed) goToLanguage(DEFAULT_LANGUAGE);
  }, [allowed]);
  if (!allowed) return null;
  return (
    <LanguageContext.Provider value={language}>
      <ContentProvider levels={levelsOf(language)}>
        {/* t() reads the UI language outside React, so remount the shell to re-render every string */}
        <Shell key={uiLang} />
      </ContentProvider>
    </LanguageContext.Provider>
  );
}
