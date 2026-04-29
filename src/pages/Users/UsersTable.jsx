import { Badge } from '../../components/ui'
import { DataTable, TableRow } from '../../components/tables'
import { formatCurrency, formatDate } from '../../utils'
import { UserActions } from './UserActions'

export function UsersTable({ users, onView, onToggleStatus }) {
  return (
    <>
      {/* Desktop View: Table */}
      <div className="hidden xl:block">
        <DataTable
          columns={['User', 'Role', 'Joined', 'Orders', 'Spent', 'Status', 'Actions']}
          data={users}
          renderRow={(user) => (
            <TableRow key={user.id}>
              <td className="px-5 py-4 font-medium text-slate-950 dark:text-slate-100">
                <div className="flex items-center gap-3">
                  <img className="h-11 w-11 rounded-2xl object-cover" src={user.avatar} alt={user.name} />
                  <div>
                    <p className="font-medium text-slate-950 dark:text-slate-100">{user.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{user.role}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{formatDate(user.joinedAt)}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{user.orders}</td>
              <td className="px-5 py-4 text-sm font-medium text-slate-900 dark:text-slate-100">{formatCurrency(user.spent)}</td>
              <td className="px-5 py-4">
                <Badge tone={user.status}>{user.status}</Badge>
              </td>
              <td className="px-5 py-4">
                <UserActions user={user} onView={onView} onToggleStatus={onToggleStatus} />
              </td>
            </TableRow>
          )}
          emptyMessage="No users match the current filters."
        />
      </div>

      {/* Mobile View: Cards */}
      <div className="grid gap-4 xl:hidden pb-32">
        {users.map((user) => (
          <div
            key={user.id}
            className="rounded-[28px] border border-white/60 bg-white/80 p-5 shadow-xl backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-950/80 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img className="h-12 w-12 rounded-2xl object-cover" src={user.avatar} alt={user.name} />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-950 dark:text-slate-100 truncate">{user.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              <Badge tone={user.status}>{user.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-y-3 border-t border-slate-100/50 pt-4 text-sm dark:border-slate-800/50">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Role</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{user.role}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Spent</span>
                <p className="font-medium text-slate-950 dark:text-slate-50 mt-0.5">{formatCurrency(user.spent)}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Orders</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{user.orders}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Joined</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{formatDate(user.joinedAt)}</p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100/50 dark:border-slate-800/50">
              <UserActions user={user} onView={onView} onToggleStatus={onToggleStatus} />
            </div>
          </div>
        ))}
        {users.length === 0 && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400 bg-white/80 dark:bg-slate-950/80 rounded-[28px] border border-white/60 dark:border-slate-800/50">
            No users match the current filters.
          </div>
        )}
      </div>
    </>
  )
}
