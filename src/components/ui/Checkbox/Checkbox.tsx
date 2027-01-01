import { useEffect, useId, useRef } from 'react'
import type { InputHTMLAttributes } from 'react'
import styles from './Checkbox.module.css'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  indeterminate?: boolean
  error?: boolean
}

export function Checkbox({
                           label,
                           indeterminate = false,
                           error = false,
                           id,
                           className,
                           disabled,
                           ...props
                         }: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  return (
      <label
          htmlFor={checkboxId}
          className={[styles.wrapper, disabled ? styles.disabled : '', className]
              .filter(Boolean)
              .join(' ')}
      >
      <span className={styles.control}>
        <input
            {...props}
            ref={inputRef}
            id={checkboxId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error || undefined}
            className={styles.input}
        />

        <span className={styles.box} aria-hidden="true">
          <svg className={styles.checkmark} width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
                d="M2 9L7 14L16 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>

        {label && <span className={styles.label}>{label}</span>}
      </label>
  )
}
