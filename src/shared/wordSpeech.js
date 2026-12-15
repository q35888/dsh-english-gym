// 播放与预热共用时机规则。学习卡默认先读词，听写才按所选内容开场。
export function wordOpeningContent(autoWord, content, studyCard) {
  if (autoWord === 'before') return content
  return studyCard && autoWord === 'after' ? 'word' : ''
}

export function wordAnswerContents(settings, correct, example) {
  const clips = []
  if (correct && settings.ttsOnCorrect && example?.trim()) clips.push('sentence')
  if (settings.ttsAutoWord === 'after' && !clips.includes(settings.ttsWordContent)) {
    clips.push(settings.ttsWordContent)
  }
  return clips
}
