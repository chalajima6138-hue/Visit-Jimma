import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-forest text-white border border-forest hover:bg-deep-green hover:border-deep-green shadow-xs',
  secondary:
    'bg-transparent text-forest border border-forest/80 hover:bg-forest hover:text-white',
  outlineLight:
    'bg-transparent text-white border border-white/80 hover:bg-white hover:text-forest',
  gold:
    'bg-gold text-forest border border-gold hover:bg-gold/90 font-semibold shadow-xs',
  ghost:
    'bg-transparent text-forest border border-transparent hover:bg-surface',
}

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs tracking-wide',
  md: 'px-6 py-3 text-sm tracking-wide',
  lg: 'px-7 py-3.5 text-sm sm:text-base tracking-wide',
}

/**
 * Reusable editorial button component.
 * Renders as a React Router <Link> when `to` is provided,
 * an <a> tag when `href` is provided, or a native <button> otherwise.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-sm font-sans font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none'

  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
