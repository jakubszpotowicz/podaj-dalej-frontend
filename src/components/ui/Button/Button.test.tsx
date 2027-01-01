import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('renders the button label', () => {
    render(<Button>Szukaj</Button>)

    expect(screen.getByRole('button', { name: 'Szukaj' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(<Button onClick={handleClick}>Szukaj</Button>)

    await user.click(screen.getByRole('button'))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('prevents clicking when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <Button disabled onClick={handleClick}>
        Szukaj
      </Button>,
    )

    const button = screen.getByRole('button')

    expect(button).toBeDisabled()

    await user.click(button)

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('prevents clicking when loading', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <Button loading onClick={handleClick}>
        Zapisywanie...
      </Button>,
    )

    const button = screen.getByRole('button')

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')

    await user.click(button)

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('supports keyboard interaction', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(<Button onClick={handleClick}>Szukaj</Button>)

    await user.tab()

    expect(screen.getByRole('button')).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('supports the submit button type', () => {
    render(<Button type="submit">Zapisz</Button>)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })
})
