import { useId } from 'react'
import type { SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'
import styles from './Select.module.css'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'multiple' | 'size'
> {
  label?: string
  placeholder?: string
  options: SelectOption[]
  helperText?: string
  error?: boolean
  errorMessage?: string
}

export function Select({
  id,
  label,
  placeholder = 'Wybierz opcję',
  options,
  helperText,
  error = false,
  errorMessage,
  disabled = false,
  className,
  value,
  defaultValue,
  'aria-describedby': ariaDescribedBy,
  ...props
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId

  const hasError = error || Boolean(errorMessage)
  const message = hasError ? errorMessage : helperText
  const messageId = `${selectId}-message`

  const describedBy = [ariaDescribedBy, message ? messageId : undefined].filter(Boolean).join(' ')

  const wrapperClassName = [styles.wrapper, disabled ? styles.disabled : '', className]
    .filter(Boolean)
    .join(' ')

  const fieldClassName = [styles.field, hasError ? styles.error : ''].filter(Boolean).join(' ')

  return (
    <div className={wrapperClassName}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}

      <div className={fieldClassName}>
        <select
          {...props}
          id={selectId}
          className={styles.select}
          disabled={disabled}
          value={value}
          defaultValue={value === undefined ? (defaultValue ?? '') : undefined}
          aria-invalid={hasError}
          aria-describedby={describedBy || undefined}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown className={styles.icon} aria-hidden="true" />
      </div>

      {message && (
        <span id={messageId} className={hasError ? styles.errorMessage : styles.helperText}>
          {message}
        </span>
      )}
    </div>
  )
}
