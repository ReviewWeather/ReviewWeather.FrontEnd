import { ChevronRight, Clock, FolderGit2 } from 'lucide-react'
import { Link } from 'react-router'
import { formatRelativeTime } from '../../../lib/format'
import type { Repository } from '../types'
import { TrackingBadge } from './TrackingBadge'
import styles from './RepositoryCard.module.css'

export function RepositoryCard({ repository }: { repository: Repository }) {
  const { id, owner, name, lastSyncedAt } = repository

  return (
    <Link to={`/repositories/${id}`} className={styles.card}>
      <span className={styles.icon} aria-hidden="true">
        <FolderGit2 size={20} />
      </span>

      <span className={styles.body}>
        <span className={styles.name}>
          <span className={styles.owner}>{owner} /</span> {name}
        </span>
        <span className={styles.meta}>
          <TrackingBadge isTracked={repository.isTracked} />
          <span className={styles.synced}>
            <Clock size={13} aria-hidden="true" />
            {lastSyncedAt ? `Synced ${formatRelativeTime(lastSyncedAt)}` : 'Never synced'}
          </span>
        </span>
      </span>

      <ChevronRight className={styles.chevron} size={18} aria-hidden="true" />
    </Link>
  )
}
