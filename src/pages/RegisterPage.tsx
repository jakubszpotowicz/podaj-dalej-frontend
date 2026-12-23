
import { useNavigate } from 'react-router-dom'
import { RegisterForm } from '../features/auth/RegisterForm'

export function RegisterPage() {
  const navigate = useNavigate()

  return (
      <main
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px 16px',
            background: 'var(--color-surface-background)',
          }}
      >
        <div style={{ width: '100%', maxWidth: 420 }}>
          <RegisterForm
              onSuccess={(email) => {
                navigate('/login', {
                  state: {
                    message: `Zarejestrowano konto dla ${email}. Możesz się teraz zalogować.`,
                  },
                })
              }}
              onGoogleLogin={() => {
                console.info('Rejestracja przez Google (mock).')
              }}
          />
        </div>
      </main>
  )
}

export default RegisterPage
