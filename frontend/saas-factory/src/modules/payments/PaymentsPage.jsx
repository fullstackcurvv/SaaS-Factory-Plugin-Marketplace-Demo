// ─── Payments Module Page ─────────────────────────────────────────────────────

import { useState } from 'react'
import { CreditCard, DollarSign, TrendingUp, RefreshCw, ArrowUpRight } from 'lucide-react'
import { clsx } from 'clsx'

const TRANSACTIONS = [
  { id: 'txn_001', customer: 'Alice Chen', plan: 'Pro', amount: '$99.00', status: 'paid', date: '2026-03-28' },
  { id: 'txn_002', customer: 'Bob Smith', plan: 'Starter', amount: '$29.00', status: 'paid', date: '2026-03-27' },
  { id: 'txn_003', customer: 'Carla Ross', plan: 'Enterprise', amount: '$499.00', status: 'pending', date: '2026-03-27' },
  { id: 'txn_004', customer: 'Dave Park', plan: 'Pro', amount: '$99.00', status: 'failed', date: '2026-03-26' },
  { id: 'txn_005', customer: 'Eva Liu', plan: 'Pro', amount: '$99.00', status: 'refunded', date: '2026-03-25' },
]

const STATUS_STYLES = {
  paid: 'bg-green-100 text-green-700',
  pending: 'bg-amber-100 text-amber-700',
  failed: 'bg-red-100 text-red-600',
  refunded: 'bg-gray-100 text-gray-600',
}

const PLANS = [
  { name: 'Starter', price: '$29/mo', subscribers: 840, revenue: '$24,360' },
  { name: 'Pro', price: '$99/mo', subscribers: 320, revenue: '$31,680' },
  { name: 'Enterprise', price: '$499/mo', subscribers: 28, revenue: '$13,972' },
]

export default function PaymentsPage() {
  const [activeGateway, setActiveGateway] = useState('stripe')

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-heading flex items-center gap-2">
          <CreditCard size={24} className="text-[var(--color-primary-500)]" />
          Payments & Billing
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Manage subscriptions, invoices, and revenue</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'MRR', value: '$70,012', icon: DollarSign, change: '+14%' },
          { label: 'ARR', value: '$840,144', icon: TrendingUp, change: '+18%' },
          { label: 'Subscribers', value: '1,188', icon: RefreshCw, change: '+7%' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500 font-medium">{s.label}</p>
              <s.icon size={18} className="text-[var(--color-primary-400)]" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-green-500 font-medium mt-1 flex items-center gap-1">
              <ArrowUpRight size={12} />{s.change} this month
            </p>
          </div>
        ))}
      </div>

      {/* Subscription Plans */}
      <div>
        <h2 className="text-base font-semibold text-gray-800 mb-4">Subscription Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <div key={plan.name} className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">{plan.name}</h3>
                <span className="text-sm font-semibold" style={{ color: 'var(--color-primary-600)' }}>
                  {plan.price}
                </span>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subscribers</span><span className="font-medium text-gray-900">{plan.subscribers}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>MRR</span><span className="font-medium text-gray-900">{plan.revenue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gateway selector */}
      <div className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 p-5">
        <h2 className="font-semibold text-gray-800 mb-4">Payment Gateway</h2>
        <div className="flex gap-3">
          {['stripe', 'paypal', 'razorpay'].map((gw) => (
            <button
              key={gw}
              onClick={() => setActiveGateway(gw)}
              className={clsx(
                'px-4 py-2.5 rounded-lg text-sm font-medium border transition-all capitalize',
                activeGateway === gw
                  ? 'border-[var(--color-primary-500)] text-white'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'
              )}
              style={activeGateway === gw ? { background: 'var(--color-primary-500)' } : {}}
            >
              {gw}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3">
          Active gateway: <strong className="capitalize">{activeGateway}</strong>. Configure API keys in Settings.
        </p>
      </div>

      {/* Transactions */}
      <div className="bg-[var(--color-surface-raised)] rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Recent Transactions</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
            <tr>
              {['ID', 'Customer', 'Plan', 'Amount', 'Status', 'Date'].map((h) => (
                <th key={h} className="px-5 py-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {TRANSACTIONS.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-5 py-3 font-mono text-xs text-gray-400">{t.id}</td>
                <td className="px-5 py-3 text-sm text-gray-800 font-medium">{t.customer}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{t.plan}</td>
                <td className="px-5 py-3 text-sm font-semibold text-gray-900">{t.amount}</td>
                <td className="px-5 py-3">
                  <span className={clsx('text-xs px-2.5 py-1 rounded-full font-semibold', STATUS_STYLES[t.status])}>
                    {t.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm text-gray-400">{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
