import { useState } from 'react';
import { useTokens, typography } from '@/tokens';
import type { Theme } from '@/tokens';
import { TableHeader } from './TableHeader';
import type { TableColumn } from './TableHeader';
import { TableRow } from './TableRow';
import type { TableCellContent } from './TableCell';

export interface TableRowData {
  id: string;
  cells: TableCellContent[];
  disabled?: boolean;
}

export interface TableProps {
  columns: TableColumn[];
  rows: TableRowData[];
  selectable?: boolean;
  onSelectionChange?: (selectedIds: string[]) => void;
  emptyState?: React.ReactNode;
  theme?: Theme;
}

export function Table({
  columns,
  rows,
  selectable = false,
  onSelectionChange,
  emptyState,
  theme = 'light',
}: TableProps) {
  const t = useTokens(theme);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sortState, setSortState] = useState<Record<string, 'asc' | 'desc' | null>>({});

  const enabledRows = rows.filter((row) => !row.disabled);
  const allSelected =
    selectable &&
    enabledRows.length > 0 &&
    enabledRows.every((row) => selectedIds.includes(row.id));

  const updateSelection = (next: string[]) => {
    setSelectedIds(next);
    onSelectionChange?.(next);
  };

  const handleSelectAll = (selected: boolean) => {
    updateSelection(selected ? enabledRows.map((row) => row.id) : []);
  };

  const handleRowSelect = (id: string, selected: boolean) => {
    updateSelection(
      selected ? [...selectedIds.filter((x) => x !== id), id] : selectedIds.filter((x) => x !== id)
    );
  };

  const columnsWithSort = columns.map((column) => {
    if (!column.sortable) return column;
    const key = column.label;
    const sorted = column.sorted ?? sortState[key] ?? null;
    return {
      ...column,
      sorted,
      onSort:
        column.onSort ??
        (() => {
          setSortState((prev) => {
            const current = prev[key] ?? null;
            const next = current === 'asc' ? 'desc' : current === 'desc' ? null : 'asc';
            return { ...prev, [key]: next };
          });
        }),
    };
  });

  const buildRowCells = (row: TableRowData): TableCellContent[] => {
    if (!selectable) return row.cells;

    const checked = selectedIds.includes(row.id);
    const checkboxCell: TableCellContent = {
      type: 'checkbox',
      checked,
      disabled: row.disabled,
      onChange: (next) => handleRowSelect(row.id, next),
    };

    const first = row.cells[0];
    if (first?.type === 'checkbox') {
      return [checkboxCell, ...row.cells.slice(1)];
    }
    return [checkboxCell, ...row.cells];
  };

  return (
    <div
      style={{
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          tableLayout: 'fixed',
        }}
      >
        <TableHeader
          columns={columnsWithSort}
          selectable={selectable}
          allSelected={allSelected}
          onSelectAll={handleSelectAll}
          theme={theme}
        />

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                style={{
                  padding: `${t.layoutSpacing.lg}px`,
                  textAlign: 'center',
                  verticalAlign: 'middle',
                  color: t.text.default.caption,
                  fontFamily: typography.body.md.fontFamily,
                  fontSize: `${typography.body.md.fontSize}px`,
                  lineHeight: `${typography.body.md.lineHeight}px`,
                }}
              >
                {emptyState ?? 'No data'}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                cells={buildRowCells(row)}
                state={selectedIds.includes(row.id) ? 'selected' : 'default'}
                selectable={selectable && !row.disabled}
                onSelect={(selected) => handleRowSelect(row.id, selected)}
                theme={theme}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

