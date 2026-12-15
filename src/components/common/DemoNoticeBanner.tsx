import {AlertTriangle} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';

export function DemoNoticeBanner() {
  const {t} = useQuest();

  return (
    <div
      role="note"
      aria-label={t.demoBadge}
      className="mb-6 rounded-2xl border border-[#FFD166]/45 bg-[#0E211B]/95 px-4 py-3 text-xs sm:text-sm text-[#FAF7F2] flex items-start sm:items-center gap-2.5 shadow-sm"
    >
      <AlertTriangle className="w-4 h-4 text-[#FFD166] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
      <p className="leading-relaxed font-medium">
        <span className="font-display font-bold text-[#FFD166] mr-2">DEMO:</span>
        <span>{t.demoNoticeBanner}</span>
      </p>
    </div>
  );
}
