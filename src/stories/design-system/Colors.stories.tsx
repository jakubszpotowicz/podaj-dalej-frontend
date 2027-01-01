import type { Meta, StoryObj } from '@storybook/react-vite'

const colorGroups = {
  Brand: [
    '--color-brand-primary',
    '--color-brand-disabled',
    '--color-brand-hover',
    '--color-brand-active',
    '--color-brand-light',
  ],
  Text: [
    '--color-text-primary',
    '--color-text-secondary',
    '--color-text-brand',
    '--color-text-inverse',
  ],
  Surface: ['--color-surface-background', '--color-surface-primary', '--color-surface-brand-light'],
  Border: ['--color-border-interactive', '--color-border-subtle'],
  Semantic: [
    '--color-semantic-error-background',
    '--color-semantic-error-text-border',
    '--color-semantic-success-background',
    '--color-semantic-success-text-border',
    '--color-semantic-warning-background',
    '--color-semantic-warning-text-border',
    '--color-semantic-info-background',
    '--color-semantic-info-text-border',
  ],
  Mode: ['--color-mode-give', '--color-mode-swap', '--color-mode-rent'],
}

function Colors() {
  return (
    <main style={{ padding: 'var(--spacing-24)' }}>
      <h1>Colors</h1>

      <p style={{ marginTop: 'var(--spacing-8)' }}>Podaj Dalej – Design System</p>

      {Object.entries(colorGroups).map(([group, tokens]) => (
        <section key={group} style={{ marginTop: 'var(--spacing-32)' }}>
          <h2>{group}</h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: 'var(--spacing-16)',
              marginTop: 'var(--spacing-16)',
            }}
          >
            {tokens.map((token) => (
              <div
                key={token}
                style={{
                  background: 'var(--color-surface-primary)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 'var(--radius-medium)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    background: `var(${token})`,
                    height: 'var(--spacing-96)',
                  }}
                />

                <div
                  style={{
                    padding: 'var(--spacing-12)',
                    fontSize: 'var(--font-body-small-size)',
                    overflowWrap: 'anywhere',
                  }}
                >
                  <strong>{token.replace('--color-', '')}</strong>

                  <p
                    style={{
                      marginTop: 'var(--spacing-4)',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {token}
                  </p>

                  <p style={{ marginTop: 'var(--spacing-4)' }}>
                    {getComputedStyle(document.documentElement)
                      .getPropertyValue(token)
                      .trim()
                      .toUpperCase()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}

const meta = {
  title: 'Design System/Colors',
  component: Colors,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Colors>

export default meta

type Story = StoryObj<typeof meta>

export const Palette: Story = {}
