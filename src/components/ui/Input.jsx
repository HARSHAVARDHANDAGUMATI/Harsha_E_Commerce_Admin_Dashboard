const joinClasses = (...classes) => classes.filter(Boolean).join(' ')

export function Input({ icon: Icon, className, ...props }) {
  return (
    <div className="relative">
      {Icon ? (
        <Icon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
      ) : null}
      <input
        className={joinClasses(
          'w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-cyan-500/10',
          Icon && 'pl-10',
          className,
        )}
        {...props}
      />
    </div>
  )
}
