// ─── Notifications Module ─────────────────────────────────────────────────────

import { useState } from 'react'
import { Bell, Mail, Smartphone, Globe, Check, Plus, Trash2 } from 'lucide-react'
import { usePlatformStore } from '@store/platformStore'
import { clsx } from 'clsx'

const CHANNELS = [
  { id: 'inapp', label: 'In-App', icon: Bell, enabled: true, desc: 'Show alerts inside the platform' },
  { id: 'email', label: 'Email Digest', icon: Mail, enabled: true, desc: 'Daily/weekly email summaries' },
  { id: 'push', label: 'Push', icon: Smartphone, enabled: false, desc: 'Browser push notifications' },
  { id: 'webhook', label: 'Webhook', icon: Globe, enabled: false, desc: 'POST events to your endpoint' },
]

const TEMPLATES = [
  { id: 't1', name: 'Welcome Email', trigger: 'user.signup', channel: 'email', active: true },
  { id: 't2', name: 'Payment Failed', trigger: 'payment.failed', channel: 'email', active: true },
  { id: 't3', name: 'New Login Alert', trigger: 'auth.login', channel: 'inapp', active: true },
  { id: 't4', name: 'Module Installed', trigger: 'plugin.install', channel: 'inapp', active: false },
]

export default function NotificationsPage() {
  const [channels, setChannels] = useState(CHANNELS)
  const { notifications, markAllRead } = usePlatformStore()
  const [activeTab, setActiveTab] = useState('inbox')

  const toggleChannel = (id) =>
    setChannels((c) => c.map((x) => x.id === id ? { ...x, enabled: !x.enabled } : x))

  const TYPE_COLOR = {
    info: 'text-blue-500 bg-blue-50',
    success: 'text-green-500 bg-green-50',
    warning: 'text-amber-500 bg-amber-50',
    error: 'text-red-500 bg-red-50',
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-heading flex items-center gap-2">
          <Bell size={24} className="text-[var(--color-primary-500)]" />
          Notification Center
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Manage channels, templates, and notification history</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 flex gap-1">
        {['inbox', 'channels', 'templates'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              'px-5 py-3 text-sm font-medium capitalize border-b-2 transition-colors',
              activeTab === tab
                ? 'border-[var(--color-primary-500)] text-[var(--color-primary-600)]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            )}
          >
            {tab}
            {tab === 'inbox' && notifications.filter(n => !n.read).length > 0 && (
              <span className="ml-2 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Inbox */}
      {activeTab === 'inbox' && (
        <div className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Notifications ({notifications.length})</h2>
            <button onClick={markAllRead} className="text-xs font-medium" style={{ color: 'var(--color-primary-600)' }}>
              Mark all read
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {notifications.map((n) => (
              <div key={n.id} className={clsx('px-5 py-4 flex items-start gap-3', !n.read && 'bg-blue-50/40')}>
                <span className={clsx('text-xs font-bold px-2 py-1 rounded mt-0.5', TYPE_COLOR[n.type] ?? TYPE_COLOR.info)}>
                  {n.type}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{n.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
                {!n.read && <div className="w-2 h-2 rounded-full bg-[var(--color-primary-500)] mt-2 shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Channels */}
      {activeTab === 'channels' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {channels.map((ch) => (
            <div key={ch.id} className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5 flex items-start gap-4">
              <div className="p-2.5 rounded-lg" style={{ background: 'var(--color-primary-100)' }}>
                <ch.icon size={20} style={{ color: 'var(--color-primary-600)' }} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{ch.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{ch.desc}</p>
              </div>
              <button
                onClick={() => toggleChannel(ch.id)}
                className={clsx(
                  'relative inline-flex h-6 w-11 rounded-full transition-colors shrink-0',
                  ch.enabled ? 'bg-[var(--color-primary-500)]' : 'bg-gray-200'
                )}
              >
                <span className={clsx(
                  'inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5',
                  ch.enabled ? 'translate-x-5' : 'translate-x-0.5'
                )} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Templates */}
      {activeTab === 'templates' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-white"
              style={{ background: 'var(--color-primary-500)' }}>
              <Plus size={14} /> New Template
            </button>
          </div>
          {TEMPLATES.map((t) => (
            <div key={t.id} className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-4 flex items-center gap-4">
              <div className="flex-1">
                <p className="font-medium text-gray-900 text-sm">{t.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Trigger: <code className="bg-gray-100 px-1 rounded">{t.trigger}</code>
                  {' · '}Channel: <span className="capitalize">{t.channel}</span>
                </p>
              </div>
              <span className={clsx(
                'text-xs px-2.5 py-1 rounded-full font-semibold',
                t.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
              )}>
                {t.active ? 'Active' : 'Paused'}
              </span>
              <button className="text-gray-400 hover:text-red-500 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
