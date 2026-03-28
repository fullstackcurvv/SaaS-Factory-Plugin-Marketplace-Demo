// ─── ComponentRenderer ────────────────────────────────────────────────────────
// Given a component config object { type, ...props }, renders the correct
// block from the ComponentRegistry. Falls back gracefully for unknown types.
// ─────────────────────────────────────────────────────────────────────────────

import { getComponent, COMPONENT_REGISTRY } from './ComponentRegistry'

/**
 * @param {{ component: { type: string, [key: string]: any } }} props
 */
export default function ComponentRenderer({ component }) {
  if (!component?.type) return null

  const registration = getComponent(component.type)

  if (!registration) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
        ⚠ Unknown component type: <code className="font-mono">{component.type}</code>
      </div>
    )
  }

  const { component: Block, defaultProps } = registration

  // Merge defaults with provided props (excluding 'type')
  const { type, ...providedProps } = component
  const mergedProps = { ...defaultProps, ...providedProps }

  return <Block {...mergedProps} />
}
