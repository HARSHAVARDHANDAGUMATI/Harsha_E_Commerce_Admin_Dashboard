const joinClasses = (...classes) => classes.filter(Boolean).join(' ')

const variants = {
  primary: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/30 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300',
  secondary: 'bg-white/80 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700 dark:hover:bg-slate-800',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70',
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  ...props
}) {
  return (
    <button
      className={joinClasses(
        'inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-60',
        size === 'sm' ? 'px-3 py-2 text-sm' : 'px-4 py-2.5 text-sm',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
