import styles from './Skeleton.module.css'

interface SkeletonProps {
  width?: string
  height?: string
}

/** A grey shimmering placeholder shown while data is loading. */
export function Skeleton({ width = '100%', height = '1rem' }: SkeletonProps) {
  return <span className={styles.skeleton} style={{ width, height }} aria-hidden="true" />
}
