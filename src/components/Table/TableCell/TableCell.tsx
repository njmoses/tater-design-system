import { Checkbox } from '@/components/Checkbox';
import { Toggle } from '@/components/Toggle';
import { Link } from '@/components/Link';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { useTokens, typography } from '@/tokens';
import type { Theme } from '@/tokens';

export type IconComponent = React.ComponentType<{
  width?: number;
  height?: number;
  color?: string;
}>;

export type TableCellContent =
  | { type: 'text'; value: string }
  | { type: 'icon'; icon: IconComponent }
  | {
      type: 'checkbox';
      checked: boolean;
      disabled?: boolean;
      onChange?: (checked: boolean) => void;
    }
  | {
      type: 'toggle';
      active: boolean;
      disabled?: boolean;
      onChange?: (active: boolean) => void;
    }
  | { type: 'link'; label: string; href?: string; onClick?: () => void }
  | {
      type: 'button';
      label: string;
      variant?: 'primary' | 'secondary' | 'tertiary';
      onClick?: () => void;
    }
  | {
      type: 'badge';
      label: string;
      status: 'default' | 'information' | 'error' | 'warning' | 'success';
    };

export interface TableCellProps {
  content: TableCellContent;
  theme?: Theme;
}

const ICON_SIZE = 16;

function CellContent({ content, theme }: { content: TableCellContent; theme: Theme }) {
  const t = useTokens(theme);

  switch (content.type) {
    case 'text': {
      const typo = typography.body.md;
      return (
        <span
          style={{
            fontFamily: typo.fontFamily,
            fontSize: `${typo.fontSize}px`,
            fontWeight: typo.fontWeight,
            lineHeight: `${typo.lineHeight}px`,
            letterSpacing: typo.letterSpacing,
            color: t.text.default.body,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {content.value}
        </span>
      );
    }
    case 'icon': {
      const Icon = content.icon;
      return (
        <Icon
          width={ICON_SIZE}
          height={ICON_SIZE}
          color={t.icon.default.regular}
        />
      );
    }
    case 'checkbox':
      return (
        <Checkbox
          label=""
          status={content.checked ? 'selected' : 'default'}
          state={content.disabled ? 'disabled' : 'default'}
          theme={theme}
          onChange={content.onChange}
        />
      );
    case 'toggle':
      return (
        <Toggle
          label=""
          active={content.active}
          status={content.disabled ? 'disabled' : 'default'}
          theme={theme}
          onChange={content.onChange}
        />
      );
    case 'link':
      return (
        <Link
          label={content.label}
          href={content.href}
          onClick={content.onClick}
          showLeadingIcon={false}
          showTrailingIcon={false}
          type="inline"
          theme={theme}
        />
      );
    case 'button':
      return (
        <Button
          label={content.label}
          type={content.variant ?? 'primary'}
          onClick={content.onClick}
          theme={theme}
        />
      );
    case 'badge':
      return (
        <Badge
          label={content.label}
          status={content.status}
          theme={theme}
        />
      );
  }
}

export function TableCell({ content, theme = 'light' }: TableCellProps) {
  const t = useTokens(theme);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: `${t.layoutSpacing.sm}px`,
        paddingBottom: `${t.layoutSpacing.sm}px`,
        paddingLeft: `${t.layoutSpacing.md}px`,
        paddingRight: `${t.layoutSpacing.md}px`,
        boxSizing: 'border-box',
        minWidth: 0,
        width: '100%',
      }}
    >
      <CellContent content={content} theme={theme} />
    </div>
  );
}
