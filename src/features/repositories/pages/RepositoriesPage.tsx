import { Card } from '../../../components/ui/Card'
import { PageHeader } from '../../../components/ui/PageHeader'
import { AddRepositoryForm } from '../components/AddRepositoryForm'
import { RepositoryList } from '../components/RepositoryList'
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

      <section className={styles.section} aria-labelledby="tracked-heading">
        <h2 id="tracked-heading" className={styles.sectionTitle}>
          Tracked repositories
        </h2>
        <RepositoryList />
      </section>
    </div>
  )
}
