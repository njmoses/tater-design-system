import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '.';
import { useTokens, typography } from '@/tokens';
import type { Theme } from '@/tokens';

function CardSurface({
  theme = 'light',
  children,
}: {
  theme?: Theme;
  children: ReactNode;
}) {
  const t = useTokens(theme);
  return (
    <div
      style={{
        padding: `${t.layoutSpacing.lg}px`,
        backgroundColor: t.default,
      }}
    >
      {children}
    </div>
  );
}

function SampleContent({ theme = 'light' }: { theme?: Theme }) {
  const t = useTokens(theme);
  return (
    <p
      style={{
        margin: 0,
        fontFamily: typography.body.md.fontFamily,
        fontSize: `${typography.body.md.fontSize}px`,
        fontWeight: typography.body.mdSemibold.fontWeight,
        lineHeight: `${typography.body.md.lineHeight}px`,
        color: t.text.default.body,
      }}
    >
      This would be content in a card
    </p>
  );
}

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'hover'],
    },
    theme: {
      control: 'inline-radio',
      options: ['light', 'dark'],
    },
  },
  decorators: [
    (Story, context) => (
      <CardSurface theme={context.args.theme}>
        <Story />
      </CardSurface>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    state: 'default',
    theme: 'light',
    children: <SampleContent />,
  },
};

export const Hover: Story = {
  args: {
    state: 'hover',
    theme: 'light',
    children: <SampleContent />,
  },
};

export const Dark: Story = {
  args: {
    state: 'default',
    theme: 'dark',
    children: <SampleContent theme="dark" />,
  },
};

export const Interactive: Story = {
  args: {
    state: 'default',
    theme: 'light',
    children: <SampleContent />,
  },
};

export const LargeContent: Story = {
  args: {
    state: 'default',
    theme: 'light',
    children: (
      <div>
        <SampleContent />
        <SampleContent />
        <SampleContent />
      </div>
    ),
  },
};
