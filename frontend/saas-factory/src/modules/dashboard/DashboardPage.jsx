// ─── Dashboard Module Page ────────────────────────────────────────────────────
// Config-driven: renders stats and components from tenantConfig.components
// ─────────────────────────────────────────────────────────────────────────────

import { useUIEngine } from '@core/ui-engine/UIEngine'
import { usePlatformStore } from '@store/platformStore'
import ComponentRenderer from '@builder/ComponentRenderer'
import {
  TrendingUp, TrendingDown, Users, DollarSign,
  Package, Activity, ArrowUpRight, ArrowDownRight
} from 'lucide-react'

// ── KPI Card ─────────────────────────────────────────────────────────────────
function KPICard({ title, value, change, positive, icon: Icon, color }) {
  return (
    <div className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5 flex items-start gap-4 hover:shadow-md transition-shadow">
      <div
        className="p-3 rounded-lg"
        style={{ background: `${color}20` }}
      >
        <Icon size={22} style={{ color }} />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
        <div className="flex items-center gap-1 mt-1">
          {positive ? (
            <ArrowUpRight size={14} className="text-green-500" />
          ) : (
            <ArrowDownRight size={14} className="text-red-500" />
          )}
          <span className={`text-xs font-medium ${positive ? 'text-green-500' : 'text-red-500'}`}>
            {change}
          </span>
          <span className="text-xs text-gray-400">vs last month</span>
        </div>
      </div>
    </div>
  )
}

// ── Activity Row ─────────────────────────────────────────────────────────────
function ActivityRow({ user, action, time, avatar }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-primary-700)] flex items-center justify-center text-white text-xs font-bold shrink-0">
        {avatar}
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-800"><span className="font-medium">{user}</span> {action}</p>
      </div>
      <span className="text-xs text-gray-400 shrink-0">{time}</span>
    </div>
  )
}

export default function DashboardPage() {
  const { tenant, resolved } = useUIEngine()
  const activeTenantId = usePlatformStore((s) => s.activeTenantId)

  const kpis = [
    { title: 'Total Revenue', value: '$48,295', change: '+12.5%', positive: true, icon: DollarSign, color: '#10B981' },
    { title: 'Active Users', value: '2,840', change: '+8.2%', positive: true, icon: Users, color: '#3B82F6' },
    { title: 'Plugins Active', value: resolved.enabledModules.length.toString(), change: '+2', positive: true, icon: Package, color: '#8B5CF6' },
    { title: 'System Health', value: '99.9%', change: '-0.1%', positive: false, icon: Activity, color: '#F59E0B' },
  ]

  const activity = [
    { user: 'Alice Chen', action: 'installed Payments plugin', time: '2m ago', avatar: 'AC' },
    { user: 'Bob Smith', action: 'switched to CRM Pro tenant', time: '15m ago', avatar: 'BS' },
    { user: 'Carla Ross', action: 'published a page via Builder', time: '1h ago', avatar: 'CR' },
    { user: 'Dave Park', action: 'disabled Analytics module', time: '3h ago', avatar: 'DP' },
    { user: 'Eva Liu', action: 'created new component', time: '5h ago', avatar: 'EL' },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-heading">
          {tenant?.logo} {tenant?.name} — Dashboard
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Tenant: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">{activeTenantId}</code>
          {' · '}
          Theme: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">{tenant?.theme}</code>
          {' · '}
          Layout: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">{tenant?.layout}</code>
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Config-driven components from tenantConfig */}
      {tenant?.components?.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Tenant Components (Config-Driven)</h2>
          <div className="space-y-4">
            {tenant.components.map((comp, i) => (
              <ComponentRenderer key={i} component={comp} />
            ))}
          </div>
        </section>
      )}

      {/* Activity + Module Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-800 mb-1">Recent Activity</h2>
          <p className="text-xs text-gray-400 mb-4">Live platform events</p>
          {activity.map((a, i) => (
            <ActivityRow key={i} {...a} />
          ))}
        </div>

        {/* Active Modules */}
        <div className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-800 mb-1">Active Modules</h2>
          <p className="text-xs text-gray-400 mb-4">{resolved.enabledModules.length} modules enabled for this tenant</p>
          <div className="space-y-3">
            {Object.entries(tenant.modules).map(([id, enabled]) => (
              <div key={id} className="flex items-center justify-between">
                <span className="text-sm text-gray-700 capitalize font-medium">{id}</span>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    enabled
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {enabled ? 'Active' : 'Disabled'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
