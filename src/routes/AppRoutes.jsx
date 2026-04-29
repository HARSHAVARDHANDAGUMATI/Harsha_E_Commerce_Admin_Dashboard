import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'

const Dashboard = lazy(() => import('../pages/Dashboard/Dashboard').then((module) => ({ default: module.Dashboard })))
const Users = lazy(() => import('../pages/Users/Users').then((module) => ({ default: module.Users })))
const Products = lazy(() => import('../pages/Products/Products').then((module) => ({ default: module.Products })))
const Orders = lazy(() => import('../pages/Orders/Orders').then((module) => ({ default: module.Orders })))
const Payments = lazy(() => import('../pages/Payments/Payments').then((module) => ({ default: module.Payments })))
const Analytics = lazy(() => import('../pages/Analytics/Analytics').then((module) => ({ default: module.Analytics })))
const Settings = lazy(() => import('../pages/Settings/Settings').then((module) => ({ default: module.Settings })))

function RouteLoader() {
  return <div className="rounded-[28px] bg-white/70 p-10 text-sm text-slate-500 shadow-sm dark:bg-slate-950/70 dark:text-slate-300">Loading dashboard section...</div>
}

function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route element={<MainLayout />} path="/">
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="payments" element={<Payments />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
