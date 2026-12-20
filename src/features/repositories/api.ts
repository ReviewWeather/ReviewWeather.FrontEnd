import { api } from '../../api/client'
import type { AddRepositoryRequest, Repository } from './types'

/** One function per backend endpoint of RepositoryController. */
export const repositoriesApi = {
  /** GET /api/repositories (not on the backend yet; the list shows a hint until it is). */
  list: () => api.get<Repository[]>('/api/repositories'),

  /** GET /api/repositories/{id} */
  getById: (id: number) => api.get<Repository>(`/api/repositories/${id}`),

  /** POST /api/repositories/add → 201 Repository | 404 / 409 / 400 ProblemDetails */
  add: (request: AddRepositoryRequest) => api.post<Repository>('/api/repositories/add', request),
}
