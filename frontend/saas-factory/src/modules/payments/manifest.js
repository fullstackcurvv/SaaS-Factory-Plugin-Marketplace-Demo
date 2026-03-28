import { lazy } from 'react'
import { CreditCard } from 'lucide-react'

const PaymentsPage = lazy(() => import('./PaymentsPage'))

const manifest = {
  id: 'payments',
  name: 'Payments',
  version: '1.5.2',
  sidebar: [
    {
      label: 'Payments',
      icon: CreditCard,
      path: '/payments',
      order: 20,
    },
  ],
  routes: [
    {
      id: 'payments',
      path: '/payments',
      component: PaymentsPage,
    },
  ],
  components: {},
}

export default manifest
