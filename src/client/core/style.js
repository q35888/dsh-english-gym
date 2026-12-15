import { useEffect } from 'react'
import tokensCss from '#client/styles/tokens.css'
import shellCss from '#client/styles/shell.css'
import phraseCss from '#client/styles/phrase.css'
import reportCss from '#client/styles/report.css'
import wordCss from '#client/styles/word.css'
import coachCss from '#client/styles/coach.css'
import settingsCss from '#client/styles/settings.css'
import dashboardCss from '#client/styles/dashboard.css'
import weeklyCss from '#client/styles/weekly.css'
import ttsCss from '#client/styles/tts.css'
import lookupCss from '#client/styles/lookup.css'
import reducedMotionCss from '#client/styles/reduced-motion.css'

export const STYLE_ID = 'eg-dock-style'

export const CSS = [
  tokensCss,
  shellCss,
  phraseCss,
  reportCss,
  wordCss,
  coachCss,
  settingsCss,
  dashboardCss,
  weeklyCss,
  ttsCss,
  lookupCss,
  reducedMotionCss,
].join('\n')

let styleRefCount = 0

export function useStyle() {
  useEffect(() => {
    styleRefCount += 1
    let el = document.getElementById(STYLE_ID)
    if (el) {
      // Refresh in place so live edits / HMR updates take effect without a reload.
      if (el.textContent !== CSS) el.textContent = CSS
    } else {
      el = document.createElement('style')
      el.id = STYLE_ID
      el.textContent = CSS
      document.head.appendChild(el)
    }
    return () => {
      styleRefCount = Math.max(0, styleRefCount - 1)
      if (styleRefCount === 0) {
        const node = document.getElementById(STYLE_ID)
        if (node) node.remove()
      }
    }
  }, [])
}
