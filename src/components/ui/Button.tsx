import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'outline'
  children: ReactNode
}

const base =
  'group inline-flex h-12 items-center gap-3 rounded-full px-6 font-sans text-sm font-semibold transition duration-300'

const variants = {
  primary: 'bg-violet text-bright shadow-lg shadow-violet/30 hover:-translate-y-0.5 hover:bg-teal hover:text-bright',
  outline:
    'border-2 border-violet/60 text-ivory hover:border-teal hover:bg-violet/20 hover:text-bright shadow-md shadow-violet/15 hover:shadow-teal/25 hover:-translate-y-0.5',
} as const

/** Link styled as a button – the site's call-to-action element. */
function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  )
}

export default Button
