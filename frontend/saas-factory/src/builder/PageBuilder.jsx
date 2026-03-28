// ─── PageBuilder ──────────────────────────────────────────────────────────────
// Full page builder UI: component palette + drag-drop canvas + prop editor.
// Layout is stored as JSON in Zustand; can be exported / imported.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback } from 'react'
import { Layers, Download, Upload, Trash2, Eye, Code, Plus, Search } from 'lucide-react'
import { usePlatformStore } from '@store/platformStore'
import DragDropCanvas from './DragDropCanvas'
import PropEditor from './PropEditor'
import PreviewRenderer from './PreviewRenderer'
import { getAllComponents, COMPONENT_CATEGORIES, getComponent } from './ComponentRegistry'
import { clsx } from 'clsx'

const ALL_COMPONENTS = getAllComponents()
const PAGE_ID = 'builder-main'

export default function PageBuilder() {
  const { getBuilderLayout, saveBuilderLayout } = usePlatformStore()
  const [components, setComponents] = useState(getBuilderLayout(PAGE_ID))
  const [selectedId, setSelectedId] = useState(null)
  const [palette_category, setPaletteCategory] = useState('all')
  const [paletteSearch, setPaletteSearch] = useState('')
  const [viewMode, setViewMode] = useState('edit') // 'edit' | 'preview' | 'json'

  const selectedComponent = components.find((c) => c.id === selectedId)

  // Filtered palette components
  const filteredPalette = ALL_COMPONENTS.filter((c) => {
    const matchCat = palette_category === 'all' || c.category === palette_category
    const matchSearch = !paletteSearch || c.label.toLowerCase().includes(paletteSearch.toLowerCase())
    return matchCat && matchSearch
  })

  const addComponent = (type) => {
    const reg = getComponent(type)
    if (!reg) return
    const newComp = {
      id: `${type}_${Date.now()}`,
      type,
      ...reg.defaultProps,
    }
    const updated = [...components, newComp]
    setComponents(updated)
    saveBuilderLayout(PAGE_ID, updated)
    setSelectedId(newComp.id)
  }

  const handleCanvasChange = useCallback((updated) => {
    setComponents(updated)
    saveBuilderLayout(PAGE_ID, updated)
  }, [saveBuilderLayout])

  const updateSelectedProps = (updates) => {
    const updated = components.map((c) =>
      c.id === selectedId ? { ...c, ...updates } : c
    )
    setComponents(updated)
    saveBuilderLayout(PAGE_ID, updated)
  }

  const clearCanvas = () => {
    setComponents([])
    saveBuilderLayout(PAGE_ID, [])
    setSelectedId(null)
  }

  const exportJSON = () => {
    const json = JSON.stringify(components, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'page-layout.json'; a.click()
    URL.revokeObjectURL(url)
  }

  const importJSON = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result)
        if (Array.isArray(parsed)) {
          setComponents(parsed)
          saveBuilderLayout(PAGE_ID, parsed)
        }
      } catch (err) {
        alert('Invalid JSON file')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="flex flex-col h-full -m-8 animate-fade-in">
      {/* Builder Toolbar */}
      <div className="flex items-center gap-3 px-6 py-3 bg-[var(--color-surface-raised)] border-b border-gray-200 shrink-0">
        <div className="flex items-center gap-2">
          <Layers size={18} style={{ color: 'var(--color-primary-500)' }} />
          <h1 className="font-bold text-gray-900">Page Builder</h1>
        </div>
        <span className="text-gray-300">|</span>
        <span className="text-sm text-gray-500">{components.length} components</span>

        <div className="ml-auto flex items-center gap-2">
          {/* View mode */}
          {['edit', 'preview', 'json'].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize',
                viewMode === mode
                  ? 'text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              )}
              style={viewMode === mode ? { background: 'var(--color-primary-500)' } : {}}
            >
              {mode === 'json' ? <Code size={12} /> : <Eye size={12} />}
              {mode}
            </button>
          ))}
          <div className="w-px h-5 bg-gray-200" />
          <button onClick={exportJSON} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-100">
            <Download size={12} /> Export
          </button>
          <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-100 cursor-pointer">
            <Upload size={12} /> Import
            <input type="file" accept=".json" className="hidden" onChange={importJSON} />
          </label>
          <button onClick={clearCanvas} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50">
            <Trash2 size={12} /> Clear
          </button>
        </div>
      </div>

      {/* Main Builder Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Component Palette */}
        {viewMode === 'edit' && (
          <aside className="w-56 shrink-0 bg-[var(--color-surface-raised)] border-r border-gray-200 flex flex-col overflow-hidden">
            <div className="p-3 border-b border-gray-100">
              <div className="relative">
                <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  placeholder="Search…"
                  value={paletteSearch}
                  onChange={(e) => setPaletteSearch(e.target.value)}
                  className="w-full pl-7 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1"
                  style={{ '--tw-ring-color': 'var(--color-primary-300)' }}
                />
              </div>
              {/* Category pills */}
              <div className="flex flex-wrap gap-1 mt-2">
                {COMPONENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setPaletteCategory(cat.id)}
                    className={clsx(
                      'px-2 py-0.5 rounded-full text-xs font-medium transition-all',
                      palette_category === cat.id
                        ? 'text-white'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    )}
                    style={palette_category === cat.id ? { background: 'var(--color-primary-500)' } : {}}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredPalette.map((comp) => (
                <button
                  key={comp.type}
                  onClick={() => addComponent(comp.type)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all group"
                >
                  <span className="text-xl shrink-0">{comp.icon}</span>
                  <div className="overflow-hidden">
                    <p className="text-xs font-semibold text-gray-800 truncate">{comp.label}</p>
                    <p className="text-xs text-gray-400 truncate">{comp.category}</p>
                  </div>
                  <Plus size={12} className="ml-auto shrink-0 text-gray-300 group-hover:text-[var(--color-primary-500)] transition-colors" />
                </button>
              ))}
            </div>
          </aside>
        )}

        {/* CENTER: Canvas / Preview / JSON */}
        <main
          className="flex-1 overflow-y-auto p-6"
          style={{ background: viewMode === 'edit' ? 'var(--color-surface)' : 'var(--color-surface-raised)' }}
        >
          {viewMode === 'edit' && (
            <DragDropCanvas
              components={components}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onChange={handleCanvasChange}
            />
          )}
          {viewMode === 'preview' && (
            <PreviewRenderer components={components} />
          )}
          {viewMode === 'json' && (
            <pre className="text-xs text-gray-700 bg-gray-900 text-green-400 p-6 rounded-xl overflow-x-auto font-mono leading-relaxed">
              {JSON.stringify(components, null, 2)}
            </pre>
          )}
        </main>

        {/* RIGHT: Props Editor */}
        {viewMode === 'edit' && selectedComponent && (
          <PropEditor
            component={selectedComponent}
            onChange={updateSelectedProps}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>
    </div>
  )
}
