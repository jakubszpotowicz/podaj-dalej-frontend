import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus, ArrowLeft, Heart, Bell, Ellipsis, Eye } from 'lucide-react'
import { IconButton } from './IconButton'

const iconMap = {
  plus: <Plus />,
  arrowLeft: <ArrowLeft />,
  heart: <Heart />,
  bell: <Bell />,
  ellipsis: <Ellipsis />,
  eye: <Eye />,
}

const meta = {
  title: 'UI/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    icon: <Plus />,
    'aria-label': 'Dodaj ogłoszenie',
    variant: 'primary',
    size: 'medium',
    shape: 'square',
    iconSize: 20,
    disabled: false,
    loading: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'surface', 'ghost'],
      description: 'Visual variant of the button',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Button size',
    },
    shape: {
      control: 'select',
      options: ['square', 'circle'],
      description: 'Button shape',
    },
    iconSize: {
      control: 'radio',
      options: [20, 24],
      description: 'Icon size in pixels',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button',
    },
    loading: {
      control: 'boolean',
      description: 'Displays a loading indicator',
    },
    'aria-label': {
      control: 'text',
      description: 'Accessible button name',
    },
    icon: {
      control: 'select',
      options: Object.keys(iconMap),
      mapping: iconMap,
      description: 'Icon displayed inside the button',
    },
  },
} satisfies Meta<typeof IconButton>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    icon: <ArrowLeft />,
    'aria-label': 'Wróć',
  },
}

export const Surface: Story = {
  args: {
    variant: 'surface',
    shape: 'circle',
    icon: <Ellipsis />,
    'aria-label': 'Więcej opcji',
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    icon: <Bell />,
    'aria-label': 'Powiadomienia',
  },
}

export const AddButton: Story = {
  args: {
    variant: 'primary',
    size: 'large',
    shape: 'circle',
    iconSize: 24,
    icon: <Plus />,
    'aria-label': 'Dodaj ogłoszenie',
  },
}

export const FavoriteButton: Story = {
  args: {
    variant: 'surface',
    size: 'small',
    shape: 'circle',
    icon: <Heart />,
    'aria-label': 'Dodaj do ulubionych',
  },
}

export const BackButton: Story = {
  args: {
    variant: 'ghost',
    icon: <ArrowLeft />,
    'aria-label': 'Wróć',
  },
}

export const GalleryBackButton: Story = {
  args: {
    variant: 'surface',
    shape: 'circle',
    icon: <ArrowLeft />,
    'aria-label': 'Wróć',
  },
}

export const PasswordVisibility: Story = {
  args: {
    variant: 'ghost',
    size: 'small',
    icon: <Eye />,
    'aria-label': 'Pokaż hasło',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}

export const Matrix: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <IconButton icon={<Plus />} aria-label="Primary" variant="primary" />
        <IconButton icon={<ArrowLeft />} aria-label="Secondary" variant="secondary" />
        <IconButton icon={<Ellipsis />} aria-label="Surface" variant="surface" shape="circle" />
        <IconButton icon={<Bell />} aria-label="Ghost" variant="ghost" />
        <IconButton icon={<Heart />} aria-label="Small" variant="surface" size="small" shape="circle" />
        <IconButton icon={<Plus />} aria-label="Large" variant="primary" size="large" shape="circle" iconSize={24} />
        <IconButton icon={<Plus />} aria-label="Disabled" disabled />
        <IconButton icon={<Plus />} aria-label="Loading" loading />
      </div>
  ),
}
