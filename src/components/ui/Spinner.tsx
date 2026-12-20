import { LoaderCircle } from 'lucide-react'
import styles from './Spinner.module.css'

interface SpinnerProps {
  size?: number
  label?: string
}

export function Spinner({ size = 20, label }: SpinnerProps) {
  return (
    <span className={styles.spinner} role={label ? 'status' : undefined}>
      <LoaderCircle size={size} aria-hidden="true" />
      {label && <span className="sr-only">{label}</span>}
    </span>
  )
}
