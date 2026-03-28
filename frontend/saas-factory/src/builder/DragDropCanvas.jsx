// ─── DragDropCanvas ───────────────────────────────────────────────────────────
// Renders the live canvas of placed components with drag-to-reorder support.
// Uses @dnd-kit/core for accessible drag-and-drop.
// ─────────────────────────────────────────────────────────────────────────────

import { useCallback } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2, ChevronUp, ChevronDown, Settings } from 'lucide-react'
import ComponentRenderer from './ComponentRenderer'
import { clsx } from 'clsx'

// ── Sortable Item ──────────────────────────────────────────────────────────────
function SortableItem({ id, component, isSelected, onSelect, onDelete, onMoveUp, onMoveDown }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(
        'group relative rounded-xl border-2 transition-all duration-150',
        isSelected
          ? 'border-[var(--color-primary-400)] shadow-lg'
          : 'border-transparent hover:border-gray-200'
      )}
      onClick={(e) => { e.stopPropagation(); onSelect() }}
    >
      {/* Toolbar */}
      <div className={clsx(
        'absolute -top-3 right-3 flex items-center gap-1 bg-white border border-gray-200 rounded-lg shadow-sm px-1 py-0.5 transition-opacity z-10',
        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      )}>
        {/* Drag handle */}
        <button
          {...attributes}
          {...listeners}
          className="p-1 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
          title="Drag to reorder"
        >
          <GripVertical size={14} />
        </button>
        <button onClick={(e) => { e.stopPropagation(); onMoveUp() }} className="p-1 text-gray-400 hover:text-gray-600">
          <ChevronUp size={14} />
        </button>
        <button onClick={(e) => { e.stopPropagation(); onMoveDown() }} className="p-1 text-gray-400 hover:text-gray-600">
          <ChevronDown size={14} />
        </button>
        <div className="w-px h-4 bg-gray-200 mx-0.5" />
        <button onClick={(e) => { e.stopPropagation(); onDelete() }} className="p-1 text-red-400 hover:text-red-600">
          <Trash2 size={14} />
        </button>
      </div>

      {/* Type badge */}
      <div className={clsx(
        'absolute -top-3 left-3 flex items-center gap-1 bg-white border border-gray-200 rounded-lg shadow-sm px-2 py-0.5 transition-opacity z-10',
        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      )}>
        <span className="text-xs font-mono text-gray-400">{component.type}</span>
      </div>

      {/* Component Preview */}
      <div className="p-1 pointer-events-none select-none">
        <ComponentRenderer component={component} />
      </div>
    </div>
  )
}

// ── Empty state ────────────────────────────────────────────────────────────────
function EmptyCanvas() {
  return (
    <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-xl text-gray-400">
      <p className="text-4xl mb-3">🎨</p>
      <p className="font-medium text-gray-500">Your canvas is empty</p>
      <p className="text-sm mt-1">Add components from the palette on the left</p>
    </div>
  )
}

// ── Main Canvas ────────────────────────────────────────────────────────────────
export default function DragDropCanvas({
  components,
  selectedId,
  onSelect,
  onChange,
}) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = useCallback(
    ({ active, over }) => {
      if (!over || active.id === over.id) return
      const oldIndex = components.findIndex((c) => c.id === active.id)
      const newIndex = components.findIndex((c) => c.id === over.id)
      onChange(arrayMove(components, oldIndex, newIndex))
    },
    [components, onChange]
  )

  const deleteComponent = (id) => {
    onChange(components.filter((c) => c.id !== id))
    if (selectedId === id) onSelect(null)
  }

  const moveComponent = (id, direction) => {
    const index = components.findIndex((c) => c.id === id)
    const newIndex = index + direction
    if (newIndex < 0 || newIndex >= components.length) return
    onChange(arrayMove(components, index, newIndex))
  }

  if (components.length === 0) return <EmptyCanvas />

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={components.map((c) => c.id)}
        strategy={verticalListSortingStrategy}
      >
        <div
          className="space-y-4 min-h-64"
          onClick={() => onSelect(null)}
        >
          {components.map((comp, idx) => (
            <SortableItem
              key={comp.id}
              id={comp.id}
              component={comp}
              isSelected={selectedId === comp.id}
              onSelect={() => onSelect(comp.id)}
              onDelete={() => deleteComponent(comp.id)}
              onMoveUp={() => moveComponent(comp.id, -1)}
              onMoveDown={() => moveComponent(comp.id, 1)}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
