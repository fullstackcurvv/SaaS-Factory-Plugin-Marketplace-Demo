import { useState } from 'react'
import { X, Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'

const ALERT_STYLES = {
  info: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', icon: Info, iconColor: 'text-blue-500' },
  success: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', icon: CheckCircle, iconColor: 'text-green-500' },
  warning: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', icon: AlertTriangle, iconColor: 'text-amber-500' },
  error: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', icon: XCircle, iconColor: 'text-red-500' },
}

export default function AlertBlock({ type = 'info', title, message, dismissible }) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null
  const s = ALERT_STYLES[type] ?? ALERT_STYLES.info
  const Icon = s.icon
  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${s.bg} ${s.border}`}>
      <Icon size={18} className={`${s.iconColor} shrink-0 mt-0.5`} />
      <div className="flex-1">
        {title && <p className={`font-semibold text-sm ${s.text}`}>{title}</p>}
        {message && <p className={`text-sm ${s.text} mt-0.5`}>{message}</p>}
      </div>
      {dismissible && (
        <button onClick={() => setDismissed(true)} className={`${s.text} opacity-60 hover:opacity-100`}>
          <X size={16} />
        </button>
      )}
    </div>
  )
}
