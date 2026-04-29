const joinClasses = (...classes) => classes.filter(Boolean).join(' ')

const tones = {
  active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  blocked: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  processing: 'bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  shipped: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
  delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  cancelled: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  failed: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  refunded: 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  'low-stock': 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  draft: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  Product: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/10 dark:text-fuchsia-300',
  User: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300',
  Order: 'bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300',
  Payment: 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
}

export function Badge({ children, tone, className }) {
  return (
    <span
      className={joinClasses(
        'inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize',
        tones[tone] || 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
        className,
      )}
    >
      {children}
    </span>
  )
}
