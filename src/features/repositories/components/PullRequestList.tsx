import { GitPullRequest } from 'lucide-react'
import { toErrorMessage } from '../../../api/errors'
import { Button } from '../../../components/ui/Button'
import { EmptyState } from '../../../components/ui/EmptyState'
import { Notice } from '../../../components/ui/Notice'
import { Skeleton } from '../../../components/ui/Skeleton'
import { usePullRequests } from '../queries'
import type { Repository } from '../types'
import { PullRequestRow } from './PullRequestRow'
import styles from './PullRequestList.module.css'

interface PullRequestListProps {
  repository: Repository
  gitHubUrl: string
}

export function PullRequestList({ repository, gitHubUrl }: PullRequestListProps) {
  const { data: pullRequests, error, isPending, refetch, isRefetching } = usePullRequests(repository.id)

  if (isPending) {
    return (
      <ul className={styles.list} aria-busy="true" aria-label="Loading pull requests">
        {[1, 2, 3].map((key) => (
          <li key={key} className={styles.skeletonItem}>
            <Skeleton width="55%" />
            <Skeleton width="30%" height="0.75rem" />
          </li>
        ))}
      </ul>
    )
  }

  if (error) {
    const { title, detail } = toErrorMessage(error)
    return (
      <Notice
        tone="danger"
        title={title}
        actions={
          <Button variant="secondary" size="small" onClick={() => void refetch()} isLoading={isRefetching}>
            Try again
          </Button>
        }
      >
        {detail}
      </Notice>
    )
  }

  if (pullRequests.length === 0) {
    return repository.lastSyncedAt ? (
      <EmptyState icon={<GitPullRequest size={22} />} title="No pull requests">
        The last sync found no pull requests in this repository.
      </EmptyState>
    ) : (
      <EmptyState icon={<GitPullRequest size={22} />} title="Not synced yet">
        Run the first sync to collect this repository&apos;s pull requests and reviews.
      </EmptyState>
    )
  }

  return (
    <ul className={styles.list}>
      {pullRequests.map((pullRequest) => (
        <li key={pullRequest.id} className={styles.item}>
          <PullRequestRow pullRequest={pullRequest} gitHubUrl={gitHubUrl} />
        </li>
      ))}
    </ul>
  )
}
