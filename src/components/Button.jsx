import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-primary text-white hover:bg-primary-dark shadow-[0_10px_30px_-12px_rgba(143,120,48,.7)]',
  outline: 'border border-primary text-primary-dark hover:bg-primary hover:text-white',
  light: 'bg-white/95 text-olive hover:bg-white',
  ghostLight: 'border border-white/60 text-white hover:bg-white hover:text-olive',
}

// One button for internal links (to), external links (href) and plain buttons.
export default function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const cls = `group/btn relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${styles[variant]} ${className}`
  const shine = <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-all duration-700 group-hover/btn:left-[150%]" />
  if (to) return <Link to={to} className={cls} {...props}>{shine}{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>{shine}{children}</a>
  return <button className={cls} {...props}>{shine}{children}</button>
}
