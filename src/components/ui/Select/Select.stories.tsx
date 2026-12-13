import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select'

const meta = {
  title: 'UI/Select',
  component: Select,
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
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    error: { control: 'boolean' },
    helperText: { control: 'text' },
    errorMessage: { control: 'text' },
    options: { control: 'object' },
  },
  args: {
    label: 'Lista',
    placeholder: 'Placeholder',
    disabled: false,
    error: false,
    options: [
      { value: 'electronics', label: 'Elektronika' },
      { value: 'clothes', label: 'Odzież' },
      { value: 'books', label: 'Książki' },
      { value: 'sport', label: 'Sport' },
    ],
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Filled: Story = {
  args: {
    label: 'Kategoria',
    defaultValue: 'electronics',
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
    label: 'Kategoria',
    helperText: 'Wybierz kategorię swojego przedmiotu.',
  },
}

export const WithErrorMessage: Story = {
  args: {
    label: 'Kategoria',
    error: true,
    errorMessage: 'Wybierz kategorię.',
  },
}

export const SharingMode: Story = {
  args: {
    label: 'Sposób udostępnienia',
    placeholder: 'Wybierz sposób udostępnienia',
    options: [
      { value: 'give', label: 'Oddam za darmo' },
      { value: 'swap', label: 'Wymienię' },
      { value: 'rent', label: 'Wypożyczę' },
    ],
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
          padding: '16px',
          boxSizing: 'border-box',
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Kategoria',
    placeholder: 'Wybierz kategorię',
  },
}
