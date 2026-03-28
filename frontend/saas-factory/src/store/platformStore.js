import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import tenantConfig from '@config/tenantConfig.json'
import pluginRegistry from '@config/pluginRegistry.json'

// ─── Platform Store ──────────────────────────────────────────────────────────
// Central Zustand store. All UI state lives here so components stay stateless.
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULT_TENANT_ID = tenantConfig.activeTenant

export const usePlatformStore = create(
  persist(
    (set, get) => ({
      // ── Tenant ──────────────────────────────────────────────────────────────
      activeTenantId: DEFAULT_TENANT_ID,
      tenants: tenantConfig.tenants,

      getActiveTenant: () => {
        const { tenants, activeTenantId } = get()
        return tenants[activeTenantId]
      },

      setActiveTenant: (tenantId) => set({ activeTenantId: tenantId }),

      updateTenantConfig: (tenantId, updates) =>
        set((state) => ({
          tenants: {
            ...state.tenants,
            [tenantId]: { ...state.tenants[tenantId], ...updates },
          },
        })),

      // ── Plugin / Module state ────────────────────────────────────────────────
      // installedPlugins: Set of plugin IDs that have been "installed"
      // enabledModules: per-tenant module toggles (mirrors tenant.modules)
      installedPlugins: new Set(
        Object.keys(tenantConfig.tenants[DEFAULT_TENANT_ID].modules)
      ),

      availablePlugins: pluginRegistry.plugins,

      installPlugin: (pluginId) =>
        set((state) => {
          const next = new Set(state.installedPlugins)
          next.add(pluginId)
          return { installedPlugins: next }
        }),

      uninstallPlugin: (pluginId) =>
        set((state) => {
          const next = new Set(state.installedPlugins)
          next.delete(pluginId)
          // also disable it in active tenant
          const tenant = state.getActiveTenant()
          const updatedTenants = {
            ...state.tenants,
            [state.activeTenantId]: {
              ...tenant,
              modules: { ...tenant.modules, [pluginId]: false },
            },
          }
          return { installedPlugins: next, tenants: updatedTenants }
        }),

      toggleModule: (tenantId, moduleId) =>
        set((state) => {
          const tenant = state.tenants[tenantId]
          const current = tenant.modules[moduleId] ?? false
          return {
            tenants: {
              ...state.tenants,
              [tenantId]: {
                ...tenant,
                modules: { ...tenant.modules, [moduleId]: !current },
              },
            },
          }
        }),

      // ── Page Builder ─────────────────────────────────────────────────────────
      builderLayouts: {}, // { [pageId]: Component[] }

      saveBuilderLayout: (pageId, components) =>
        set((state) => ({
          builderLayouts: { ...state.builderLayouts, [pageId]: components },
        })),

      getBuilderLayout: (pageId) => get().builderLayouts[pageId] ?? [],

      // ── UI state ─────────────────────────────────────────────────────────────
      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      activeRoute: '/',
      setActiveRoute: (route) => set({ activeRoute: route }),

      // ── Notifications ────────────────────────────────────────────────────────
      notifications: [
        { id: 1, type: 'info', title: 'Welcome!', message: 'Platform loaded successfully.', read: false, time: '1m ago' },
        { id: 2, type: 'success', title: 'Plugin Installed', message: 'Dashboard module is active.', read: false, time: '5m ago' },
        { id: 3, type: 'warning', title: 'License Expiring', message: 'Payments plugin expires in 7 days.', read: true, time: '1h ago' },
      ],

      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            { id: Date.now(), read: false, time: 'just now', ...notification },
            ...state.notifications,
          ],
        })),

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
    }),
    {
      name: 'saas-factory-store',
      // Only persist these keys
      partialize: (state) => ({
        activeTenantId: state.activeTenantId,
        tenants: state.tenants,
        installedPlugins: [...state.installedPlugins],
        builderLayouts: state.builderLayouts,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
      // Re-hydrate installedPlugins back to a Set
      onRehydrateStorage: () => (state) => {
        if (state && Array.isArray(state.installedPlugins)) {
          state.installedPlugins = new Set(state.installedPlugins)
        }
      },
    }
  )
)
