import { Eye, ShieldAlert, ShieldCheck } from 'lucide-react'
import { Button } from '../../components/ui'

export function UserActions({ user, onView, onToggleStatus }) {
  return (
    <div className="flex items-center gap-2">
      <Button type="button" variant="ghost" size="sm" onClick={() => onView(user)}>
        <Eye size={16} />
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => onToggleStatus(user.id)}>
        {user.status === 'active' ? <ShieldAlert size={16} /> : <ShieldCheck size={16} />}
      </Button>
    </div>
  )
}
