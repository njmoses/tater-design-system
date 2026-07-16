import { useState, useEffect } from 'react';
import { useTokens } from '@/tokens';
import type { Theme } from '@/tokens';
import { TableCell } from '../TableCell';
import type { TableCellContent } from '../TableCell';

export type TableRowState = 'default' | 'hover' | 'selected';

export interface TableRowProps {
  cells: TableCellContent[];
  state?: TableRowState;
  selectable?: boolean;
  onSelect?: (selected: boolean) => void;
  onClick?: () => void;
  theme?: Theme;
}

export function TableRow({
  cells,
  state = 'default',
  selectable = false,
  onSelect,
  onClick,
  theme = 'light',
}: TableRowProps) {
  const t = useTokens(theme);
  const [interactionState, setInteractionState] = useState<TableRowState>(state);

  useEffect(() => {
    setInteractionState(state);
  }, [state]);

  const isSelected = interactionState === 'selected' || state === 'selected';

  const handleMouseEnter = () => {
    if (isSelected) return;
    setInteractionState('hover');
  };

  const handleMouseLeave = () => {
    if (isSelected) return;
    setInteractionState('default');
  };

  const handleClick = () => {
    if (selectable) {
      const nextSelected = !isSelected;
      setInteractionState(nextSelected ? 'selected' : 'default');
      onSelect?.(nextSelected);
    }
    onClick?.();
  };

  const visualState: TableRowState = isSelected
    ? 'selected'
    : interactionState === 'hover'
      ? 'hover'
      : 'default';

  const backgroundColor =
    visualState === 'hover' || visualState === 'selected'
      ? t.surface.primary.defaultSubtle
      : 'transparent';

  return (
    <tr
      aria-selected={selectable ? isSelected : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        backgroundColor,
        borderBottom: `${t.borderWidth.sm}px solid ${t.border.default.default}`,
        boxShadow:
          visualState === 'selected'
            ? `inset ${t.borderWidth.md}px 0 0 0 ${t.border.primary.default}`
            : undefined,
        cursor: selectable || onClick ? 'pointer' : 'default',
        boxSizing: 'border-box',
      }}
    >
      {cells.map((cell, index) => (
        <td
          key={index}
          style={{
            padding: 0,
            verticalAlign: 'middle',
            border: 'none',
          }}
        >
          <TableCell content={cell} theme={theme} />
        </td>
      ))}
    </tr>
  );
}
