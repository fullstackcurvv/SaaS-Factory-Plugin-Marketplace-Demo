// ─── PluginLoader ─────────────────────────────────────────────────────────────
// Dynamically imports module manifests, collects sidebar items, routes,
// and component registrations.  No hardcoded module list — add new modules
// by dropping a folder under src/modules/ with a manifest.js file.
// ─────────────────────────────────────────────────────────────────────────────

import { lazy } from 'react'

// All module manifests — Vite eager imports via glob
const manifests = import.meta.glob('../../modules/*/manifest.js', { eager: true })

class PluginLoader {
  constructor() {
    this._modules = {}  // { [id]: manifest }
    this._loaded = false
  }

  /**
   * Load all discovered module manifests (called once at boot).
   */
  loadAll() {
    for (const [path, module] of Object.entries(manifests)) {
      const manifest = module.default ?? module
      if (manifest?.id) {
        this._modules[manifest.id] = manifest
      }
    }
    this._loaded = true
    return this
  }

  /**
   * Filter to only enabled modules for a given tenant.
   * @param {string[]} enabledIds - list of enabled module IDs
   * @returns {{ sidebarItems, routes, componentMap }}
   */
  resolve(enabledIds = []) {
    if (!this._loaded) this.loadAll()

    const sidebarItems = []
    const routes = []
    const componentMap = {}

    for (const id of enabledIds) {
      const manifest = this._modules[id]
      if (!manifest) continue

      // Sidebar injection
      if (manifest.sidebar) {
        sidebarItems.push(...manifest.sidebar)
      }

      // Route injection
      if (manifest.routes) {
        routes.push(...manifest.routes)
      }

      // Component registration
      if (manifest.components) {
        Object.assign(componentMap, manifest.components)
      }
    }

    // Sort sidebar by order
    sidebarItems.sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

    return { sidebarItems, routes, componentMap }
  }

  /**
   * Returns all available module manifests (for marketplace display).
   */
  getAllManifests() {
    if (!this._loaded) this.loadAll()
    return { ...this._modules }
  }

  /**
   * Returns manifest for a single module.
   */
  getManifest(id) {
    return this._modules[id]
  }
}

export const pluginLoader = new PluginLoader()
