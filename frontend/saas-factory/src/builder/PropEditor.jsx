// ─── PropEditor ───────────────────────────────────────────────────────────────
// Right-panel prop editor for the selected canvas component.
// Dynamically generates inputs based on prop types.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { X, Settings } from 'lucide-react'
import { getComponent } from './ComponentRegistry'

export default function PropEditor({ component, onChange, onClose }) {
  const reg = getComponent(component.type)
  if (!reg) return null

  const { type, id, ...currentProps } = component

  const updateProp = (key, value) => onChange({ [key]: value })

  const renderField = (key, value) => {
    // Skip internal keys
    if (key === 'id' || key === 'type') return null

    const inputClass =
      'w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 bg-white'

    if (typeof value === 'boolean') {
      return (
        <div key={key} className="flex items-center justify-between py-2 border-b border-gray-100">
          <label className="text-xs font-medium text-gray-600 capitalize">{key.replace(/_/g, ' ')}</label>
          <button
            onClick={() => updateProp(key, !value)}
            className={`relative inline-flex h-5 w-9 rounded-full transition-colors ${value ? 'bg-[var(--color-primary-500)]' : 'bg-gray-200'}`}
          >
            <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transform transition-transform mt-0.5 ${value ? 'translate-x-4' : 'translate-x-0.5'}`} />
          </button>
        </div>
      )
    }

    if (typeof value === 'number') {
      return (
        <div key={key} className="py-2 border-b border-gray-100">
          <label className="text-xs font-medium text-gray-600 capitalize block mb-1">{key.replace(/_/g, ' ')}</label>
          <input type="number" defaultValue={value} className={inputClass}
            onChange={(e) => updateProp(key, Number(e.target.value))} />
        </div>
      )
    }

    if (Array.isArray(value)) {
      return (
        <div key={key} className="py-2 border-b border-gray-100">
          <label className="text-xs font-medium text-gray-600 capitalize block mb-1">{key.replace(/_/g, ' ')}</label>
          <textarea
            rows={4}
            defaultValue={JSON.stringify(value, null, 2)}
            className={`${inputClass} font-mono resize-none`}
            onChange={(e) => {
              try { updateProp(key, JSON.parse(e.target.value)) } catch {}
            }}
          />
          <p className="text-xs text-gray-400 mt-0.5">Edit as JSON array</p>
        </div>
      )
    }

    // Select for known enum fields
    if (key === 'align') {
      return (
        <div key={key} className="py-2 border-b border-gray-100">
          <label className="text-xs font-medium text-gray-600 capitalize block mb-1">Align</label>
          <select className={inputClass} value={value} onChange={(e) => updateProp(key, e.target.value)}>
            {['left', 'center', 'right'].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      )
    }

    if (key === 'type' || key === 'variant') {
      const options = key === 'variant'
        ? ['primary', 'secondary', 'outline']
        : ['info', 'success', 'warning', 'error']
      return (
        <div key={key} className="py-2 border-b border-gray-100">
          <label className="text-xs font-medium text-gray-600 capitalize block mb-1">{key}</label>
          <select className={inputClass} value={value} onChange={(e) => updateProp(key, e.target.value)}>
            {options.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      )
    }

    // Long text → textarea
    if (typeof value === 'string' && (key === 'content' || key === 'description' || key === 'message' || value.length > 60)) {
      return (
        <div key={key} className="py-2 border-b border-gray-100">
          <label className="text-xs font-medium text-gray-600 capitalize block mb-1">{key.replace(/_/g, ' ')}</label>
          <textarea rows={3} defaultValue={value} className={`${inputClass} resize-none`}
            onChange={(e) => updateProp(key, e.target.value)} />
        </div>
      )
    }

    // Default: text input
    return (
      <div key={key} className="py-2 border-b border-gray-100">
        <label className="text-xs font-medium text-gray-600 capitalize block mb-1">{key.replace(/_/g, ' ')}</label>
        <input type="text" defaultValue={value} className={inputClass}
          onChange={(e) => updateProp(key, e.target.value)} />
      </div>
    )
  }

  return (
    <aside className="w-64 shrink-0 bg-[var(--color-surface-raised)] border-l border-gray-200 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Settings size={14} className="text-gray-400" />
          <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Properties</span>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        <div className="py-2 border-b border-gray-100 mb-1">
          <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-mono">{component.type}</span>
        </div>
        {Object.entries(currentProps).map(([key, value]) => renderField(key, value))}
      </div>
    </aside>
  )
}
