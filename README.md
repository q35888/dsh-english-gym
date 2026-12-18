# 英语健身房 Z（dsh-english-gym-z）

<img src="assets/icon-180.png" alt="英语健身房 Z" width="76" align="right">

常驻在 DeepSeek Harness 对话输入框下方的英语练习挂件，在写代码与处理日常任务间隙顺手练单词、短语、精读和口语。

本仓库基于 [KYCOMING/dsh-english-gym](https://github.com/KYCOMING/dsh-english-gym)（v0.9.14，MIT）继续维护与二次增强，在此向原作者致谢。

## 相比上游 0.9.14 的增强

- **英 / 美双口音朗读与跨平台语音预热**：内置零依赖微软在线神经语音，Windows / macOS / Linux 开箱即用，无需安装 Python 或外部 CLI；断网自动回退 Windows 系统语音（WinRT OneCore / SAPI）或 macOS `say`。支持英音 / 美音与 `0.8× / 1.0× / 1.15×` 语速、点音标试听、「手动 / 答后跟读 / 出题听写」与「只读单词 / 读整句」、下一词后台预热、本地音频缓存与切题即停播。
- **循序渐进单词学习与构词预选**：支持「循序渐进 / 先学后练 / 直接测试」三种模式，先看学习卡再补写最后默写，可选开启自动预选词根词缀拆解。
- **面板内划词与 `Option/Alt + 单击` 查义**：在任意英文文本（含今日文章与例句）上划词或按住 `Option / Alt` 单击，优先命中内置 24,120 词库并自动词形还原，支持双口音点播；未命中单词或短语结合原句由独立学习模型解析，不写入复习进度。
- **独立学习模型**：可在「设置 → 练习偏好」中为英语练习单独指定 DSH 渠道、模型与思考强度，不改变主对话模型。
- **今日文章精读升级**：支持标黄重点词点击弹出同一查词卡、逐句翻译、意群切分、主干高亮与按需单句语法解析。

## 核心功能

- **单词训练**：内置 CET4（4,535 词）、英语六级（3,990 词）、雅思（5,238 词）、托福（10,357 词）四套词库，支持导入自定义 CSV / TSV / TXT / JSON 词表；结合 FSRS-6 间隔重复算法与「模糊 / 记得 / 很熟」记忆评分调度复习。
- **短语训练**：提供「地道语块（语境四选一）」与「语序翻译（中译英 + 0–100 评分、参考译文、语序拆解与重译对比）」两种模式，支持关联当前词库与脱敏后的当前会话语境。
- **口语伴随**：默认关闭。开启后静默监听你在 DSH 中发出的新工作指令（自动跳过代码、日志与极短确认语），中文提炼地道口语表达，英文给出 0–100 口语评分、中文回译核对与地道改写。
- **今日文章与学习周报**：按设定的 CEFR 难度（A1–C2）与内容方向每日生成 180–240 词短文及 3 道翻译题，并支持生成 7 天学习周报。
- **数据看板**：顶部统计连续天数、累计单词、累计句子与活跃天数，配合 GitHub 风格学习热力图与按天分页的历史记录回溯。
- **对话工具**：除浮窗外，主对话也可直接调用 `english_drill` 与 `english_grade` 工具练习。

## 界面截图

### 单词训练

支持英 / 美双音标、通俗拼读、构词拆解与双口音点播，配合 FSRS-6 记忆评分与一键「已掌握」。

![单词训练](assets/screenshots/word.png)

### 短语训练 · 地道语块

结合真实工作语境辨析高频短语动词与固定搭配，答后展示释义与换个场景例句。

![短语训练-地道语块](assets/screenshots/phrase-chunk.png)

### 短语训练 · 语序翻译

流式生成语境中文句，提交译文后返回 0–100 评分、参考译文、语序拆解与重译对比。

![短语训练-语序翻译](assets/screenshots/phrase-translate.png)

### 今日文章

支持按 CEFR 难度与主题方向生成短文，标黄重点词点击即查，逐句展开翻译与语法拆解。

![今日文章](assets/screenshots/report.png)

### 口语伴随

静默复盘真实指令，给出地道口语表达、重读词标重、核心语块与双口音朗读。

![口语伴随](assets/screenshots/coach.png)

### 数据看板

GitHub 风格年度学习热力图，支持按年份切换并按天回溯练过的单词和句子。

![数据看板](assets/screenshots/dashboard.png)

## 安装

npm 上的 `dsh-english-gym` 为上游原版，本 Z 增强版发布为 `dsh-english-gym-z`。推荐使用 npm 一键安装：

```bash
dsh plugin add dsh-english-gym-z
```

也可直接从 GitHub 仓库或本地目录安装：

```bash
dsh plugin add github:q35888/dsh-english-gym-z
```

```bash
git clone https://github.com/q35888/dsh-english-gym-z.git
cd dsh-english-gym-z
npm install
npm run build:client
```

然后在 DeepSeek Harness 桌面端「插件」页添加该本地目录并启用。

启用或重装后如未立即加载，请完全退出并重启 DeepSeek Harness。

### 环境要求

- DeepSeek Harness `>= 0.2.0-rc.1`
- Node.js `>= 22.13.0`
- 语音朗读内置零依赖微软在线神经语音，并自动识别环境变量代理与 Windows / macOS 系统代理，断网时自动回退 Windows 系统语音（WinRT OneCore / `.NET System.Speech` / SAPI）或 macOS `say` 与 `afconvert`，无需额外安装 Python 或 `edge-tts`（如需强制指定外部 CLI，可设置 `EDGE_TTS_BIN` 为绝对路径）

## 常用设置

在浮窗顶部「设置」页可集中调整：

- **独立学习模型与深度思考**：选择「跟随系统」或指定独立供应商、模型与思考强度；短语、口语伴随、文章、构词讲解、周报共用此项。
- **语音朗读与发音标注**：切换英音 / 美音、语速、单词跟读模式、答对朗读例句，以及音标 / 双显 / 通俗拼读显示方式。
- **单词学习方式与构词拆解**：切换「循序渐进 / 先学后练 / 直接测试」与自动展开构词拆解。
- **词库与记忆调度**：切换内置词库、导入自定义词表，调整 FSRS 目标记住率（`85% / 90% / 93% / 95%`）。
- **会话关联与口语伴随**：两者均默认关闭，按需开启；可分别设置今日文章 CEFR 难度、内容方向与按时间范围清理本地数据。

## 数据与隐私

- 学习进度、FSRS 记忆数据、文章缓存、口语记录、自定义词库及设置全部保存在本地 `$DSH_HOME/english-gym`（默认 `~/.dsh/english-gym`）的 SQLite 数据库中，可在「设置 → 数据管理」按时间范围清理。
- 「会话关联」与「口语伴随」默认关闭，仅在手动开启后读取新指令并在本地脱敏代码块、URL、路径与密钥；模型请求直接发送至你在 DSH 中配置的模型服务（`ctx.llm`）。
- 音频未缓存时，朗读文本会发送给微软在线语音服务进行合成并在本机缓存；关闭「语音朗读」即可停用全部自动朗读与点播。

## 开发与验证

```bash
npm run verify
```

`npm run build:client` 重新打包 `client.js`；修改前端代码后在插件页停用再启用即可重载。

## License

MIT，详见 [LICENSE](LICENSE)。内置词库基于 [KyleBing/english-vocabulary](https://github.com/KyleBing/english-vocabulary)（BSD-3-Clause），英美音标主要基于 [open-dict-data/ipa-dict](https://github.com/open-dict-data/ipa-dict)（MIT），详见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。

---

同系列 Z 插件：[dsh-lx-music-z](https://github.com/q35888/dsh-lx-music-z) · [dsh-zhijing-z](https://github.com/q35888/dsh-zhijing-z) · [novel-reader-z](https://github.com/q35888/novel-reader-z)
