import { lazy } from 'react'
import { Bell } from 'lucide-react'

const NotificationsPage = lazy(() => import('./NotificationsPage'))

const manifest = {
  id: 'notifications',
  name: 'Notifications',
  version: '1.2.0',
  sidebar: [
    {
      label: 'Notifications',
      icon: Bell,
      path: '/notifications',
      order: 30,
    },
  ],
  routes: [
    {
      id: 'notifications',
      path: '/notifications',
      component: NotificationsPage,
    },
  ],
  components: {},
}

export default manifest
