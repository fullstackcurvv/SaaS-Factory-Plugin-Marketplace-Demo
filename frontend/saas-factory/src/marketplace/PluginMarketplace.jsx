// ─── PluginMarketplace ────────────────────────────────────────────────────────
// Full marketplace UI: filter, search, install, enable/disable plugins.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useMemo } from 'react'
import { Search, Store, Filter, SlidersHorizontal } from 'lucide-react'
import { usePlatformStore } from '@store/platformStore'
import PluginCard from './PluginCard'
import { clsx } from 'clsx'

const CATEGORIES = ['all', 'core', 'billing', 'communication', 'analytics', 'sales', 'operations', 'ai', 'infrastructure']
const SORT_OPTIONS = [
  { value: 'downloads', label: 'Most Downloaded' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'name', label: 'Name A–Z' },
]

export default function PluginMarketplace() {
  const { availablePlugins, installedPlugins } = usePlatformStore()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('downloads')
  const [showInstalled, setShowInstalled] = useState(false)

  const filtered = useMemo(() => {
    let list = availablePlugins

    if (showInstalled) {
      list = list.filter((p) => installedPlugins.has(p.id))
    }

    if (category !== 'all') {
      list = list.filter((p) => p.category === category)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      )
    }

    return [...list].sort((a, b) => {
      if (sort === 'downloads') return b.downloads - a.downloads
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'name') return a.name.localeCompare(b.name)
      return 0
    })
  }, [availablePlugins, search, category, sort, showInstalled, installedPlugins])

  const installedCount = installedPlugins.size

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-heading flex items-center gap-2">
            <Store size={24} className="text-[var(--color-primary-500)]" />
            Plugin Marketplace
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            {availablePlugins.length} plugins available · {installedCount} installed
          </p>
        </div>
        <button
          onClick={() => setShowInstalled((s) => !s)}
          className={clsx(
            'px-4 py-2 rounded-lg text-sm font-medium border transition-all',
            showInstalled
              ? 'text-white border-transparent'
              : 'text-gray-600 border-gray-200 bg-white hover:border-gray-300'
          )}
          style={showInstalled ? { background: 'var(--color-primary-500)' } : {}}
        >
          {showInstalled ? '✓ Showing Installed' : 'Show Installed Only'}
        </button>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search plugins by name, tag, or keyword…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[var(--color-surface-raised)] focus:outline-none focus:ring-2 focus:border-transparent transition-all"
            style={{ '--tw-ring-color': 'var(--color-primary-300)' }}
          />
        </div>
        <div className="relative">
          <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="pl-8 pr-8 py-2.5 text-sm border border-gray-200 rounded-lg bg-[var(--color-surface-raised)] focus:outline-none appearance-none cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={clsx(
              'px-3 py-1.5 rounded-full text-xs font-medium border transition-all capitalize',
              category === cat
                ? 'text-white border-transparent'
                : 'text-gray-600 border-gray-200 bg-white hover:border-gray-300'
            )}
            style={category === cat ? { background: 'var(--color-primary-500)' } : {}}
          >
            {cat === 'all' ? '✦ All' : cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {filtered.length} plugin{filtered.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Plugin Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Store size={48} className="mx-auto mb-4 opacity-30" />
          <p className="font-medium">No plugins found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((plugin) => (
            <PluginCard key={plugin.id} plugin={plugin} />
          ))}
        </div>
      )}
    </div>
  )
}
