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
import { PullRequestList } from '../components/PullRequestList'
import { PullRequestStateBadge } from '../components/PullRequestStateBadge'
import { TrackingBadge } from '../components/TrackingBadge'
import { WaitingPullRequests } from '../components/WaitingPullRequests'
import { usePullRequests, useRepository, useSyncRepository } from '../queries'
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
  const sync = useSyncRepository(id)
  const pullRequests = usePullRequests(id)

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

      {lastSyncedAt && <WaitingPullRequests repositoryId={id} gitHubUrl={gitHubUrl} />}

      <Card
        title="Pull requests"
        description="Sync copies this repository's pull requests and reviews from GitHub."
        actions={
          <Button
            variant="secondary"
            icon={<RefreshCw size={16} aria-hidden="true" />}
            isLoading={sync.isPending}
            onClick={() => sync.mutate()}
          >
            {sync.isPending ? 'Syncing…' : 'Sync now'}
          </Button>
        }
      >
        {sync.isSuccess && <Notice tone="success" title="Sync finished" />}
        {sync.isError && <SyncError error={sync.error} />}

        <PullRequestList
          query={pullRequests}
          gitHubUrl={gitHubUrl}
          renderBadge={(pullRequest) => <PullRequestStateBadge pullRequest={pullRequest} />}
          empty={
            lastSyncedAt ? (
              <EmptyState icon={<GitPullRequest size={22} />} title="No pull requests">
                The last sync found no pull requests in this repository.
              </EmptyState>
            ) : (
              <EmptyState icon={<GitPullRequest size={22} />} title="Not synced yet">
                Run the first sync to collect this repository&apos;s pull requests and reviews.
              </EmptyState>
            )
          }
        />
      </Card>
    </div>
  )
}

function SyncError({ error }: { error: Error }) {
  const { title, detail } = toErrorMessage(error)

  return (
    <Notice tone="danger" title={`Sync failed: ${title}`}>
      {detail}
    </Notice>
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
