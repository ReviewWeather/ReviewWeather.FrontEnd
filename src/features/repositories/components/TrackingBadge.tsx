import { Badge } from '../../../components/ui/Badge'

export function TrackingBadge({ isTracked }: { isTracked: boolean }) {
  return isTracked ? <Badge tone="success">Tracked</Badge> : <Badge>Paused</Badge>
}
