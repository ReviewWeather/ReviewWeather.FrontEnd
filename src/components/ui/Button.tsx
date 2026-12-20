import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { Spinner } from './Spinner'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'medium' | 'small'

interface StyleProps {
  variant?: Variant
  size?: Size
}

function classNames({ variant = 'primary', size = 'medium' }: StyleProps, extra?: string) {
  return [styles.button, styles[variant], size === 'small' && styles.small, extra]
    .filter(Boolean)
    .join(' ')
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, StyleProps {
  /** Shows a spinner and disables the button while an action is running. */
  isLoading?: boolean
  icon?: ReactNode
}

export function Button({
  variant,
  size,
  isLoading = false,
  icon,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classNames({ variant, size }, className)}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading ? <Spinner size={16} /> : icon}
      {children}
    </button>
  )
}

interface ButtonLinkProps extends LinkProps, StyleProps {
  icon?: ReactNode
}

/** A router link that looks like a button. */
export function ButtonLink({ variant, size, icon, className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={classNames({ variant, size }, className)} {...rest}>
      {icon}
      {children}
    </Link>
  )
}
