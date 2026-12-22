import { GitMerge, GitPullRequest, GitPullRequestClosed, GitPullRequestDraft } from 'lucide-react'
import { Badge } from '../../../components/ui/Badge'
import type { PullRequest } from '../types'

const ICON_SIZE = 13

export function PullRequestStateBadge({ pullRequest }: { pullRequest: PullRequest }) {
  switch (pullRequest.state) {
    case 'Merged':
      return (
        <Badge tone="info" icon={<GitMerge size={ICON_SIZE} aria-hidden="true" />}>
          Merged
        </Badge>
      )
    case 'Closed':
      return (
        <Badge tone="danger" icon={<GitPullRequestClosed size={ICON_SIZE} aria-hidden="true" />}>
          Closed
        </Badge>
      )
    case 'Open':
      // A draft is an open pull request that isn't ready for review yet.
      return pullRequest.isDraft ? (
        <Badge icon={<GitPullRequestDraft size={ICON_SIZE} aria-hidden="true" />}>Draft</Badge>
      ) : (
        <Badge tone="success" icon={<GitPullRequest size={ICON_SIZE} aria-hidden="true" />}>
          Open
        </Badge>
      )
  }
}
