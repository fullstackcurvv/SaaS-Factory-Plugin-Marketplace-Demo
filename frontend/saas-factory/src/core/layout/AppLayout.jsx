// ─── AppLayout ────────────────────────────────────────────────────────────────
// Root shell: Sidebar + TopBar + main content area.
// ─────────────────────────────────────────────────────────────────────────────

import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import { usePlatformStore } from '@store/platformStore'
import { useUIEngine } from '@core/ui-engine/UIEngine'

export default function AppLayout() {
  const sidebarCollapsed = usePlatformStore((s) => s.sidebarCollapsed)
  const { resolved } = useUIEngine()

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-surface)] font-sans">
      {/* Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} />

      {/* Main content */}
      <div
        className="flex-1 flex flex-col overflow-hidden transition-all duration-300"
        style={{
          marginLeft: sidebarCollapsed ? '64px' : '240px',
        }}
      >
        <TopBar />
        <main className="flex-1 overflow-y-auto" style={{ padding: resolved.layout.contentPadding }}>
          <div className="max-w-screen-2xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
