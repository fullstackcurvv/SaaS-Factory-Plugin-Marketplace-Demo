export default function LoadingSpinner({ size = 'md', label = 'Loading…' }) {
  const sizes = { sm: 'h-4 w-4', md: 'h-8 w-8', lg: 'h-12 w-12' }
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[200px] gap-3">
      <div
        className={`${sizes[size]} animate-spin rounded-full border-4 border-gray-200`}
        style={{ borderTopColor: 'var(--color-primary-500)' }}
      />
      {label && <p className="text-sm text-gray-400">{label}</p>}
    </div>
  )
}
