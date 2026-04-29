import { ResponsiveContainer, BarChart, Bar, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from '../ui'

export function RevenueChart({ data, title = 'Revenue vs Profit' }) {
  return (
    <Card className="h-full">
      <h3 className="mb-4 text-lg font-semibold text-slate-950 dark:text-slate-50">{title}</h3>
      <div className="h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.15} />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" align="center" />
            <Bar dataKey="revenue" fill="#8b5cf6" radius={[10, 10, 0, 0]} />
            <Bar dataKey="profit" fill="#14b8a6" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
