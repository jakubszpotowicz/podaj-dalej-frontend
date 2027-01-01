import type { Meta, StoryObj } from '@storybook/react-vite'
import { MapPin, Search } from 'lucide-react'
import { Input } from './Input'

const meta = {
  title: 'UI/Input',
  component: Input,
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
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'date'],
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
    leadingIcon: {
      control: false,
    },
    trailingIcon: {
      control: false,
    },
  },
  args: {
    label: 'Etykieta',
    placeholder: 'Placeholder',
    type: 'text',
    disabled: false,
    error: false,
  },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Filled: Story = {
  args: {
    label: 'Nazwa przedmiotu',
    defaultValue: 'Rower górski',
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

export const Password: Story = {
  args: {
    label: 'Hasło',
    placeholder: 'Wpisz hasło',
    type: 'password',
  },
}

export const Email: Story = {
  args: {
    label: 'Adres e-mail',
    placeholder: 'Wpisz adres e-mail',
    type: 'email',
  },
}

export const Location: Story = {
  args: {
    label: 'Lokalizacja',
    placeholder: 'Wpisz nazwę miejscowości',
    trailingIcon: <MapPin />,
  },
}

export const SearchInput: Story = {
  args: {
    label: undefined,
    'aria-label': 'Szukaj przedmiotów',
    placeholder: 'Czego szukasz?',
    type: 'search',
    leadingIcon: <Search />,
  },
}

export const Date: Story = {
  args: {
    label: 'Data',
    type: 'date',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Hasło',
    placeholder: 'Wpisz hasło',
    type: 'password',
    helperText: 'Hasło musi zawierać minimum 8 znaków.',
  },
}
export const WithErrorMessage: Story = {
  args: {
    label: 'Nazwa przedmiotu',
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
          width: '100%',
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
    label: 'Nazwa przedmiotu',
    placeholder: 'Wpisz nazwę przedmiotu',
  },
}
