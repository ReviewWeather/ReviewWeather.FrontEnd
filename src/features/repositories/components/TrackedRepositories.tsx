import { RefreshCw } from 'lucide-react'
import { toErrorMessage } from '../../../api/errors'
import { Button } from '../../../components/ui/Button'
import { Notice } from '../../../components/ui/Notice'
import { useRepositories, useSyncAllRepositories } from '../queries'
import type { SyncAllResult } from '../types'
import { RepositoryList } from './RepositoryList'
import styles from './TrackedRepositories.module.css'

/** The list of repositories, with a button that syncs all of them. */
export function TrackedRepositories() {
  const { data: repositories } = useRepositories()
  const syncAll = useSyncAllRepositories()
  const hasTracked = repositories?.some((repository) => repository.isTracked)

  return (
    <section className={styles.section} aria-labelledby="tracked-heading">
      <div className={styles.header}>
        <h2 id="tracked-heading" className={styles.title}>
          Tracked repositories
        </h2>
        {hasTracked && (
          <Button
            variant="secondary"
            icon={<RefreshCw size={16} aria-hidden="true" />}
            isLoading={syncAll.isPending}
            onClick={() => syncAll.mutate()}
          >
            {syncAll.isPending ? 'Syncing…' : 'Sync all'}
          </Button>
        )}
      </div>

      {syncAll.isSuccess && <SyncAllNotice result={syncAll.data} />}
      {syncAll.isError && <SyncAllError error={syncAll.error} />}

      <RepositoryList />
    </section>
  )
}

function SyncAllNotice({ result: { succeeded, failed } }: { result: SyncAllResult }) {
  if (failed === 0) {
    return <Notice tone="success" title={`Sync finished: ${succeeded} synced`} />
  }

  return (
    <Notice tone="warning" title={`Sync finished: ${succeeded} synced, ${failed} failed`}>
      Open a repository that was not updated and click &quot;Sync now&quot; to see the reason.
    </Notice>
  )
}

function SyncAllError({ error }: { error: Error }) {
  const { title, detail } = toErrorMessage(error)

  return (
    <Notice tone="danger" title={`Sync failed: ${title}`}>
      {detail}
    </Notice>
  )
}
