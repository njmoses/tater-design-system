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

const HOVER_TRANSITION_MS = 200;

export function Card({
  state = 'default',
  children,
  theme = 'light',
  className,
}: CardProps) {
  const t = useTokens(theme);
  const hoverExpand = t.layoutSpacing.xsm; // scale 200 → 8px
  const hoverShift = t.layoutSpacing['2xsm']; // half of scale 200 → 4px
  const cardRef = useRef<HTMLDivElement>(null);
  const wasExpanded = useRef(false);
  const [hovered, setHovered] = useState(false);
  const [baseSize, setBaseSize] = useState<{ width: number; height: number } | null>(null);
  const visualState: CardState = state === 'hover' || hovered ? 'hover' : 'default';
  const expanded = visualState === 'hover' && baseSize !== null;

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el || expanded) {
      wasExpanded.current = expanded;
      return;
    }

    const measure = () => {
      const previousWidth = el.style.width;
      const previousHeight = el.style.height;
      el.style.width = '';
      el.style.height = '';
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      el.style.width = previousWidth;
      el.style.height = previousHeight;
      setBaseSize((prev) =>
        prev && prev.width === width && prev.height === height
          ? prev
          : { width, height },
      );
    };

    const startObserving = () => {
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      if (el.parentElement) observer.observe(el.parentElement);
      return observer;
    };

    if (wasExpanded.current) {
      wasExpanded.current = false;
      let observer: ResizeObserver | undefined;
      const timeout = window.setTimeout(() => {
        observer = startObserving();
      }, HOVER_TRANSITION_MS + 50);
      return () => {
        window.clearTimeout(timeout);
        observer?.disconnect();
      };
    }

    const observer = startObserving();
    return () => observer.disconnect();
  }, [children, theme, expanded]);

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
        width: baseSize
          ? `${baseSize.width + (expanded ? hoverExpand : 0)}px`
          : undefined,
        height: baseSize
          ? `${baseSize.height + (expanded ? hoverExpand : 0)}px`
          : undefined,
        margin: expanded ? `-${hoverShift}px` : 0,
        transition: `width ${HOVER_TRANSITION_MS}ms ease, height ${HOVER_TRANSITION_MS}ms ease, margin ${HOVER_TRANSITION_MS}ms ease, box-shadow ${HOVER_TRANSITION_MS}ms ease`,
      }}
    >
      {children}
    </div>
  );
}
