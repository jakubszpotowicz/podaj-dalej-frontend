import type { Meta, StoryObj } from '@storybook/react-vite'

const spacingTokens = [2, 4, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 96, 120]

function Spacing() {
  return (
    <main style={{ padding: 'var(--spacing-24)' }}>
      <h1>Spacing</h1>

      <p style={{ marginTop: 'var(--spacing-8)' }}>Podaj Dalej – Design System</p>

      <section
        style={{
          display: 'grid',
          gap: 'var(--spacing-12)',
          marginTop: 'var(--spacing-32)',
        }}
      >
        {spacingTokens.map((size) => {
          const token = `--spacing-${size}`

          const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim()

          return (
            <div
              key={size}
              style={{
                padding: 'var(--spacing-16)',
                background: 'var(--color-surface-primary)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-medium)',
              }}
            >
              <strong>Spacing / {size}</strong>

              <p
                style={{
                  marginTop: 'var(--spacing-4)',
                  fontSize: 'var(--font-body-small-size)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {token} — {value}
              </p>

              <div
                style={{
                  width: `var(${token})`,
                  height: 'var(--spacing-24)',
                  background: 'var(--color-brand-primary)',
                  marginTop: 'var(--spacing-12)',
                }}
              />
            </div>
          )
        })}
      </section>
    </main>
  )
}

const meta = {
  title: 'Design System/Spacing',
  component: Spacing,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Spacing>

export default meta

type Story = StoryObj<typeof meta>

export const Scale: Story = {}
