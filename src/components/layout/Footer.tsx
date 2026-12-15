import {useQuest} from '../../app/QuestContext';

export function Footer() {
  const {t} = useQuest();

  return (
    <footer className="mt-12 border-t border-[#FAF7F2]/12 pt-8 pb-6 text-xs sm:text-sm text-[#C4D9D0]">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-heading-th text-sm sm:text-base font-semibold text-[#FAF7F2]">
            {t.footer.orgTitle}
          </p>
          <p className="font-display text-xs tracking-wide text-[#C4D9D0]">
            {t.footer.orgSubtitle}
          </p>
          <p className="text-xs text-[#FFD166] pt-1">{t.footer.statusLine}</p>
        </div>

        <div className="max-w-md space-y-1.5 rounded-2xl bg-[#0E211B]/85 border border-[#FAF7F2]/12 p-4">
          <p className="font-semibold text-[#FAF7F2] text-xs sm:text-sm">
            {t.footer.privacyTitle}
          </p>
          <p className="text-xs text-[#C4D9D0] leading-relaxed">{t.footer.privacyBody}</p>
        </div>
      </div>
    </footer>
  );
}
