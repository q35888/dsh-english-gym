/**
 * 查词文本规整与英语词形还原（纯规则 + 常见不规则词表）。
 * 仅生成候选原形，最终由调用方对照本地词库验证命中。
 */

const MAX_PHRASE_WORDS = 10
const MAX_PHRASE_CHARS = 160
const MAX_WORD_CHARS = 48

const HAS_LATIN = /[A-Za-z]/
const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'y'])

// 高频不规则动词变形与常见人称/时态变体
const IRREGULAR_MAP = {
  am: ['be'],
  is: ['be'],
  are: ['be'],
  was: ['be'],
  were: ['be'],
  been: ['be'],
  being: ['be'],
  has: ['have'],
  had: ['have'],
  having: ['have'],
  does: ['do'],
  did: ['do'],
  done: ['do'],
  doing: ['do'],
  goes: ['go'],
  went: ['go'],
  gone: ['go'],
  going: ['go'],
  came: ['come'],
  made: ['make'],
  got: ['get'],
  gotten: ['get'],
  gave: ['give'],
  given: ['give'],
  took: ['take'],
  taken: ['take'],
  saw: ['see'],
  seen: ['see'],
  knew: ['know'],
  known: ['know'],
  found: ['find'],
  thought: ['think'],
  brought: ['bring'],
  bought: ['buy'],
  caught: ['catch'],
  taught: ['teach'],
  fought: ['fight'],
  sought: ['seek'],
  felt: ['feel'],
  kept: ['keep'],
  left: ['leave'],
  held: ['hold'],
  built: ['build'],
  sent: ['send'],
  spent: ['spend'],
  met: ['meet'],
  paid: ['pay'],
  said: ['say'],
  told: ['tell'],
  sold: ['sell'],
  heard: ['hear'],
  wrote: ['write'],
  written: ['write'],
  spoke: ['speak'],
  spoken: ['speak'],
  broke: ['break'],
  broken: ['break'],
  chose: ['choose'],
  chosen: ['choose'],
  drove: ['drive'],
  driven: ['drive'],
  ate: ['eat'],
  eaten: ['eat'],
  fell: ['fall'],
  fallen: ['fall'],
  grew: ['grow'],
  grown: ['grow'],
  ran: ['run'],
  began: ['begin'],
  begun: ['begin'],
  drank: ['drink'],
  drunk: ['drink'],
  sang: ['sing'],
  sung: ['sing'],
  sank: ['sink'],
  sunk: ['sink'],
  swam: ['swim'],
  swum: ['swim'],
  won: ['win'],
  lost: ['lose'],
  meant: ['mean'],
  slept: ['sleep'],
  led: ['lead'],
  fed: ['feed'],
  fled: ['flee'],
  hid: ['hide'],
  hidden: ['hide'],
  rode: ['ride'],
  ridden: ['ride'],
  rose: ['rise'],
  risen: ['rise'],
  shook: ['shake'],
  shaken: ['shake'],
  shot: ['shoot'],
  threw: ['throw'],
  thrown: ['throw'],
  wore: ['wear'],
  worn: ['wear'],
  tore: ['tear'],
  torn: ['tear'],
  drew: ['draw'],
  drawn: ['draw'],
  flew: ['fly'],
  flown: ['fly'],
  dealt: ['deal'],
  crept: ['creep'],
  wept: ['weep'],
  swept: ['sweep'],
  leapt: ['leap'],
  bent: ['bend'],
  lent: ['lend'],
  burnt: ['burn'],
  learnt: ['learn'],
  spelt: ['spell'],
  smelt: ['smell'],
  knelt: ['kneel'],
  lay: ['lie'],
  lain: ['lie'],
  laid: ['lay'],
  shown: ['show'],
  proven: ['prove'],
  sewn: ['sew'],
  sown: ['sow'],
  swollen: ['swell'],
  woke: ['wake'],
  woken: ['wake'],
  forgot: ['forget'],
  forgotten: ['forget'],
  forbade: ['forbid'],
  forbidden: ['forbid'],
  forgave: ['forgive'],
  forgiven: ['forgive'],
  undertook: ['undertake'],
  undertaken: ['undertake'],
  overcame: ['overcome'],
  underwent: ['undergo'],
  undergone: ['undergo'],
  withstood: ['withstand'],
  understood: ['understand'],
  misled: ['mislead'],
  rewrote: ['rewrite'],
  rewritten: ['rewrite'],
  became: ['become'],
  stood: ['stand'],
  bore: ['bear'],
  born: ['bear'],
  borne: ['bear'],
  beat: ['beat'],
  beaten: ['beat'],
  bit: ['bite'],
  bitten: ['bite'],
  blew: ['blow'],
  blown: ['blow'],
  bound: ['bind'],
  clung: ['cling'],
  dug: ['dig'],
  flung: ['fling'],
  froze: ['freeze'],
  frozen: ['freeze'],
  hung: ['hang'],
  rang: ['ring'],
  rung: ['ring'],
  shone: ['shine'],
  shrank: ['shrink'],
  shrunk: ['shrink'],
  slid: ['slide'],
  slung: ['sling'],
  stole: ['steal'],
  stolen: ['steal'],
  stung: ['sting'],
  struck: ['strike'],
  stricken: ['strike'],
  strove: ['strive'],
  striven: ['strive'],
  swore: ['swear'],
  sworn: ['swear'],
  swung: ['swing'],
  trod: ['tread'],
  trodden: ['tread'],
  wound: ['wind'],
  wrung: ['wring'],
  // 高频不规则复数
  children: ['child'],
  men: ['man'],
  women: ['woman'],
  feet: ['foot'],
  teeth: ['tooth'],
  geese: ['goose'],
  mice: ['mouse'],
  lice: ['louse'],
  oxen: ['ox'],
  people: ['person'],
  indices: ['index'],
  matrices: ['matrix'],
  vertices: ['vertex'],
  appendices: ['appendix'],
  criteria: ['criterion'],
  phenomena: ['phenomenon'],
  data: ['datum'],
  media: ['medium'],
  analyses: ['analysis'],
  bases: ['basis'],
  crises: ['crisis'],
  theses: ['thesis'],
  hypotheses: ['hypothesis'],
  parentheses: ['parenthesis'],
  syntheses: ['synthesis'],
  diagnoses: ['diagnosis'],
  axes: ['axis'],
  cacti: ['cactus'],
  foci: ['focus'],
  nuclei: ['nucleus'],
  radii: ['radius'],
  syllabi: ['syllabus'],
  fungi: ['fungus'],
  alumni: ['alumnus'],
  stimuli: ['stimulus'],
  quizzes: ['quiz'],
  // 高频不规则比较级与最高级
  better: ['good', 'well'],
  best: ['good', 'well'],
  worse: ['bad', 'ill'],
  worst: ['bad', 'ill'],
  more: ['much', 'many'],
  most: ['much', 'many'],
  less: ['little'],
  least: ['little'],
  further: ['far'],
  furthest: ['far'],
  farther: ['far'],
  farthest: ['far'],
  elder: ['old'],
  eldest: ['old'],
}

