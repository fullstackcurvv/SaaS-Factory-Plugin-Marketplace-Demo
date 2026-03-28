export default function CardGridBlock({ cards = [], columns = 3 }) {
  const cols = { 1: 'grid-cols-1', 2: 'grid-cols-1 sm:grid-cols-2', 3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3', 4: 'grid-cols-2 lg:grid-cols-4' }[columns] ?? 'grid-cols-3'
  return (
    <div className={`grid ${cols} gap-4`}>
      {cards.map((card, i) => (
        <div key={i} className="bg-[var(--color-surface-raised)] border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
          <span className="text-3xl">{card.icon}</span>
          <h3 className="font-bold text-gray-900 mt-3 mb-1">{card.title}</h3>
          <p className="text-sm text-gray-500 leading-relaxed">{card.description}</p>
        </div>
      ))}
    </div>
  )
}
