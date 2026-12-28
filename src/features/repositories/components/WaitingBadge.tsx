import { Clock } from 'lucide-react'
import { Badge, type BadgeTone } from '../../../components/ui/Badge'
import { formatDateTime, formatDuration } from '../../../lib/format'
import type { PullRequest } from '../types'

const DAY = 24 * 60 * 60 * 1000

/** Shows how long a pull request has been waiting. The color gets warmer the longer it waits. */
export function WaitingBadge({ pullRequest }: { pullRequest: PullRequest }) {
  const since = pullRequest.readyForReviewAt ?? pullRequest.createdAt

  return (
    <span title={`Waiting since ${formatDateTime(since)}`}>
      <Badge tone={toneFor(since)} icon={<Clock size={13} aria-hidden="true" />}>
        Waiting {formatDuration(since)}
      </Badge>
    </span>
  )
}

function toneFor(since: string): BadgeTone {
  const waited = Date.now() - new Date(since).getTime()

  if (waited >= 3 * DAY) {
    return 'danger'
  }

  return waited >= DAY ? 'warning' : 'neutral'
}
