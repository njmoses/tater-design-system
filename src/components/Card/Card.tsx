import { useLayoutEffect, useRef, useState } from 'react';
import { useTokens } from '@/tokens';
import type { Theme } from '@/tokens';

export type CardState = 'default' | 'hover';

export interface CardProps {
  /** Visual state. Hover uses the stronger drop shadow and expands by the 200 scale (8px). */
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
  const hoverExpand = t.layoutSpacing.xsm; // scale 200 → 8px
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [baseSize, setBaseSize] = useState<{ width: number; height: number } | null>(null);
  const visualState: CardState = state === 'hover' || hovered ? 'hover' : 'default';
  const expanded = visualState === 'hover' && baseSize !== null;

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const measure = () => {
      const grow = el.dataset.expanded === 'true' ? hoverExpand : 0;
      const width = el.offsetWidth - grow;
      const height = el.offsetHeight - grow;
      setBaseSize((prev) =>
        prev && prev.width === width && prev.height === height
          ? prev
          : { width, height },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [children, theme, hoverExpand]);

  return (
    <div
      ref={cardRef}
      className={className}
      data-expanded={expanded ? 'true' : 'false'}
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
        width: expanded ? `${baseSize.width + hoverExpand}px` : undefined,
        height: expanded ? `${baseSize.height + hoverExpand}px` : undefined,
      }}
    >
      {children}
    </div>
  );
}
