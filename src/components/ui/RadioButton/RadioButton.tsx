import { useId, type InputHTMLAttributes } from 'react'

import styles from './RadioButton.module.css'

export interface RadioButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  error?: boolean
}

export function RadioButton({
                              id,
                              label,
                              error = false,
                              disabled = false,
                              className,
                              ...props
                            }: RadioButtonProps) {
  const generatedId = useId()
  const radioId = id ?? generatedId

  const wrapperClassName = [styles.wrapper, disabled ? styles.disabled : '', className]
      .filter(Boolean)
      .join(' ')

  return (
      <label htmlFor={radioId} className={wrapperClassName}>
      <span className={styles.control}>
        <input
            {...props}
            id={radioId}
            type="radio"
            disabled={disabled}
            aria-invalid={error || undefined}
            className={styles.input}
        />

        <span className={styles.circle} aria-hidden="true">
          <span className={styles.dot} />
        </span>
      </span>

        {label && <span className={styles.label}>{label}</span>}
      </label>
  )
}
