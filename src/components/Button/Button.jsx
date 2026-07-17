import { forwardRef } from 'react'
import styles from './Button.module.css'

/**
 * Shared Button component.
 *
 * Renders a <button> by default, or an <a> when an `href` prop is supplied,
 * so the same visual component can serve both actions and navigational CTAs.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {'primary'|'secondary'|'ghost'} [props.variant]
 * @param {'sm'|'md'|'lg'} [props.size]
 * @param {string} [props.href] - if present, renders an anchor instead of a button
 * @param {'button'|'submit'|'reset'} [props.type]
 * @param {string} [props.className]
 */
const Button = forwardRef(function Button(
  { children, variant = 'primary', size = 'md', href, type = 'button', className = '', ...rest },
  ref,
) {
  const classNames = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a ref={ref} href={href} className={classNames} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button ref={ref} type={type} className={classNames} {...rest}>
      {children}
    </button>
  )
})

export default Button
