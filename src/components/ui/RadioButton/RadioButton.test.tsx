import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { RadioButton } from './RadioButton'

describe('RadioButton', () => {
  it('renders the radio button with a label', () => {
    render(<RadioButton label="Oddam za darmo" />)

    expect(screen.getByRole('radio', { name: 'Oddam za darmo' })).toBeInTheDocument()
  })

  it('renders an unchecked radio button by default', () => {
    render(<RadioButton label="Oddam za darmo" />)

    expect(screen.getByRole('radio')).not.toBeChecked()
  })

  it('supports a default checked value', () => {
    render(<RadioButton label="Oddam za darmo" defaultChecked />)

    expect(screen.getByRole('radio')).toBeChecked()
  })

  it('allows the user to select the radio button', async () => {
    const user = userEvent.setup()

    render(<RadioButton label="Oddam za darmo" />)

    const radio = screen.getByRole('radio')

    await user.click(radio)

    expect(radio).toBeChecked()
  })

  it('does not uncheck a selected radio button when clicked again', async () => {
    const user = userEvent.setup()

    render(<RadioButton label="Oddam za darmo" defaultChecked />)

    const radio = screen.getByRole('radio')

    await user.click(radio)

    expect(radio).toBeChecked()
  })

  it('calls onChange when the checked state changes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<RadioButton label="Oddam za darmo" onChange={onChange} />)

    await user.click(screen.getByRole('radio'))

    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('renders a disabled radio button', () => {
    render(<RadioButton label="Oddam za darmo" disabled />)

    expect(screen.getByRole('radio')).toBeDisabled()
  })

  it('prevents interaction when disabled', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<RadioButton label="Oddam za darmo" disabled onChange={onChange} />)

    const radio = screen.getByRole('radio')

    await user.click(radio)

    expect(radio).not.toBeChecked()
    expect(onChange).not.toHaveBeenCalled()
  })

  it('supports a checked disabled state', () => {
    render(<RadioButton label="Oddam za darmo" defaultChecked disabled />)

    const radio = screen.getByRole('radio')

    expect(radio).toBeChecked()
    expect(radio).toBeDisabled()
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()

    render(<RadioButton label="Oddam za darmo" />)

    const radio = screen.getByRole('radio')

    await user.tab()

    expect(radio).toHaveFocus()

    await user.keyboard(' ')

    expect(radio).toBeChecked()
  })

  it('skips disabled radio buttons during keyboard navigation', async () => {
    const user = userEvent.setup()

    render(
      <>
        <RadioButton label="Oddam za darmo" disabled />
        <button>Dalej</button>
      </>,
    )

    await user.tab()

    expect(screen.getByRole('button', { name: 'Dalej' })).toHaveFocus()
  })

  it('supports an accessible name without a visible label', () => {
    render(<RadioButton aria-label="Wybierz opcję" />)

    expect(screen.getByRole('radio', { name: 'Wybierz opcję' })).toBeInTheDocument()
  })

  it('selects the radio button when clicking its label', async () => {
    const user = userEvent.setup()

    render(<RadioButton label="Oddam za darmo" />)

    await user.click(screen.getByText('Oddam za darmo'))

    expect(screen.getByRole('radio')).toBeChecked()
  })

  it('allows only one selected radio button in a group', async () => {
    const user = userEvent.setup()

    render(
      <>
        <RadioButton name="sharingMode" value="give" label="Oddam za darmo" defaultChecked />

        <RadioButton name="sharingMode" value="swap" label="Wymienię" />
      </>,
    )

    const give = screen.getByRole('radio', {
      name: 'Oddam za darmo',
    })

    const swap = screen.getByRole('radio', {
      name: 'Wymienię',
    })

    expect(give).toBeChecked()
    expect(swap).not.toBeChecked()

    await user.click(swap)

    expect(give).not.toBeChecked()
    expect(swap).toBeChecked()
  })

  it('supports arrow key navigation within a radio group', async () => {
    const user = userEvent.setup()

    render(
      <>
        <RadioButton name="sharingMode" value="give" label="Oddam za darmo" defaultChecked />

        <RadioButton name="sharingMode" value="swap" label="Wymienię" />
      </>,
    )

    const give = screen.getByRole('radio', {
      name: 'Oddam za darmo',
    })

    const swap = screen.getByRole('radio', {
      name: 'Wymienię',
    })

    await user.tab()

    expect(give).toHaveFocus()

    await user.keyboard('{ArrowRight}')

    expect(swap).toHaveFocus()
    expect(swap).toBeChecked()
    expect(give).not.toBeChecked()
  })
})
