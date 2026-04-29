const joinClasses = (...classes) => classes.filter(Boolean).join(' ')

export function Select({ className, children, ...props }) {
  return (
    <select
      className={joinClasses(
        'w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-cyan-500/10',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}
