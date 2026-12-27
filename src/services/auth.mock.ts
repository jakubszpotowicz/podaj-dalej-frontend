
export interface AuthMockResponse {
    user: {
        id: string
        email: string
        username: string
    }
    accessToken: string
}

interface RegisterData {
    username: string
    email: string
    password: string
}

const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms))

export async function mockLogin(
    email: string,
    password: string,
): Promise<AuthMockResponse> {
    await delay(600)

    const normalizedEmail = email.trim().toLowerCase()

    if (normalizedEmail === 'blad@example.com') {
        throw new Error('Nieprawidłowy adres e-mail lub hasło.')
    }

    return {
        user: {
            id: 'mock-1',
            email: normalizedEmail,
            username: 'Użytkownik',
        },
        accessToken: `mock-access-token-${password.length}`,
    }
}

export async function mockRegister(
    data: RegisterData,
): Promise<AuthMockResponse> {
    await delay(600)

    const normalizedEmail = data.email.trim().toLowerCase()

    if (normalizedEmail === 'istnieje@example.com') {
        throw new Error('Konto z tym adresem e-mail już istnieje.')
    }

    return {
        user: {
            id: 'mock-2',
            email: normalizedEmail,
            username: data.username.trim(),
        },
        accessToken: `mock-register-token-${data.password.length}`,
    }
}

export async function mockForgotPassword(email: string): Promise<void> {
    await delay(600)

    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedEmail) {
        throw new Error('Adres e-mail jest wymagany.')
    }

    // Mock: symulacja przyjęcia prośby o reset hasła.
    console.info(`Mock: prośba o reset hasła dla ${normalizedEmail}`)
}