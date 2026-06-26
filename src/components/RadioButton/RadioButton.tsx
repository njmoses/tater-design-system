import { useTokens, typography } from '@/tokens';
import { RadioVisual, useRadioInteraction, getRadioStyles } from '@/components/Radio';
import type { RadioProps, RadioStatus } from '@/components/Radio';

export type RadioButtonStatus = RadioStatus;

export interface RadioButtonProps extends RadioProps {
  label: string;
}

export function RadioButton({
  status = 'default',
  active = false,
  label,
  theme = 'light',
  onChange,
  onClick,
}: RadioButtonProps) {
  const t = useTokens(theme);
  const typo = typography.body.md;

  const { containerRef, activeState, interactionStatus, containerProps } = useRadioInteraction({
    status,
    active,
    onChange,
    onClick,
  });

  const styles = getRadioStyles(t, interactionStatus, activeState);

  return (
    <div
      ref={containerRef}
      {...containerProps}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${t.borderRadius[300]}px`,
        cursor: styles.cursor,
        outline: 'none',
      }}
    >
      <RadioVisual
        status={interactionStatus}
        active={activeState}
        theme={theme}
      />

      <span
        style={{
          fontFamily: typo.fontFamily,
          fontSize: `${typo.fontSize}px`,
          fontWeight: typo.fontWeight,
          lineHeight: `${typo.lineHeight}px`,
          letterSpacing: typo.letterSpacing,
          color: status === 'disabled' ? t.text.disabled.default : t.text.default.body,
        }}
      >
        {label}
      </span>
    </div>
  );
}
