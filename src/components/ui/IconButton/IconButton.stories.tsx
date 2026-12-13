import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus, ArrowLeft, Heart, Bell, Ellipsis, Eye } from 'lucide-react'
import { IconButton } from './IconButton'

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
      control: false,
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

export const MoreButton: Story = {
  args: {
    variant: 'surface',
    shape: 'circle',
    iconSize: 24,
    icon: <Ellipsis />,
    'aria-label': 'Więcej opcji',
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
