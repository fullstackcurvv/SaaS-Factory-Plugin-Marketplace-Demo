// Renders an array of component configs using ComponentRenderer (for preview mode)
import ComponentRenderer from './ComponentRenderer'

export default function PreviewRenderer({ components = [] }) {
  if (components.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-4xl">👁</p>
        <p className="mt-3 font-medium">Nothing to preview yet</p>
        <p className="text-sm mt-1">Switch to Edit mode and add some components</p>
      </div>
    )
  }
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {components.map((comp) => (
        <ComponentRenderer key={comp.id} component={comp} />
      ))}
    </div>
  )
}
