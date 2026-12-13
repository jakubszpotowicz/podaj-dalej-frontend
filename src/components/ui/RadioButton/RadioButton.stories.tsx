import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent, within } from 'storybook/test'

import { RadioButton } from './RadioButton'

const meta = {
  title: 'UI/RadioButton',
  component: RadioButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    'aria-label': 'RadioButton',
    defaultChecked: false,
  },
} satisfies Meta<typeof RadioButton>

export default meta

type Story = StoryObj<typeof meta>

/* Default */

export const Default: Story = {}

/* Checked */

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

/* Default hover */

export const DefaultHover: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.hover(canvas.getByRole('radio'))
  },
}

/* Checked hover */

export const CheckedHover: Story = {
  args: {
    defaultChecked: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.hover(canvas.getByRole('radio'))
  },
}

/* Default focus */

export const DefaultFocus: Story = {
  play: async () => {
    await userEvent.tab()
  },
}

/* Checked focus */

export const CheckedFocus: Story = {
  args: {
    defaultChecked: true,
  },
  play: async () => {
    await userEvent.tab()
  },
}

/* Default disabled */

export const DefaultDisabled: Story = {
  args: {
    disabled: true,
  },
}

/* Checked disabled */

export const CheckedDisabled: Story = {
  args: {
    defaultChecked: true,
    disabled: true,
  },
}

/* With label */

export const WithLabel: Story = {
  args: {
    label: 'Oddam za darmo',
    'aria-label': undefined,
  },
}

/* Radio group */

export const Group: Story = {
  render: () => (
    <fieldset
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-12)',
        border: 'none',
        padding: 0,
        margin: 0,
      }}
    >
      <legend
        style={{
          marginBottom: 'var(--spacing-12)',
        }}
      >
        Sposób udostępnienia
      </legend>

      <RadioButton name="sharingMode" value="give" label="Oddam za darmo" defaultChecked />

      <RadioButton name="sharingMode" value="swap" label="Wymienię" />

      <RadioButton name="sharingMode" value="rent" label="Wypożyczę" />
    </fieldset>
  ),
}

/* Mobile */

export const Mobile: Story = {
  args: {
    label: 'Oddam za darmo',
    'aria-label': undefined,
  },
  globals: {
    viewport: {
      value: 'mobile1',
      isRotated: false,
    },
  },
}
