import type { HTMLAttributes } from 'react'
import styles from './Badge.module.css'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'give' | 'swap' | 'rent'
}

export function Badge({
                          variant = 'give',
                          children,
                          className,
                          ...props
                      }: BadgeProps) {
    const badgeClassName = [
        styles.badge,
        styles[variant],
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <span
            {...props}
            className={badgeClassName}
        >
            {children}
        </span>
    )
}
