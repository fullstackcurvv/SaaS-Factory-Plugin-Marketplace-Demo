// ─── UIEngine ─────────────────────────────────────────────────────────────────
// Provides a React context that exposes the fully resolved platform config,
// sidebar items, routes, and component registry to all children.
// Refreshes whenever the active tenant changes.
// ─────────────────────────────────────────────────────────────────────────────

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { configEngine } from '@core/config-engine/ConfigEngine'
import { pluginLoader } from '@core/plugin-loader/PluginLoader'
import { usePlatformStore } from '@store/platformStore'

const UIEngineContext = createContext(null)

export function UIEngineProvider({ children }) {
  const { tenants, activeTenantId } = usePlatformStore()
  const tenant = tenants[activeTenantId]

  const [tick, setTick] = useState(0) // force re-resolve on tenant change

  // Re-resolve every time active tenant changes
  useEffect(() => {
    setTick((t) => t + 1)
  }, [activeTenantId, JSON.stringify(tenant?.modules)])

  const value = useMemo(() => {
    if (!tenant) return null

    // 1. Resolve config (theme, layout, fonts, enabled modules)
    const resolved = configEngine.resolve(tenant)

    // 2. Apply CSS variables to DOM
    configEngine.applyToDOM(resolved)

    // 3. Load plugins and collect sidebar / routes / components
    pluginLoader.loadAll()
    const { sidebarItems, routes, componentMap } = pluginLoader.resolve(
      resolved.enabledModules
    )

    return {
      tenant,
      resolved,
      sidebarItems,
      routes,
      componentMap,
      enabledModules: resolved.enabledModules,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTenantId, tick])

  if (!value) return null

  return (
    <UIEngineContext.Provider value={value}>
      {children}
    </UIEngineContext.Provider>
  )
}

/**
 * Hook to consume the UIEngine context.
 */
export function useUIEngine() {
  const ctx = useContext(UIEngineContext)
  if (!ctx) throw new Error('useUIEngine must be used inside <UIEngineProvider>')
  return ctx
}
