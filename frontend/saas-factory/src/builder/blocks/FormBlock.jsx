import { useState } from 'react'

export default function FormBlock({ title, fields = [], submitLabel = 'Submit' }) {
  const [values, setValues] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="bg-[var(--color-surface-raised)] border border-gray-200 rounded-xl p-6">
      {title && <h3 className="text-lg font-bold text-gray-900 mb-4 font-heading">{title}</h3>}
      {submitted ? (
        <div className="text-center py-6">
          <p className="text-green-600 font-semibold text-lg">✓ Message Sent!</p>
          <p className="text-gray-500 text-sm mt-1">Thank you, we'll be in touch soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}{field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {field.type === 'textarea' ? (
                <textarea rows={3} required={field.required}
                  onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:border-transparent resize-none"
                  style={{ '--tw-ring-color': 'var(--color-primary-300)' }} />
              ) : (
                <input type={field.type} required={field.required}
                  onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  style={{ '--tw-ring-color': 'var(--color-primary-300)' }} />
              )}
            </div>
          ))}
          <button type="submit" className="w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:shadow-md"
            style={{ background: 'var(--color-primary-500)' }}>
            {submitLabel}
          </button>
        </form>
      )}
    </div>
  )
}
