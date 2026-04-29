import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header, Sidebar } from '../components/layout'
import { useDashboardStore, useThemeStore } from '../store'

function ThemeSync() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return null
}

export function MainLayout() {
  const location = useLocation()
  const setLastVisitedPage = useDashboardStore((state) => state.setLastVisitedPage)

  useEffect(() => {
    setLastVisitedPage(location.pathname)
  }, [location.pathname, setLastVisitedPage])

  return (
    <div className="min-h-screen text-slate-900 transition-colors dark:text-slate-100">
      <ThemeSync />
      <div className="mx-auto flex min-h-screen max-w-[1700px]">
        <Sidebar />
        <main className="min-w-0 flex-1 p-4 md:p-6 xl:p-8">
          <Header />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
