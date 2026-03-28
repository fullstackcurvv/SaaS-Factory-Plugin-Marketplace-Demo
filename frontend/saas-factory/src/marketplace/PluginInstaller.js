// ─── PluginInstaller ──────────────────────────────────────────────────────────
// Handles install / uninstall / enable / disable lifecycle for plugins.
// Validates dependency chains before allowing operations.
// ─────────────────────────────────────────────────────────────────────────────

import pluginRegistry from '@config/pluginRegistry.json'

class PluginInstaller {
  constructor() {
    this._registry = pluginRegistry.plugins.reduce((acc, p) => {
      acc[p.id] = p
      return acc
    }, {})
  }

  /**
   * Check all dependencies are installed before installing a plugin.
   * Returns { ok, missing }
   */
  checkDependencies(pluginId, installedPlugins = new Set()) {
    const plugin = this._registry[pluginId]
    if (!plugin) return { ok: false, missing: [], error: 'Plugin not found' }

    const missing = plugin.dependencies.filter((dep) => !installedPlugins.has(dep))
    return { ok: missing.length === 0, missing }
  }

  /**
   * Check if uninstalling a plugin would break other installed plugins.
   * Returns { ok, dependents }
   */
  checkDependents(pluginId, installedPlugins = new Set()) {
    const dependents = []
    for (const id of installedPlugins) {
      if (id === pluginId) continue
      const plugin = this._registry[id]
      if (plugin?.dependencies.includes(pluginId)) {
        dependents.push(id)
      }
    }
    return { ok: dependents.length === 0, dependents }
  }

  /**
   * Returns a formatted install plan: what will be installed (including deps).
   */
  getInstallPlan(pluginId, installedPlugins = new Set()) {
    const toInstall = []
    const visited = new Set()

    const collect = (id) => {
      if (visited.has(id) || installedPlugins.has(id)) return
      visited.add(id)
      const plugin = this._registry[id]
      if (!plugin) return
      for (const dep of plugin.dependencies) collect(dep)
      toInstall.push(id)
    }

    collect(pluginId)
    return toInstall
  }

  getPlugin(id) {
    return this._registry[id]
  }

  getAllPlugins() {
    return Object.values(this._registry)
  }
}

export const pluginInstaller = new PluginInstaller()
