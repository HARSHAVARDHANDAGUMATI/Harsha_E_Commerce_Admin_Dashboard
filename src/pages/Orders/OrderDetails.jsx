import { Modal } from '../../components/ui'
import { formatCurrency, formatDate } from '../../utils'

export function OrderDetails({ order, isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} title={order?.id || 'Order details'} onClose={onClose}>
      {order ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Customer</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{order.customer}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Amount</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{formatCurrency(order.total)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Date</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{formatDate(order.date)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Tracking</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{order.tracking}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Products</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{order.products.join(', ')}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Shipping Address</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{order.shippingAddress}</p>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
