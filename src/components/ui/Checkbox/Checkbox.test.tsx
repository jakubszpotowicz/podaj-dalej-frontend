import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
    it('renders the checkbox with a label', () => {
        render(<Checkbox label="Akceptuję regulamin" />)

        expect(
            screen.getByRole('checkbox', {
                name: 'Akceptuję regulamin',
            }),
        ).toBeInTheDocument()
    })

    it('renders an unchecked checkbox by default', () => {
        render(<Checkbox label="Regulamin" />)

        expect(screen.getByRole('checkbox')).not.toBeChecked()
    })

    it('supports a default checked value', () => {
        render(<Checkbox label="Regulamin" defaultChecked />)

        expect(screen.getByRole('checkbox')).toBeChecked()
    })

    it('allows the user to check the checkbox', async () => {
        const user = userEvent.setup()

        render(<Checkbox label="Regulamin" />)

        const checkbox = screen.getByRole('checkbox')

        await user.click(checkbox)

        expect(checkbox).toBeChecked()
    })

    it('allows the user to uncheck the checkbox', async () => {
        const user = userEvent.setup()

        render(<Checkbox label="Regulamin" defaultChecked />)

        const checkbox = screen.getByRole('checkbox')

        await user.click(checkbox)

        expect(checkbox).not.toBeChecked()
    })

    it('calls onChange when the checked state changes', async () => {
        const user = userEvent.setup()
        const onChange = vi.fn()

        render(
            <Checkbox label="Regulamin" onChange={onChange} />,
        )

        await user.click(screen.getByRole('checkbox'))

        expect(onChange).toHaveBeenCalledTimes(1)
    })

    it('renders a disabled checkbox', () => {
        render(<Checkbox label="Regulamin" disabled />)

        expect(screen.getByRole('checkbox')).toBeDisabled()
    })

    it('prevents interaction when disabled', async () => {
        const user = userEvent.setup()
        const onChange = vi.fn()

        render(
            <Checkbox
                label="Regulamin"
                disabled
                onChange={onChange}
            />,
        )

        const checkbox = screen.getByRole('checkbox')

        await user.click(checkbox)

        expect(checkbox).not.toBeChecked()
        expect(onChange).not.toHaveBeenCalled()
    })

    it('supports a checked disabled state', () => {
        render(
            <Checkbox label="Regulamin" defaultChecked disabled />,
        )

        const checkbox = screen.getByRole('checkbox')

        expect(checkbox).toBeChecked()
        expect(checkbox).toBeDisabled()
    })

    it('supports keyboard navigation', async () => {
        const user = userEvent.setup()

        render(<Checkbox label="Regulamin" />)

        await user.tab()

        expect(screen.getByRole('checkbox')).toHaveFocus()

        await user.keyboard(' ')

        expect(screen.getByRole('checkbox')).toBeChecked()
    })

    it('skips disabled checkboxes during keyboard navigation', async () => {
        const user = userEvent.setup()

        render(
            <>
                <Checkbox label="Regulamin" disabled />
                <button>Dalej</button>
            </>,
        )

        await user.tab()

        expect(
            screen.getByRole('button', { name: 'Dalej' }),
        ).toHaveFocus()
    })

    it('supports an accessible name without a visible label', () => {
        render(<Checkbox aria-label="Wybierz przedmiot" />)

        expect(
            screen.getByRole('checkbox', {
                name: 'Wybierz przedmiot',
            }),
        ).toBeInTheDocument()
    })

    it('toggles the checkbox when clicking its label', async () => {
        const user = userEvent.setup()

        render(<Checkbox label="Akceptuję regulamin" />)

        await user.click(screen.getByText('Akceptuję regulamin'))

        expect(screen.getByRole('checkbox')).toBeChecked()
    })
})