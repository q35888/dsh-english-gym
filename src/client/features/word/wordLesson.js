// 和判题端一样，只为英文字母建格。首字母尽量保留，双写时优先练第二个字母。
export function spellingLetters(word) {
  return String(word || '').toLowerCase().replace(/[^a-z]/g, '').split('')
}

export function guidedLetters(word) {
  const letters = spellingLetters(word)
  const slots = new Set()
  const count = Math.max(1, Math.round(letters.length / 3))
  for (let i = 1; i < letters.length && slots.size < count; i++) {
    if (letters[i] === letters[i - 1] && !slots.has(i - 1)) slots.add(i)
  }
  // 填入第二个重复字母时要能看到第一个。宁可少挖一格，也不要出现连续的空格。
  for (let i = 0; i < count && slots.size < count; i++) {
    const pos = Math.floor((i + 0.5) * letters.length / count)
    if (!slots.has(pos - 1) && !slots.has(pos + 1)) slots.add(pos)
  }
  return letters.map((ch, i) => slots.has(i) ? '' : ch)
}

export function nextEditable(given, start, step) {
  for (let i = start + step; i >= 0 && i < given.length; i += step) {
    if (!given[i]) return i
  }
  return -1
}

export function canAdvance(event) {
  return !(event.defaultPrevented || event.repeat || event.isComposing || event.nativeEvent?.isComposing ||
    event.keyCode === 229 || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey)
}
