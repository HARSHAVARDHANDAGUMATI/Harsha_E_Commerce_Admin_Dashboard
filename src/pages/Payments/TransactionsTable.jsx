import { Badge } from '../../components/ui'
import { DataTable, TableRow } from '../../components/tables'
import { formatCurrency, formatDate } from '../../utils'

export function TransactionsTable({ payments }) {
  return (
    <>
      {/* Desktop View: Table */}
      <div className="hidden xl:block">
        <DataTable
          columns={['Payment ID', 'Order', 'Customer', 'Amount', 'Method', 'Date', 'Status']}
          data={payments}
          renderRow={(payment) => (
            <TableRow key={payment.id}>
              <td className="px-5 py-4 font-medium text-slate-950 dark:text-slate-100">{payment.id}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{payment.orderId}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{payment.customer}</td>
              <td className="px-5 py-4 text-sm font-medium text-slate-950 dark:text-slate-100">{formatCurrency(payment.amount)}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{payment.method}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{formatDate(payment.date)}</td>
              <td className="px-5 py-4">
                <Badge tone={payment.status}>{payment.status}</Badge>
              </td>
            </TableRow>
          )}
          emptyMessage="No transactions match the current filters."
        />
      </div>

      {/* Mobile View: Cards */}
      <div className="grid gap-4 xl:hidden pb-32">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="rounded-[28px] border border-white/60 bg-white/80 p-5 shadow-xl backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-950/80 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-slate-950 dark:text-slate-100 truncate">{payment.id}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{payment.orderId}</p>
              </div>
              <Badge tone={payment.status}>{payment.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-y-3 border-t border-slate-100/50 pt-4 text-sm dark:border-slate-800/50">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Customer</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{payment.customer}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Amount</span>
                <p className="font-medium text-slate-950 dark:text-slate-50 mt-0.5">{formatCurrency(payment.amount)}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Method</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{payment.method}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Date</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{formatDate(payment.date)}</p>
              </div>
            </div>
          </div>
        ))}
        {payments.length === 0 && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400 bg-white/80 dark:bg-slate-950/80 rounded-[28px] border border-white/60 dark:border-slate-800/50">
            No transactions match the current filters.
          </div>
        )}
      </div>
    </>
  )
}
