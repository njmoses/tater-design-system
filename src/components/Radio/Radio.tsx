import { useState, useRef, useEffect } from 'react';
import { useTokens } from '@/tokens';
import type { Theme } from '@/tokens';

export type RadioStatus = 'default' | 'hover' | 'focus' | 'disabled';

export interface RadioProps {
  status?: RadioStatus;
  active?: boolean;
  theme?: Theme;
  className?: string;
  onChange?: (active: boolean) => void;
  onClick?: () => void;
}

const RADIO_SIZE = 26;
const DOT_SIZE = 6;

export function getRadioStyles(
  t: ReturnType<typeof useTokens>,
  status: RadioStatus,
  active: boolean
) {
  switch (status) {
    case 'disabled':
      return {
        backgroundColor: active ? t.surface.disabled.selected : t.surface.disabled.default,
        borderColor: t.border.disabled.default,
        dotColor: t.icon.disabled.onColor,
        showFocusRing: false,
        cursor: 'not-allowed' as const,
      };
    case 'hover':
      return {
        backgroundColor: active
          ? t.surface.primary.defaultHover
          : t.surface.primary.defaultSubtleHover,
        borderColor: t.border.primary.defaultHover,
        dotColor: t.icon.primary.onColor,
        showFocusRing: false,
        cursor: 'pointer' as const,
      };
    case 'focus':
      return {
        backgroundColor: active ? t.surface.primary.default : t.base,
        borderColor: active ? t.border.primary.default : t.border.default.default,
        dotColor: t.icon.primary.onColor,
        showFocusRing: true,
        cursor: 'pointer' as const,
      };
    default:
      return {
        backgroundColor: active ? t.surface.primary.default : t.base,
        borderColor: active ? t.border.primary.default : t.border.default.default,
        dotColor: t.icon.primary.onColor,
        showFocusRing: false,
        cursor: 'pointer' as const,
      };
  }
}

export function useRadioInteraction({
  status = 'default',
  active = false,
  onChange,
  onClick,
}: Pick<RadioProps, 'status' | 'active' | 'onChange' | 'onClick'>) {
  const [activeState, setActiveState] = useState(active);
  const [interactionStatus, setInteractionStatus] = useState(status);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveState(active);
  }, [active]);

  useEffect(() => {
    setInteractionStatus(status);
  }, [status]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (status === 'disabled') return;
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveState(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [status]);

  const handleMouseEnter = () => {
    if (status === 'disabled') return;
    setInteractionStatus('hover');
  };

  const handleMouseLeave = () => {
    if (status === 'disabled') return;
    setInteractionStatus(status);
  };

  const handleFocus = () => {
    if (status === 'disabled') return;
    setInteractionStatus('focus');
  };

  const handleBlur = () => {
    if (status === 'disabled') return;
    setInteractionStatus(status);
  };

  const handleClick = () => {
    if (status === 'disabled') return;
    setActiveState(true);
    onChange?.(true);
    onClick?.();
  };

  return {
    containerRef,
    activeState,
    interactionStatus,
    containerProps: {
      tabIndex: status === 'disabled' ? -1 : 0,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onClick: handleClick,
      role: 'radio' as const,
      'aria-checked': activeState,
      'aria-disabled': status === 'disabled' ? true : undefined,
    },
  };
}

export interface RadioVisualProps {
  status: RadioStatus;
  active: boolean;
  theme?: Theme;
  className?: string;
}

export function RadioVisual({
  status,
  active,
  theme = 'light',
  className,
}: RadioVisualProps) {
  const t = useTokens(theme);
  const styles = getRadioStyles(t, status, active);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        flexShrink: 0,
        width: RADIO_SIZE,
        height: RADIO_SIZE,
        backgroundColor: styles.backgroundColor,
        border: `${t.borderWidth.sm}px solid ${styles.borderColor}`,
        borderRadius: `${t.borderRadius[600]}px`,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {styles.showFocusRing && (
        <div
          style={{
            position: 'absolute',
            inset: -(3 + t.borderWidth.sm),
            border: `${t.borderWidth.sm}px solid ${t.border.primary.focus}`,
            borderRadius: `${t.borderRadius[600]}px`,
            pointerEvents: 'none',
          }}
        />
      )}

      {active && (
        <div
          style={{
            width: DOT_SIZE,
            height: DOT_SIZE,
            backgroundColor: styles.dotColor,
            borderRadius: `${t.borderRadius[600]}px`,
            flexShrink: 0,
          }}
        />
      )}
    </div>
  );
}

export function Radio({
  status = 'default',
  active = false,
  theme = 'light',
  className,
  onChange,
  onClick,
}: RadioProps) {
  const { containerRef, activeState, interactionStatus, containerProps } = useRadioInteraction({
    status,
    active,
    onChange,
    onClick,
  });

  const t = useTokens(theme);
  const styles = getRadioStyles(t, interactionStatus, activeState);

  return (
    <div
      ref={containerRef}
      className={className}
      {...containerProps}
      style={{
        display: 'inline-flex',
        cursor: styles.cursor,
        outline: 'none',
      }}
    >
      <RadioVisual
        status={interactionStatus}
        active={activeState}
        theme={theme}
      />
    </div>
  );
}
