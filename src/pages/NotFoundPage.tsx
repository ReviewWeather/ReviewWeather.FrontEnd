import { CloudFog } from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'

export function NotFoundPage() {
  return (
    <EmptyState
      icon={<CloudFog size={22} />}
      title="This page got lost in the fog"
      actions={<ButtonLink to="/repositories">Back to repositories</ButtonLink>}
    >
      The address doesn&apos;t match any page in ReviewWeather.
    </EmptyState>
  )
}
