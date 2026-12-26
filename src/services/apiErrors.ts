
export interface ProblemDetails {
    type?: string
    title?: string
    status?: number
    detail?: string
    instance?: string
    errors?: Record<string, string[]>
}

export class ApiError extends Error {
    readonly status: number
    readonly type?: string
    readonly title?: string
    readonly detail?: string
    readonly errors?: Record<string, string[]>

    constructor(status: number, problem: ProblemDetails = {}) {
        super(problem.detail || problem.title || 'Wystąpił błąd podczas komunikacji z serwerem.')

        this.name = 'ApiError'
        this.status = status
        this.type = problem.type
        this.title = problem.title
        this.detail = problem.detail
        this.errors = problem.errors
    }
}

export async function parseProblemDetails(
    response: Response,
): Promise<ApiError> {
    let problem: ProblemDetails = {}

    try {
        problem = (await response.json()) as ProblemDetails
    } catch {
        // Odpowiedź nie zawiera poprawnego JSON-a.
    }

    return new ApiError(response.status, problem)
}
