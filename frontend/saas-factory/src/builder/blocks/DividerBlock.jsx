export default function DividerBlock({ label, style = 'solid' }) {
  const borderStyle = style === 'dashed' ? 'border-dashed' : style === 'dotted' ? 'border-dotted' : 'border-solid'
  return (
    <div className="flex items-center gap-4 py-2">
      <div className={`flex-1 border-t ${borderStyle} border-gray-200`} />
      {label && <span className="text-xs text-gray-400 font-medium shrink-0">{label}</span>}
      {label && <div className={`flex-1 border-t ${borderStyle} border-gray-200`} />}
    </div>
  )
}
