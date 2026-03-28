// ─── AppRouter ────────────────────────────────────────────────────────────────
// Dynamically builds routes from plugin manifests + hardcoded platform routes.
// ─────────────────────────────────────────────────────────────────────────────

import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useUIEngine } from '@core/ui-engine/UIEngine'
import AppLayout from '@core/layout/AppLayout'
import LoadingSpinner from '@core/layout/LoadingSpinner'

// Platform-level pages (always available regardless of modules)
const Marketplace = lazy(() => import('@pages/Marketplace'))
const Builder = lazy(() => import('@pages/Builder'))
const Settings = lazy(() => import('@pages/Settings'))
const NotFound = lazy(() => import('@pages/NotFound'))

export default function AppRouter() {
  const { routes, enabledModules } = useUIEngine()

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route element={<AppLayout />}>
          {/* Dynamic module routes */}
          {routes.map(({ path, component: Component, id }) => (
            <Route key={id || path} path={path} element={<Component />} />
          ))}

          {/* Platform-level routes */}
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/settings" element={<Settings />} />

          {/* Default redirect to first enabled module or dashboard */}
          <Route
            path="/"
            element={
              <Navigate
                to={
                  routes.length > 0
                    ? routes[0].path
                    : '/marketplace'
                }
                replace
              />
            }
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
