import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Plus } from 'lucide-react'
import { Button } from './Button'

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
      description: 'Visual variant of the button',
    },
    children: {
      control: 'text',
      description: 'Button label',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button',
    },
    loading: {
      control: 'boolean',
      description: 'Displays a loading indicator',
    },
    leadingIcon: {
      control: false,
    },
    trailingIcon: {
      control: false,
    },
  },
  args: {
    children: 'Szukaj',
    variant: 'primary',
    disabled: false,
    loading: false,
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const SecondaryDisabled: Story = {
  args: {
    variant: 'secondary',
    disabled: true,
  },
}

export const Loading: Story = {
  args: {
    children: 'Zapisywanie...',
    loading: true,
  },
}

export const SecondaryLoading: Story = {
  args: {
    variant: 'secondary',
    children: 'Zapisywanie...',
    loading: true,
  },
}

export const LeadingIcon: Story = {
  args: {
    variant: 'secondary',
    children: 'Dodaj',
    leadingIcon: <Plus />,
  },
}

export const TrailingIcon: Story = {
  args: {
    children: 'Dalej',
    trailingIcon: <ArrowRight />,
  },
}
