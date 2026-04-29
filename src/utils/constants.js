import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from 'lucide-react'

export const STORAGE_KEYS = {
  theme: 'commerce-admin-theme-v2',
  lastVisitedPage: 'commerce-admin-last-page',
}

export const ROUTES = {
  dashboard: '/',
  users: '/users',
  products: '/products',
  orders: '/orders',
  payments: '/payments',
  analytics: '/analytics',
  settings: '/settings',
}

export const NAV_ITEMS = [
  { label: 'Dashboard', path: ROUTES.dashboard, icon: LayoutDashboard },
  { label: 'Users', path: ROUTES.users, icon: Users },
  { label: 'Products', path: ROUTES.products, icon: Package },
  { label: 'Orders', path: ROUTES.orders, icon: ShoppingCart },
  { label: 'Payments', path: ROUTES.payments, icon: CreditCard },
  { label: 'Analytics', path: ROUTES.analytics, icon: BarChart3 },
  { label: 'Settings', path: ROUTES.settings, icon: Settings },
]

export const PRODUCT_CATEGORIES = [
  'All Categories',
  'Fashion',
  'Electronics',
  'Home Decor',
  'Sports',
  'Furniture',
  'Beauty',
]

export const USER_STATUS_OPTIONS = ['all', 'active', 'blocked']
export const PRODUCT_STATUS_OPTIONS = ['all', 'active', 'low-stock', 'draft']
export const ORDER_STATUS_OPTIONS = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled']
export const PAYMENT_STATUS_OPTIONS = ['all', 'completed', 'pending', 'failed', 'refunded']
export const PAYMENT_METHOD_OPTIONS = ['all', 'Credit Card', 'UPI', 'PayPal', 'Apple Pay', 'Bank Transfer']
export const ANALYTICS_RANGE_OPTIONS = ['Last 7 days', 'Last 30 days', 'Quarterly', 'Yearly']

export const CHART_COLORS = ['#ff6b6b', '#f59e0b', '#0ea5e9', '#14b8a6', '#8b5cf6', '#f97316']
