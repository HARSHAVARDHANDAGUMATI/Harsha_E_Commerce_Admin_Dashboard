import { MoonStar } from 'lucide-react'
import { Toggle } from '../../components/ui'

export function ThemeSettings({ isDarkMode, onToggle }) {
  return (
    <div className="flex items-center justify-between rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-3 text-white dark:bg-cyan-400 dark:text-slate-950">
          <MoonStar size={18} />
        </div>
        <div>
          <p className="font-medium text-slate-950 dark:text-slate-100">Dark Mode</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Stored locally so your theme persists.</p>
        </div>
      </div>
      <Toggle enabled={isDarkMode} onChange={onToggle} />
    </div>
  )
}
