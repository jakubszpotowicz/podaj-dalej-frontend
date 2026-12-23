import { useId } from 'react'
import type { TextareaHTMLAttributes } from 'react'
import styles from './Textarea.module.css'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: boolean
  errorMessage?: string
}

export function Textarea({
                           id,
                           label,
                           helperText,
                           error = false,
                           errorMessage,
                           disabled = false,
                           className,
                           'aria-describedby': ariaDescribedBy,
                           ...props
                         }: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId

  const hasError = error || Boolean(errorMessage)

  const message = hasError ? (errorMessage ?? 'Niepoprawna wartość') : helperText
  const messageId = `${textareaId}-message`

  const describedBy = [ariaDescribedBy, message ? messageId : undefined].filter(Boolean).join(' ')

  const wrapperClassName = [styles.wrapper, disabled ? styles.disabled : '', className]
      .filter(Boolean)
      .join(' ')

  const fieldClassName = [styles.field, hasError ? styles.error : ''].filter(Boolean).join(' ')

  return (
      <div className={wrapperClassName}>
        {label && (
            <label htmlFor={textareaId} className={styles.label}>
              {label}
            </label>
        )}

        <textarea
            {...props}
            id={textareaId}
            className={fieldClassName}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={describedBy || undefined}
        />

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
