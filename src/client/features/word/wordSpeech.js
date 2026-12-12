// 揭晓前只传题号；不要合成题面带下划线的残句。
export function wordListenTarget(id, result, content) {
  const key = 'word-listen-' + id
  if (!result) return { key, wordId: id, content }
  const example = String(result.example || '').trim()
  if (content === 'sentence' && example) return { key: 'word-eg-' + id, text: example }
  return { key, text: String(result.reference || '').trim() }
}

// 只在本次判题或首次揭晓时调用，不从缓存的答题状态恢复播放。
export async function playWordAnswer(id, result, revealed, settings, play, isCurrent) {
  if (!settings.ttsEnabled || (!result.correct && !revealed)) return
  const clips = []
  const sentence = wordListenTarget(id, result, 'sentence')
  if (result.correct && settings.ttsOnCorrect && result.example?.trim()) clips.push(sentence)
  if (settings.ttsAutoWord === 'after') {
    const follow = wordListenTarget(id, result, settings.ttsWordContent)
    if (follow.text && follow.text !== clips[0]?.text) clips.push(follow)
  }
  for (const clip of clips) {
    // 只有自然播完且仍在同一题，才允许接着读下一段。
    if (!isCurrent() || !(await play({ ...clip, toggle: false }))) return
  }
}
