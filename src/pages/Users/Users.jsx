import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Search } from 'lucide-react'
import { Alert } from '../../components/feedback/Alert'
import { PageContainer } from '../../components/layout'
import { TableSkeleton } from '../../components/loaders/TableSkeleton'
import { UserModal } from '../../components/modals/UserModal'
import { Card, Input, Select } from '../../components/ui'
import { useDebounce, useFetch } from '../../hooks'
import { getUsers } from '../../services/userService'
import { USER_STATUS_OPTIONS } from '../../utils'
import { UsersTable } from './UsersTable'

export function Users() {
  const { data = [], loading, error, setData } = useFetch(getUsers)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)
  const debouncedQuery = useDebounce(query)

  const filteredUsers = useMemo(() => {
    return data.filter((user) => {
      const matchesQuery = [user.name, user.email, user.id].some((value) =>
        value.toLowerCase().includes(debouncedQuery.toLowerCase()),
      )
      const matchesStatus = status === 'all' || user.status === status
      return matchesQuery && matchesStatus
    })
  }, [data, debouncedQuery, status])

  const toggleUserStatus = (userId) => {
    setData((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              status: user.status === 'active' ? 'blocked' : 'active',
            }
          : user,
      ),
    )
    toast.success('User status updated successfully.')
  }

  return (
    <PageContainer title="User Management" subtitle="Monitor activity, search customers, and manage account access.">
      <Card className="grid gap-4 md:grid-cols-[1fr_220px]">
        <Input icon={Search} placeholder="Search by user, email, or ID" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select value={status} onChange={(event) => setStatus(event.target.value)}>
          {USER_STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === 'all' ? 'All Statuses' : option}
            </option>
          ))}
        </Select>
      </Card>

      {error ? <Alert message={error} /> : null}
      {loading ? (
        <TableSkeleton />
      ) : (
        <UsersTable users={filteredUsers} onView={setSelectedUser} onToggleStatus={toggleUserStatus} />
      )}

      <UserModal isOpen={Boolean(selectedUser)} user={selectedUser} onClose={() => setSelectedUser(null)} />
    </PageContainer>
  )
}
