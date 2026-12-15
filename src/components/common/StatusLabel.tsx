import {AlertTriangle, Info, Lock, Sparkles} from 'lucide-react';

export type StatusTone = 'demo' | 'pending' | 'info' | 'warning';

export interface StatusLabelProps {
  tone?: StatusTone;
  label: string;
  className?: string;
}

const TONE_STYLE: Record<StatusTone, string> = {
  demo: 'text-[#FFD166] border-[#FFD166]/35 bg-[#FFD166]/10',
  pending: 'text-[#C4D9D0] border-[#FAF7F2]/20 bg-[#152E26]',
  info: 'text-[#C4D9D0] border-[#1F7A5C]/50 bg-[#1F7A5C]/18',
  warning: 'text-[#FFB3BA] border-[#C92A37]/50 bg-[#C92A37]/18',
};

export function StatusLabel({
  tone = 'demo',
  label,
  className = '',
}: StatusLabelProps) {
  const Icon =
    tone === 'warning'
      ? AlertTriangle
      : tone === 'pending'
        ? Lock
        : tone === 'info'
          ? Info
          : Sparkles;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs font-medium leading-snug ${TONE_STYLE[tone]} ${className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
