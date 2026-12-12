import type { Meta, StoryObj } from '@storybook/react-vite'

const radiusTokens = ['none', 'small', 'medium', 'large', 'xlarge', 'full']

function BorderRadius() {
  return (
    <main style={{ padding: 'var(--spacing-24)' }}>
      <h1>Border Radius</h1>

      <p style={{ marginTop: 'var(--spacing-8)' }}>Podaj Dalej – Design System</p>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: 'var(--spacing-16)',
          marginTop: 'var(--spacing-32)',
        }}
      >
        {radiusTokens.map((name) => {
          const token = `--radius-${name}`

          const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim()

          return (
            <div
              key={name}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--spacing-12)',
                padding: 'var(--spacing-24)',
                background: 'var(--color-surface-primary)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-medium)',
              }}
            >
              <div
                style={{
                  width: 'var(--spacing-96)',
                  height: 'var(--spacing-96)',
                  background: 'var(--color-brand-primary)',
                  borderRadius: `var(${token})`,
                }}
              />

              <strong>Radius / {name}</strong>

              <p
                style={{
                  fontSize: 'var(--font-body-small-size)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {token}
              </p>

              <p>{value}</p>
            </div>
          )
        })}
      </section>
    </main>
  )
}

const meta = {
  title: 'Design System/Border Radius',
  component: BorderRadius,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof BorderRadius>

export default meta

type Story = StoryObj<typeof meta>

export const Scale: Story = {}
