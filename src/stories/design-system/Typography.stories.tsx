import type { Meta, StoryObj } from '@storybook/react-vite'

const typographyGroups = {
  'Heading – Desktop': [
    ['H1', 'heading-h1'],
    ['H2', 'heading-h2'],
    ['H3', 'heading-h3'],
    ['H4', 'heading-h4'],
  ],
  'Heading – Mobile': [
    ['H1', 'heading-mobile-h1'],
    ['H2', 'heading-mobile-h2'],
    ['H3', 'heading-mobile-h3'],
    ['H4', 'heading-mobile-h4'],
  ],
  Body: [
    ['Large', 'body-large'],
    ['Medium', 'body-medium'],
    ['Small', 'body-small'],
  ],
  Label: [
    ['Medium', 'label-medium'],
    ['Small', 'label-small'],
  ],
  Caption: [['Default', 'caption-default']],
  Button: [
    ['Default', 'button-default'],
    ['Small', 'button-small'],
  ],
  Logo: [
    ['Desktop', 'logo'],
    ['Mobile', 'logo-mobile'],
  ],
}

function getTokenValue(token: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim()
}

function Typography() {
  return (
    <main style={{ padding: 'var(--spacing-24)' }}>
      <h1>Typography</h1>

      <p style={{ marginTop: 'var(--spacing-8)' }}>Podaj Dalej – Design System / Inter</p>

      {Object.entries(typographyGroups).map(([group, styles]) => (
        <section key={group} style={{ marginTop: 'var(--spacing-32)' }}>
          <h2>{group}</h2>

          <div
            style={{
              display: 'grid',
              gap: 'var(--spacing-12)',
              marginTop: 'var(--spacing-16)',
            }}
          >
            {styles.map(([name, token]) => (
              <div
                key={token}
                style={{
                  padding: 'var(--spacing-16)',
                  background: 'var(--color-surface-primary)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 'var(--radius-medium)',
                }}
              >
                <p
                  style={{
                    fontSize: 'var(--font-body-small-size)',
                    color: 'var(--color-text-secondary)',
                    marginBottom: 'var(--spacing-8)',
                  }}
                >
                  {group} / {name}
                </p>

                <div
                  style={{
                    fontFamily: 'var(--font-family)',
                    fontSize: `var(--font-${token}-size)`,
                    lineHeight: `var(--font-${token}-line-height)`,
                    fontWeight: `var(--font-${token}-weight)`,
                    letterSpacing: `var(--font-${token}-letter-spacing)`,
                    overflowWrap: 'anywhere',
                  }}
                >
                  Podaj Dalej
                </div>

                <p
                  style={{
                    marginTop: 'var(--spacing-8)',
                    fontSize: 'var(--font-caption-default-size)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  Size: {getTokenValue(`--font-${token}-size`)}
                  {' | '}
                  Line height: {getTokenValue(`--font-${token}-line-height`)}
                  {' | '}
                  Weight: {getTokenValue(`--font-${token}-weight`)}
                  {' | '}
                  Letter spacing: {getTokenValue(`--font-${token}-letter-spacing`)}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}

const meta = {
  title: 'Design System/Typography',
  component: Typography,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Typography>

export default meta

type Story = StoryObj<typeof meta>

export const FontStyles: Story = {}
