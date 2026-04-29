import { Sun, Moon } from 'lucide-react'

export function Toggle({ enabled, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-10 w-[68px] items-center rounded-full transition-all duration-300 border-2 p-0.5 shadow-inner ${
        enabled 
          ? 'border-cyan-400 bg-indigo-950 shadow-cyan-500/20' 
          : 'border-orange-400 bg-indigo-950 shadow-orange-500/20'
      }`}
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 shadow-md ${
          enabled 
            ? 'translate-x-[28px] bg-gradient-to-r from-cyan-400 to-blue-500' 
            : 'translate-x-0 bg-gradient-to-r from-orange-400 to-pink-500'
        }`}
      >
        {enabled ? (
          <Moon size={16} className="text-indigo-950 fill-indigo-950" />
        ) : (
          <Sun size={16} className="text-indigo-950 fill-indigo-950" />
        )}
      </span>
    </button>
  )
}
