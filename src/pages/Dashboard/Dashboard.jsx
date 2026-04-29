import { TrendingUp } from 'lucide-react'
import { useFetch } from '../../hooks'
import { getAnalytics } from '../../services/analyticsService'
import { getOrders } from '../../services/orderService'
import { ChartSkeleton } from '../../components/loaders/ChartSkeleton'
import { TableSkeleton } from '../../components/loaders/TableSkeleton'
import { PageContainer } from '../../components/layout'
import { Badge, Card } from '../../components/ui'
import { formatCurrency, formatDate } from '../../utils'
import { DashboardCharts } from './DashboardCharts'
import { DashboardStats } from './DashboardStats'

export function Dashboard() {
  const analyticsState = useFetch(getAnalytics)
  const ordersState = useFetch(getOrders)

  if (analyticsState.loading || ordersState.loading) {
    return (
      <PageContainer title="Dashboard" subtitle="Your complete commerce command center.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index} className="h-40 animate-pulse bg-slate-100 dark:bg-slate-900" />
          ))}
        </div>
        <ChartSkeleton />
        <TableSkeleton rows={4} />
      </PageContainer>
    )
  }

  const analytics = analyticsState.data
  const recentOrders = ordersState.data.slice(0, 4)

  return (
    <PageContainer
      title="Dashboard"
      subtitle="Track revenue, orders, and growth momentum across your store."
      actions={
        <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 dark:bg-cyan-400 dark:text-slate-950">
          <TrendingUp size={18} />
          Revenue trending upward
        </div>
      }
    >
      <DashboardStats overview={analytics.overview} />
      <DashboardCharts analytics={analytics} />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-50">Recent Orders</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Latest transactions across your storefront.</p>
            </div>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex flex-col gap-3 rounded-2xl border border-slate-100 p-4 dark:border-slate-800 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="font-medium text-slate-950 dark:text-slate-100">{order.customer}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {order.id} · {formatDate(order.date)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={order.status}>{order.status}</Badge>
                  <span className="text-sm font-semibold text-slate-950 dark:text-slate-50">{formatCurrency(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-50">Top Products</h3>
          <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">Best performers by unit sales and revenue.</p>
          <div className="space-y-4">
            {analytics.topProducts.map((product, index) => (
              <div key={product.name} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-950 dark:text-slate-100">{product.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{product.sales} sales</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-950 dark:text-slate-50">{formatCurrency(product.revenue)}</p>
                    <p className="text-xs text-slate-400">#{index + 1}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageContainer>
  )
}
