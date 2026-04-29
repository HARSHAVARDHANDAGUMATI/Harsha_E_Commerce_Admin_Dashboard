import { Input } from '../../components/ui'

export function ProfileForm({ profile, onChange }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Input placeholder="Full name" value={profile.name} onChange={(event) => onChange('name', event.target.value)} />
      <Input placeholder="Email" value={profile.email} onChange={(event) => onChange('email', event.target.value)} />
      <Input placeholder="Phone" value={profile.phone} onChange={(event) => onChange('phone', event.target.value)} />
      <Input placeholder="Company" value={profile.company} onChange={(event) => onChange('company', event.target.value)} />
    </div>
  )
}
