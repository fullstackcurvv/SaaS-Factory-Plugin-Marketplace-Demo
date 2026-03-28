// ─── TopBar ───────────────────────────────────────────────────────────────────
// Global top navigation bar with search, notifications, and tenant switcher.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useRef, useEffect } from 'react'
import { Bell, Search, ChevronDown, Check } from 'lucide-react'
import { usePlatformStore } from '@store/platformStore'
import { useUIEngine } from '@core/ui-engine/UIEngine'
import { clsx } from 'clsx'

export default function TopBar() {
  const { tenant } = useUIEngine()
  const {
    tenants,
    activeTenantId,
    setActiveTenant,
    notifications,
    markAllRead,
    markNotificationRead,
  } = usePlatformStore()

  const [showNotifs, setShowNotifs] = useState(false)
  const [showTenants, setShowTenants] = useState(false)
  const [search, setSearch] = useState('')

  const notifsRef = useRef(null)
  const tenantsRef = useRef(null)

  const unread = notifications.filter((n) => !n.read).length

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifsRef.current && !notifsRef.current.contains(e.target)) setShowNotifs(false)
      if (tenantsRef.current && !tenantsRef.current.contains(e.target)) setShowTenants(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const NOTIF_COLORS = {
    info: 'bg-blue-100 text-blue-600',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-amber-100 text-amber-600',
    error: 'bg-red-100 text-red-600',
  }

  return (
    <header className="h-16 bg-[var(--color-surface-raised)] border-b border-gray-200 flex items-center px-6 gap-4 shrink-0 z-30">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search modules, pages, components…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-[var(--color-surface-overlay)] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-500)] focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Tenant Switcher */}
        <div className="relative" ref={tenantsRef}>
          <button
            onClick={() => setShowTenants((s) => !s)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-[var(--color-surface-overlay)] hover:bg-gray-100 transition-colors border border-gray-200"
          >
            <span>{tenant?.logo}</span>
            <span className="text-gray-700 max-w-[100px] truncate">{tenant?.name}</span>
            <ChevronDown size={14} className="text-gray-400" />
          </button>

          {showTenants && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 py-2 animate-scale-in">
              <p className="text-xs text-gray-400 font-semibold uppercase px-3 pb-2 tracking-wider">Switch Tenant</p>
              {Object.values(tenants).map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setActiveTenant(t.id); setShowTenants(false) }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="text-lg">{t.logo}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{t.name}</p>
                    <p className="text-xs text-gray-400 capitalize">{t.layout}</p>
                  </div>
                  {t.id === activeTenantId && (
                    <Check size={14} className="text-[var(--color-primary-500)]" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifsRef}>
          <button
            onClick={() => setShowNotifs((s) => !s)}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500"
          >
            <Bell size={20} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 animate-scale-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800 text-sm">Notifications</h3>
                {unread > 0 && (
                  <button onClick={markAllRead} className="text-xs text-[var(--color-primary-600)] hover:underline">
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-gray-400 text-sm">No notifications</div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={clsx(
                        'px-4 py-3 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors',
                        !n.read && 'bg-blue-50/50'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span className={clsx('text-xs px-1.5 py-0.5 rounded font-semibold mt-0.5', NOTIF_COLORS[n.type] ?? NOTIF_COLORS.info)}>
                          {n.type}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800">{n.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                        </div>
                        {!n.read && (
                          <div className="w-2 h-2 rounded-full bg-[var(--color-primary-500)] mt-1.5 shrink-0" />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