const IRREGULAR_ONLY_KEYS = new Set(['was', 'were', 'went', 'children', 'men', 'women', 'mice', 'lice', 'better', 'best', 'worse', 'worst'])

function isConsonant(ch) {
  return Boolean(ch) && /^[a-z]$/.test(ch) && !VOWELS.has(ch)
}

function isDoubledConsonant(stem) {
  if (!stem || stem.length < 3) return false
  const last = stem[stem.length - 1]
  const prev = stem[stem.length - 2]
  return last === prev && isConsonant(last) && !['w', 'x', 'y'].includes(last) && VOWELS.has(stem[stem.length - 3])
}

function cleanEdgePunctuation(raw) {
  let text = String(raw || '')
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2010-\u2015]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
  // 剥离首尾引号、括号与常见句读标点，保留单词内部的连字符与撇号
  text = text.replace(/^["'`()[\]{}<>,.;:!?/\\|~+=_*#@$%^&\u3000-\u303f\uff00-\uffef-]+/, '')
  text = text.replace(/["'`()[\]{}<>,.;:!?/\\|~+=_*#@$%^&\u3000-\u303f\uff00-\uffef-]+$/, '')
  return text.trim()
}

/**
 * 规范化用户划选/点击的查询文本并分类。
 *
 * @returns {{ query: string, key: string, kind: 'empty' | 'word' | 'phrase' | 'invalid', wordCount: number }}
 */
export function normalizeLookupQuery(raw) {
  const trimmed = String(raw || '').trim()
  if (!trimmed) {
    return { query: '', key: '', kind: 'empty', wordCount: 0 }
  }
  const cleaned = cleanEdgePunctuation(trimmed)
  if (!cleaned || !HAS_LATIN.test(cleaned)) {
    return { query: '', key: '', kind: 'invalid', wordCount: 0 }
  }

  const words = cleaned.split(/\s+/).filter(Boolean)
  if (words.length === 1) {
    const word = words[0]
    // 单个词只保留字母及词内撇号/连字符
    if (!/^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(word) || word.length > MAX_WORD_CHARS) {
      return { query: '', key: '', kind: 'invalid', wordCount: 0 }
    }
    return { query: word, key: word.toLowerCase(), kind: 'word', wordCount: 1 }
  }

  if (words.length > MAX_PHRASE_WORDS || cleaned.length > MAX_PHRASE_CHARS) {
    return { query: '', key: '', kind: 'invalid', wordCount: words.length }
  }

  const phrase = words.join(' ')
  const key = phrase.toLowerCase()
  return { query: phrase, key, kind: 'phrase', wordCount: words.length }
}

function pushUnique(out, seen, rawKey, value) {
  const cand = String(value || '').trim().toLowerCase()
  if (!cand || cand === rawKey || seen.has(cand)) return
  seen.add(cand)
  out.push(cand)
}

/**
 * 为单个英文词生成按优先级排序的词形还原候选（不含原词自身）。
 * 仅在本地词库实际命中某候选时才采纳，避免误判。
 */
export function generateLemmaCandidates(rawWord) {
  const word = String(rawWord || '').trim().toLowerCase()
  if (!word || word.length < 3 || !/^[a-z'-]+$/.test(word)) return []

  const out = []
  const seen = new Set([word])

  // 带撇号缩写（如 don't / it's / they're）不做普通后缀剥离
  if (word.includes("'")) {
    return []
  }

  // 连字符复合词：只对尾段做简单复数/时态还原并拼回前缀
  const hyphenIdx = word.lastIndexOf('-')
  if (hyphenIdx > 0 && hyphenIdx < word.length - 2) {
    const prefix = word.slice(0, hyphenIdx + 1)
    const tail = word.slice(hyphenIdx + 1)
    for (const candTail of generateLemmaCandidates(tail)) {
      pushUnique(out, seen, word, prefix + candTail)
    }
    return out
  }

  // 1. 高频不规则词表优先
  const irregulars = IRREGULAR_MAP[word]
  if (Array.isArray(irregulars)) {
    for (const item of irregulars) pushUnique(out, seen, word, item)
  }
  if (IRREGULAR_ONLY_KEYS.has(word)) {
    return out
  }

  // 2. 复数与三单
  if (word.endsWith('ies') && word.length >= 5) {
    pushUnique(out, seen, word, word.slice(0, -3) + 'y')
  }
  if (word.endsWith('ves') && word.length >= 5) {
    pushUnique(out, seen, word, word.slice(0, -3) + 'f')
    pushUnique(out, seen, word, word.slice(0, -3) + 'fe')
  }
  if (/(?:sh|ch|x|z|ss|o)es$/.test(word) && word.length >= 5) {
    pushUnique(out, seen, word, word.slice(0, -2))
  }
  if (word.endsWith('s') && word.length >= 4 && !/(?:ss|us|is|as|os|ics|ness)$/.test(word)) {
    pushUnique(out, seen, word, word.slice(0, -1))
  }

  // 3. 进行时 -ing
  if (word.endsWith('ing') && word.length >= 5) {
    const stem = word.slice(0, -3)
    if (stem.length >= 2) {
      pushUnique(out, seen, word, stem)
      pushUnique(out, seen, word, stem + 'e')
      if (isDoubledConsonant(stem)) {
        pushUnique(out, seen, word, stem.slice(0, -1))
      }
      if (stem.endsWith('y') && stem.length >= 2) {
        pushUnique(out, seen, word, stem.slice(0, -1) + 'ie')
      }
      if (stem.endsWith('ck') && stem.length >= 3) {
        pushUnique(out, seen, word, stem.slice(0, -1))
      }
    }
  }

  // 4. 过去式 / 过去分词 -ed
  if (word.endsWith('ied') && word.length >= 5) {
    pushUnique(out, seen, word, word.slice(0, -3) + 'y')
  }
  if (word.endsWith('ed') && !word.endsWith('ied') && word.length >= 5) {
    const stem = word.slice(0, -2)
    if (stem.length >= 2) {
      pushUnique(out, seen, word, stem)
      pushUnique(out, seen, word, stem + 'e')
      if (isDoubledConsonant(stem)) {
        pushUnique(out, seen, word, stem.slice(0, -1))
      }
      if (stem.endsWith('ck') && stem.length >= 3) {
        pushUnique(out, seen, word, stem.slice(0, -1))
      }
    }
  }

  // 5. 比较级 / 最高级 -er / -est
  if (word.endsWith('ier') && word.length >= 5) {
    pushUnique(out, seen, word, word.slice(0, -3) + 'y')
  }
  if (word.endsWith('iest') && word.length >= 6) {
    pushUnique(out, seen, word, word.slice(0, -4) + 'y')
  }
  if (word.endsWith('er') && !word.endsWith('ier') && word.length >= 5) {
    const stem = word.slice(0, -2)
    if (stem.length >= 3) {
      pushUnique(out, seen, word, stem)
      pushUnique(out, seen, word, stem + 'e')
      if (isDoubledConsonant(stem)) {
        pushUnique(out, seen, word, stem.slice(0, -1))
      }
    }
  }
  if (word.endsWith('est') && !word.endsWith('iest') && word.length >= 6) {
    const stem = word.slice(0, -3)
    if (stem.length >= 3) {
      pushUnique(out, seen, word, stem)
      pushUnique(out, seen, word, stem + 'e')
      if (isDoubledConsonant(stem)) {
        pushUnique(out, seen, word, stem.slice(0, -1))
      }
    }
  }

  // 6. 常见副词 -ly
  if (word.endsWith('ily') && word.length >= 5) {
    pushUnique(out, seen, word, word.slice(0, -3) + 'y')
  }
  if (word.endsWith('ically') && word.length >= 8) {
    pushUnique(out, seen, word, word.slice(0, -6) + 'ic')
    pushUnique(out, seen, word, word.slice(0, -4))
  }
  if (word.endsWith('ally') && !word.endsWith('ically') && word.length >= 6) {
    pushUnique(out, seen, word, word.slice(0, -2))
  }
  if (word.endsWith('ly') && !word.endsWith('ily') && !word.endsWith('ally') && word.length >= 5) {
    const stem = word.slice(0, -2)
    if (stem.length >= 3) {
      pushUnique(out, seen, word, stem)
      pushUnique(out, seen, word, stem + 'e')
      if (/[btpld]$/.test(stem) && stem.length >= 3) {
        pushUnique(out, seen, word, stem + 'le')
      }
    }
  }

  return out
}
