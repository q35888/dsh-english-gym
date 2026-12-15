import React, { useEffect, useRef } from 'react'
import { SegmentedChoice } from '#client/components/SegmentedChoice.jsx'
import { SpeakButton } from '#client/components/SpeakButton.jsx'
import { SwitchRow } from '#client/components/SwitchRow.jsx'
import { formatDshStatusLabel, formatScheduleLabel } from '#client/core/format.js'
import { stopTts } from '#client/core/tts.js'
import { TTS_WORD_CONTENT, WORD_LEARNING_MODES } from '#shared/constants.js'
import { SettingsLearningModel } from './SettingsLearningModel.jsx'

export function SettingsPracticeSection({
  settings,
  reasoningEfforts,
  activeReasoningEffort,
  phoneticModes,
  activePhoneticMode,
  liveCoachModes,
  activeLiveCoachMode,
  ttsAccents,
  activeTtsAccent,
  ttsRates,
  activeTtsRate,
  ttsAutoModes,
  activeTtsAutoWord,
  weekly,
  weeklyBusy,
  onToggleWeekly,
  onOpenWeekly,
  onSave,
  onSetRetries,
  onChooseReasoningEffort,
  onChoosePhoneticMode,
  onChooseLiveCoachMode,
  onChooseTtsAccent,
  onChooseTtsRate,
  onChooseTtsAutoWord,
}) {
  const effortOptions = Array.isArray(reasoningEfforts) ? reasoningEfforts : []
  const selectableEfforts = effortOptions.filter((item) => item.id !== 'off')
  const currentEffort = activeReasoningEffort || 'off'
  const thinkingOn = currentEffort !== 'off'
  const lastEnabledRef = useRef('low')
  const phoneticOptions = Array.isArray(phoneticModes) ? phoneticModes : []
  const currentPhoneticMode = activePhoneticMode || 'ipa'
  const coachOptions = Array.isArray(liveCoachModes) ? liveCoachModes : []
  const liveCoachOn = Boolean(settings && settings.liveCoach)
  const currentCoachMode = activeLiveCoachMode || 'both'
  const activeCoachObj = coachOptions.find((item) => item.id === currentCoachMode) || coachOptions[0] || null
  const ttsOn = !(settings && settings.ttsEnabled === false)
  const accentOptions = Array.isArray(ttsAccents) ? ttsAccents : []
  const rateOptions = Array.isArray(ttsRates) ? ttsRates : []
  const autoOptions = Array.isArray(ttsAutoModes) ? ttsAutoModes : []
  const currentTtsAccent = activeTtsAccent || 'us'
  const currentTtsRate = activeTtsRate || 'normal'
  const currentTtsAutoWord = activeTtsAutoWord || 'after'
  const wordContent = settings.ttsWordContent || 'word'
  const onCorrect = settings.ttsOnCorrect !== false
  const weeklyOn = Boolean(weekly ? weekly.enabled : settings && settings.weeklyReport)
  const weeklySchedLabel = formatScheduleLabel(weekly)
  const weeklyDshStatus = formatDshStatusLabel(weekly && weekly.dshStatus)

  useEffect(() => {
    if (currentEffort && currentEffort !== 'off') {
      lastEnabledRef.current = currentEffort
    }
  }, [currentEffort])

  const activeEffortObj =
    selectableEfforts.find((item) => item.id === currentEffort) || selectableEfforts[0] || null

  return (
    <div className="eg-setting-section">
      <div className="eg-section-head">
        <div className="eg-section-label">练习偏好</div>
      </div>
      <div className="eg-setting-card">
        <SwitchRow
          title="庆祝效果"
          desc="答对时从四周喷射彩带。"
          ariaLabel="彩带庆祝"
          checked={Boolean(settings.confetti)}
          onToggle={() => onSave({ confetti: !settings.confetti }, false)}
        />

        <div className="eg-setting-row">
          <div className="eg-setting-title">单词学习方式</div>
          <SegmentedChoice
            className="eg-phonetic-mode-list"
            items={WORD_LEARNING_MODES}
            value={settings.wordLearningMode || 'progressive'}
            onSelect={(value) => value !== settings.wordLearningMode && onSave({ wordLearningMode: value }, false)}
          />
        </div>

        <SwitchRow
          title="单词首字母提醒"
          desc="默认关闭。开启后，单词训练的第一个字母格会以浅色提示该词的首字母（仍需完整拼写）。"
          checked={Boolean(settings.wordFirstLetterHint)}
          onToggle={() => onSave({ wordFirstLetterHint: !settings.wordFirstLetterHint }, false)}
        />

        <SwitchRow
          title="自动展开构词拆解"
          desc="提前准备下一词，缺少拆解时调用学习模型。"
          checked={settings.wordAutoExpandMorpheme === true}
          onToggle={() => onSave({ wordAutoExpandMorpheme: !settings.wordAutoExpandMorpheme }, false)}
        />

        <div className="eg-setting-row">
          <div className="eg-setting-info">
            <div className="eg-setting-title">发音标注</div>
            <div className="eg-setting-desc">
              控制单词拼写反馈中的读音展示方式（静音工作场景推荐开启通俗拼读）。
            </div>
          </div>
          <SegmentedChoice
            className="eg-phonetic-mode-list"
            items={phoneticOptions}
            value={currentPhoneticMode}
            onSelect={onChoosePhoneticMode}
            detailClassName="eg-effort-detail eg-phonetic-detail"
          >
            {(shown) => {
              const previewMode = (shown && shown.id) || currentPhoneticMode
              return (
                <div className="eg-phonetic-preview" aria-label="发音标注示例">
                  <span className="eg-phonetic-preview-word">accommodate</span>
                  {previewMode === 'ipa' || previewMode === 'both' ? (
                    <span className="eg-phonetic-preview-ipa">/əˈkɑməˌdeɪt/</span>
                  ) : null}
                  {previewMode === 'respelling' || previewMode === 'both' ? (
                    <span className="eg-phonetic-preview-respell">
                      e-<strong>KA</strong>-me-deit
                    </span>
                  ) : null}
                  <SpeakButton
                    speakKey={'preview-accommodate-' + currentTtsAccent + '-' + currentTtsRate}
                    text="accommodate"
                    accent={currentTtsAccent}
                    rate={currentTtsRate}
                    variant="mini"
                    title="试听当前口音与语速"
                  />
                </div>
              )
            }}
          </SegmentedChoice>
        </div>

        <SwitchRow
          title="语音朗读"
          desc="自动朗读会提前准备下一词的音频。未缓存的词句由微软在线合成，失败时尝试系统声音。"
          ariaLabel="语音朗读"
          checked={ttsOn}
          onToggle={() => {
            if (ttsOn) stopTts()
            onSave({ ttsEnabled: !ttsOn }, false)
          }}
        >
          <div className={'eg-collapse' + (ttsOn ? ' open' : '')} aria-hidden={ttsOn ? 'false' : 'true'}>
            <div className="eg-collapse-inner">
              <div className="eg-setting-sub is-stack">
                <div className="eg-tts-sub-block">
                  <div className="eg-effort-head">
                    <div className="eg-sub-title">默认口音</div>
                    <div className="eg-fb-head-actions">
                      <SpeakButton
                        speakKey={'sample-' + currentTtsAccent + '-' + currentTtsRate}
                        text="Let's walk through this together."
                        accent={currentTtsAccent}
                        rate={currentTtsRate}
                        variant="pill"
                        label="试听"
                        playingLabel="停止"
                        tabIndex={ttsOn ? undefined : -1}
                        title="按当前口音与语速试听示范句"
                      />
                    </div>
                  </div>
                  <SegmentedChoice
                    className="eg-phonetic-mode-list"
                    items={accentOptions}
                    value={currentTtsAccent}
                    tabIndex={ttsOn ? undefined : -1}
                    showDetail={false}
                    onSelect={onChooseTtsAccent}
                  />
                </div>

                <div className="eg-tts-sub-block">
                  <div className="eg-effort-head">
                    <div className="eg-sub-title">朗读语速</div>
                  </div>
                  <SegmentedChoice
                    className="eg-phonetic-mode-list"
                    items={rateOptions}
                    value={currentTtsRate}
                    tabIndex={ttsOn ? undefined : -1}
                    showDetail={false}
                    onSelect={onChooseTtsRate}
                  />
                </div>

                <div className="eg-tts-sub-block">
                  <div className="eg-sub-title">单词跟读</div>
                  <SegmentedChoice
                    className="eg-phonetic-mode-list"
                    items={autoOptions}
                    value={currentTtsAutoWord}
                    tabIndex={ttsOn ? undefined : -1}
                    showDetail={false}
                    onSelect={onChooseTtsAutoWord}
                  />
                  <SegmentedChoice
                    className="eg-phonetic-mode-list eg-word-content"
                    items={TTS_WORD_CONTENT}
                    value={wordContent}
                    tabIndex={ttsOn ? undefined : -1}
                    onSelect={(value) => value !== wordContent && onSave({ ttsWordContent: value }, false)}
                  />
                </div>
                <div className="eg-tts-sub-block">
                  <div className="eg-setting-head">
                    <div className="eg-sub-title">答对时朗读例句</div>
                    <button
                      type="button"
                      className="eg-switch"
                      role="switch"
                      aria-label="答对时朗读例句"
                      aria-checked={onCorrect}
                      tabIndex={ttsOn ? undefined : -1}
                      onClick={() => onSave({ ttsOnCorrect: !onCorrect }, false)}
                    />
                  </div>
                  {currentTtsAutoWord === 'after' && (onCorrect || wordContent === 'sentence') ? (
                    <div className="eg-setting-desc">
                      {wordContent === 'word' ? '先读例句，再读单词。' : onCorrect ? '与答后跟读合并，例句只读一次。' : '答后跟读仍会读整句。'}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </SwitchRow>

        <SettingsLearningModel value={settings.learningModel} onSave={onSave} />

        <SwitchRow
          title="深度思考"
          desc="关闭可加快出题与讲解。不支持关闭的模型会尝试最低思考强度。"
          checked={thinkingOn}
          onToggle={() => onChooseReasoningEffort(thinkingOn ? 'off' : lastEnabledRef.current || 'low')}
        >
          <div className={'eg-collapse' + (thinkingOn ? ' open' : '')} aria-hidden={thinkingOn ? 'false' : 'true'}>
            <div className="eg-collapse-inner">
              <div className="eg-setting-sub is-stack">
                <div className="eg-effort-head">
                  <div className="eg-sub-title">思考强度</div>
                  {activeEffortObj ? (
                    <span className="eg-effort-badge">
                      {activeEffortObj.label + (activeEffortObj.desc ? ' · ' + activeEffortObj.desc : '')}
                    </span>
                  ) : null}
                </div>
                <SegmentedChoice
                  className="eg-effort-list"
                  items={selectableEfforts}
                  value={currentEffort}
                  tabIndex={thinkingOn ? undefined : -1}
                  onSelect={onChooseReasoningEffort}
                />
              </div>
            </div>
          </div>
        </SwitchRow>

        <SwitchRow
          title="口语实战伴随"
          desc="默认关闭。开启后在后台静默监听你新发出的工作指令（不追溯历史、不纳入复习队列）：发中文示范地道口语英文，发英文实时评分与中文回译。"
          checked={liveCoachOn}
          onToggle={() => onSave({ liveCoach: !liveCoachOn }, false)}
        >
          <div className={'eg-collapse' + (liveCoachOn ? ' open' : '')} aria-hidden={liveCoachOn ? 'false' : 'true'}>
            <div className="eg-collapse-inner">
              <div className="eg-setting-sub is-stack">
                <div className="eg-effort-head">
                  <div className="eg-sub-title">监听方向</div>
                  {activeCoachObj ? (
                    <span className="eg-effort-badge">
                      {activeCoachObj.label + (activeCoachObj.desc ? ' · ' + activeCoachObj.desc : '')}
                    </span>
                  ) : null}
                </div>
                <SegmentedChoice
                  className="eg-phonetic-mode-list"
                  items={coachOptions}
                  value={currentCoachMode}
                  tabIndex={liveCoachOn ? undefined : -1}
                  onSelect={onChooseLiveCoachMode}
                />
              </div>
            </div>
          </div>
        </SwitchRow>

        <SwitchRow
          title="学习周报订阅"
          desc="默认关闭。开启后将在 DSH 内置定时任务中创建每 7 天一次的周期任务，以开启时刻为基准汇总单词训练、短语训练与口语伴随并推送周报。"
          checked={weeklyOn}
          disabled={weeklyBusy}
          onToggle={() => onToggleWeekly && onToggleWeekly()}
        >
          <div className={'eg-collapse' + (weeklyOn ? ' open' : '')} aria-hidden={weeklyOn ? 'false' : 'true'}>
            <div className="eg-collapse-inner">
              <div className="eg-setting-sub">
                <div className="eg-setting-info">
                  <div className="eg-sub-title">{weeklyDshStatus + ' · ' + weeklySchedLabel}</div>
                  <div className="eg-setting-desc">
                    可在 DSH「定时任务」页面统一查看、暂停或修改推送时间；周报正文与历史归档同步保存在「看板 → 学习周报」。
                  </div>
                </div>
                {typeof onOpenWeekly === 'function' ? (
                  <button
                    type="button"
                    className="eg-btn"
                    tabIndex={weeklyOn ? undefined : -1}
                    onClick={onOpenWeekly}
                  >
                    查看周报
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </SwitchRow>

        <SwitchRow
          title="会话关联"
          desc="开启后，短语训练会读取当前会话并截取部分对话内容作为翻译素材（自动过滤代码与过长文本），不再关注词库关联和内容方向；当前会话暂无可用内容时自动回退。"
          checked={Boolean(settings.sessionLink)}
          onToggle={() => onSave({ sessionLink: !settings.sessionLink }, 'phrase')}
        />

        <SwitchRow
          title="词库关联"
          desc="开启后，短语出题和今日文章会从当前词库挑词（优先关联待复习单词），自然融入句子和文章（不硬塞）。"
          note={
            settings.sessionLink
              ? '已开启会话关联：短语训练优先按当前会话出题，词库关联仅用于今日文章或无可用会话时兜底。'
              : null
          }
          checked={Boolean(settings.bankLink)}
          onToggle={() => onSave({ bankLink: !settings.bankLink }, true)}
        >
          <div
            className={'eg-collapse' + (settings.bankLink ? ' open' : '')}
            aria-hidden={settings.bankLink ? 'false' : 'true'}
          >
            <div className="eg-collapse-inner">
              <div className="eg-setting-sub">
                <div className="eg-setting-info">
                  <div className="eg-sub-title">重试次数</div>
                  <div className="eg-setting-desc">生成的句子或文章没用到词库词时，再试几次（0–5）。</div>
                </div>
                <div className="eg-stepper">
                  <button
                    type="button"
                    className="eg-stepbtn"
                    aria-label="减少重试次数"
                    tabIndex={settings.bankLink ? undefined : -1}
                    disabled={!settings.bankLink || settings.bankRetries <= 0}
                    onClick={() => onSetRetries(settings.bankRetries - 1)}
                  >
                    −
                  </button>
                  <span className="eg-stepper-value">{String(settings.bankRetries)}</span>
                  <button
                    type="button"
                    className="eg-stepbtn"
                    aria-label="增加重试次数"
                    tabIndex={settings.bankLink ? undefined : -1}
                    disabled={!settings.bankLink || settings.bankRetries >= 5}
                    onClick={() => onSetRetries(settings.bankRetries + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwitchRow>
      </div>
    </div>
  )
}
