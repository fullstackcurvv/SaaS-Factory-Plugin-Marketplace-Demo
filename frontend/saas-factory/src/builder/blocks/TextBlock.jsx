export default function TextBlock({ heading, content, align = 'left' }) {
  const alignClass = { left: 'text-left', center: 'text-center', right: 'text-right' }[align] ?? 'text-left'
  return (
    <div className={`py-2 ${alignClass}`}>
      {heading && <h2 className="text-xl font-bold text-gray-900 mb-2 font-heading">{heading}</h2>}
      <p className="text-gray-600 leading-relaxed">{content}</p>
    </div>
  )
}
