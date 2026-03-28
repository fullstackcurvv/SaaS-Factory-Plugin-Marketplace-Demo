import { lazy } from 'react'
import { Shield } from 'lucide-react'

const AuthPage = lazy(() => import('./AuthPage'))

const manifest = {
  id: 'auth',
  name: 'Authentication',
  version: '2.1.0',
  sidebar: [
    {
      label: 'Auth & Access',
      icon: Shield,
      path: '/auth',
      order: 10,
    },
  ],
  routes: [
    {
      id: 'auth',
      path: '/auth',
      component: AuthPage,
    },
  ],
  components: {},
}

export default manifest
