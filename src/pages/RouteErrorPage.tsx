import { CloudLightning } from 'lucide-react'
import { useRouteError } from 'react-router'
import { ButtonLink } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import styles from './RouteErrorPage.module.css'

/** Shown when a page crashes while rendering, instead of a blank screen. */
export function RouteErrorPage() {
  const error = useRouteError()
  const message = error instanceof Error ? error.message : undefined

  return (
    <div className={styles.page}>
      <EmptyState
        icon={<CloudLightning size={22} />}
        title="A storm hit this page"
        actions={<ButtonLink to="/repositories">Back to repositories</ButtonLink>}
      >
        Something went wrong while showing this page.{message && ` (${message})`}
      </EmptyState>
    </div>
  )
}
