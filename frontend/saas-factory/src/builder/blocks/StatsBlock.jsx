export default function StatsBlock({ items = [] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {items.map((item, i) => (
        <div key={i} className="bg-[var(--color-surface-raised)] border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-2xl font-bold" style={{ color: 'var(--color-primary-600)' }}>{item.value}</p>
          <p className="text-sm text-gray-500 mt-1">{item.label}</p>
        </div>
      ))}
    </div>
  )
}
