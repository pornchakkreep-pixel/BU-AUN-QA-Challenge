import {Volume2, VolumeX} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';

export function SoundToggle() {
  const {preferences, toggleMuted, t} = useQuest();
  const isMuted = preferences.muted;

  const accessibleLabel = isMuted ? t.sound.ariaMuted : t.sound.ariaUnmuted;

  return (
    <button
      type="button"
      onClick={toggleMuted}
      aria-pressed={!isMuted}
      aria-label={accessibleLabel}
      title={t.sound.tooltip}
      className={[
        'arena-interactive inline-flex items-center gap-2 min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-2xl border text-xs sm:text-sm font-medium whitespace-nowrap shrink-0',
        isMuted
          ? 'bg-[#0E211B] border-[#FAF7F2]/20 text-[#C4D9D0] hover:text-[#FAF7F2] hover:border-[#FAF7F2]/40'
          : 'bg-[#1F7A5C]/25 border-[#FFD166]/55 text-[#FAF7F2] hover:bg-[#1F7A5C]/35',
      ].join(' ')}
    >
      {isMuted ? (
        <VolumeX className="w-4 h-4 shrink-0 text-[#C4D9D0]" aria-hidden="true" />
      ) : (
        <Volume2 className="w-4 h-4 shrink-0 text-[#FFD166]" aria-hidden="true" />
      )}
      <span className="hidden xl:inline">
        {isMuted ? t.sound.mutedLabel : t.sound.unmutedLabel}
      </span>
      <span className="hidden sm:inline xl:hidden">
        {isMuted ? t.sound.mutedShort : t.sound.unmutedShort}
      </span>
    </button>
  );
}
