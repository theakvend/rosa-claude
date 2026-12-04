import type { Register, ThemeSetArgs } from 'claude-code'

import { rosa } from './colors.js'
import { checkColors } from './make-colors.js'

// Chatbobler: dine meldinger i tydelig rosa, Claudes svar i en dus rosa.
const BUBBLES = {
  light: {
    'bg-user-message': '#f7c6da',
    'text-user-message': '#3a1f2b',
    'bg-assistant-message': '#fff6f9',
    'text-assistant-message': '#3a1f2b',
  },
  dark: {
    'bg-user-message': '#6b2f4b',
    'text-user-message': '#fbe6ee',
    'bg-assistant-message': '#3a202d',
    'text-assistant-message': '#fbe6ee',
  },
}

const inputs = rosa.theme.inputs as Record<'light' | 'dark', Record<string, unknown>>

const colors = {
  ...rosa.theme,
  inputs: {
    ...rosa.theme.inputs,
    light: { ...inputs.light, ...BUBBLES.light },
    dark: { ...inputs.dark, ...BUBBLES.dark },
  },
} as ThemeSetArgs['colors']

const PLAIN: ThemeSetArgs = { colors }

const LOOK: ThemeSetArgs = {
  colors,
  style: {
    UserMessage: { radius: 18, paddingX: 14, paddingY: 10 },
    AssistantMessage: { radius: 18, paddingX: 14, paddingY: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = [...rosa.problems, ...checkColors(colors)].find(line =>
      line.startsWith("Desktop won't paint"),
    )

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set

    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(PLAIN)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
