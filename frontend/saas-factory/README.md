# SaaS Factory Platform

A production-ready, config-driven SaaS platform with Plugin Marketplace built on React + Vite + Tailwind.

## Quick Start

```bash
cd saas-factory
npm install
npm run dev
```

## Architecture

```
src/
├── core/
│   ├── config-engine/   # Resolves theme, layout, fonts from tenant config → CSS vars
│   ├── plugin-loader/   # Glob-imports all module manifests, builds sidebar/routes
│   ├── ui-engine/       # React context exposing resolved config to the whole app
│   ├── layout/          # AppLayout, Sidebar, TopBar, LoadingSpinner
│   └── router/          # Dynamic AppRouter built from plugin manifests
│
├── modules/             # Each module = folder with manifest.js + Page component
│   ├── auth/
│   ├── dashboard/
│   ├── payments/
│   └── notifications/
│
├── marketplace/         # Plugin Marketplace UI
│   ├── PluginMarketplace.jsx
│   ├── PluginCard.jsx
│   └── PluginInstaller.js
│
├── builder/             # Drag-drop page builder
│   ├── PageBuilder.jsx
│   ├── DragDropCanvas.jsx
│   ├── ComponentRenderer.jsx
│   ├── PropEditor.jsx
│   ├── PreviewRenderer.jsx
│   ├── ComponentRegistry.js
│   └── blocks/          # All renderable block components
│
├── config/
│   ├── tenantConfig.json    # Multi-tenant configurations
│   └── pluginRegistry.json  # Available plugins metadata
│
├── pages/               # Route-level wrappers
│   ├── Settings.jsx
│   ├── Builder.jsx
│   ├── Marketplace.jsx
│   └── NotFound.jsx
│
└── store/
    └── platformStore.js  # Zustand store (tenant, plugins, builder, notifications)
```

## Adding a New Module

1. Create `src/modules/my-module/manifest.js`:

```js
import { lazy } from 'react'
import { MyIcon } from 'lucide-react'

const MyPage = lazy(() => import('./MyPage'))

export default {
  id: 'my-module',
  name: 'My Module',
  version: '1.0.0',
  sidebar: [{ label: 'My Module', icon: MyIcon, path: '/my-module', order: 50 }],
  routes: [{ id: 'my-module', path: '/my-module', component: MyPage }],
  components: {},
}
```

2. Create `src/modules/my-module/MyPage.jsx` — any React component.

3. Enable it in `tenantConfig.json` under the desired tenant's `modules` object.

The PluginLoader automatically discovers it via Vite's `import.meta.glob`.

## Adding a New Component Block (Page Builder)

1. Create `src/builder/blocks/MyBlock.jsx`
2. Register it in `src/builder/ComponentRegistry.js`:

```js
import MyBlock from './blocks/MyBlock'

export const COMPONENT_REGISTRY = {
  // ...existing
  my_block: {
    component: MyBlock,
    label: 'My Block',
    icon: '✨',
    category: 'content',
    description: 'A custom block',
    defaultProps: { title: 'Hello' },
  },
}
```

It is immediately available in the builder palette and ComponentRenderer.

## Multi-Tenant

Switch tenants via the TopBar dropdown. Each tenant has:
- Independent theme, layout, font
- Its own enabled/disabled modules
- Custom branding (logo, colors, sidebar background)

All config is persisted to localStorage via Zustand persist middleware.
