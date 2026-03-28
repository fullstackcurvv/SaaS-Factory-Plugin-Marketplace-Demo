import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <p className="text-7xl font-black text-gray-200">404</p>
      <h1 className="text-2xl font-bold text-gray-800 mt-4">Page Not Found</h1>
      <p className="text-gray-500 mt-2 text-sm">This route doesn't exist or the module is disabled.</p>
      <Link to="/" className="mt-6 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-md"
        style={{ background: 'var(--color-primary-500)' }}>
        Back to Home
      </Link>
    </div>
  )
}
