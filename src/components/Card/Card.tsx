import { useState } from 'react';
import { useTokens } from '@/tokens';
import type { Theme } from '@/tokens';

export type CardState = 'default' | 'hover';

export interface CardProps {
  /** Visual state. Hover uses the stronger drop shadow. */
  state?: CardState;
  /** Any content rendered inside the card */
  children?: React.ReactNode;
  /** Visual theme */
  theme?: Theme;
  /** Additional CSS class name */
  className?: string;
}

const SHADOW: Record<CardState, string> = {
  default: '0px 2px 4px 0px rgba(0, 0, 0, 0.08)',
  hover: '0px 2px 6px 0px rgba(0, 0, 0, 0.12)',
};

export function Card({
  state = 'default',
  children,
  theme = 'light',
  className,
}: CardProps) {
  const t = useTokens(theme);
  const [hovered, setHovered] = useState(false);
  const visualState: CardState = state === 'hover' || hovered ? 'hover' : 'default';

  return (
    <div
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: `${t.layoutSpacing.xsm}px`,
        padding: `${t.layoutSpacing.lg}px`,
        backgroundColor: t.base,
        borderRadius: `${t.borderRadius[600]}px`,
        boxShadow: SHADOW[visualState],
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {children}
    </div>
  );
}
