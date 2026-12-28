// These mirror the backend DTOs. Keep them in sync when the C# side changes.

/** ReviewWeather.Application.DTOs.RepositoryDto */
export interface Repository {
  /** The GitHub repository ID (also the primary key in our DB). */
  id: number
  owner: string
  name: string
  isTracked: boolean
  /** ISO date string, or null if the repository was never synced. */
  lastSyncedAt: string | null
}

/** ReviewWeather.Domain.Enums.PullRequestState (the API sends enums as text) */
export type PullRequestState = 'Open' | 'Merged' | 'Closed'

/** ReviewWeather.Application.DTOs.PullRequestDto. All dates are ISO strings. */
export interface PullRequest {
  id: number
  /** The number shown on GitHub, e.g. 12 for "#12". */
  number: number
  title: string
  /** GitHub login of the author. */
  author: string
  state: PullRequestState
  isDraft: boolean
  createdAt: string
  updatedAt: string
  readyForReviewAt: string | null
  mergedAt: string | null
  closedAt: string | null
}

/** ReviewWeather.Application.Results.SyncAllResult */
export interface SyncAllResult {
  succeeded: number
  failed: number
}

/** ReviewWeather.Application.Requests.AddRepositoryRequest */
export interface AddRepositoryRequest {
  owner: string
  name: string
}
