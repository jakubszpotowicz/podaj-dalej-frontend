import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import styles from './IconButton.module.css'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: ReactNode
  variant?: 'primary' | 'secondary' | 'surface' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  shape?: 'square' | 'circle'
  iconSize?: 20 | 24
  loading?: boolean
  'aria-label': string
}

export function IconButton({
  icon,
  variant = 'ghost',
  size = 'medium',
  shape = 'square',
  iconSize = 20,
  loading = false,
  disabled = false,
  className,
  type = 'button',
  ...props
}: IconButtonProps) {
  const isDisabled = disabled || loading

  const buttonClassName = [
    styles.button,
    styles[variant],
    styles[size],
    styles[shape],
    iconSize === 24 ? styles.iconLarge : styles.iconDefault,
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
      aria-busy={loading}
    >
      <span className={styles.icon} aria-hidden="true">
        {loading ? <LoaderCircle className={styles.spinner} /> : icon}
      </span>
    </button>
  )
}
