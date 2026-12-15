import type {HTMLAttributes, ReactNode} from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  children: ReactNode;
}

export function Card({
  elevated = false,
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={`${elevated ? 'arena-card-raised' : 'arena-card'} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
