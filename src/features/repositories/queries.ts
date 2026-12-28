import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { repositoriesApi } from './api'

/**
 * Cache keys for TanStack Query. Every piece of server data is stored in a cache under a key;
 * keeping the keys in one place makes it easy to refresh the right data after a change.
 */
export const repositoryKeys = {
  all: ['repositories'] as const,
  list: () => [...repositoryKeys.all, 'list'] as const,
  detail: (id: number) => [...repositoryKeys.all, 'detail', id] as const,
  // Nested under detail(id), so refreshing a repository also refreshes its pull requests.
  pullRequests: (id: number) => [...repositoryKeys.detail(id), 'pull-requests'] as const,
  waitingPullRequests: (id: number) =>
    [...repositoryKeys.detail(id), 'waiting-pull-requests'] as const,
}

export function useRepositories() {
  return useQuery({
    queryKey: repositoryKeys.list(),
    queryFn: repositoriesApi.list,
  })
}

export function useRepository(id: number) {
  return useQuery({
    queryKey: repositoryKeys.detail(id),
    queryFn: () => repositoriesApi.getById(id),
    enabled: Number.isSafeInteger(id) && id > 0,
  })
}

export function usePullRequests(repositoryId: number) {
  return useQuery({
    queryKey: repositoryKeys.pullRequests(repositoryId),
    queryFn: () => repositoriesApi.listPullRequests(repositoryId),
  })
}

export function useWaitingPullRequests(repositoryId: number) {
  return useQuery({
    queryKey: repositoryKeys.waitingPullRequests(repositoryId),
    queryFn: () => repositoriesApi.listWaitingPullRequests(repositoryId),
  })
}

export function useSyncRepository(id: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => repositoriesApi.sync(id),
    // Reload after a failure too: the backend may have saved part of the data before it failed.
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: repositoryKeys.detail(id) }),
        queryClient.invalidateQueries({ queryKey: repositoryKeys.list() }),
      ]),
  })
}

export function useSyncAllRepositories() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: repositoriesApi.syncAll,
    onSettled: () => queryClient.invalidateQueries({ queryKey: repositoryKeys.all }),
  })
}

export function useAddRepository() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: repositoriesApi.add,
    onSuccess: (repository) => {
      // We already have the new repository: put it in the cache so its page opens instantly,
      // and mark the list as stale so it reloads with the new entry.
      queryClient.setQueryData(repositoryKeys.detail(repository.id), repository)
      void queryClient.invalidateQueries({ queryKey: repositoryKeys.list() })
    },
  })
}
