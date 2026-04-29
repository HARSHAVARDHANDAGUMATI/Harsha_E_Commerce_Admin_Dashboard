import { useCallback } from 'react'
import { Search, Menu, Moon, Sun } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useDebounce, useFetch } from '../../hooks'
import { getGlobalSearchResults } from '../../services/analyticsService'
import { useDashboardStore, useThemeStore } from '../../store'
import { Badge, Card, Input, Toggle } from '../ui'

export function Header() {
  const navigate = useNavigate()
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const globalSearch = useDashboardStore((state) => state.globalSearch)
  const setGlobalSearch = useDashboardStore((state) => state.setGlobalSearch)
  const setMobileSidebarOpen = useDashboardStore((state) => state.setMobileSidebarOpen)
  const debouncedQuery = useDebounce(globalSearch, 350)
  const searchFetcher = useCallback(() => getGlobalSearchResults(debouncedQuery), [debouncedQuery])
  const { data: results = [] } = useFetch(searchFetcher)

  return (
    <header className="relative z-30 mb-6 rounded-[28px] border border-indigo-100/60 bg-white/60 p-4 shadow-[0_12px_40px_rgba(99,102,241,0.08)] backdrop-blur dark:border-indigo-500/20 dark:bg-indigo-950/40 dark:shadow-none">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Mobile view wrapper: single row for Hamburger, Search, Toggle */}
        <div className="flex items-center justify-between gap-3 xl:hidden w-full">
          <button
            type="button"
            className="rounded-2xl border border-slate-200 p-3 text-slate-600 dark:border-slate-700 dark:text-slate-200 flex-shrink-0 focus:outline-none"
            onClick={() => setMobileSidebarOpen(true)}
          >
            <Menu size={18} />
          </button>
          
          <div className="relative flex-1 min-w-0 max-w-full">
            <Input
              icon={Search}
              value={globalSearch}
              onChange={(event) => setGlobalSearch(event.target.value)}
              placeholder="Search..."
              className="!py-2 !h-11"
            />
            {debouncedQuery ? (
              <Card className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-40 space-y-3 p-3">
                {results.length ? (
                  results.map((result) => (
                    <button
                      key={`${result.type}-${result.id}`}
                      type="button"
                      className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-900"
                      onClick={() => {
                        navigate(result.path)
                        setGlobalSearch('')
                      }}
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{result.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{result.subtitle}</p>
                      </div>
                      <Badge tone={result.type}>{result.type}</Badge>
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">No matching records found.</p>
                )}
              </Card>
            ) : null}
          </div>

          <div className="flex-shrink-0">
            <Toggle enabled={theme === 'dark'} onChange={toggleTheme} />
          </div>
        </div>

        {/* Desktop view wrapper: hidden on mobile, restored on XL */}
        <div className="hidden xl:flex xl:w-full xl:items-center xl:justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back</p>
            <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-50">Dagumati Harsha Vardhan</h2>
          </div>

          <div className="flex items-center gap-4 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1">
              <Input
                icon={Search}
                value={globalSearch}
                onChange={(event) => setGlobalSearch(event.target.value)}
                placeholder="Search users, products, orders, payments..."
              />
              {debouncedQuery ? (
                <Card className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-40 space-y-3 p-3">
                  {results.length ? (
                    results.map((result) => (
                      <button
                        key={`${result.type}-${result.id}`}
                        type="button"
                        className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-900"
                        onClick={() => {
                          navigate(result.path)
                          setGlobalSearch('')
                        }}
                      >
                        <div>
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{result.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{result.subtitle}</p>
                        </div>
                        <Badge tone={result.type}>{result.type}</Badge>
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">No matching records found.</p>
                  )}
                </Card>
              ) : null}
            </div>

            <Toggle enabled={theme === 'dark'} onChange={toggleTheme} />

            <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25">
              Growth +18.4%
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
