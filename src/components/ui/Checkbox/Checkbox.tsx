import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import styles from './Checkbox.module.css'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export function Checkbox({ label, id, className, disabled, ...props }: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId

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
          id={checkboxId}
          type="checkbox"
          disabled={disabled}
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
