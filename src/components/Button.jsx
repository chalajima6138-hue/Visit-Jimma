import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-cherry text-white hover:bg-cherry-deep',
  outline: 'border border-ink/70 text-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-ink hover:bg-blush',
  outlineLight: 'border border-white/80 text-white hover:bg-white hover:text-ink',
}

/** Renders a router link with `to`, an anchor with `href`, otherwise a button. */
function Button({ children, variant = 'primary', to, href, className = '', type = 'button', ...props }) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-center font-semibold transition-colors duration-200 ${VARIANTS[variant]} ${className}`

  if (to) return <Link to={to} viewTransition className={classes} {...props}>{children}</Link>
  if (href) return <a href={href} className={classes} {...props}>{children}</a>
  return <button type={type} className={classes} {...props}>{children}</button>
}

export default Button
