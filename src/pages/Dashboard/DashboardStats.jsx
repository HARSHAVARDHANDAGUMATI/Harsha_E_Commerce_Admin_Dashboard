import { ArrowUpRight, DollarSign, ShoppingBag, ShoppingCart, Users } from 'lucide-react'
import { Card } from '../../components/ui'
import { formatCurrency } from '../../utils'

const iconMap = {
  sales: DollarSign,
  revenue: ShoppingBag,
  orders: ShoppingCart,
  customers: Users,
}

export function DashboardStats({ overview }) {
  const stats = [
    { key: 'sales', label: 'Total Sales', value: formatCurrency(overview.sales), accent: 'from-cyan-400 to-blue-500' },
    { key: 'revenue', label: 'Net Revenue', value: formatCurrency(overview.revenue), accent: 'from-violet-400 to-fuchsia-500' },
    { key: 'orders', label: 'Orders', value: overview.orders.toLocaleString(), accent: 'from-amber-400 to-orange-500' },
    { key: 'customers', label: 'Customers', value: overview.customers.toLocaleString(), accent: 'from-emerald-400 to-teal-500' },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = iconMap[item.key]
        return (
          <Card key={item.key} className="relative overflow-hidden">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accent}`} />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-slate-50">{item.value}</p>
                <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <ArrowUpRight size={14} />
                  +{overview.growth}%
                </div>
              </div>
              <div className={`rounded-2xl bg-gradient-to-br p-3 text-white ${item.accent}`}>
                <Icon size={20} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
