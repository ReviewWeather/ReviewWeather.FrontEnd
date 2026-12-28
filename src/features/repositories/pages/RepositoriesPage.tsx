import { Card } from '../../../components/ui/Card'
import { PageHeader } from '../../../components/ui/PageHeader'
import { AddRepositoryForm } from '../components/AddRepositoryForm'
import { TrackedRepositories } from '../components/TrackedRepositories'
import styles from './RepositoriesPage.module.css'

export function RepositoriesPage() {
  return (
    <div className={styles.page}>
      <PageHeader
        title="Repositories"
        description="Choose the GitHub repositories ReviewWeather keeps an eye on. Their pull requests and reviews feed your team's review weather."
      />

      <Card className={styles.addCard}>
        <AddRepositoryForm />
      </Card>

      <TrackedRepositories />
    </div>
  )
}
