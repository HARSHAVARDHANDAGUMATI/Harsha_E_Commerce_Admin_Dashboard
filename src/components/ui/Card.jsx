const joinClasses = (...classes) => classes.filter(Boolean).join(' ')

export function Card({ children, className }) {
  return (
    <div
      className={joinClasses(
        'rounded-[28px] border border-indigo-100/60 bg-white/70 p-5 shadow-[0_24px_48px_rgba(99,102,241,0.08)] backdrop-blur dark:border-indigo-500/20 dark:bg-indigo-950/30 dark:shadow-[0_24px_48px_rgba(0,0,0,0.5)]',
        className,
      )}
    >
      {children}
    </div>
  )
}
