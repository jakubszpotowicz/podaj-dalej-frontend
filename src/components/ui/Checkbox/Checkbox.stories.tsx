import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    'aria-label': 'Checkbox',
  },
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    defaultChecked: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    defaultChecked: false,
  },
}

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

export const DefaultHover: Story = {
  args: {
    defaultChecked: false,
  },
  parameters: {
    pseudo: {
      hover: true,
    },
  },
}

export const CheckedHover: Story = {
  args: {
    defaultChecked: true,
  },
  parameters: {
    pseudo: {
      hover: true,
    },
  },
}

export const DefaultFocus: Story = {
  args: {
    defaultChecked: false,
  },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLInputElement>('input')?.focus()
  },
}

export const CheckedFocus: Story = {
  args: {
    defaultChecked: true,
  },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLInputElement>('input')?.focus()
  },
}

export const DefaultDisabled: Story = {
  args: {
    defaultChecked: false,
    disabled: true,
  },
}

export const CheckedDisabled: Story = {
  args: {
    defaultChecked: true,
    disabled: true,
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Akceptuję regulamin',
    defaultChecked: false,
  },
}

export const Mobile: Story = {
  args: {
    label: 'Akceptuję regulamin i politykę prywatności',
  },
  globals: {
    viewport: {
      value: 'mobile1',
      isRotated: false,
    },
  },
}
