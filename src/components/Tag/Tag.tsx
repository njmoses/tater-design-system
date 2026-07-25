import { useTokens, typography } from '@/tokens';
import type { Theme } from '@/tokens';

export interface TagProps {
  /** The tag label text */
  label: string;
  /** Colour variant conveying semantic meaning */
  variant?: 'neutral' | 'information' | 'success' | 'warning' | 'error' | 'disabled';
  /** Size of the tag — small uses the bodySm text token and a 20x20px icon */
  size?: 'default' | 'small';
  /** Optional leading icon component from react-coolicons */
  leadingIcon?: React.ComponentType<{ width?: number; height?: number; color?: string }>;
  /** Visual theme */
  theme?: Theme;
}

const ICON_SIZE = { default: 24, small: 20 } as const;
const LABEL_TYPOGRAPHY = { default: typography.body.md, small: typography.body.sm } as const;

type VariantTokens = {
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  iconColor: string;
};

function useVariantTokens(
  variant: NonNullable<TagProps['variant']>,
  t: ReturnType<typeof useTokens>,
): VariantTokens {
  switch (variant) {
    case 'neutral':
      return {
        backgroundColor: t.surface.primary.defaultSubtle,
        borderColor: t.border.primary.default,
        textColor: t.text.primary.default,
        iconColor: t.icon.primary.default,
      };
    case 'information':
      return {
        backgroundColor: t.surface.information.defaultSubtle,
        borderColor: t.border.information.default,
        textColor: t.text.information.default,
        iconColor: t.icon.information.default,
      };
    case 'success':
      return {
        backgroundColor: t.surface.success.defaultSubtle,
        borderColor: t.border.success.default,
        textColor: t.text.success.default,
        iconColor: t.icon.success.default,
      };
    case 'warning':
      return {
        backgroundColor: t.surface.warning.defaultSubtle,
        borderColor: t.border.warning.default,
        textColor: t.text.warning.default,
        iconColor: t.icon.warning.default,
      };
    case 'error':
      return {
        backgroundColor: t.surface.error.defaultSubtle,
        borderColor: t.border.error.default,
        textColor: t.text.error.default,
        iconColor: t.icon.error.default,
      };
    case 'disabled':
      return {
        backgroundColor: t.surface.disabled.default,
        borderColor: t.border.disabled.default,
        textColor: t.text.disabled.default,
        iconColor: t.icon.disabled.default,
      };
  }
}

export function Tag({
  label,
  variant = 'neutral',
  size = 'default',
  leadingIcon: LeadingIcon,
  theme = 'light',
}: TagProps) {
  const t = useTokens(theme);
  const { backgroundColor, borderColor, textColor, iconColor } = useVariantTokens(variant, t);
  const iconSize = ICON_SIZE[size];
  const labelTypography = LABEL_TYPOGRAPHY[size];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${t.layoutSpacing.xsm}px`,
        paddingTop: `${t.layoutSpacing['2xsm']}px`,
        paddingBottom: `${t.layoutSpacing['2xsm']}px`,
        paddingLeft: `${t.layoutSpacing.xsm}px`,
        paddingRight: `${t.layoutSpacing.xsm}px`,
        backgroundColor,
        border: `${t.borderWidth.xs}px solid ${borderColor}`,
        borderRadius: `${t.borderRadius[200]}px`,
        boxSizing: 'border-box',
      }}
    >
      {LeadingIcon && (
        <LeadingIcon width={iconSize} height={iconSize} color={iconColor} />
      )}

      <span
        style={{
          fontFamily: labelTypography.fontFamily,
          fontSize: `${labelTypography.fontSize}px`,
          fontWeight: labelTypography.fontWeight,
          lineHeight: `${labelTypography.lineHeight}px`,
          letterSpacing: labelTypography.letterSpacing,
          color: textColor,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
