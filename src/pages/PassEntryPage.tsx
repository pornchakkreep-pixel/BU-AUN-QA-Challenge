import {ArrowLeft, QrCode, Ticket} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {StatusLabel} from '../components/common/StatusLabel';
import {DEFAULT_DEMO_EVENT_ID} from '../data/demo/demoEvent';

export function PassEntryPage() {
  const {event, t} = useQuest();
  const eventId = event?.eventId ?? DEFAULT_DEMO_EVENT_ID;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LinkButton href="/" variant="ghost" className="px-3">
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.passPage.backHome}</span>
        </LinkButton>
        <StatusLabel tone="pending" label={t.passPage.badge} />
      </div>

      <Card elevated className="p-6 sm:p-10 text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#0E211B] border border-[#FFD166]/30 text-[#FFD166]">
          <Ticket className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-2 max-w-xl mx-auto">
          <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#C4D9D0]">
            {t.passPage.overline}
          </p>
          <h1 className="font-heading-th text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
            {t.passPage.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#C4D9D0] leading-relaxed">
            {t.passPage.description}
          </p>
        </div>

        <div className="mx-auto max-w-md rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/15 p-4 text-left text-xs sm:text-sm text-[#C4D9D0] flex items-start gap-3">
          <QrCode className="w-5 h-5 text-[#6FE3B9] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.passPage.qrNotice}</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <LinkButton href="/register" variant="primary" className="w-full sm:w-auto">
            <span>{t.passPage.registerBtn}</span>
          </LinkButton>
          <LinkButton href={`/event/${eventId}`} variant="secondary" className="w-full sm:w-auto">
            <span>{t.passPage.detailsBtn}</span>
          </LinkButton>
        </div>
      </Card>
    </div>
  );
}
