import { AlertTriangle } from 'lucide-react'

export function Alert({ message }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
      <AlertTriangle size={18} />
      <span>{message}</span>
    </div>
  )
}
