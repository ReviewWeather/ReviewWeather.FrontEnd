import { FolderGit2 } from 'lucide-react'
import { toErrorMessage } from '../../../api/errors'
import { Button } from '../../../components/ui/Button'
import { EmptyState } from '../../../components/ui/EmptyState'
import { Notice } from '../../../components/ui/Notice'
import { Skeleton } from '../../../components/ui/Skeleton'
import { useRepositories } from '../queries'
import { RepositoryCard } from './RepositoryCard'
import styles from './RepositoryList.module.css'

export function RepositoryList() {
  const { data: repositories, error, isPending, refetch, isRefetching } = useRepositories()

  if (isPending) {
    return (
      <ul className={styles.list} aria-busy="true" aria-label="Loading repositories">
        {[1, 2, 3].map((key) => (
          <li key={key} className={styles.skeletonItem}>
            <Skeleton width="2.5rem" height="2.5rem" />
            <span className={styles.skeletonText}>
              <Skeleton width="40%" />
              <Skeleton width="25%" height="0.75rem" />
            </span>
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

  if (repositories.length === 0) {
    return (
      <EmptyState icon={<FolderGit2 size={22} />} title="No repositories yet">
        Track your first GitHub repository above. ReviewWeather will collect its pull requests and
        reviews.
      </EmptyState>
    )
  }

  return (
    <ul className={styles.list}>
      {repositories.map((repository) => (
        <li key={repository.id}>
          <RepositoryCard repository={repository} />
        </li>
      ))}
    </ul>
  )
}
