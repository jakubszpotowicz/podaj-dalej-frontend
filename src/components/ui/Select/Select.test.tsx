import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Select } from './Select'

const options = [
  { value: 'electronics', label: 'Elektronika' },
  { value: 'books', label: 'Książki' },
  { value: 'sport', label: 'Sport' },
]

describe('Select', () => {
  it('renders the select with a label', () => {
    render(<Select label="Kategoria" options={options} />)

    expect(screen.getByRole('combobox', { name: 'Kategoria' })).toBeInTheDocument()
  })

  it('renders the placeholder', () => {
    render(<Select label="Kategoria" placeholder="Wybierz kategorię" options={options} />)

    expect(screen.getByRole('combobox')).toHaveDisplayValue('Wybierz kategorię')
  })

  it('renders available options', () => {
    render(<Select label="Kategoria" options={options} />)

    expect(screen.getByRole('option', { name: 'Elektronika' })).toBeInTheDocument()

    expect(screen.getByRole('option', { name: 'Książki' })).toBeInTheDocument()
  })

  it('allows the user to select an option', async () => {
    const user = userEvent.setup()

    render(<Select label="Kategoria" options={options} />)

    await user.selectOptions(screen.getByRole('combobox'), 'books')

    expect(screen.getByRole('combobox')).toHaveValue('books')
  })

  it('calls onChange when the value changes', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Select label="Kategoria" options={options} onChange={handleChange} />)

    await user.selectOptions(screen.getByRole('combobox'), 'sport')

    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('supports a default value', () => {
    render(<Select label="Kategoria" options={options} defaultValue="books" />)

    expect(screen.getByRole('combobox')).toHaveValue('books')
  })

  it('prevents selection when disabled', async () => {
    const user = userEvent.setup()

    render(<Select label="Kategoria" options={options} disabled />)

    const select = screen.getByRole('combobox')

    expect(select).toBeDisabled()

    await user.selectOptions(select, 'books')

    expect(select).toHaveValue('')
  })

  it('marks the select as invalid when an error exists', () => {
    render(<Select label="Kategoria" options={options} error />)

    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('renders an optional error message', () => {
    render(<Select label="Kategoria" options={options} errorMessage="Wybierz kategorię." />)

    expect(screen.getByText('Wybierz kategorię.')).toBeInTheDocument()

    expect(screen.getByRole('combobox')).toHaveAccessibleDescription('Wybierz kategorię.')
  })

  it('associates helper text with the select', () => {
    render(
      <Select label="Kategoria" options={options} helperText="Wybierz kategorię przedmiotu." />,
    )

    expect(screen.getByRole('combobox')).toHaveAccessibleDescription(
      'Wybierz kategorię przedmiotu.',
    )
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()

    render(<Select label="Kategoria" options={options} />)

    await user.tab()

    expect(screen.getByRole('combobox')).toHaveFocus()
  })

  it('skips disabled selects during keyboard navigation', async () => {
    const user = userEvent.setup()

    render(
      <>
        <Select label="Kategoria" options={options} disabled />
        <button>Dalej</button>
      </>,
    )

    await user.tab()

    expect(screen.getByRole('button', { name: 'Dalej' })).toHaveFocus()
  })
})
