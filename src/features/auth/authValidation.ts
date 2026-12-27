
export interface LoginValues {
    email: string
    password: string
}

export interface RegisterValues extends LoginValues {
    username: string
    repeatPassword: string
    acceptTerms: boolean
}

export type AuthFieldErrors = Partial<
    Record<
        'username' | 'email' | 'password' | 'repeatPassword' | 'acceptTerms',
        string
    >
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

    const username = values.username.trim()

    if (!username) {
        errors.username = 'Nazwa użytkownika jest wymagana.'
    } else if (username.length < 3) {
        errors.username = 'Nazwa użytkownika musi mieć minimum 3 znaki.'
    }

    if (!values.repeatPassword) {
        errors.repeatPassword = 'Powtórz hasło.'
    } else if (values.repeatPassword !== values.password) {
        errors.repeatPassword = 'Hasła muszą być identyczne.'
    }

    if (!values.acceptTerms) {
        errors.acceptTerms = 'Zaakceptuj regulamin i politykę prywatności.'
    }

    return errors
}
export function validateEmail(email: string): AuthFieldErrors {
    const errors: AuthFieldErrors = {}
    const normalizedEmail = email.trim()

    if (!normalizedEmail) {
        errors.email = 'Adres e-mail jest wymagany.'
    } else if (!EMAIL_REGEX.test(normalizedEmail)) {
        errors.email = 'Podaj poprawny adres e-mail.'
    }

    return errors
}