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

/** ReviewWeather.Application.Requests.AddRepositoryRequest */
export interface AddRepositoryRequest {
  owner: string
  name: string
}
