import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('renders the input with a label', () => {
    render(<Input label="Nazwa przedmiotu" />)

    expect(
      screen.getByRole('textbox', {
        name: 'Nazwa przedmiotu',
      }),
    ).toBeInTheDocument()
  })

  it('renders the placeholder', () => {
    render(<Input placeholder="Wpisz nazwę" />)

    expect(screen.getByPlaceholderText('Wpisz nazwę')).toBeInTheDocument()
  })

  it('allows the user to enter text', async () => {
    const user = userEvent.setup()

    render(<Input label="Nazwa przedmiotu" />)

    const input = screen.getByRole('textbox')

    await user.type(input, 'Rower')

    expect(input).toHaveValue('Rower')
  })

  it('calls onChange when the value changes', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Input label="Nazwa przedmiotu" onChange={handleChange} />)

    await user.type(screen.getByRole('textbox'), 'Rower')

    expect(handleChange).toHaveBeenCalledTimes(5)
  })

  it('prevents typing when disabled', async () => {
    const user = userEvent.setup()

    render(<Input label="Nazwa przedmiotu" disabled />)

    const input = screen.getByRole('textbox')

    expect(input).toBeDisabled()

    await user.type(input, 'Rower')

    expect(input).toHaveValue('')
  })

  it('marks the input as invalid when an error exists', () => {
    render(<Input label="Nazwa przedmiotu" error />)

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('renders an optional error message', () => {
    render(<Input label="Nazwa przedmiotu" error errorMessage="To pole jest wymagane." />)

    expect(screen.getByText('To pole jest wymagane.')).toBeInTheDocument()

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('To pole jest wymagane.')
  })

  it('associates helper text with the input', () => {
    render(<Input label="Nazwa przedmiotu" helperText="Wpisz pełną nazwę przedmiotu." />)

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Wpisz pełną nazwę przedmiotu.')
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()

    render(<Input label="Nazwa przedmiotu" />)

    await user.tab()

    expect(screen.getByRole('textbox')).toHaveFocus()
  })

  it('toggles password visibility', async () => {
    const user = userEvent.setup()

    render(<Input label="Hasło" type="password" />)

    const input = screen.getByLabelText('Hasło')

    expect(input).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'Pokaż hasło' }))

    expect(input).toHaveAttribute('type', 'text')

    await user.click(screen.getByRole('button', { name: 'Ukryj hasło' }))

    expect(input).toHaveAttribute('type', 'password')
  })

  it('skips disabled inputs during keyboard navigation', async () => {
    const user = userEvent.setup()

    render(
      <>
        <Input label="Nieaktywne pole" disabled />
        <Input label="Aktywne pole" />
      </>,
    )

    await user.tab()

    expect(screen.getByRole('textbox', { name: 'Aktywne pole' })).toHaveFocus()
  })
})
