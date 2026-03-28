export default function CTABlock({ label, href, variant = 'primary', description }) {
  const styles = {
    primary: 'text-white',
    secondary: 'bg-white border-2 border-current',
    outline: 'bg-transparent border-2',
  }
  return (
    <div className="flex flex-col items-center gap-3 py-6">
      {description && <p className="text-gray-600 text-sm">{description}</p>}
      <a href={href ?? '#'}
        className={`inline-flex items-center px-8 py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-lg ${styles[variant]}`}
        style={variant === 'primary' ? { background: 'var(--color-primary-500)' } : { color: 'var(--color-primary-600)', borderColor: 'var(--color-primary-400)' }}>
        {label}
      </a>
    </div>
  )
}
