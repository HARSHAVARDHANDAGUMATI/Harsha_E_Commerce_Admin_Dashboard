import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useDashboardStore } from '../../store'
import { NAV_ITEMS } from '../../utils'

function SidebarContent({ onItemClick }) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-fuchsia-500 text-white shadow-lg shadow-cyan-500/30">
          <Sparkles size={22} />
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-950 dark:text-slate-50">CommerceOS</p>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Admin Suite</p>
        </div>
      </div>

      <nav className="space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onItemClick}
              className={({ isActive }) =>
                joinClasses(
                  'group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/30 dark:bg-cyan-400 dark:text-slate-950'
                    : 'text-slate-500 hover:bg-white/80 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-slate-50',
                )
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="mt-auto rounded-[24px] bg-gradient-to-br from-slate-950 via-slate-800 to-cyan-600 p-5 text-white">
        <p className="text-sm font-semibold">Performance Insight</p>
        <p className="mt-2 text-sm text-white/70">Revenue is up 18.4% this month. Keep pushing the winning categories.</p>
      </div>
    </div>
  )
}

export function Sidebar() {
  const mobileSidebarOpen = useDashboardStore((state) => state.mobileSidebarOpen)
  const setMobileSidebarOpen = useDashboardStore((state) => state.setMobileSidebarOpen)

  return (
    <>
      <aside className="sticky top-0 h-screen overflow-y-auto hidden w-72 shrink-0 border-r border-indigo-100/60 bg-white/40 p-6 backdrop-blur xl:block dark:border-indigo-500/10 dark:bg-indigo-950/20">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileSidebarOpen ? (
          <motion.div
            className="fixed inset-0 z-40 bg-slate-950/45 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <motion.aside
              className="h-full w-72 bg-white/90 p-6 backdrop-blur-lg dark:bg-indigo-950/90"
              initial={{ x: -32 }}
              animate={{ x: 0 }}
              exit={{ x: -32 }}
              onClick={(event) => event.stopPropagation()}
            >
              <SidebarContent onItemClick={() => setMobileSidebarOpen(false)} />
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
const joinClasses = (...classes) => classes.filter(Boolean).join(' ')
