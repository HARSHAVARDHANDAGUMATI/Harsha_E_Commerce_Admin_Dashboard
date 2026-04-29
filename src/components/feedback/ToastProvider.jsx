import { Toaster } from 'react-hot-toast'
import { useThemeStore } from '../../store'

export function ToastProvider() {
  const theme = useThemeStore((state) => state.theme)

  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: theme === 'dark' ? '#151a2d' : '#ffffff',
          color: theme === 'dark' ? '#f8fafc' : '#0f172a',
          border: `1px solid ${theme === 'dark' ? '#24304d' : '#dbe4ff'}`,
          boxShadow: '0 20px 45px rgba(15, 23, 42, 0.15)',
        },
      }}
    />
  )
}
