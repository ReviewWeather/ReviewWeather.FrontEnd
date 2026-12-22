/**
 * The single place where the frontend talks HTTP to the .NET API.
 * Features call `api.get` / `api.post`; they never use `fetch` directly.
 */

/** The standard error body ASP.NET Core returns (RFC 9457), e.g. from `Problem(...)` or `[ApiController]` validation. */
export interface ProblemDetails {
  type?: string
  title?: string
  status?: number
  detail?: string
  /** Validation errors (400): field name -> messages. */
  errors?: Record<string, string[]>
}

/** The API answered, but with a non-2xx status. */
export class ApiError extends Error {
  readonly status: number
  readonly problem?: ProblemDetails

  constructor(status: number, problem?: ProblemDetails) {
    super(problem?.title ?? `Request failed with status ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.problem = problem
  }
}

/** The request never got an answer (API down, network problem). */
export class NetworkError extends Error {
  constructor() {
    super('Could not reach the API.')
    this.name = 'NetworkError'
  }
}

// Empty by default: requests go to the same origin and are forwarded to the API
// (by the Vite proxy in development, by nginx in Docker).
const BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? ''

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  if (init.body !== undefined) {
    headers.set('Content-Type', 'application/json')
  }

  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, { ...init, headers })
  } catch {
    throw new NetworkError()
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readProblemDetails(response))
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

async function readProblemDetails(response: Response): Promise<ProblemDetails | undefined> {
  const contentType = response.headers.get('Content-Type') ?? ''
  if (!contentType.includes('json')) {
    return undefined
  }

  try {
    return (await response.json()) as ProblemDetails
  } catch {
    return undefined
  }
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
}
