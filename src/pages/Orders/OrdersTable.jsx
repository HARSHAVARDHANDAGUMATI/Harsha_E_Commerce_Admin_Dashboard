import { Eye } from 'lucide-react'
import { Badge, Button, Select } from '../../components/ui'
import { DataTable, TableRow } from '../../components/tables'
import { formatCurrency, formatDate } from '../../utils'

export function OrdersTable({ orders, onView, onStatusChange }) {
  return (
    <>
      {/* Desktop View: Table */}
      <div className="hidden xl:block">
        <DataTable
          columns={['Order', 'Customer', 'Items', 'Amount', 'Payment', 'Date', 'Status', 'Actions']}
          data={orders}
          renderRow={(order) => (
            <TableRow key={order.id}>
              <td className="px-5 py-4 font-medium text-slate-950 dark:text-slate-100">{order.id}</td>
              <td className="px-5 py-4">
                <p className="text-sm font-medium text-slate-950 dark:text-slate-100">{order.customer}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{order.customerEmail}</p>
              </td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{order.items}</td>
              <td className="px-5 py-4 text-sm font-medium text-slate-950 dark:text-slate-100">{formatCurrency(order.total)}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{order.paymentMethod}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{formatDate(order.date)}</td>
              <td className="px-5 py-4">
                <Select className="min-w-[140px]" value={order.status} onChange={(event) => onStatusChange(order.id, event.target.value)}>
                  {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </Select>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <Badge tone={order.status}>{order.status}</Badge>
                  <Button type="button" size="sm" variant="ghost" onClick={() => onView(order)}>
                    <Eye size={16} />
                  </Button>
                </div>
              </td>
            </TableRow>
          )}
          emptyMessage="No orders match the current filters."
        />
      </div>

      {/* Mobile View: Cards */}
      <div className="grid gap-4 xl:hidden pb-32">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-[28px] border border-white/60 bg-white/80 p-5 shadow-xl backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-950/80 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-slate-950 dark:text-slate-100 truncate">{order.id}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{order.customer}</p>
              </div>
              <Badge tone={order.status}>{order.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-y-3 border-t border-slate-100/50 pt-4 text-sm dark:border-slate-800/50">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Items</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{order.items}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Amount</span>
                <p className="font-medium text-slate-950 dark:text-slate-50 mt-0.5">{formatCurrency(order.total)}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Payment</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{order.paymentMethod}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Date</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{formatDate(order.date)}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100/50 dark:border-slate-800/50">
              <Select
                className="min-w-[140px]"
                value={order.status}
                onChange={(event) => onStatusChange(order.id, event.target.value)}
              >
                {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </Select>
              <Button type="button" size="sm" variant="ghost" onClick={() => onView(order)}>
                <Eye size={16} />
              </Button>
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400 bg-white/80 dark:bg-slate-950/80 rounded-[28px] border border-white/60 dark:border-slate-800/50">
            No orders match the current filters.
          </div>
        )}
      </div>
    </>
  )
}
