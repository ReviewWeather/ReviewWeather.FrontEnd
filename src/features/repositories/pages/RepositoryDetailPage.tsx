import type { ReactNode } from 'react'
import { ArrowLeft, ExternalLink, FolderGit2, GitPullRequest, RefreshCw } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { isNotFound, toErrorMessage } from '../../../api/errors'
import { Button, ButtonLink } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { EmptyState } from '../../../components/ui/EmptyState'
import { Notice } from '../../../components/ui/Notice'
import { PageHeader } from '../../../components/ui/PageHeader'
import { Skeleton } from '../../../components/ui/Skeleton'
import { formatDateTime, formatRelativeTime } from '../../../lib/format'
import { TrackingBadge } from '../components/TrackingBadge'
import { useRepository } from '../queries'
import type { Repository } from '../types'
import styles from './RepositoryDetailPage.module.css'

const backLink = (
  <Link to="/repositories" className={styles.backLink}>
    <ArrowLeft size={14} aria-hidden="true" /> All repositories
  </Link>
)

export function RepositoryDetailPage() {
  const id = Number(useParams().id)
  const { data: repository, error, isPending } = useRepository(id)

  if (!Number.isSafeInteger(id) || id <= 0 || isNotFound(error)) {
    return (
      <div className={styles.page}>
        <PageHeader eyebrow={backLink} title="Repository not found" />
        <EmptyState
          icon={<FolderGit2 size={22} />}
          title="ReviewWeather isn't tracking this repository"
          actions={<ButtonLink to="/repositories">Go to repositories</ButtonLink>}
        >
          It may never have been added, or the link is wrong.
        </EmptyState>
      </div>
    )
  }

  if (error) {
    const { title, detail } = toErrorMessage(error)
    return (
      <div className={styles.page}>
        <PageHeader eyebrow={backLink} title="Repository" />
        <Notice tone="danger" title={title}>
          {detail}
        </Notice>
      </div>
    )
  }

  if (isPending) {
    return (
      <div className={styles.page} aria-busy="true">
        <PageHeader eyebrow={backLink} title={<Skeleton width="18rem" height="2rem" />} />
        <div className={styles.stats}>
          {[1, 2, 3].map((key) => (
            <Skeleton key={key} height="5.5rem" />
          ))}
        </div>
      </div>
    )
  }

  return <RepositoryDetail repository={repository} />
}

function RepositoryDetail({ repository }: { repository: Repository }) {
  const { id, owner, name, isTracked, lastSyncedAt } = repository
  const gitHubUrl = `https://github.com/${owner}/${name}`

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow={backLink}
        title={
          <>
            <span className={styles.owner}>{owner} /</span> {name}
          </>
        }
        actions={
          <a className={styles.gitHubLink} href={gitHubUrl} target="_blank" rel="noreferrer">
            View on GitHub <ExternalLink size={14} aria-hidden="true" />
          </a>
        }
      />

      <dl className={styles.stats}>
        <Stat label="Status">
          <TrackingBadge isTracked={isTracked} />
        </Stat>
        <Stat label="Last synced">
          {lastSyncedAt ? (
            <time dateTime={lastSyncedAt} title={formatDateTime(lastSyncedAt)}>
              {formatRelativeTime(lastSyncedAt)}
            </time>
          ) : (
            'Never'
          )}
        </Stat>
        <Stat label="GitHub ID">
          <span className={styles.mono}>{id}</span>
        </Stat>
      </dl>

      <Card
        title="Pull requests"
        description="Synced pull requests and their reviews will be listed here."
        actions={
          <Button
            variant="secondary"
            icon={<RefreshCw size={16} aria-hidden="true" />}
            disabled
            title="Available once the API has a sync endpoint"
          >
            Sync now
          </Button>
        }
      >
        <EmptyState icon={<GitPullRequest size={22} />} title="No pull requests yet">
          {lastSyncedAt
            ? 'This repository has no pull requests.'
            : 'Pull requests appear after the first sync. Syncing is the next step on the backend.'}
        </EmptyState>
      </Card>
    </div>
  )
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.stat}>
      <dt className={styles.statLabel}>{label}</dt>
      <dd className={styles.statValue}>{children}</dd>
    </div>
  )
}
