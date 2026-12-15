import {ShieldAlert} from 'lucide-react';
import {useQuest} from './QuestContext';
import {Card} from '../components/common/Card';
import {DemoNoticeBanner} from '../components/common/DemoNoticeBanner';
import {BottomNav} from '../components/layout/BottomNav';
import {Footer} from '../components/layout/Footer';
import {Header} from '../components/layout/Header';
import {Sidebar} from '../components/layout/Sidebar';
import {AvatarPage} from '../pages/AvatarPage';
import {EventPage} from '../pages/EventPage';
import {HomePage} from '../pages/HomePage';
import {NotFoundPage} from '../pages/NotFoundPage';
import {PassEntryPage} from '../pages/PassEntryPage';
import {PlayEntryPage} from '../pages/PlayEntryPage';
import {RankingPage} from '../pages/RankingPage';
import {RegisterEntryPage} from '../pages/RegisterEntryPage';
import {SessionRecoveryPage} from '../pages/SessionRecoveryPage';

export function AppShell() {
  const {route, t, runtimeConfig} = useQuest();

  if (runtimeConfig.status !== 'ready') {
    return (
      <div className="min-h-dvh bg-[#071310] text-[#FAF7F2] flex items-center justify-center p-4 sm:p-8">
        <Card elevated className="max-w-xl w-full p-6 sm:p-8 space-y-5 border-[#C92A37]/60">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C92A37]/25 border border-[#C92A37]/60 text-[#FFB3BA]">
              <ShieldAlert className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
                {t.failClosed.overline}
              </p>
              <h1 className="font-heading-th text-xl sm:text-2xl font-bold text-[#FAF7F2]">
                {t.failClosed.heading}
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#C4D9D0] leading-relaxed">{t.failClosed.description}</p>

          {runtimeConfig.missingEnvKeys.length > 0 && (
            <div className="rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/15 p-4 space-y-2 text-xs text-[#FAF7F2]">
              <p className="font-semibold text-[#FFD166]">{t.failClosed.missingKeysLabel}</p>
              <ul className="space-y-1 font-mono text-[#FFB3BA]">
                {runtimeConfig.missingEnvKeys.map((key) => (
                  <li key={key}>• {key}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="rounded-2xl bg-[#152E26] border border-[#FFD166]/35 px-4 py-3 text-xs sm:text-sm text-[#FAF7F2]">
            {t.failClosed.actionHint}
          </p>
        </Card>
      </div>
    );
  }

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'event':
        return <EventPage eventId={route.eventId} />;
      case 'avatar':
        return <AvatarPage />;
      case 'play':
        return <PlayEntryPage />;
      case 'ranking':
        return <RankingPage />;
      case 'register':
        return <RegisterEntryPage />;
      case 'pass':
        return <PassEntryPage />;
      case 'quiz-recovery':
        return <SessionRecoveryPage kind={route.kind} sessionId={route.sessionId} />;
      case 'not-found':
        return <NotFoundPage path={route.path} />;
    }
  };

  return (
    <div className="min-h-dvh bg-[#071310] text-[#FAF7F2] flex">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#FFD166] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#071310]"
      >
        {t.skipToContent}
      </a>

      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 arena-main-bottom-pad outline-none"
        >
          <DemoNoticeBanner />
          {renderPage()}
          <Footer />
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
