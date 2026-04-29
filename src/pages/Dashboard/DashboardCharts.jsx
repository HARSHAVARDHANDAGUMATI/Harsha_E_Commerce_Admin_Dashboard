import { OrdersChart, RevenueChart, SalesChart } from '../../components/charts'

export function DashboardCharts({ analytics }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
      <SalesChart data={analytics.revenueTrend} />
      <OrdersChart data={analytics.salesByCategory} />
      <div className="xl:col-span-2">
        <RevenueChart data={analytics.revenueTrend} />
      </div>
    </div>
  )
}
