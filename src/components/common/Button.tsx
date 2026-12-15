import type {AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode} from 'react';
import {toHashHref} from '../../state/router';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface SharedButtonProps {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

export type ButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type LinkButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string;
  };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#C92A37] hover:bg-[#DF3644] text-[#FAF7F2] font-semibold shadow-[0_14px_28px_-10px_rgba(201,42,55,0.52)] border border-[#FFD166]/45',
  secondary:
    'bg-[#152E26] hover:bg-[#1D3E34] text-[#FAF7F2] font-semibold border border-[#FAF7F2]/20 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.65)]',
  outline:
    'bg-transparent hover:bg-[#152E26]/85 text-[#FAF7F2] font-medium border border-[#FAF7F2]/25',
  ghost:
    'bg-transparent hover:bg-[#152E26]/65 text-[#C4D9D0] hover:text-[#FAF7F2] font-medium border border-transparent',
};

function buildClasses(
  variant: ButtonVariant,
  fullWidth: boolean,
  className = ''
): string {
  return [
    'arena-interactive inline-flex items-center justify-center gap-2',
    'min-h-[44px] px-5 py-2.5 rounded-2xl text-sm sm:text-base leading-tight',
    'active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buildClasses(variant, fullWidth, className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  href,
  variant = 'primary',
  fullWidth = false,
  className = '',
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <a
      href={toHashHref(href)}
      className={buildClasses(variant, fullWidth, className)}
      {...rest}
    >
      {children}
    </a>
  );
}
