import { makeColors } from './make-colors.js'

// Rosa: myke rosa flater i lys modus og plommetoner i mørk modus.
export const rosa = makeColors({
  label: 'Rosa',
  roles: { accent: '#e17ead', danger: '#c8364f', success: '#4f8a5b', warning: '#b87a1e', pro: '#9a5fb8' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fde8f0',
        'surface-1': '#fef0f5',
        'surface-2': '#fff6f9',
        'text-primary': '#3a1f2b',
        'text-secondary': '#5e3a4a',
        'text-muted': '#8a5a6c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2a1620',
        'surface-1': '#321b27',
        'surface-2': '#3a202d',
        'surface-3': '#402432',
        'text-primary': '#fbe6ee',
        'text-secondary': '#e3bfcd',
        'text-muted': '#c99aad',
      },
    },
  },
})
