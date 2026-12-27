export default function ForgotPasswordPage() {
    return (
        <div>
            <h1>Odzyskiwanie hasła</h1>
            <p>Podaj adres e-mail, aby odzyskać dostęp do konta.</p>

            <form>
                <input
                    type="email"
                    placeholder="Adres e-mail"
                    required
                />

                <button type="submit">
                    Wyślij link do resetowania hasła
                </button>
            </form>
        </div>
    )
}