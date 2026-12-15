import {AlertCircle, Inbox, RefreshCw} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {Button} from './Button';
import {Card} from './Card';

export function LoadingBlock({label}: {label?: string}) {
  const {t} = useQuest();
  return (
    <Card className="p-6 sm:p-8" role="status" aria-live="polite">
      <div className="flex flex-col gap-4">
        <div className="h-5 w-48 rounded-lg bg-[#152E26] animate-pulse" />
        <div className="h-4 w-full max-w-md rounded-lg bg-[#152E26] animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="h-20 rounded-2xl bg-[#152E26] animate-pulse" />
          <div className="h-20 rounded-2xl bg-[#152E26] animate-pulse" />
          <div className="h-20 rounded-2xl bg-[#152E26] animate-pulse" />
        </div>
        <p className="text-sm text-[#C4D9D0]">{label ?? t.states.loadingDefault}</p>
      </div>
    </Card>
  );
}

export function EmptyBlock({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <Card className="p-6 sm:p-8 text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#152E26] text-[#C4D9D0] border border-[#FAF7F2]/15">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#FAF7F2]">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-[#C4D9D0]">{description}</p>
      {actionLabel && onAction ? (
        <div className="mt-5 flex justify-center">
          <Button variant="secondary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </Card>
  );
}

export function ErrorBlock({
  title,
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  const {t} = useQuest();
  return (
    <Card className="p-6 sm:p-8 border-[#C92A37]/50" role="alert">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C92A37]/20 text-[#FFB3BA]">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[#FAF7F2]">
              {title ?? t.states.errorTitle}
            </h3>
            <p className="mt-1 text-sm text-[#C4D9D0]">{message}</p>
          </div>
        </div>
        {onRetry ? (
          <Button variant="primary" onClick={onRetry} className="shrink-0">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>{t.states.retryBtn}</span>
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
