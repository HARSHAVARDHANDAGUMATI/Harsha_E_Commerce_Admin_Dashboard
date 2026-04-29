import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Search } from 'lucide-react'
import { PageContainer } from '../../components/layout'
import { TableSkeleton } from '../../components/loaders/TableSkeleton'
import { Card, Input, Select } from '../../components/ui'
import { useDebounce, useFetch } from '../../hooks'
import { getOrders } from '../../services/orderService'
import { ORDER_STATUS_OPTIONS } from '../../utils'
import { OrderDetails } from './OrderDetails'
import { OrdersTable } from './OrdersTable'

export function Orders() {
  const { data = [], loading, setData } = useFetch(getOrders)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const debouncedQuery = useDebounce(query)

  const filteredOrders = useMemo(() => {
    return data.filter((order) => {
      const matchesQuery = [order.id, order.customer, order.customerEmail].some((value) =>
        value.toLowerCase().includes(debouncedQuery.toLowerCase()),
      )
      const matchesStatus = status === 'all' || order.status === status
      return matchesQuery && matchesStatus
    })
  }, [data, debouncedQuery, status])

  const handleStatusChange = (orderId, nextStatus) => {
    setData((currentOrders) =>
      currentOrders.map((order) => (order.id === orderId ? { ...order, status: nextStatus } : order)),
    )
    toast.success('Order status updated.')
  }

  return (
    <PageContainer title="Orders" subtitle="Track fulfillment progress, update status, and inspect order details.">
      <Card className="grid gap-4 md:grid-cols-[1fr_220px]">
        <Input icon={Search} placeholder="Search orders by ID or customer" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select value={status} onChange={(event) => setStatus(event.target.value)}>
          {ORDER_STATUS_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item === 'all' ? 'All Statuses' : item}
            </option>
          ))}
        </Select>
      </Card>

      {loading ? (
        <TableSkeleton />
      ) : (
        <OrdersTable orders={filteredOrders} onView={setSelectedOrder} onStatusChange={handleStatusChange} />
      )}

      <OrderDetails order={selectedOrder} isOpen={Boolean(selectedOrder)} onClose={() => setSelectedOrder(null)} />
    </PageContainer>
  )
}
