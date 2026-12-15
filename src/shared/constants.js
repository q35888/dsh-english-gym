/** Shared constants & configuration metadata (single source of truth for host & client). */

export const BUILTIN_TOPICS = [
  { id: 'ai', label: 'AI 与技术', topic: 'AI and technology' },
  { id: 'software', label: '软件开发', topic: 'software development and engineering' },
  { id: 'data', label: '数据与算法', topic: 'data science and algorithms' },
  { id: 'product', label: '产品与设计', topic: 'product design and user experience' },
  { id: 'workplace', label: '职场沟通', topic: 'workplace communication and career' },
  { id: 'business', label: '商业与创业', topic: 'business, startups and entrepreneurship' },
  { id: 'science', label: '科学探索', topic: 'science and discovery' },
  { id: 'health', label: '健康与生活', topic: 'health and everyday life' },
  { id: 'environment', label: '环境与能源', topic: 'environment and energy' },
  { id: 'education', label: '教育与学习', topic: 'education and learning' },
  { id: 'finance', label: '金融与经济', topic: 'finance and economy' },
  { id: 'culture', label: '文化与旅行', topic: 'culture and travel' },
]

export const REPORT_LEVELS = [
  { id: 'A1', label: 'A1', desc: '入门', detail: '约小学至初中水平 · 简短句式与日常基础词汇，适合零基础起步' },
  { id: 'A2', label: 'A2', desc: '基础', detail: '约初中至高中入门 · 常见生活话题与直白表达，轻松建立阅读语感' },
  { id: 'B1', label: 'B1', desc: '进阶', detail: '约高考 / 大学四级（CET-4）· 清晰自然的实用表达，日常与职场阅读主力' },
  { id: 'B2', label: 'B2', desc: '熟练', detail: '约大学六级（CET-6）/ 雅思 6.0–6.5 · 句式更丰富，流畅阅读技术博客与行业资讯' },
  { id: 'C1', label: 'C1', desc: '高级', detail: '约雅思 7.0–7.5 / 托福 95+ · 地道外刊文风，含精准词汇与复杂长难句' },
  { id: 'C2', label: 'C2', desc: '精通', detail: '约雅思 8.0+ / 母语外刊水准 · 细腻修辞、高阶词汇与深度评论风格' },
]

export const FSRS_RETENTIONS = [
  { id: 0.85, label: '85%', desc: '轻松', detail: '复习间隔更长、每日复习负担最轻，适合长期泛背积累' },
  { id: 0.9, label: '90%', desc: '均衡', detail: 'FSRS 官方推荐默认值，在记忆牢固度与复习量之间取得最佳平衡' },
  { id: 0.93, label: '93%', desc: '强化', detail: '复习频率适度提高、遗忘率更低，适合四六级 / 雅思 / 托福备考' },
  { id: 0.95, label: '95%', desc: '极致', detail: '高频巩固以维持极高记住率，适合考前冲刺（每日复习量明显增加）' },
]

export const REASONING_EFFORTS = [
  { id: 'off', label: '关闭', desc: '极速', detail: '关闭思考过程，生成文章、出题与讲解响应最快（推荐）' },
  { id: 'low', label: '低', desc: '轻量', detail: '少量思考，在保持较快响应的同时略微提升表达准确度' },
  { id: 'medium', label: '中', desc: '均衡', detail: '适度思考，兼顾响应速度与句式、译文及讲解质量' },
  { id: 'high', label: '高', desc: '深度', detail: '深度思考，表达更细腻严谨，但等待时间会明显变长' },
  { id: 'auto', label: '跟随', desc: '默认', detail: '不覆盖思考强度，跟随 DSH 当前默认模型的思考设置' },
]

export const PHONETIC_MODES = [
  { id: 'ipa', label: '国际音标', desc: '经典', detail: '仅展示英 / 美国际音标（IPA），保持简洁紧凑' },
  { id: 'both', label: '双显', desc: '音标 + 拼读', detail: '同时展示国际音标与通俗拼读（英美读法相同时自动合并），无声认读并逐步熟悉音标' },
  { id: 'respelling', label: '通俗拼读', desc: '零门槛', detail: '按汉语拼音习惯分音节与大写重音标示读法（如 e-KA-me-deit），不懂音标也能直接读准' },
]

export const LIVE_COACH_MODES = [
  { id: 'both', label: '双语自动', desc: '推荐', detail: '发中文自动示范地道口语英文，发英文实时评分、改写并附中文回译核对' },
  { id: 'zh2en', label: '仅中译英', desc: '中文示范', detail: '仅在发送中文工作指令时，后台给出地道英文口语表达' },
  { id: 'en2zh', label: '仅英译中', desc: '英文评分', detail: '仅在发送英文指令（含语音输入）时，后台评分、改写并回译中文核对' },
]

export const TTS_ACCENTS = [
  { id: 'us', label: '美音', desc: '推荐', detail: '美式英语神经网络发音（Jenny），职场沟通与日常听力最常见' },
  { id: 'uk', label: '英音', desc: '英伦', detail: '英式英语神经网络发音（Sonia），适合雅思备考或偏爱英伦腔' },
]

export const TTS_RATES = [
  { id: 'slow', label: '0.8×', desc: '跟读', detail: '放慢语速、清晰咬字，适合模仿重读与连读节奏' },
  { id: 'normal', label: '1.0×', desc: '标准', detail: '自然母语语速，兼顾听辨效率与真实语感（推荐）' },
  { id: 'fast', label: '1.15×', desc: '进阶', detail: '偏快语速，强化会议对话与外刊听力反应' },
]

export const TTS_AUTO_MODES = [
  { id: 'off', label: '手动', detail: '点喇叭或按 Alt+S 跟读。' },
  { id: 'after', label: '答后跟读', detail: '拼对或首次展开答案时跟读。' },
  { id: 'before', label: '出题听写', detail: '新题出现时播放，听完再拼写。' },
]

export const TTS_WORD_CONTENT = [
  { id: 'word', label: '只读单词' },
  { id: 'sentence', label: '读整句' },
]

export const WORD_LEARNING_MODES = [
  { id: 'progressive', label: '循序渐进', detail: '先看新词，补全字母，隔两题再默写。' },
  { id: 'preview', label: '先学后练', detail: '看完新词，立即默写。' },
  { id: 'test', label: '直接测试', detail: '不看学习卡，直接拼写。' },
]

export const MAX_BANK_RETRIES = 5

export const DEFAULT_SETTINGS = {
  confetti: true,
  topicId: 'ai',
  customTopics: [],
  bankLink: true,
  bankRetries: 1,
  sessionLink: false,
  reportLevel: 'B1',
  fsrsRetention: 0.9,
  reasoningEffort: 'off',
  phoneticMode: 'ipa',
  liveCoach: false,
  liveCoachMode: 'both',
  weeklyReport: false,
  wordFirstLetterHint: false,
  wordAutoExpandMorpheme: false,
  wordLearningMode: 'progressive',
  ttsEnabled: true,
  ttsAccent: 'us',
  ttsRate: 'normal',
  ttsAutoWord: 'after',
  ttsWordContent: 'word',
  ttsOnCorrect: true,
}

export const CLEANUP_RANGES = [
  { id: '7d', label: '7 天前', days: 7 },
  { id: '30d', label: '30 天前', days: 30 },
  { id: '90d', label: '90 天前', days: 90 },
  { id: '365d', label: '一年前', days: 365 },
  { id: 'all', label: '全部记录', days: null },
]
