import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './Textarea'

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '308px', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
    disabled: {
      control: 'boolean',
    },
    error: {
      control: 'boolean',
    },
    errorMessage: {
      control: 'text',
    },
    helperText: {
      control: 'text',
    },
  },
  args: {
    label: 'Opis',
    placeholder: 'Placeholder',
    disabled: false,
    error: false,
  },
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Filled: Story = {
  args: {
    label: 'Opis przedmiotu',
    defaultValue:
      'Rower górski w bardzo dobrym stanie. Regularnie serwisowany, gotowy do użytkowania.',
  },
}

export const Error: Story = {
  args: {
    error: true,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Opis przedmiotu',
    placeholder: 'Opisz swój przedmiot',
    helperText: 'Podaj najważniejsze informacje o przedmiocie.',
  },
}

export const WithErrorMessage: Story = {
  args: {
    label: 'Opis przedmiotu',
    error: true,
    errorMessage: 'To pole jest wymagane.',
  },
}

export const Mobile: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: '360px',
          maxWidth: '100%',
          padding: 'var(--spacing-16)',
          boxSizing: 'border-box',
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Opis przedmiotu',
    placeholder: 'Opisz swój przedmiot',
  },
}
