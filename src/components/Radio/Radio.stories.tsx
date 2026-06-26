import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Radio } from './Radio';
import type { RadioProps } from './Radio';

const meta: Meta<RadioProps> = {
  title: 'Components/Radio',
  component: Radio,
  argTypes: {
    status: {
      control: 'inline-radio',
      options: ['default', 'hover', 'focus', 'disabled'],
    },
    active: {
      control: 'boolean',
    },
    theme: {
      control: 'inline-radio',
      options: ['light', 'dark'],
    },
  },
};

export default meta;
type Story = StoryObj<RadioProps>;

export const DefaultInactive: Story = {
  args: {
    status: 'default',
    active: false,
    theme: 'light',
  },
};

export const DefaultActive: Story = {
  args: {
    status: 'default',
    active: true,
    theme: 'light',
  },
};

export const HoverInactive: Story = {
  args: {
    status: 'hover',
    active: false,
    theme: 'light',
  },
};

export const HoverActive: Story = {
  args: {
    status: 'hover',
    active: true,
    theme: 'light',
  },
};

export const FocusInactive: Story = {
  args: {
    status: 'focus',
    active: false,
    theme: 'light',
  },
};

export const FocusActive: Story = {
  args: {
    status: 'focus',
    active: true,
    theme: 'light',
  },
};

export const DisabledInactive: Story = {
  args: {
    status: 'disabled',
    active: false,
    theme: 'light',
  },
};

export const DisabledActive: Story = {
  args: {
    status: 'disabled',
    active: true,
    theme: 'light',
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [isActive, setIsActive] = useState(false);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Radio
          {...args}
          active={isActive}
          onChange={(active) => setIsActive(active)}
        />
        <span style={{ fontSize: 12, color: '#666' }}>
          State: {isActive ? 'active' : 'inactive'}
        </span>
      </div>
    );
  },
  args: {
    status: 'default',
    theme: 'light',
  },
};

export const AllVariants: Story = {
  render: (args) => {
    const statuses = ['default', 'hover', 'focus', 'disabled'] as const;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {(['active', 'inactive'] as const).map((row) => (
          <div key={row} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
            {statuses.map((status) => (
              <div key={status} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, color: '#666', textTransform: 'capitalize' }}>
                  {status} {row}
                </span>
                <Radio
                  status={status}
                  active={row === 'active'}
                  theme={args.theme}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  },
  args: {
    theme: 'light',
  },
};
