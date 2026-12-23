
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Badge } from './Badge'
import styles from './Badge.module.css'

describe('Badge', () => {
    it('renders correctly with default variant', () => {
        render(<Badge>Oddam</Badge>)

        const badge = screen.getByText('Oddam')

        expect(badge).toBeInTheDocument()
        expect(badge.tagName).toBe('SPAN')
    })

    it('renders give variant', () => {
        render(<Badge variant="give">Oddam</Badge>)

        expect(screen.getByText('Oddam')).toBeInTheDocument()
    })

    it('renders swap variant', () => {
        render(<Badge variant="swap">Wymienię</Badge>)

        expect(screen.getByText('Wymienię')).toBeInTheDocument()
    })

    it('renders rent variant', () => {
        render(<Badge variant="rent">Wypożyczę</Badge>)

        expect(screen.getByText('Wypożyczę')).toBeInTheDocument()
    })


    it('applies the correct CSS class for give variant', () => {
        render(<Badge variant="give">Oddam</Badge>)

        expect(screen.getByText('Oddam')).toHaveClass(styles.give)
    })

    it('applies the correct CSS class for swap variant', () => {
        render(<Badge variant="swap">Wymienię</Badge>)

        expect(screen.getByText('Wymienię')).toHaveClass(styles.swap)
    })

    it('applies the correct CSS class for rent variant', () => {
        render(<Badge variant="rent">Wypożyczę</Badge>)

        expect(screen.getByText('Wypożyczę')).toHaveClass(styles.rent)
    })

    it('applies custom className', () => {
        render(<Badge className="custom-badge">Oddam</Badge>)

        expect(screen.getByText('Oddam')).toHaveClass('custom-badge')
    })

    it('passes additional HTML attributes', () => {
        render(
            <Badge data-testid="item-badge" aria-label="Typ przedmiotu">
                Oddam
            </Badge>,
        )

        const badge = screen.getByTestId('item-badge')

        expect(badge).toHaveAttribute('aria-label', 'Typ przedmiotu')
    })

    it('renders children correctly', () => {
        render(
            <Badge>
                <strong>Oddam</strong>
            </Badge>,
        )

        expect(screen.getByText('Oddam')).toBeInTheDocument()
    })
})
