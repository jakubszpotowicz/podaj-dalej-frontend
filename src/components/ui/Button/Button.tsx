import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import styles from './Button.module.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  loading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

export function Button({
                         variant = 'primary',
                         loading = false,
                         disabled = false,
                         leadingIcon,
                         trailingIcon,
                         children,
                         className,
                         type = 'button',
                         ...props
                       }: ButtonProps) {
  const isDisabled = disabled || loading

  const buttonClassName = [
    styles.button,
    styles[variant],
    loading ? styles.loading : '',
    className,
  ]
      .filter(Boolean)
      .join(' ')

  return (
      <button
          {...props}
          type={type}
          className={buttonClassName}
          disabled={isDisabled}
          aria-disabled={isDisabled}
          aria-busy={loading}
      >
        {loading ? (
            <span className={styles.icon} aria-hidden="true">
          <LoaderCircle className={styles.spinner} />
        </span>
        ) : (
            leadingIcon && (
                <span className={styles.icon} aria-hidden="true">
            {leadingIcon}
          </span>
            )
        )}

        {children != null && <span className={styles.label}>{children}</span>}

        {!loading && trailingIcon && (
            <span className={styles.icon} aria-hidden="true">
          {trailingIcon}
        </span>
        )}
      </button>
  )
}
