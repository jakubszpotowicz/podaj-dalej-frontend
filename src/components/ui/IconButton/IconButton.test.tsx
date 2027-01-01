import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Plus } from 'lucide-react'
import { IconButton } from './IconButton'

describe('IconButton', () => {
  it('renders with an accessible name', () => {
    render(<IconButton icon={<Plus />} aria-label="Dodaj ogłoszenie" />)

    expect(
      screen.getByRole('button', {
        name: 'Dodaj ogłoszenie',
      }),
    ).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(<IconButton icon={<Plus />} aria-label="Dodaj" onClick={handleClick} />)

    await user.click(screen.getByRole('button'))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('prevents clicks when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(<IconButton icon={<Plus />} aria-label="Dodaj" disabled onClick={handleClick} />)

    const button = screen.getByRole('button')

    expect(button).toBeDisabled()

    await user.click(button)

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('prevents clicks when loading', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(<IconButton icon={<Plus />} aria-label="Dodaj" loading onClick={handleClick} />)

    const button = screen.getByRole('button')

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')

    await user.click(button)

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('supports keyboard interaction', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(<IconButton icon={<Plus />} aria-label="Dodaj" onClick={handleClick} />)

    await user.tab()

    expect(screen.getByRole('button')).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('uses button type by default', () => {
    render(<IconButton icon={<Plus />} aria-label="Dodaj" />)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('supports the submit button type', () => {
    render(<IconButton icon={<Plus />} aria-label="Zapisz" type="submit" />)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })
})
