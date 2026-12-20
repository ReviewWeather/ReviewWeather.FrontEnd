import { useId, useState, type FormEvent } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { ApiError } from '../../../api/client'
import { toErrorMessage } from '../../../api/errors'
import { Button } from '../../../components/ui/Button'
import { Notice } from '../../../components/ui/Notice'
import { parseRepositoryInput } from '../parseRepositoryInput'
import { useAddRepository } from '../queries'
import styles from './AddRepositoryForm.module.css'

export function AddRepositoryForm() {
  const inputId = useId()
  const hintId = useId()
  const [input, setInput] = useState('')
  const [inputError, setInputError] = useState<string | null>(null)
  const addRepository = useAddRepository()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const request = parseRepositoryInput(input)
    if (!request) {
      setInputError('Use the form owner/name, for example dotnet/aspnetcore, or paste a GitHub URL.')
      return
    }

    setInputError(null)
    addRepository.mutate(request, {
      onSuccess: () => setInput(''),
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className={styles.label}>
        GitHub repository
      </label>

      <div className={styles.row}>
        <input
          id={inputId}
          className={styles.input}
          value={input}
          onChange={(event) => {
            setInput(event.target.value)
            setInputError(null)
          }}
          placeholder="owner/name or https://github.com/owner/name"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={inputError ? true : undefined}
          aria-describedby={hintId}
        />
        <Button type="submit" isLoading={addRepository.isPending} icon={<Plus size={16} aria-hidden="true" />}>
          Track repository
        </Button>
      </div>

      <p id={hintId} className={inputError ? styles.error : styles.hint}>
        {inputError ?? 'ReviewWeather checks the repository on GitHub before it starts tracking it.'}
      </p>

      <div aria-live="polite">
        {addRepository.isSuccess && (
          <Notice
            tone="success"
            title={`Now tracking ${addRepository.data.owner}/${addRepository.data.name}`}
            actions={
              <Link to={`/repositories/${addRepository.data.id}`} className={styles.noticeLink}>
                Open <ArrowRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            Its pull requests will show up after the first sync.
          </Notice>
        )}

        {addRepository.isError && <AddRepositoryError error={addRepository.error} />}
      </div>
    </form>
  )
}

/** Each backend outcome (404 / 409 / 400 / other) gets its own wording. */
function AddRepositoryError({ error }: { error: Error }) {
  const { title, detail } = toErrorMessage(error)
  const isAlreadyTracked = error instanceof ApiError && error.status === 409

  return (
    <Notice tone={isAlreadyTracked ? 'info' : 'danger'} title={title}>
      {detail}
    </Notice>
  )
}
