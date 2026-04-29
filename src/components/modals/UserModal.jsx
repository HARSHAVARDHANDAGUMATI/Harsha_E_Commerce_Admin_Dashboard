import { Modal } from '../ui'

export function UserModal({ isOpen, user, onClose }) {
  return (
    <Modal isOpen={isOpen} title={user?.name || 'User details'} onClose={onClose}>
      {user ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{user.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Location</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{user.location}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Role</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{user.role}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Orders</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{user.orders}</p>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
