
export interface LoginValues {
    email: string
    password: string
}

export interface RegisterValues extends LoginValues {
    acceptTerms: boolean
    confirmPassword?: string
}

export type AuthFieldErrors = Partial<
    Record<'email' | 'password' | 'acceptTerms' | 'confirmPassword', string>
>

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLogin(values: LoginValues): AuthFieldErrors {
    const errors: AuthFieldErrors = {}
    const email = values.email.trim()

    if (!email) {
        errors.email = 'Adres e-mail jest wymagany.'
    } else if (!EMAIL_REGEX.test(email)) {
        errors.email = 'Podaj poprawny adres e-mail.'
    }

    if (!values.password) {
        errors.password = 'Hasło jest wymagane.'
    } else if (values.password.length < 8) {
        errors.password = 'Hasło musi mieć minimum 8 znaków.'
    }

    return errors
}

export function validateRegister(values: RegisterValues): AuthFieldErrors {
    const errors = validateLogin(values)

    if (!values.confirmPassword) {
        errors.confirmPassword = 'Potwierdzenie hasła jest wymagane.'
    } else if (values.password !== values.confirmPassword) {
        errors.confirmPassword = 'Hasła nie są identyczne.'
    }

    if (!values.acceptTerms) {
        errors.acceptTerms = 'Zaakceptuj regulamin, aby utworzyć konto.'
    }

    return errors
}
