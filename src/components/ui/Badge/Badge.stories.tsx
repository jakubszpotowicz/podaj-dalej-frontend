
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const meta = {
    title: 'UI/Badge',
    component: Badge,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['give', 'swap', 'rent'],
            description: 'Typ przedmiotu',
        },
        children: {
            control: 'text',
            description: 'Tekst wyświetlany w badge',
        },
    },
    args: {
        variant: 'give',
        children: 'Oddam',
    },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Give: Story = {}

export const Swap: Story = {
    args: {
        variant: 'swap',
        children: 'Wymienię',
    },
}

export const Rent: Story = {
    args: {
        variant: 'rent',
        children: 'Wypożyczę',
    },
}
