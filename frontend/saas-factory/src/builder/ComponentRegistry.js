// ─── ComponentRegistry ────────────────────────────────────────────────────────
// The single source of truth for all renderable component types.
// Add new component types here to make them available in the builder palette
// and the ComponentRenderer.
// ─────────────────────────────────────────────────────────────────────────────

import { lazy } from 'react'

// Inline component definitions (no lazy load needed for simple ones)
import HeroBlock from './blocks/HeroBlock'
import CTABlock from './blocks/CTABlock'
import StatsBlock from './blocks/StatsBlock'
import TextBlock from './blocks/TextBlock'
import CardGridBlock from './blocks/CardGridBlock'
import ImageBlock from './blocks/ImageBlock'
import AlertBlock from './blocks/AlertBlock'
import DividerBlock from './blocks/DividerBlock'
import FormBlock from './blocks/FormBlock'
import TableBlock from './blocks/TableBlock'

export const COMPONENT_REGISTRY = {
  hero: {
    component: HeroBlock,
    label: 'Hero Section',
    icon: '🦸',
    category: 'layout',
    description: 'Full-width hero with heading, subtitle, and CTA button',
    defaultProps: {
      text: 'Welcome to Your Platform',
      subtitle: 'Build something amazing today.',
      ctaLabel: 'Get Started',
      ctaHref: '#',
      align: 'center',
    },
  },
  cta: {
    component: CTABlock,
    label: 'Call to Action',
    icon: '📣',
    category: 'marketing',
    description: 'Prominent CTA button with optional description',
    defaultProps: {
      label: 'Get Started',
      href: '#',
      variant: 'primary',
      description: '',
    },
  },
  stats: {
    component: StatsBlock,
    label: 'Stats Bar',
    icon: '📊',
    category: 'data',
    description: 'Row of KPI stats with labels and values',
    defaultProps: {
      items: [
        { label: 'Users', value: '1,200' },
        { label: 'Revenue', value: '$48K' },
        { label: 'Growth', value: '+24%' },
      ],
    },
  },
  text: {
    component: TextBlock,
    label: 'Text Block',
    icon: '📝',
    category: 'content',
    description: 'Rich text paragraph with optional heading',
    defaultProps: {
      heading: '',
      content: 'Enter your text content here. This supports basic markdown-like formatting.',
      align: 'left',
    },
  },
  card_grid: {
    component: CardGridBlock,
    label: 'Card Grid',
    icon: '🃏',
    category: 'layout',
    description: 'Responsive grid of feature cards',
    defaultProps: {
      columns: 3,
      cards: [
        { icon: '⚡', title: 'Fast', description: 'Lightning-fast performance out of the box.' },
        { icon: '🔒', title: 'Secure', description: 'Enterprise-grade security built in.' },
        { icon: '🎨', title: 'Beautiful', description: 'Stunning UI components ready to use.' },
      ],
    },
  },
  image: {
    component: ImageBlock,
    label: 'Image',
    icon: '🖼️',
    category: 'media',
    description: 'Image with optional caption',
    defaultProps: {
      src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      alt: 'Image',
      caption: '',
      rounded: true,
    },
  },
  alert: {
    component: AlertBlock,
    label: 'Alert',
    icon: '⚠️',
    category: 'feedback',
    description: 'Info, success, warning, or error alert block',
    defaultProps: {
      type: 'info',
      title: 'Notice',
      message: 'This is an informational alert.',
      dismissible: false,
    },
  },
  divider: {
    component: DividerBlock,
    label: 'Divider',
    icon: '➖',
    category: 'layout',
    description: 'Horizontal rule / section separator',
    defaultProps: { label: '', style: 'solid' },
  },
  form: {
    component: FormBlock,
    label: 'Contact Form',
    icon: '📋',
    category: 'interactive',
    description: 'Simple contact/lead-capture form',
    defaultProps: {
      title: 'Contact Us',
      fields: [
        { name: 'name', label: 'Full Name', type: 'text', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'message', label: 'Message', type: 'textarea', required: false },
      ],
      submitLabel: 'Send Message',
    },
  },
  table: {
    component: TableBlock,
    label: 'Data Table',
    icon: '📑',
    category: 'data',
    description: 'Simple data table with headers and rows',
    defaultProps: {
      headers: ['Name', 'Status', 'Value'],
      rows: [
        ['Plugin Alpha', 'Active', '$99'],
        ['Plugin Beta', 'Disabled', '$49'],
        ['Plugin Gamma', 'Active', '$149'],
      ],
    },
  },
}

export const COMPONENT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'layout', label: 'Layout' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'content', label: 'Content' },
  { id: 'data', label: 'Data' },
  { id: 'media', label: 'Media' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'interactive', label: 'Interactive' },
]

export function getComponent(type) {
  return COMPONENT_REGISTRY[type]
}

export function getAllComponents() {
  return Object.entries(COMPONENT_REGISTRY).map(([type, def]) => ({
    type,
    ...def,
  }))
}
