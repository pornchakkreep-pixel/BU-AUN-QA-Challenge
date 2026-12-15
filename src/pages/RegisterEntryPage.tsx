import {ArrowLeft, CalendarPlus, Lock, ShieldCheck} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {StatusLabel} from '../components/common/StatusLabel';
import {demoEvent} from '../data/demo/demoEvent';
import {localizeDemoEvent} from '../i18n/translations';

export function RegisterEntryPage() {
  const {event, locale, t} = useQuest();
  const activeEvent = event ?? demoEvent;
  const localizedEvent = localizeDemoEvent(activeEvent, locale);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LinkButton href="/" variant="ghost" className="px-3">
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.registerPage.backHome}</span>
        </LinkButton>
        <StatusLabel tone="pending" label={t.registerPage.badge} />
      </div>

      <Card elevated className="p-5 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C92A37]/20 border border-[#C92A37]/50 text-[#FFB3BA]">
            <CalendarPlus className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 min-w-0">
            <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
              {t.registerPage.overline}
            </p>
            <h1 className="font-heading-th text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
              {t.registerPage.heading}
            </h1>
            <p className="text-sm sm:text-base text-[#C4D9D0]">
              {t.registerPage.sampleEventPrefix}{' '}
              <strong className="text-[#FAF7F2]">{localizedEvent.title}</strong>
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0E211B] border border-[#C92A37]/45 p-4 sm:p-5 space-y-2">
          <p className="flex items-center gap-2 text-sm sm:text-base font-semibold text-[#FAF7F2]">
            <Lock className="w-4 h-4 text-[#FFD166] shrink-0" aria-hidden="true" />
            <span>{t.registerPage.noticeTitle}</span>
          </p>
          <p className="text-xs sm:text-sm text-[#C4D9D0] leading-relaxed">
            {t.registerPage.noticeBody}
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-heading-th text-base sm:text-lg font-semibold text-[#FAF7F2]">
            {t.registerPage.fieldsHeading}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#C4D9D0]">
            {t.registerPage.plannedFields.map((field) => (
              <li
                key={field}
                className="rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 px-4 py-3 flex items-start gap-2.5"
              >
                <ShieldCheck className="w-4 h-4 text-[#6FE3B9] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{field}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <LinkButton href={`/event/${activeEvent.eventId}`} variant="secondary">
            <span>{t.registerPage.detailsBtn}</span>
          </LinkButton>
          <LinkButton href="/" variant="outline">
            <span>{t.registerPage.homeBtn}</span>
          </LinkButton>
        </div>
      </Card>
    </div>
  );
}
