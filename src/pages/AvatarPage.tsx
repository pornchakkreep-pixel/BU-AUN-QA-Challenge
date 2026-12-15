import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {AvatarArt} from '../assets/AvatarArt';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {StatusLabel} from '../components/common/StatusLabel';
import {AvatarPicker} from '../components/profile/AvatarPicker';
import {getAvatarById} from '../data/demo/avatars';

export function AvatarPage() {
  const {preferences, t} = useQuest();
  const selected = getAvatarById(preferences.avatarId);
  const selectedLocale = selected ? t.avatars[selected.id] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LinkButton href="/" variant="ghost" className="px-3">
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.avatarPage.backHome}</span>
        </LinkButton>
        <StatusLabel tone="info" label={t.avatarPage.badge} />
      </div>

      <Card elevated className="p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#FAF7F2]/12 pb-6">
          <div className="space-y-1.5">
            <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
              {t.avatarPage.overline}
            </p>
            <h1 className="font-heading-th text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
              {t.avatarPage.heading}
            </h1>
            <p className="text-sm text-[#C4D9D0] max-w-2xl">{t.avatarPage.description}</p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/15 px-4 py-3 shrink-0">
            <AvatarArt avatarId={selected?.id ?? null} size="md" />
            <div>
              <p className="text-xs text-[#C4D9D0]">{t.avatarPage.previewLabel}</p>
              <p className="text-sm font-semibold text-[#FAF7F2]">
                {selectedLocale ? selectedLocale.name : t.avatarPage.unselected}
              </p>
            </div>
          </div>
        </div>

        <AvatarPicker />

        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
          <LinkButton href="/play" variant="primary" className="w-full sm:w-auto">
            <span>{t.avatarPage.nextPlayCta}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </LinkButton>
        </div>
      </Card>
    </div>
  );
}
