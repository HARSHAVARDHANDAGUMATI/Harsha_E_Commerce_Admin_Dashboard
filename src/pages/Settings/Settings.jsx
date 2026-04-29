import { useState } from 'react'
import toast from 'react-hot-toast'
import { Button, Card } from '../../components/ui'
import { PageContainer } from '../../components/layout'
import { useAuthStore, useThemeStore } from '../../store'
import { validatePasswordChange } from '../../utils'
import { PasswordForm } from './PasswordForm'
import { ProfileForm } from './ProfileForm'
import { ThemeSettings } from './ThemeSettings'

export function Settings() {
  const profile = useAuthStore((state) => state.profile)
  const updateProfile = useAuthStore((state) => state.updateProfile)
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const [profileDraft, setProfileDraft] = useState(profile)
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const handleProfileChange = (field, value) => {
    setProfileDraft((current) => ({ ...current, [field]: value }))
  }

  const handlePasswordChange = (field, value) => {
    setPasswords((current) => ({ ...current, [field]: value }))
  }

  const saveProfile = () => {
    updateProfile(profileDraft)
    toast.success('Profile updated successfully.')
  }

  const savePassword = () => {
    const errorMessage = validatePasswordChange(passwords)
    if (errorMessage) {
      toast.error(errorMessage)
      return
    }

    setPasswords({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })
    toast.success('Password updated successfully.')
  }

  return (
    <PageContainer title="Settings" subtitle="Manage your profile, credentials, and dashboard preferences.">
      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-50">Profile</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Keep your admin information up to date.</p>
          </div>
          <ProfileForm profile={profileDraft} onChange={handleProfileChange} />
          <Button type="button" onClick={saveProfile}>
            Save Profile
          </Button>
        </Card>

        <Card className="space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-50">Password</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Use a strong password to secure the admin panel.</p>
          </div>
          <PasswordForm values={passwords} onChange={handlePasswordChange} />
          <Button type="button" onClick={savePassword}>
            Update Password
          </Button>
        </Card>
      </div>


    </PageContainer>
  )
}
