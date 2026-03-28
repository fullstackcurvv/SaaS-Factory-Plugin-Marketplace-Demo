export default function HeroBlock({ text, subtitle, ctaLabel, ctaHref, align = 'center' }) {
  const alignClass = { left: 'text-left', center: 'text-center', right: 'text-right' }[align] ?? 'text-center'
  return (
    <div className={`rounded-xl p-12 ${alignClass}`} style={{ background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-400))' }}>
      <h1 className="text-3xl md:text-4xl font-bold text-white font-heading leading-tight">{text}</h1>
      {subtitle && <p className="mt-3 text-white/80 text-lg">{subtitle}</p>}
      {ctaLabel && (
        <a href={ctaHref ?? '#'} className="inline-block mt-6 px-8 py-3 bg-white font-semibold rounded-xl text-sm transition-all hover:shadow-lg"
          style={{ color: 'var(--color-primary-600)' }}>
          {ctaLabel}
        </a>
      )}
    </div>
  )
}
