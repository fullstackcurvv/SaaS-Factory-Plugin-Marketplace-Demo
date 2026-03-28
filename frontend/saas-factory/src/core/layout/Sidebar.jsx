// ─── Sidebar ──────────────────────────────────────────────────────────────────
// Dynamically populated from plugin manifests via UIEngine.
// ─────────────────────────────────────────────────────────────────────────────

import { NavLink, useLocation } from 'react-router-dom'
import { useUIEngine } from '@core/ui-engine/UIEngine'
import { usePlatformStore } from '@store/platformStore'
import {
  ChevronLeft,
  ChevronRight,
  Store,
  Settings,
  Layers,
  LogOut,
} from 'lucide-react'
import { clsx } from 'clsx'

// Platform-level nav items (always shown)
const PLATFORM_ITEMS = [
  { label: 'Marketplace', icon: Store, path: '/marketplace', order: 90 },
  { label: 'Page Builder', icon: Layers, path: '/builder', order: 91 },
  { label: 'Settings', icon: Settings, path: '/settings', order: 92 },
]

export default function Sidebar({ collapsed }) {
  const { sidebarItems, tenant } = useUIEngine()
  const toggleSidebar = usePlatformStore((s) => s.toggleSidebar)
  const location = useLocation()

  const sidebarBg = tenant?.branding?.sidebarBg ?? 'var(--sidebar-bg)'

  const allItems = [...sidebarItems, ...PLATFORM_ITEMS]

  return (
    <aside
      className="fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300 shadow-2xl"
      style={{
        width: collapsed ? '64px' : '240px',
        background: sidebarBg,
      }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="text-2xl">{tenant?.logo ?? '⚙️'}</span>
            <span className="text-white font-bold text-sm truncate">
              {tenant?.branding?.logoText ?? tenant?.name ?? 'SaaS Factory'}
            </span>
          </div>
        )}
        {collapsed && (
          <span className="text-2xl mx-auto">{tenant?.logo ?? '⚙️'}</span>
        )}
        <button
          onClick={toggleSidebar}
          className="ml-auto text-white/60 hover:text-white transition-colors p-1 rounded"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 scrollbar-thin">
        {!collapsed && (
          <p className="text-white/30 text-xs font-semibold uppercase px-3 mb-2 tracking-widest">
            Modules
          </p>
        )}
        <ul className="space-y-1">
          {allItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(item.path))
            const isDivider = item.order >= 90

            return (
              <li key={item.path}>
                {isDivider && item.order === 90 && !collapsed && (
                  <div className="mt-4 mb-2 border-t border-white/10 pt-2">
                    <p className="text-white/30 text-xs font-semibold uppercase px-3 tracking-widest">
                      Platform
                    </p>
                  </div>
                )}
                {isDivider && item.order === 90 && collapsed && (
                  <div className="my-2 border-t border-white/10" />
                )}
                <NavLink
                  to={item.path}
                  title={item.label}
                  className={clsx(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group',
                    isActive
                      ? 'text-white font-medium'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                  )}
                  style={
                    isActive
                      ? { background: 'var(--sidebar-active, #3B82F6)' }
                      : undefined
                  }
                >
                  {Icon && (
                    <Icon
                      size={18}
                      className={clsx(
                        'shrink-0',
                        isActive ? 'text-white' : 'text-white/50 group-hover:text-white'
                      )}
                    />
                  )}
                  {!collapsed && (
                    <span className="text-sm truncate">{item.label}</span>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom user section */}
      <div className="border-t border-white/10 p-3">
        {collapsed ? (
          <button className="w-full flex justify-center p-2 text-white/50 hover:text-white transition-colors rounded-lg hover:bg-white/10">
            <LogOut size={18} />
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold shrink-0">
              {tenant?.name?.[0] ?? 'S'}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-white text-xs font-medium truncate">{tenant?.name ?? 'Admin'}</p>
              <p className="text-white/40 text-xs truncate">admin@saas.dev</p>
            </div>
            <button className="text-white/40 hover:text-white transition-colors">
              <LogOut size={15} />
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
