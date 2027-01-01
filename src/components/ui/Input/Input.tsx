import { useId, useState } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import styles from './Input.module.css'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: boolean
  errorMessage?: string
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

export function Input({
                        id,
                        label,
                        helperText,
                        error = false,
                        errorMessage,
                        leadingIcon,
                        trailingIcon,
                        disabled = false,
                        type = 'text',
                        className,
                        'aria-describedby': ariaDescribedBy,
                        ...props
                      }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'
  const hasError = error || Boolean(errorMessage)

  const inputType = isPassword && showPassword ? 'text' : type

  const message = hasError ? (errorMessage ?? 'Niepoprawna wartość') : helperText
  const messageId = `${inputId}-message`

  const describedBy = [ariaDescribedBy, message ? messageId : undefined].filter(Boolean).join(' ')

  const wrapperClassName = [styles.wrapper, disabled ? styles.disabled : '', className]
      .filter(Boolean)
      .join(' ')

  const fieldClassName = [styles.field, hasError ? styles.error : ''].filter(Boolean).join(' ')

  return (
      <div className={wrapperClassName}>
        {label && (
            <label htmlFor={inputId} className={styles.label}>
              {label}
            </label>
        )}

        <div className={fieldClassName}>
          {leadingIcon && (
              <span className={styles.icon} aria-hidden="true">
            {leadingIcon}
          </span>
          )}

          <input
              {...props}
              id={inputId}
              type={inputType}
              className={styles.input}
              disabled={disabled}
              aria-invalid={hasError}
              aria-describedby={describedBy || undefined}
          />

          {isPassword ? (
              <button
                  type="button"
                  className={styles.passwordToggle}
                  disabled={disabled}
                  aria-label={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((previous) => !previous)}
              >
                {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
          ) : (
              trailingIcon && (
                  <span className={styles.icon} aria-hidden="true">
              {trailingIcon}
            </span>
              )
          )}
        </div>

        {message && (
            <span
                id={messageId}
                role={hasError ? 'alert' : undefined}
                className={hasError ? styles.errorMessage : styles.helperText}
            >
          {message}
        </span>
        )}
      </div>
  )
}
