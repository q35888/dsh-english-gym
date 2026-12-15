/**
 * Determine which letter cell index should receive initial/resumed focus.
 * Returns -1 when there are no cells, the first empty cell index (0 for a
 * fresh word), or the last cell index when every cell is already filled.
 */
export function resolveWordFocusIndex(cells) {
  if (!Array.isArray(cells) || cells.length === 0) return -1
  const firstBlank = cells.findIndex((ch) => !ch)
  return firstBlank >= 0 ? firstBlank : cells.length - 1
}

/**
 * Focus the target letter input element without scrolling if it is mounted and enabled.
 * Returns true when focus succeeded (and matches document.activeElement when available).
 */
export function focusWordInput(inputRefs, cells, doc = typeof document !== 'undefined' ? document : null) {
  let idx = resolveWordFocusIndex(cells)
  if (idx < 0 || !Array.isArray(inputRefs)) return false
  // 填完再回到补写页时，末尾可能是给定字母，回退到最后可编辑的一格。
  if (cells[idx]) {
    while (idx > 0 && inputRefs[idx]?.disabled) idx--
  }
  const el = inputRefs[idx]
  if (!el || el.disabled || el.isConnected === false || typeof el.focus !== 'function') return false
  try {
    el.focus({ preventScroll: true })
  } catch {
    try {
      el.focus()
    } catch {
      return false
    }
  }
  return !doc || doc.activeElement === el
}
