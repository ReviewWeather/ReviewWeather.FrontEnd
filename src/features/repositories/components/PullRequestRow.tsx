import type { ReactNode } from 'react'
import { formatDateTime, formatRelativeTime } from '../../../lib/format'
import type { PullRequest } from '../types'
import styles from './PullRequestRow.module.css'

interface PullRequestRowProps {
  pullRequest: PullRequest
  /** The repository's page on GitHub, used to link to the pull request. */
  gitHubUrl: string
  /** Shown on the right side, e.g. the state or the waiting time. */
  badge: ReactNode
}

export function PullRequestRow({ pullRequest, gitHubUrl, badge }: PullRequestRowProps) {
  const { number, title, author, createdAt, mergedAt, closedAt } = pullRequest

  return (
    <div className={styles.row}>
      <div className={styles.body}>
        <a
          className={styles.title}
          href={`${gitHubUrl}/pull/${number}`}
          target="_blank"
          rel="noreferrer"
        >
          {title}
        </a>
        <p className={styles.meta}>
          #{number} opened <RelativeTime date={createdAt} /> by {author}
          {mergedAt ? (
            <>
              {' '}
              · merged <RelativeTime date={mergedAt} />
            </>
          ) : (
            closedAt && (
              <>
                {' '}
                · closed <RelativeTime date={closedAt} />
              </>
            )
          )}
        </p>
      </div>
      {badge}
    </div>
  )
}

function RelativeTime({ date }: { date: string }) {
  return (
    <time dateTime={date} title={formatDateTime(date)}>
      {formatRelativeTime(date)}
    </time>
  )
}
