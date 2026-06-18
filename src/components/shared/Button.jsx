const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none active:scale-[0.985] disabled:opacity-60 disabled:pointer-events-none'

const sizes = {
  md: 'min-h-[52px] px-6 py-3 text-base',
  lg: 'min-h-[60px] px-8 py-4 text-lg',
}

const variants = {
  // Sunrise Orange primary — the conversion button.
  primary:
    'bg-sunrise text-white shadow-brand hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-12px_rgba(249,115,22,0.6)]',
  // Navy for contrast on the dawn gradient (final CTA).
  navy: 'bg-navy text-white shadow-lg hover:-translate-y-0.5 hover:bg-[#0a1733]',
  // Ghost on dark backgrounds.
  ghostDark:
    'border-2 border-white/70 text-white hover:bg-white/10 hover:border-white',
  // Ghost on light backgrounds.
  ghostLight:
    'border-2 border-ink/20 text-ink hover:bg-ink/5 hover:border-ink/40',
}

export default function Button({
  as = 'a',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Tag = as
  return (
    <Tag
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
