import {Check, RotateCcw} from 'lucide-react';
import {useState, type KeyboardEvent} from 'react';
import {useQuest} from '../../app/QuestContext';
import {AvatarArt} from '../../assets/AvatarArt';
import {AVATAR_OPTIONS, getAvatarById} from '../../data/demo/avatars';
import type {AvatarId} from '../../types/quest';
import {Button} from '../common/Button';

export interface AvatarPickerProps {
  compact?: boolean;
}

export function AvatarPicker({compact = false}: AvatarPickerProps) {
  const {preferences, setAvatarId, storageAvailable, t} = useQuest();
  const [feedbackKey, setFeedbackKey] = useState<'saved' | 'reset' | null>(null);

  const selectedAvatar = getAvatarById(preferences.avatarId);
  const selectedAvatarLocale = selectedAvatar ? t.avatars[selectedAvatar.id] : null;

  const handleSelect = (id: AvatarId) => {
    setAvatarId(id);
    setFeedbackKey('saved');
  };

  const handleReset = () => {
    setAvatarId(null);
    setFeedbackKey('reset');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowLeft' &&
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowUp'
    ) {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (index + delta + AVATAR_OPTIONS.length) % AVATAR_OPTIONS.length;
    const nextOption = AVATAR_OPTIONS[nextIndex];
    handleSelect(nextOption.id);
    const nextBtn = document.getElementById(`avatar-option-${nextOption.id}`);
    nextBtn?.focus();
  };

  const liveMessage =
    feedbackKey === 'saved' && selectedAvatarLocale
      ? t.avatarSection.savedFeedback(selectedAvatarLocale.name)
      : feedbackKey === 'reset'
        ? t.avatarSection.resetFeedback
        : storageAvailable
          ? t.avatarSection.storedHint
          : t.avatarSection.unavailableHint;

  return (
    <div className="space-y-4">
      <div
        role="radiogroup"
        aria-label={t.avatarSection.radiogroupLabel}
        className={
          compact
            ? 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3'
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5'
        }
      >
        {AVATAR_OPTIONS.map((option, idx) => {
          const isSelected = preferences.avatarId === option.id;
          const localized = t.avatars[option.id];
          return (
            <button
              key={option.id}
              id={`avatar-option-${option.id}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(option.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={[
                'arena-interactive group relative flex flex-col items-center text-center p-4 rounded-2xl border min-h-[44px]',
                'focus-visible:outline-3 focus-visible:outline-[#FFD166]',
                isSelected
                  ? 'bg-[#152E26] border-[#FFD166] shadow-[0_14px_28px_-14px_rgba(255,209,102,0.45)]'
                  : 'bg-[#0E211B] border-[#FAF7F2]/14 hover:border-[#FFD166]/45 hover:bg-[#152E26]/80',
              ].join(' ')}
            >
              {isSelected ? (
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-[#FFD166] px-2 py-0.5 text-[11px] font-semibold text-[#071310]">
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>{t.avatarSection.selectedBadge}</span>
                </span>
              ) : null}

              <AvatarArt
                avatarId={option.id}
                size={compact ? 'md' : 'lg'}
                className="mt-1 mb-3 transition-transform group-hover:scale-[1.03]"
              />

              <span className="font-heading-th text-sm sm:text-base font-semibold text-[#FAF7F2] leading-snug">
                {localized.name}
              </span>
              <span className="font-display text-xs text-[#C4D9D0] mt-0.5">
                {option.nameEn}
              </span>
              {!compact ? (
                <span className="mt-2 text-xs text-[#C4D9D0]/90 leading-relaxed">
                  {localized.tagline}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#152E26]/85 border border-[#FAF7F2]/14 px-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <AvatarArt
            avatarId={selectedAvatar?.id ?? null}
            size="sm"
            alt={
              selectedAvatarLocale
                ? `${t.nav.avatarLabel}: ${selectedAvatarLocale.name}`
                : t.nav.avatarUnselected
            }
          />
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#FAF7F2] break-words">
              {selectedAvatar && selectedAvatarLocale
                ? t.avatarSection.currentLabel(selectedAvatarLocale.name, selectedAvatar.nameEn)
                : t.avatarSection.unselectedLabel}
            </p>
            <p className="text-xs text-[#C4D9D0]" aria-live="polite">
              {liveMessage}
            </p>
          </div>
        </div>

        {selectedAvatar ? (
          <Button
            variant="outline"
            onClick={handleReset}
            className="shrink-0 text-xs sm:text-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.avatarSection.resetBtn}</span>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
