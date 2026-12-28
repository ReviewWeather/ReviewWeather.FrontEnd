import { Sun } from 'lucide-react'
import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { EmptyState } from '../../../components/ui/EmptyState'
import { useWaitingPullRequests } from '../queries'
import { PullRequestList } from './PullRequestList'
import { WaitingBadge } from './WaitingBadge'

interface WaitingPullRequestsProps {
  repositoryId: number
  gitHubUrl: string
}

/** The pull requests that no other person has reviewed yet. The backend decides which ones count. */
export function WaitingPullRequests({ repositoryId, gitHubUrl }: WaitingPullRequestsProps) {
  const query = useWaitingPullRequests(repositoryId)
  const count = query.data?.length ?? 0

  return (
    <Card
      title="Waiting for review"
      description="Open pull requests that nobody has reviewed yet, longest wait first."
      actions={count > 0 && <Badge tone="info">{count}</Badge>}
    >
      <PullRequestList
        query={query}
        gitHubUrl={gitHubUrl}
        renderBadge={(pullRequest) => <WaitingBadge pullRequest={pullRequest} />}
        empty={
          <EmptyState icon={<Sun size={22} />} title="Clear skies">
            No pull requests are waiting for a review.
          </EmptyState>
        }
      />
    </Card>
  )
}
