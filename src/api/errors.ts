import { ApiError, NetworkError } from './client'

export interface ErrorMessage {
  title: string
  detail?: string
}

/** Turns any thrown error into text that can be shown to a user. */
export function toErrorMessage(error: unknown): ErrorMessage {
  if (error instanceof NetworkError) {
    return {
      title: 'The API is not reachable.',
      detail: 'Check that the backend is running (docker compose up).',
    }
  }

  if (error instanceof ApiError) {
    const { problem, status } = error

    // 400 from [ApiController] validation: collect the field messages.
    const validationMessages = problem?.errors ? Object.values(problem.errors).flat() : []
    if (validationMessages.length > 0) {
      return { title: problem?.title ?? 'The request is not valid.', detail: validationMessages.join(' ') }
    }

    if (problem?.title) {
      return { title: problem.title, detail: problem.detail }
    }

    if (status >= 500) {
      return {
        title: 'The server ran into a problem.',
        detail: 'If the API is starting up, try again in a moment.',
      }
    }

    return { title: `Request failed (${status}).` }
  }

  return { title: 'Something went wrong.', detail: error instanceof Error ? error.message : undefined }
}

/** True when the API said "this resource doesn't exist". */
export function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404
}
