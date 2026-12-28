import { api } from '../../api/client'
import type { AddRepositoryRequest, PullRequest, Repository, SyncAllResult } from './types'

/** One function per backend endpoint of RepositoryController. */
export const repositoriesApi = {
  /** GET /api/repositories */
  list: () => api.get<Repository[]>('/api/repositories'),

  /** GET /api/repositories/{id} */
  getById: (id: number) => api.get<Repository>(`/api/repositories/${id}`),

  /** GET /api/repositories/{id}/pull-requests (newest first) */
  listPullRequests: (id: number) => api.get<PullRequest[]>(`/api/repositories/${id}/pull-requests`),

  /** GET /api/repositories/{id}/waiting-pull-requests (oldest first) */
  listWaitingPullRequests: (id: number) =>
    api.get<PullRequest[]>(`/api/repositories/${id}/waiting-pull-requests`),

  /** POST /api/repositories/add → 201 Repository | 404 / 409 / 400 ProblemDetails */
  add: (request: AddRepositoryRequest) => api.post<Repository>('/api/repositories/add', request),

  /**
   * POST /api/repositories/{id}: copies the pull requests and reviews from GitHub into our DB.
   * The response body isn't used: useSyncRepository reloads the repository afterwards.
   */
  sync: (id: number) => api.post<unknown>(`/api/repositories/${id}`),

  /** POST /api/repositories/sync: the same for every tracked repository. */
  syncAll: () => api.post<SyncAllResult>('/api/repositories/sync'),
}
