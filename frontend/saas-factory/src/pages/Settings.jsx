// ─── Settings Page ────────────────────────────────────────────────────────────
// Tenant config editor: theme, layout, font, branding, modules toggle.
// Changes are written live to Zustand → UIEngine → DOM (instant re-theme).
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { Settings as SettingsIcon, Check, Palette, Layout, Type, Building, ToggleRight, ToggleLeft } from 'lucide-react'
import { usePlatformStore } from '@store/platformStore'
import { useUIEngine } from '@core/ui-engine/UIEngine'
import { THEME_PRESETS, FONT_PRESETS, LAYOUT_PRESETS } from '@core/config-engine/ConfigEngine'
import { clsx } from 'clsx'

const THEMES = Object.keys(THEME_PRESETS)
const FONTS = Object.keys(FONT_PRESETS)
const LAYOUTS = Object.keys(LAYOUT_PRESETS)

const THEME_SWATCHES = {
  blue: '#3B82F6',
  green: '#10B981',
  purple: '#8B5CF6',
  orange: '#F97316',
}

export default function Settings() {
  const { tenant, resolved } = useUIEngine()
  const { updateTenantConfig, toggleModule, activeTenantId } = usePlatformStore()
  const [saved, setSaved] = useState(false)
  const [activeTab, setActiveTab] = useState('appearance')

  const handleTheme = (theme) => updateTenantConfig(activeTenantId, { theme })
  const handleFont = (font) => updateTenantConfig(activeTenantId, { font })
  const handleLayout = (layout) => updateTenantConfig(activeTenantId, { layout })
  const handleBranding = (key, value) =>
    updateTenantConfig(activeTenantId, { branding: { ...tenant.branding, [key]: value } })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-heading flex items-center gap-2">
            <SettingsIcon size={24} className="text-[var(--color-primary-500)]" />
            Platform Settings
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Customize tenant: <strong>{tenant?.name}</strong></p>
        </div>
        <button
          onClick={handleSave}
          className={clsx(
            'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all',
            saved ? 'bg-green-500' : ''
          )}
          style={!saved ? { background: 'var(--color-primary-500)' } : {}}
        >
          {saved ? <><Check size={16} /> Saved!</> : 'Save Changes'}
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 flex gap-1">
        {[
          { id: 'appearance', icon: Palette, label: 'Appearance' },
          { id: 'layout', icon: Layout, label: 'Layout' },
          { id: 'branding', icon: Building, label: 'Branding' },
          { id: 'modules', icon: ToggleRight, label: 'Modules' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              'flex items-center gap-1.5 px-5 py-3 text-sm font-medium border-b-2 transition-colors',
              activeTab === tab.id
                ? 'border-[var(--color-primary-500)] text-[var(--color-primary-600)]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            )}
          >
            <tab.icon size={15} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Appearance */}
      {activeTab === 'appearance' && (
        <div className="space-y-8">
          {/* Theme */}
          <div>
            <h2 className="text-base font-semibold text-gray-800 mb-1 flex items-center gap-2">
              <Palette size={16} /> Color Theme
            </h2>
            <p className="text-sm text-gray-400 mb-4">Changes take effect immediately across the platform</p>
            <div className="flex gap-4 flex-wrap">
              {THEMES.map((t) => (
                <button
                  key={t}
                  onClick={() => handleTheme(t)}
                  className={clsx(
                    'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all',
                    tenant?.theme === t
                      ? 'border-current shadow-lg scale-105'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                  style={tenant?.theme === t ? { borderColor: THEME_SWATCHES[t] } : {}}
                >
                  <div className="w-10 h-10 rounded-full shadow-md" style={{ background: THEME_SWATCHES[t] }} />
                  <span className="text-xs font-medium text-gray-700 capitalize">{t}</span>
                  {tenant?.theme === t && <Check size={12} style={{ color: THEME_SWATCHES[t] }} />}
                </button>
              ))}
            </div>
          </div>

          {/* Font */}
          <div>
            <h2 className="text-base font-semibold text-gray-800 mb-1 flex items-center gap-2">
              <Type size={16} /> Typography
            </h2>
            <p className="text-sm text-gray-400 mb-4">Font applied to all UI text</p>
            <div className="flex gap-3 flex-wrap">
              {FONTS.map((f) => (
                <button
                  key={f}
                  onClick={() => handleFont(f)}
                  className={clsx(
                    'px-6 py-3 rounded-xl border-2 transition-all',
                    tenant?.font === f
                      ? 'border-[var(--color-primary-500)] bg-[var(--color-primary-50)]'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  )}
                  style={{ fontFamily: f === 'poppins' ? 'Poppins' : 'Inter' }}
                >
                  <p className="text-base font-semibold text-gray-900 capitalize">{f}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Aa Bb Cc 123</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Layout */}
      {activeTab === 'layout' && (
        <div>
          <h2 className="text-base font-semibold text-gray-800 mb-1 flex items-center gap-2">
            <Layout size={16} /> Layout Preset
          </h2>
          <p className="text-sm text-gray-400 mb-4">Controls sidebar width and content padding</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {LAYOUTS.map((l) => {
              const preset = LAYOUT_PRESETS[l]
              return (
                <button
                  key={l}
                  onClick={() => handleLayout(l)}
                  className={clsx(
                    'p-5 rounded-xl border-2 text-left transition-all',
                    tenant?.layout === l
                      ? 'border-[var(--color-primary-500)] bg-[var(--color-primary-50)]'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  )}
                >
                  <p className="font-semibold text-gray-900 capitalize">{l}</p>
                  <p className="text-xs text-gray-400 mt-1">Sidebar: {preset.sidebarWidth}</p>
                  <p className="text-xs text-gray-400">Padding: {preset.contentPadding}</p>
                  {tenant?.layout === l && (
                    <Check size={14} className="mt-2" style={{ color: 'var(--color-primary-500)' }} />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Branding */}
      {activeTab === 'branding' && (
        <div className="space-y-5 max-w-md">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2">
            <Building size={16} /> Branding
          </h2>
          {[
            { key: 'logoText', label: 'Logo Text', type: 'text' },
            { key: 'primaryColor', label: 'Primary Color', type: 'color' },
            { key: 'sidebarBg', label: 'Sidebar Background', type: 'color' },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
              <div className="flex items-center gap-3">
                {field.type === 'color' && (
                  <input
                    type="color"
                    defaultValue={tenant?.branding?.[field.key] ?? '#3B82F6'}
                    onChange={(e) => handleBranding(field.key, e.target.value)}
                    className="h-9 w-14 rounded-lg border border-gray-200 cursor-pointer"
                  />
                )}
                <input
                  type="text"
                  defaultValue={tenant?.branding?.[field.key] ?? ''}
                  onChange={(e) => handleBranding(field.key, e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
                  style={{ '--tw-ring-color': 'var(--color-primary-300)' }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modules */}
      {activeTab === 'modules' && (
        <div>
          <h2 className="text-base font-semibold text-gray-800 mb-1 flex items-center gap-2">
            <ToggleRight size={16} /> Module Toggles
          </h2>
          <p className="text-sm text-gray-400 mb-4">Enable or disable modules for <strong>{tenant?.name}</strong></p>
          <div className="space-y-3 max-w-lg">
            {Object.entries(tenant?.modules ?? {}).map(([id, enabled]) => (
              <div key={id} className="flex items-center justify-between p-4 bg-[var(--color-surface-raised)] border border-gray-200 rounded-xl">
                <div>
                  <p className="font-semibold text-gray-900 capitalize text-sm">{id}</p>
                  <p className="text-xs text-gray-400">{enabled ? 'Active — sidebar item injected' : 'Disabled — hidden from nav'}</p>
                </div>
                <button
                  onClick={() => toggleModule(activeTenantId, id)}
                  className={clsx(
                    'relative inline-flex h-6 w-11 rounded-full transition-colors',
                    enabled ? 'bg-[var(--color-primary-500)]' : 'bg-gray-200'
                  )}
                >
                  <span className={clsx(
                    'inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5',
                    enabled ? 'translate-x-5' : 'translate-x-0.5'
                  )} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
