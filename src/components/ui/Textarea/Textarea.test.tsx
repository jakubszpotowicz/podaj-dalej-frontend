import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Textarea } from './Textarea'

describe('Textarea', () => {
  it('renders the textarea with a label', () => {
    render(<Textarea label="Opis" />)

    expect(screen.getByRole('textbox', { name: 'Opis' })).toBeInTheDocument()
  })

  it('renders the placeholder', () => {
    render(<Textarea placeholder="Opisz przedmiot" />)

    expect(screen.getByPlaceholderText('Opisz przedmiot')).toBeInTheDocument()
  })

  it('allows the user to enter multiline text', async () => {
    const user = userEvent.setup()

    render(<Textarea label="Opis" />)

    const textarea = screen.getByRole('textbox')

    await user.type(textarea, 'Pierwsza linia{enter}Druga linia')

    expect(textarea).toHaveValue('Pierwsza linia\nDruga linia')
  })

  it('calls onChange when the value changes', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Textarea label="Opis" onChange={handleChange} />)

    await user.type(screen.getByRole('textbox'), 'Rower')

    expect(handleChange).toHaveBeenCalledTimes(5)
  })

  it('prevents typing when disabled', async () => {
    const user = userEvent.setup()

    render(<Textarea label="Opis" disabled />)

    const textarea = screen.getByRole('textbox')

    await user.type(textarea, 'Test')

    expect(textarea).toBeDisabled()
    expect(textarea).toHaveValue('')
  })

  it('marks the textarea as invalid when an error exists', () => {
    render(<Textarea label="Opis" error />)

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('renders an optional error message', () => {
    render(<Textarea label="Opis" error errorMessage="To pole jest wymagane." />)

    expect(screen.getByText('To pole jest wymagane.')).toBeInTheDocument()

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('To pole jest wymagane.')
  })

  it('associates helper text with the textarea', () => {
    render(<Textarea label="Opis" helperText="Opisz stan przedmiotu." />)

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Opisz stan przedmiotu.')
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()

    render(<Textarea label="Opis" />)

    await user.tab()

    expect(screen.getByRole('textbox')).toHaveFocus()
  })

  it('skips disabled textareas during keyboard navigation', async () => {
    const user = userEvent.setup()

    render(
      <>
        <Textarea label="Opis" disabled />
        <button type="button">Dalej</button>
      </>,
    )

    await user.tab()

    expect(screen.getByRole('button', { name: 'Dalej' })).toHaveFocus()
  })
})
