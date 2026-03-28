import { lazy } from 'react'
import { LayoutDashboard } from 'lucide-react'

const DashboardPage = lazy(() => import('./DashboardPage'))

const manifest = {
  id: 'dashboard',
  name: 'Dashboard',
  version: '3.0.1',
  sidebar: [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
      order: 1,
    },
  ],
  routes: [
    {
      id: 'dashboard',
      path: '/dashboard',
      component: DashboardPage,
    },
  ],
  components: {},
}

export default manifest
