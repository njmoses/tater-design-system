import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Heart01 } from 'react-coolicons';
import { Table } from './Table';
import type { TableProps } from './Table';
import type { TableColumn } from './TableHeader';
import type { TableCellContent } from './TableCell';

const meta: Meta<TableProps> = {
  title: 'Components/Table',
  component: Table,
  argTypes: {
    selectable: {
      control: 'boolean',
    },
    theme: {
      control: 'inline-radio',
      options: ['light', 'dark'],
    },
  },
};

export default meta;
type Story = StoryObj<TableProps>;

const defaultColumns: TableColumn[] = [
  { label: 'Name' },
  { label: 'Email' },
  { label: 'Role' },
  { label: 'Team' },
];

const defaultRows = [
  {
    id: '1',
    cells: [
      { type: 'text' as const, value: 'Ada Lovelace' },
      { type: 'text' as const, value: 'ada@example.com' },
      { type: 'text' as const, value: 'Engineer' },
      { type: 'text' as const, value: 'Platform' },
    ],
  },
  {
    id: '2',
    cells: [
      { type: 'text' as const, value: 'Grace Hopper' },
      { type: 'text' as const, value: 'grace@example.com' },
      { type: 'text' as const, value: 'Architect' },
      { type: 'text' as const, value: 'Systems' },
    ],
  },
  {
    id: '3',
    cells: [
      { type: 'text' as const, value: 'Alan Turing' },
      { type: 'text' as const, value: 'alan@example.com' },
      { type: 'text' as const, value: 'Researcher' },
      { type: 'text' as const, value: 'AI' },
    ],
  },
  {
    id: '4',
    cells: [
      { type: 'text' as const, value: 'Katherine Johnson' },
      { type: 'text' as const, value: 'katherine@example.com' },
      { type: 'text' as const, value: 'Analyst' },
      { type: 'text' as const, value: 'Data' },
    ],
  },
  {
    id: '5',
    cells: [
      { type: 'text' as const, value: 'Margaret Hamilton' },
      { type: 'text' as const, value: 'margaret@example.com' },
      { type: 'text' as const, value: 'Lead' },
      { type: 'text' as const, value: 'Flight' },
    ],
  },
];

export const Default: Story = {
  args: {
    columns: defaultColumns,
    rows: defaultRows,
    theme: 'light',
  },
};

export const WithMixedContent: Story = {
  args: {
    columns: [
      { label: 'User' },
      { label: 'Icon' },
      { label: 'Status' },
      { label: 'Link' },
      { label: 'Action' },
    ],
    rows: [
      {
        id: '1',
        cells: [
          { type: 'text', value: 'Ada Lovelace' },
          { type: 'icon', icon: Heart01 },
          { type: 'badge', label: 'Active', status: 'success' },
          { type: 'link', label: 'Profile', href: '#' },
          { type: 'button', label: 'Edit', variant: 'tertiary' },
        ] satisfies TableCellContent[],
      },
      {
        id: '2',
        cells: [
          { type: 'text', value: 'Grace Hopper' },
          { type: 'icon', icon: Heart01 },
          { type: 'badge', label: 'Pending', status: 'warning' },
          { type: 'link', label: 'Profile', href: '#' },
          { type: 'button', label: 'Edit', variant: 'secondary' },
        ] satisfies TableCellContent[],
      },
      {
        id: '3',
        cells: [
          { type: 'text', value: 'Alan Turing' },
          { type: 'icon', icon: Heart01 },
          { type: 'badge', label: 'Error', status: 'error' },
          { type: 'link', label: 'Profile', href: '#' },
          { type: 'button', label: 'Retry', variant: 'primary' },
        ] satisfies TableCellContent[],
      },
    ],
    theme: 'light',
  },
};

export const Selectable: Story = {
  args: {
    columns: defaultColumns,
    rows: defaultRows,
    selectable: true,
    theme: 'light',
  },
};

export const WithSortableColumns: Story = {
  args: {
    columns: [
      { label: 'Name', sortable: true },
      { label: 'Email', sortable: true },
      { label: 'Role', sortable: true },
      { label: 'Team' },
    ],
    rows: defaultRows,
    theme: 'light',
  },
};

export const EmptyState: Story = {
  args: {
    columns: defaultColumns,
    rows: [],
    emptyState: 'No team members found',
    theme: 'light',
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [selection, setSelection] = useState<string[]>([]);
    const [sortedColumns, setSortedColumns] = useState<TableColumn[]>([
      { label: 'Name', sortable: true, sorted: null },
      { label: 'Email', sortable: true, sorted: null },
      { label: 'Role', sortable: true, sorted: null },
      { label: 'Team' },
    ]);

    const handleSort = (label: string) => {
      setSortedColumns((prev) =>
        prev.map((col) => {
          if (!col.sortable) return col;
          if (col.label !== label) return { ...col, sorted: null };
          const next =
            col.sorted === 'asc' ? 'desc' : col.sorted === 'desc' ? null : 'asc';
          return { ...col, sorted: next };
        })
      );
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Table
          {...args}
          columns={sortedColumns.map((col) => ({
            ...col,
            onSort: col.sortable ? () => handleSort(col.label) : undefined,
          }))}
          selectable
          onSelectionChange={setSelection}
        />
        <span style={{ fontSize: 12, color: '#666' }}>
          Selected: {selection.length ? selection.join(', ') : 'none'}
        </span>
      </div>
    );
  },
  args: {
    rows: defaultRows,
    theme: 'light',
  },
};
