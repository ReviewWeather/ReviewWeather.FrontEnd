import type { ReactNode } from 'react'
import type { UseQueryResult } from '@tanstack/react-query'
import { toErrorMessage } from '../../../api/errors'
import { Button } from '../../../components/ui/Button'
import { Notice } from '../../../components/ui/Notice'
import { Skeleton } from '../../../components/ui/Skeleton'
import type { PullRequest } from '../types'
import { PullRequestRow } from './PullRequestRow'
import styles from './PullRequestList.module.css'

interface PullRequestListProps {
  /** The result of usePullRequests or useWaitingPullRequests. */
  query: UseQueryResult<PullRequest[]>
  gitHubUrl: string
  /** Shown when there are no pull requests. */
  empty: ReactNode
  /** What to show on the right side of each row. */
  renderBadge: (pullRequest: PullRequest) => ReactNode
}

/** A list of pull requests with its loading, error and empty states. */
export function PullRequestList({ query, gitHubUrl, empty, renderBadge }: PullRequestListProps) {
  const { data: pullRequests, error, isPending, refetch, isRefetching } = query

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
    return empty
  }

  return (
    <ul className={styles.list}>
      {pullRequests.map((pullRequest) => (
        <li key={pullRequest.id} className={styles.item}>
          <PullRequestRow
            pullRequest={pullRequest}
            gitHubUrl={gitHubUrl}
            badge={renderBadge(pullRequest)}
          />
        </li>
      ))}
    </ul>
  )
}
