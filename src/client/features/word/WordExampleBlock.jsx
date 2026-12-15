import React from 'react'
import { splitByWord } from '#client/core/text.js'
import { SpeakButton } from '#client/components/SpeakButton.jsx'

// Blanked before answering; full sentence with the target highlighted after.
export function WordExampleBlock({ example, exampleZh, word, highlight, itemId }) {
  const en = String(example || '')
  const zh = String(exampleZh || '')
  if (!en && !zh) return null
  const parts = en && highlight && word ? splitByWord(en, word) : [en]

  return (
    <div className={'eg-eg' + (highlight ? ' done' : '')}>
      {en ? (
        <div className="eg-eg-en">
          <span className="eg-eg-en-row">
            <span>
              {parts.map((part, i) =>
                i % 2 ? (
                  <mark className="eg-eg-hit" key={i}>
                    {part}
                  </mark>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
            </span>
            {highlight ? (
              <SpeakButton
                className="eg-eg-spk"
                speakKey={'word-eg-' + itemId}
                wordId={itemId}
                content="sentence"
                text={en}
                variant="mini"
                title="朗读例句"
                ariaLabel="朗读例句"
              />
            ) : null}
          </span>
        </div>
      ) : null}
      {zh ? <div className="eg-eg-zh">{zh}</div> : null}
    </div>
  )
}
