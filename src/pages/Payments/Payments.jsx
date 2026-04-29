import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PageContainer } from '../../components/layout'
import { TableSkeleton } from '../../components/loaders/TableSkeleton'
import { Card, Input, Select } from '../../components/ui'
import { useDebounce, useFetch } from '../../hooks'
import { getPayments } from '../../services/paymentService'
import { PAYMENT_METHOD_OPTIONS, PAYMENT_STATUS_OPTIONS } from '../../utils'
import { TransactionsTable } from './TransactionsTable'

export function Payments() {
  const { data = [], loading } = useFetch(getPayments)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [method, setMethod] = useState('all')
  const debouncedQuery = useDebounce(query)

  const filteredPayments = useMemo(() => {
    return data.filter((payment) => {
      const matchesQuery = [payment.id, payment.orderId, payment.customer].some((value) =>
        value.toLowerCase().includes(debouncedQuery.toLowerCase()),
      )
      const matchesStatus = status === 'all' || payment.status === status
      const matchesMethod = method === 'all' || payment.method === method
      return matchesQuery && matchesStatus && matchesMethod
    })
  }, [data, debouncedQuery, status, method])

  return (
    <PageContainer title="Payments & Transactions" subtitle="Review payment history, references, and transaction health.">
      <Card className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
        <Input icon={Search} placeholder="Search payment, order, or customer" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select value={status} onChange={(event) => setStatus(event.target.value)}>
          {PAYMENT_STATUS_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item === 'all' ? 'All Statuses' : item}
            </option>
          ))}
        </Select>
        <Select value={method} onChange={(event) => setMethod(event.target.value)}>
          {PAYMENT_METHOD_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item === 'all' ? 'All Methods' : item}
            </option>
          ))}
        </Select>
      </Card>

      {loading ? <TableSkeleton /> : <TransactionsTable payments={filteredPayments} />}
    </PageContainer>
  )
}
