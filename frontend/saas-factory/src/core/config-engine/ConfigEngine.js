// ─── ConfigEngine ─────────────────────────────────────────────────────────────
// Reads tenant config and resolves the active theme, layout, modules, and
// component tree. All other engines consume resolved config from here.
// ─────────────────────────────────────────────────────────────────────────────

export const THEME_PRESETS = {
  blue: {
    '--color-primary-50': '#EFF6FF',
    '--color-primary-100': '#DBEAFE',
    '--color-primary-200': '#BFDBFE',
    '--color-primary-300': '#93C5FD',
    '--color-primary-400': '#60A5FA',
    '--color-primary-500': '#3B82F6',
    '--color-primary-600': '#2563EB',
    '--color-primary-700': '#1D4ED8',
    '--color-primary-800': '#1E40AF',
    '--color-primary-900': '#1E3A8A',
    '--color-surface': '#F8FAFC',
    '--color-surface-raised': '#FFFFFF',
    '--color-surface-overlay': '#F1F5F9',
    '--sidebar-bg': '#1E3A5F',
    '--sidebar-text': '#CBD5E1',
    '--sidebar-active': '#3B82F6',
  },
  green: {
    '--color-primary-50': '#ECFDF5',
    '--color-primary-100': '#D1FAE5',
    '--color-primary-200': '#A7F3D0',
    '--color-primary-300': '#6EE7B7',
    '--color-primary-400': '#34D399',
    '--color-primary-500': '#10B981',
    '--color-primary-600': '#059669',
    '--color-primary-700': '#047857',
    '--color-primary-800': '#065F46',
    '--color-primary-900': '#064E3B',
    '--color-surface': '#F0FDF4',
    '--color-surface-raised': '#FFFFFF',
    '--color-surface-overlay': '#DCFCE7',
    '--sidebar-bg': '#064E3B',
    '--sidebar-text': '#A7F3D0',
    '--sidebar-active': '#10B981',
  },
  purple: {
    '--color-primary-50': '#F5F3FF',
    '--color-primary-100': '#EDE9FE',
    '--color-primary-200': '#DDD6FE',
    '--color-primary-300': '#C4B5FD',
    '--color-primary-400': '#A78BFA',
    '--color-primary-500': '#8B5CF6',
    '--color-primary-600': '#7C3AED',
    '--color-primary-700': '#6D28D9',
    '--color-primary-800': '#5B21B6',
    '--color-primary-900': '#4C1D95',
    '--color-surface': '#FAFAFA',
    '--color-surface-raised': '#FFFFFF',
    '--color-surface-overlay': '#F3F4F6',
    '--sidebar-bg': '#2E1065',
    '--sidebar-text': '#C4B5FD',
    '--sidebar-active': '#8B5CF6',
  },
  orange: {
    '--color-primary-50': '#FFF7ED',
    '--color-primary-100': '#FFEDD5',
    '--color-primary-200': '#FED7AA',
    '--color-primary-300': '#FDBA74',
    '--color-primary-400': '#FB923C',
    '--color-primary-500': '#F97316',
    '--color-primary-600': '#EA580C',
    '--color-primary-700': '#C2410C',
    '--color-primary-800': '#9A3412',
    '--color-primary-900': '#7C2D12',
    '--color-surface': '#FFFBF5',
    '--color-surface-raised': '#FFFFFF',
    '--color-surface-overlay': '#FEF3C7',
    '--sidebar-bg': '#431407',
    '--sidebar-text': '#FED7AA',
    '--sidebar-active': '#F97316',
  },
}

export const FONT_PRESETS = {
  inter: {
    '--font-sans': "'Inter'",
    '--font-heading': "'Inter'",
    '--font-mono': "'JetBrains Mono'",
  },
  poppins: {
    '--font-sans': "'Poppins'",
    '--font-heading': "'Poppins'",
    '--font-mono': "'JetBrains Mono'",
  },
}

export const LAYOUT_PRESETS = {
  education: { sidebarWidth: '240px', contentPadding: '2rem', '--radius-layout': '0.75rem' },
  ecommerce: { sidebarWidth: '260px', contentPadding: '1.5rem', '--radius-layout': '0.5rem' },
  crm: { sidebarWidth: '220px', contentPadding: '1.75rem', '--radius-layout': '0.375rem' },
  default: { sidebarWidth: '240px', contentPadding: '2rem', '--radius-layout': '0.75rem' },
}

class ConfigEngine {
  constructor() {
    this._resolvedConfig = null
  }

  /**
   * Resolve a full config from a raw tenant object.
   */
  resolve(tenant) {
    const theme = THEME_PRESETS[tenant.theme] ?? THEME_PRESETS.blue
    const font = FONT_PRESETS[tenant.font] ?? FONT_PRESETS.inter
    const layout = LAYOUT_PRESETS[tenant.layout] ?? LAYOUT_PRESETS.default

    this._resolvedConfig = {
      tenant,
      theme,
      font,
      layout,
      enabledModules: Object.entries(tenant.modules)
        .filter(([, v]) => v)
        .map(([k]) => k),
      components: tenant.components ?? [],
    }

    return this._resolvedConfig
  }

  /**
   * Apply resolved CSS variables to :root
   */
  applyToDOM(resolvedConfig) {
    const root = document.documentElement
    const { theme, font, layout } = resolvedConfig

    const vars = { ...theme, ...font, ...layout }
    for (const [key, value] of Object.entries(vars)) {
      if (key.startsWith('--')) {
        root.style.setProperty(key, value)
      }
    }
  }

  get() {
    return this._resolvedConfig
  }
}

export const configEngine = new ConfigEngine()
