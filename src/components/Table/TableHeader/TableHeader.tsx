import { ChevronUp, ChevronDown } from 'react-coolicons';
import { Checkbox } from '@/components/Checkbox';
import { useTokens, typography } from '@/tokens';
import type { Theme } from '@/tokens';

export interface TableColumn {
  label: string;
  width?: string;
  sortable?: boolean;
  sorted?: 'asc' | 'desc' | null;
  onSort?: () => void;
}

export interface TableHeaderProps {
  columns: TableColumn[];
  selectable?: boolean;
  allSelected?: boolean;
  onSelectAll?: (selected: boolean) => void;
  theme?: Theme;
}

export function TableHeader({
  columns,
  selectable = false,
  allSelected = false,
  onSelectAll,
  theme = 'light',
}: TableHeaderProps) {
  const t = useTokens(theme);
  const typo = typography.label.primary;

  return (
    <thead>
      <tr
        style={{
          backgroundColor: t.surface.primary.defaultSubtle,
          borderBottom: `${t.borderWidth.sm}px solid ${t.border.default.default}`,
        }}
      >
        {selectable && (
          <th
            scope="col"
            style={{
              padding: 0,
              textAlign: 'left',
              fontWeight: 'inherit',
              width: 48,
              verticalAlign: 'middle',
              border: 'none',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                paddingTop: `${t.layoutSpacing.sm}px`,
                paddingBottom: `${t.layoutSpacing.sm}px`,
                paddingLeft: `${t.layoutSpacing.md}px`,
                paddingRight: `${t.layoutSpacing.md}px`,
                boxSizing: 'border-box',
              }}
            >
              <Checkbox
                label=""
                status={allSelected ? 'selected' : 'default'}
                theme={theme}
                onChange={onSelectAll}
              />
            </div>
          </th>
        )}

        {columns.map((column, index) => {
          const ariaSort =
            column.sortable && column.sorted === 'asc'
              ? 'ascending'
              : column.sortable && column.sorted === 'desc'
                ? 'descending'
                : column.sortable
                  ? 'none'
                  : undefined;

          return (
            <th
              key={index}
              scope="col"
              aria-sort={ariaSort}
              style={{
                padding: 0,
                textAlign: 'left',
                width: column.width,
                verticalAlign: 'middle',
                border: 'none',
                cursor: column.sortable ? 'pointer' : 'default',
                fontFamily: typo.fontFamily,
                fontSize: `${typo.fontSize}px`,
                fontWeight: typo.fontWeight,
                lineHeight: `${typo.lineHeight}px`,
                letterSpacing: typo.letterSpacing,
                color: t.text.default.heading,
              }}
              onClick={column.sortable ? column.onSort : undefined}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: `${t.layoutSpacing['2xsm']}px`,
                  paddingTop: `${t.layoutSpacing.sm}px`,
                  paddingBottom: `${t.layoutSpacing.sm}px`,
                  paddingLeft: `${t.layoutSpacing.md}px`,
                  paddingRight: `${t.layoutSpacing.md}px`,
                  boxSizing: 'border-box',
                }}
              >
                <span
                  style={{
                    fontFamily: typography.label.primary.fontFamily,
                    fontSize: `${typography.label.primary.fontSize}px`,
                    fontWeight: typography.label.primary.fontWeight,
                    lineHeight: `${typography.label.primary.lineHeight}px`,
                    letterSpacing: typography.label.primary.letterSpacing,
                    color: t.text.default.heading,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {column.label}
                </span>

                {column.sortable && (
                  <span
                    style={{
                      display: 'inline-flex',
                      flexDirection: 'column',
                      flexShrink: 0,
                      lineHeight: 0,
                    }}
                    aria-hidden
                  >
                    {column.sorted === 'asc' ? (
                      <ChevronUp
                        width={16}
                        height={16}
                        color={t.icon.primary.default}
                      />
                    ) : column.sorted === 'desc' ? (
                      <ChevronDown
                        width={16}
                        height={16}
                        color={t.icon.primary.default}
                      />
                    ) : (
                      <ChevronDown
                        width={16}
                        height={16}
                        color={t.icon.default.subtle}
                      />
                    )}
                  </span>
                )}
              </div>
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
