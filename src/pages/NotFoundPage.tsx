import {Compass, Home} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';

export function NotFoundPage({path}: {path: string}) {
  const {t} = useQuest();

  return (
    <Card elevated className="p-6 sm:p-10 text-center space-y-5 my-4">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#0E211B] border border-[#FAF7F2]/20 text-[#FFD166]">
        <Compass className="w-8 h-8" aria-hidden="true" />
      </div>

      <div className="space-y-2 max-w-md mx-auto">
        <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
          {t.notFoundPage.overline}
        </p>
        <h1 className="font-heading-th text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
          {t.notFoundPage.heading}
        </h1>
        <p className="text-sm text-[#C4D9D0] break-all">
          {t.notFoundPage.description(path)}
        </p>
      </div>

      <div className="flex justify-center pt-1">
        <LinkButton href="/" variant="primary">
          <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.notFoundPage.homeBtn}</span>
        </LinkButton>
      </div>
    </Card>
  );
}
