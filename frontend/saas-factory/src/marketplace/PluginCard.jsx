// ─── PluginCard ───────────────────────────────────────────────────────────────
// Renders a single plugin in the marketplace grid.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { Download, Trash2, ToggleLeft, ToggleRight, Star, Package, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react'
import { clsx } from 'clsx'
import { usePlatformStore } from '@store/platformStore'
import { pluginInstaller } from './PluginInstaller'

const CATEGORY_COLORS = {
  core: 'bg-blue-100 text-blue-700',
  billing: 'bg-green-100 text-green-700',
  communication: 'bg-purple-100 text-purple-700',
  analytics: 'bg-amber-100 text-amber-700',
  sales: 'bg-rose-100 text-rose-700',
  operations: 'bg-orange-100 text-orange-700',
  ai: 'bg-indigo-100 text-indigo-700',
  infrastructure: 'bg-gray-100 text-gray-700',
}

export default function PluginCard({ plugin }) {
  const { installedPlugins, installPlugin, uninstallPlugin, toggleModule, activeTenantId, tenants } = usePlatformStore()
  const [showDetails, setShowDetails] = useState(false)
  const [installing, setInstalling] = useState(false)

  const tenant = tenants[activeTenantId]
  const isInstalled = installedPlugins.has(plugin.id)
  const isEnabled = tenant?.modules?.[plugin.id] ?? false

  const handleInstall = async () => {
    const plan = pluginInstaller.getInstallPlan(plugin.id, installedPlugins)
    setInstalling(true)
    // Simulate async install
    await new Promise((r) => setTimeout(r, 800))
    for (const id of plan) {
      installPlugin(id)
    }
    // Auto-enable after install
    toggleModule(activeTenantId, plugin.id)
    setInstalling(false)
  }

  const handleUninstall = () => {
    const { ok, dependents } = pluginInstaller.checkDependents(plugin.id, installedPlugins)
    if (!ok) {
      alert(`Cannot uninstall: ${dependents.join(', ')} depend on this plugin.`)
      return
    }
    uninstallPlugin(plugin.id)
  }

  const depCheck = pluginInstaller.checkDependencies(plugin.id, installedPlugins)

  return (
    <div className={clsx(
      'bg-[var(--color-surface-raised)] rounded-xl border transition-all duration-200 overflow-hidden',
      isInstalled ? 'border-[var(--color-primary-200)] shadow-sm' : 'border-gray-200 hover:shadow-md'
    )}>
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="text-3xl">{plugin.icon}</span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-gray-900 text-sm">{plugin.name}</h3>
                <span className="text-xs text-gray-400">v{plugin.version}</span>
                {isInstalled && (
                  <span className="text-xs px-1.5 py-0.5 rounded font-semibold bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
                    Installed
                  </span>
                )}
              </div>
              <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block', CATEGORY_COLORS[plugin.category] ?? CATEGORY_COLORS.core)}>
                {plugin.category}
              </span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 shrink-0">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-semibold text-gray-600">{plugin.rating}</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-3 leading-relaxed">{plugin.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {plugin.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              #{tag}
            </span>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
          <span><Package size={11} className="inline mr-1" />{plugin.size}</span>
          <span>↓ {plugin.downloads.toLocaleString()}</span>
          <span>by {plugin.author}</span>
        </div>

        {/* Dependency warning */}
        {!isInstalled && !depCheck.ok && (
          <div className="mt-3 flex items-start gap-2 p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
            <AlertTriangle size={14} className="text-amber-500 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-700">
              Requires: <strong>{depCheck.missing.join(', ')}</strong> — will be auto-installed.
            </p>
          </div>
        )}
      </div>

      {/* Details toggle */}
      <button
        onClick={() => setShowDetails((s) => !s)}
        className="w-full flex items-center justify-between px-5 py-2 text-xs text-gray-400 hover:bg-gray-50 border-t border-gray-100 transition-colors"
      >
        <span>Details & Changelog</span>
        {showDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {showDetails && (
        <div className="px-5 pb-4 pt-2 border-t border-gray-100 bg-gray-50">
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Changelog</p>
          <p className="text-xs text-gray-600">{plugin.changelog}</p>
          {plugin.dependencies.length > 0 && (
            <>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-3 mb-1">Dependencies</p>
              <div className="flex gap-1.5">
                {plugin.dependencies.map((dep) => (
                  <span key={dep} className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded">{dep}</span>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 flex items-center gap-2">
        {!isInstalled ? (
          <button
            onClick={handleInstall}
            disabled={installing}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold text-white transition-all disabled:opacity-60"
            style={{ background: 'var(--color-primary-500)' }}
          >
            {installing ? (
              <div className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <Download size={14} />
            )}
            {installing ? 'Installing…' : 'Install'}
          </button>
        ) : (
          <>
            {/* Enable / Disable toggle */}
            <button
              onClick={() => toggleModule(activeTenantId, plugin.id)}
              className={clsx(
                'flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all',
                isEnabled
                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {isEnabled ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
              {isEnabled ? 'Enabled' : 'Disabled'}
            </button>

            {/* Uninstall */}
            <button
              onClick={handleUninstall}
              className="p-2 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors"
              title="Uninstall"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
