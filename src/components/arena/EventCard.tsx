import {Calendar, MapPin, Monitor, Users} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {EventBannerArt} from '../../assets/EventBannerArt';
import {localizeDemoEvent, TRANSLATIONS} from '../../i18n/translations';
import type {EventDTO, Locale} from '../../types/quest';
import {LinkButton} from '../common/Button';
import {Card} from '../common/Card';
import {StatusLabel} from '../common/StatusLabel';

export function formatAttendanceModes(
  modes: EventDTO['attendanceModes'],
  locale: Locale
): string {
  const copy = TRANSLATIONS[locale].eventCard;
  if (!modes || modes.length === 0) {
    return copy.pendingText;
  }
  const labels = modes.map((m) => (m === 'onsite' ? 'Onsite' : 'Online'));
  return copy.plannedModes(labels.join(' / '));
}

export function EventCard({event}: {event: EventDTO}) {
  const {locale, t} = useQuest();
  const localizedEvent = localizeDemoEvent(event, locale);
  const pendingText = t.eventCard.pendingText;

  const dateDisplay =
    event.startAt && event.endAt ? `${event.startAt} – ${event.endAt}` : pendingText;
  const venueDisplay = event.venue ?? pendingText;
  const speakerDisplay = event.speakerPublic ?? pendingText;
  const modesDisplay = formatAttendanceModes(event.attendanceModes, locale);

  return (
    <Card className="p-5 sm:p-7 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col">
          <EventBannerArt className="w-full h-full min-h-[190px]" />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xs font-semibold tracking-[0.14em] text-[#C4D9D0]">
                {t.eventCard.overline}
              </span>
              <StatusLabel tone="demo" label={t.eventCard.badge} />
            </div>

            <h2 className="font-heading-th text-xl sm:text-2xl font-bold text-[#FAF7F2] leading-snug">
              {localizedEvent.title}
            </h2>
            <p className="text-sm sm:text-base text-[#C4D9D0] leading-relaxed">
              {localizedEvent.description}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-[#152E26]/75 border border-[#FAF7F2]/12 p-3 flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#FFD166] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs text-[#C4D9D0]">{t.eventCard.speakerLabel}</dt>
                  <dd className="text-sm font-medium text-[#FAF7F2] break-words">
                    {speakerDisplay}
                  </dd>
                </div>
              </div>

              <div className="rounded-2xl bg-[#152E26]/75 border border-[#FAF7F2]/12 p-3 flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#FFB3BA] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs text-[#C4D9D0]">{t.eventCard.dateLabel}</dt>
                  <dd className="text-sm font-medium text-[#FAF7F2] break-words">
                    {dateDisplay}
                  </dd>
                </div>
              </div>

              <div className="rounded-2xl bg-[#152E26]/75 border border-[#FAF7F2]/12 p-3 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6FE3B9] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs text-[#C4D9D0]">{t.eventCard.venueLabel}</dt>
                  <dd className="text-sm font-medium text-[#FAF7F2] break-words">
                    {venueDisplay}
                  </dd>
                </div>
              </div>

              <div className="rounded-2xl bg-[#152E26]/75 border border-[#FAF7F2]/12 p-3 flex items-start gap-2.5">
                <Monitor className="w-4 h-4 text-[#D7E3FC] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs text-[#C4D9D0]">{t.eventCard.modeLabel}</dt>
                  <dd className="text-sm font-medium text-[#FAF7F2] break-words">
                    {modesDisplay}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <LinkButton
              href={`/event/${event.eventId}`}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              <span>{t.eventCard.detailsBtn}</span>
            </LinkButton>
            <LinkButton
              href="/register"
              variant="primary"
              className="w-full sm:w-auto"
            >
              <span>{t.eventCard.registerBtn}</span>
            </LinkButton>
          </div>
        </div>
      </div>
    </Card>
  );
}
