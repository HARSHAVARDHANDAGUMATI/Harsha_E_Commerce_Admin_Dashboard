import { Input } from '../../components/ui'

export function PasswordForm({ values, onChange }) {
  return (
    <div className="grid gap-4">
      <Input type="password" placeholder="Current password" value={values.currentPassword} onChange={(event) => onChange('currentPassword', event.target.value)} />
      <Input type="password" placeholder="New password" value={values.newPassword} onChange={(event) => onChange('newPassword', event.target.value)} />
      <Input type="password" placeholder="Confirm new password" value={values.confirmPassword} onChange={(event) => onChange('confirmPassword', event.target.value)} />
    </div>
  )
}
