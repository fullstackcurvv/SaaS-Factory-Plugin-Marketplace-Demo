// ─── Auth Module Page ─────────────────────────────────────────────────────────

import { useState } from 'react'
import { Shield, Eye, EyeOff, Plus, Trash2, Check } from 'lucide-react'
import { clsx } from 'clsx'

const ROLES = [
  { name: 'Super Admin', users: 2, perms: ['all'] },
  { name: 'Admin', users: 8, perms: ['read', 'write', 'delete'] },
  { name: 'Editor', users: 24, perms: ['read', 'write'] },
  { name: 'Viewer', users: 143, perms: ['read'] },
]

const USERS = [
  { id: 1, name: 'Alice Chen', email: 'alice@acme.edu', role: 'Super Admin', status: 'active', avatar: 'AC', lastSeen: '2m ago' },
  { id: 2, name: 'Bob Smith', email: 'bob@acme.edu', role: 'Admin', status: 'active', avatar: 'BS', lastSeen: '1h ago' },
  { id: 3, name: 'Carla Ross', email: 'carla@acme.edu', role: 'Editor', status: 'active', avatar: 'CR', lastSeen: '3h ago' },
  { id: 4, name: 'Dave Park', email: 'dave@acme.edu', role: 'Viewer', status: 'inactive', avatar: 'DP', lastSeen: '2d ago' },
  { id: 5, name: 'Eva Liu', email: 'eva@acme.edu', role: 'Editor', status: 'active', avatar: 'EL', lastSeen: '30m ago' },
]

const METHODS = [
  { id: 'password', label: 'Password', enabled: true, icon: '🔑' },
  { id: 'google', label: 'Google OAuth', enabled: true, icon: '🔍' },
  { id: 'github', label: 'GitHub OAuth', enabled: false, icon: '🐙' },
  { id: 'saml', label: 'SAML SSO', enabled: false, icon: '🏢' },
  { id: 'magic', label: 'Magic Link', enabled: true, icon: '✨' },
]

export default function AuthPage() {
  const [methods, setMethods] = useState(METHODS)
  const [activeTab, setActiveTab] = useState('users')

  const toggleMethod = (id) =>
    setMethods((m) => m.map((x) => x.id === id ? { ...x, enabled: !x.enabled } : x))

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-heading flex items-center gap-2">
          <Shield size={24} className="text-[var(--color-primary-500)]" />
          Authentication & Access Control
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Manage users, roles, and authentication methods</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        {['users', 'roles', 'methods'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              'px-5 py-3 text-sm font-medium capitalize border-b-2 transition-colors',
              activeTab === tab
                ? 'border-[var(--color-primary-500)] text-[var(--color-primary-600)]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Users ({USERS.length})</h2>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-white transition-colors"
              style={{ background: 'var(--color-primary-500)' }}>
              <Plus size={14} /> Invite User
            </button>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <tr>
                {['User', 'Role', 'Status', 'Last Seen', ''].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {USERS.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ background: 'var(--color-primary-500)' }}>
                        {u.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{u.name}</p>
                        <p className="text-xs text-gray-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm text-gray-700 bg-gray-100 px-2.5 py-1 rounded-full font-medium">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={clsx(
                      'text-xs px-2.5 py-1 rounded-full font-semibold',
                      u.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    )}>
                      {u.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-400">{u.lastSeen}</td>
                  <td className="px-5 py-3.5">
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Roles Tab */}
      {activeTab === 'roles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ROLES.map((role) => (
            <div key={role.name} className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{role.name}</h3>
                <span className="text-xs text-gray-400">{role.users} users</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {role.perms.map((p) => (
                  <span key={p} className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ background: 'var(--color-primary-100)', color: 'var(--color-primary-700)' }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Auth Methods Tab */}
      {activeTab === 'methods' && (
        <div className="space-y-3">
          {methods.map((m) => (
            <div key={m.id} className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-4 flex items-center gap-4">
              <span className="text-2xl">{m.icon}</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{m.label}</p>
                <p className="text-xs text-gray-400">{m.enabled ? 'Active' : 'Disabled'}</p>
              </div>
              <button
                onClick={() => toggleMethod(m.id)}
                className={clsx(
                  'relative inline-flex h-6 w-11 rounded-full transition-colors duration-200',
                  m.enabled ? 'bg-[var(--color-primary-500)]' : 'bg-gray-200'
                )}
              >
                <span className={clsx(
                  'inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform duration-200 mt-0.5',
                  m.enabled ? 'translate-x-5' : 'translate-x-0.5'
                )} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
