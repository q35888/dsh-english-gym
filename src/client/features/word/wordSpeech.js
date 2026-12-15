import { wordAnswerContents } from '#shared/wordSpeech.js'

// 揭晓前只传题号；不要合成题面带下划线的残句。
export function wordListenTarget(id, result, content) {
  const key = 'word-listen-' + id
  if (!result) return { key, wordId: id, content }
  const example = String(result.example || '').trim()
  // 题号用于复用答前的音频；答后缺缓存时按原文请求，题号可能已经失效。
  if (content === 'sentence' && example) return { key: 'word-eg-' + id, wordId: id, content, text: example }
  return { key, text: String(result.reference || '').trim() }
}

// 只在本次判题或首次揭晓时调用，不从缓存的答题状态恢复播放。
export async function playWordAnswer(id, result, revealed, settings, play, isCurrent) {
  if (!settings.ttsEnabled || (!result.correct && !revealed)) return
  let lastText = ''
  for (const content of wordAnswerContents(settings, result.correct, result.example)) {
    const clip = wordListenTarget(id, result, content)
    if (!clip.text || clip.text === lastText) continue
    lastText = clip.text
    // 只有自然播完且仍在同一题，才允许接着读下一段。
    if (!isCurrent() || !(await play({ ...clip, toggle: false }))) return
  }
}
