import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import net from 'node:net'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import {
  buildSsml,
  encodeWsFrame,
  generateSecMsGec,
  getEdgeClockSkew,
  resetEdgeClockSkew,
  resolveProxyConfig,
  sanitizeEdgeText,
  splitUtf8Chunks,
  synthesizeWithNativeEdge,
} from '../src/features/tts/ttsEdgeClient.js'
import {
  buildWindowsSpeechScript,
  findEdgeTtsBin,
  findPowerShellBin,
  invalidateSystemProxyCache,
  isWavBuffer,
  parseMacScutilProxy,
  parseWindowsProxyRegistry,
  resolveExecutable,
  synthesizeWithWindowsSpeech,
} from '../src/features/tts/ttsLocalSpeech.js'
import { createTtsService } from '../src/features/tts/ttsService.js'

const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11'

function makeFakeWav(size = 256) {
  const buf = Buffer.alloc(size, 0x11)
  buf.write('RIFF', 0, 'ascii')
  buf.writeUInt32LE(size - 8, 4)
  buf.write('WAVE', 8, 'ascii')
  return buf
}

function makeFakeMp3(size = 256) {
  const buf = Buffer.alloc(size, 0x55)
  buf[0] = 0xff
  buf[1] = 0xf3
  buf[2] = 0x64
  buf[3] = 0xc4
  return buf
}

function makeServerFrame(opcode, payload, fin = true) {
  const data = Buffer.isBuffer(payload) ? payload : Buffer.from(payload)
  const len = data.length
  let header
  if (len < 126) {
    header = Buffer.from([(fin ? 0x80 : 0x00) | opcode, len])
  } else if (len < 65536) {
    header = Buffer.alloc(4)
    header[0] = (fin ? 0x80 : 0x00) | opcode
    header[1] = 126
    header.writeUInt16BE(len, 2)
  } else {
    header = Buffer.alloc(10)
    header[0] = (fin ? 0x80 : 0x00) | opcode
    header[1] = 127
    header.writeBigUInt64BE(BigInt(len), 2)
  }
  return Buffer.concat([header, data])
}

function makeAudioFrame(audioBytes) {
  const hdr = Buffer.from(
    'X-RequestId:1234567890abcdef1234567890abcdef\r\nContent-Type:audio/mpeg\r\nPath:audio\r\n',
    'utf8',
  )
  const lenBuf = Buffer.alloc(2)
  lenBuf.writeUInt16BE(hdr.length, 0)
  return makeServerFrame(0x2, Buffer.concat([lenBuf, hdr, audioBytes]), true)
}

function decodeMaskedFrames(buf) {
  const frames = []
  let off = 0
  while (off + 2 <= buf.length) {
    const b0 = buf[off]
    const b1 = buf[off + 1]
    const opcode = b0 & 0x0f
    const masked = (b1 & 0x80) !== 0
    let len = b1 & 0x7f
    let pos = off + 2
    if (len === 126) {
      if (pos + 2 > buf.length) break
      len = buf.readUInt16BE(pos)
      pos += 2
    } else if (len === 127) {
      if (pos + 8 > buf.length) break
      len = Number(buf.readBigUInt64BE(pos))
      pos += 8
    }
    const maskLen = masked ? 4 : 0
    if (pos + maskLen + len > buf.length) break
    const payload = Buffer.from(buf.subarray(pos + maskLen, pos + maskLen + len))
    if (masked) {
      const mask = buf.subarray(pos, pos + 4)
      for (let i = 0; i < payload.length; i += 1) payload[i] ^= mask[i & 3]
    }
    frames.push({ opcode, payload })
    off = pos + maskLen + len
  }
  return { frames, rest: buf.subarray(off) }
}

async function startMockEdgeServer(handler) {
  const receivedHeaders = []
  const receivedMessages = []
  const server = net.createServer((socket) => {
    let raw = Buffer.alloc(0)
    let upgraded = false
    socket.on('data', (chunk) => {
      raw = Buffer.concat([raw, chunk])
      if (!upgraded) {
        const end = raw.indexOf('\r\n\r\n')
        if (end === -1) return
        const head = raw.subarray(0, end).toString('utf8')
        const lines = head.split('\r\n')
        const reqLine = lines[0] || ''
        const headers = {}
        for (const l of lines.slice(1)) {
          const idx = l.indexOf(':')
          if (idx > 0) headers[l.slice(0, idx).trim().toLowerCase()] = l.slice(idx + 1).trim()
        }
        receivedHeaders.push({ reqLine, headers })
        raw = raw.subarray(end + 4)
        const accept = crypto
          .createHash('sha1')
          .update((headers['sec-websocket-key'] || '') + WS_GUID)
          .digest('base64')
        const decision = handler({ reqLine, headers, socket, accept, attempt: receivedHeaders.length })
        if (decision?.rawResponse) {
          socket.end(decision.rawResponse)
          return
        }
        upgraded = true
        socket.write(
          'HTTP/1.1 101 Switching Protocols\r\n' +
            'Upgrade: websocket\r\n' +
            'Connection: Upgrade\r\n' +
            `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
        )
      }
      const { frames, rest } = decodeMaskedFrames(raw)
      raw = rest
      for (const frame of frames) {
        if (frame.opcode === 0x1) receivedMessages.push(frame.payload.toString('utf8'))
      }
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address()
  return {
    port,
    receivedHeaders,
    receivedMessages,
    close: () => new Promise((resolve) => server.close(resolve)),
  }
}

test('generateSecMsGec matches v2 CS64-SHA256 format and 5-minute window rounding', () => {
  resetEdgeClockSkew()
  const t1 = generateSecMsGec(1797300000)
  const t2 = generateSecMsGec(1797300120)
  const t3 = generateSecMsGec(1797300300)
  assert.match(t1, /^[0-9A-F]{16}-[0-9A-F]{64}$/)
  assert.equal(t1, t2)
  assert.notEqual(t1, t3)
  assert.equal(
    generateSecMsGec(1700000000),
    '2CD23A2CA0B2595A-F3C846C370E05F9CC83ACC5F995C5F5D87A4D0F14CE8936A0F902E64099E38A2',
  )
  assert.equal(
    generateSecMsGec(1797300000),
    '16055C41AED219D6-0D5CA1FFBEA1BD65BA9BB2C96784EA54033B6409A13E4051B3EB2081AF921B3C',
  )
})

test('edge text sanitization, UTF-8 chunking, SSML escaping, and proxy config parsing', () => {
  assert.equal(sanitizeEdgeText('hello\x00\x07world'), 'hello  world')

  const longText = `${'Hello world '.repeat(400)}${'🚀'.repeat(120)}`
  const chunks = splitUtf8Chunks(longText, 1024)
  assert.ok(chunks.length >= 2)
  for (const c of chunks) {
    assert.ok(Buffer.byteLength(c, 'utf8') <= 1024)
    // 不允许出现孤立 UTF-16 代理项
    assert.doesNotMatch(c, /[\uD800-\uDFFF]/.test(c) ? /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF])/ : /$^/)
  }

  const ssml = buildSsml({ text: `Tom & Jerry's <fast> "quote"`, voice: 'en-US-JennyNeural', rate: '+15%' })
  assert.match(ssml, /Tom &amp; Jerry&apos;s &lt;fast&gt; &quot;quote&quot;/)
  assert.match(ssml, /rate='\+15%'/)

  const proxy = resolveProxyConfig(
    { HTTPS_PROXY: 'http://alice:p%40ss@127.0.0.1:7890' },
    'speech.platform.bing.com',
  )
  assert.equal(proxy.hostname, '127.0.0.1')
  assert.equal(proxy.port, 7890)
  assert.equal(
    proxy.headers['Proxy-Authorization'],
    `Basic ${Buffer.from('alice:p@ss').toString('base64')}`,
  )
  assert.equal(
    resolveProxyConfig(
      { HTTPS_PROXY: 'http://127.0.0.1:7890', NO_PROXY: '.bing.com' },
      'speech.platform.bing.com',
    ),
    null,
  )
  assert.equal(resolveProxyConfig({ ALL_PROXY: 'socks5://127.0.0.1:1080' }), null)
})

test('native edge client handles fragmented turn.end with interleaved ping over local WS', async () => {
  const audio = makeFakeMp3(512)
  const srv = await startMockEdgeServer(({ socket }) => {
    setTimeout(() => {
      if (socket.destroyed) return
      socket.write(makeAudioFrame(audio))
      // 分片 turn.end + 穿插 ping 控制帧
      socket.write(makeServerFrame(0x1, Buffer.from('X-RequestId:abc\r\nPath:turn.'), false))
      socket.write(makeServerFrame(0x9, Buffer.from('ping-data'), true))
      socket.write(makeServerFrame(0x0, Buffer.from('end\r\n'), true))
    }, 15)
  })
  try {
    const out = await synthesizeWithNativeEdge({
      text: 'Hello Windows',
      voice: 'en-US-JennyNeural',
      rate: '+0%',
      host: '127.0.0.1',
      port: srv.port,
      basePath: '/edge/v1?TrustedClientToken=test',
      useTls: false,
      proxy: null,
      timeoutMs: 3000,
    })
    assert.deepEqual(out, audio)
    assert.equal(srv.receivedHeaders.length, 1)
    assert.match(srv.receivedHeaders[0].reqLine, /Sec-MS-GEC-Version=2-143\.0\.3650\.75/)
    assert.equal(srv.receivedMessages.length, 2)
    assert.match(srv.receivedMessages[0], /Path:speech\.config/)
    assert.match(srv.receivedMessages[1], /Hello Windows/)
  } finally {
    await srv.close()
  }
})

test('native edge client recalibrates clock skew from 403 Date header and retries once', async () => {
  resetEdgeClockSkew()
  const audio = makeFakeMp3(320)
  const futureDate = new Date(Date.now() + 3600_000).toUTCString()
  let audioSent = false
  let attempts = 0
  const retrySrv = net.createServer((socket) => {
    let raw = Buffer.alloc(0)
    socket.on('data', (chunk) => {
      raw = Buffer.concat([raw, chunk])
      const end = raw.indexOf('\r\n\r\n')
      if (end === -1) return
      attempts += 1
      const reqHead = raw.subarray(0, end).toString('utf8')
      raw = raw.subarray(end + 4)
      if (attempts === 1) {
        socket.end(`HTTP/1.1 403 Forbidden\r\nDate: ${futureDate}\r\nContent-Length: 0\r\n\r\n`)
        return
      }
      const keyMatch = reqHead.match(/Sec-WebSocket-Key:\s*(.+)/i)
      const accept = crypto
        .createHash('sha1')
        .update((keyMatch ? keyMatch[1].trim() : '') + WS_GUID)
        .digest('base64')
      socket.write(
        'HTTP/1.1 101 Switching Protocols\r\n' +
          'Upgrade: websocket\r\n' +
          'Connection: Upgrade\r\n' +
          `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
      )
      if (!audioSent) {
        audioSent = true
        setTimeout(() => {
          if (socket.destroyed) return
          socket.write(makeAudioFrame(audio))
          socket.write(makeServerFrame(0x1, Buffer.from('Path:turn.end\r\n'), true))
        }, 15)
      }
    })
  })
  await new Promise((resolve) => retrySrv.listen(0, '127.0.0.1', resolve))
  try {
    const out = await synthesizeWithNativeEdge({
      text: 'Clock skew test',
      voice: 'en-US-JennyNeural',
      host: '127.0.0.1',
      port: retrySrv.address().port,
      basePath: '/edge/v1',
      useTls: false,
      proxy: null,
      timeoutMs: 3000,
    })
    assert.deepEqual(out, audio)
    assert.ok(getEdgeClockSkew() > 3500 && getEdgeClockSkew() < 3700)
  } finally {
    await new Promise((resolve) => retrySrv.close(resolve))
    resetEdgeClockSkew()
  }
})

test('native edge client falls back to direct connection when configured proxy is unreachable', async () => {
  // 找一个确定关闭的本地端口充当失效代理
  const closedSrv = net.createServer()
  await new Promise((resolve) => closedSrv.listen(0, '127.0.0.1', resolve))
  const deadProxyPort = closedSrv.address().port
  await new Promise((resolve) => closedSrv.close(resolve))

  const audio = makeFakeMp3(256)
  const srv = await startMockEdgeServer(({ socket }) => {
    setTimeout(() => {
      if (socket.destroyed) return
      socket.write(makeAudioFrame(audio))
      socket.write(makeServerFrame(0x1, Buffer.from('Path:turn.end\r\n'), true))
    }, 15)
  })
  try {
    const out = await synthesizeWithNativeEdge({
      text: 'Proxy fallback test',
      voice: 'en-US-JennyNeural',
      host: '127.0.0.1',
      port: srv.port,
      basePath: '/edge/v1',
      useTls: false,
      proxy: { protocol: 'http:', hostname: '127.0.0.1', port: deadProxyPort, headers: {} },
      timeoutMs: 3000,
    })
    assert.deepEqual(out, audio)
  } finally {
    await srv.close()
  }
})

test('native edge client aborts immediately on AbortSignal', async () => {
  const srv = await startMockEdgeServer(() => {
    // 故意不返回任何音频，保持连接挂起
  })
  try {
    const ac = new AbortController()
    const start = Date.now()
    const p = synthesizeWithNativeEdge({
      text: 'Abort test',
      voice: 'en-US-JennyNeural',
      host: '127.0.0.1',
      port: srv.port,
      basePath: '/edge/v1',
      useTls: false,
      proxy: null,
      timeoutMs: 10_000,
      signal: ac.signal,
    })
    setTimeout(() => ac.abort(), 30)
    await assert.rejects(p, (err) => err && err.name === 'AbortError')
    assert.ok(Date.now() - start < 1000)
  } finally {
    await srv.close()
  }
})

test('Windows executable resolution handles backslash paths, PATHEXT, and Python Scripts dirs', () => {
  const existing = new Set([
    'C:\\Users\\Alice\\AppData\\Local\\Programs\\Python\\Python312\\Scripts\\edge-tts.exe',
    'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
    'C:\\Tools\\bin\\edge-tts.CMD',
  ])
  const norm = (p) => String(p).replace(/\//g, '\\').toLowerCase()
  const accessSync = (p) => {
    if (!existing.has(p) && ![...existing].some((x) => norm(x) === norm(p))) {
      throw new Error('ENOENT')
    }
  }
  const readdirSync = (dir) => {
    if (norm(dir) === norm('C:\\Users\\Alice\\AppData\\Local\\Programs\\Python')) return ['Python312']
    throw new Error('ENOENT')
  }

  assert.equal(
    resolveExecutable(['C:\\Tools\\bin\\edge-tts'], {
      platform: 'win32',
      env: { PATHEXT: '.COM;.EXE;.BAT;.CMD' },
      accessSync,
    }),
    'C:\\Tools\\bin\\edge-tts.CMD',
  )

  // 找不到任何候选时返回空串，绝不盲目返回裸命令名 'edge-tts'
  assert.equal(
    resolveExecutable(['C:\\Missing\\edge-tts.exe', 'edge-tts'], {
      platform: 'win32',
      env: { PATH: 'C:\\Empty', PATHEXT: '.EXE;.CMD' },
      accessSync,
    }),
    '',
  )

  const foundEdge = findEdgeTtsBin({
    platform: 'win32',
    homedir: 'C:\\Users\\Alice',
    env: {
      LOCALAPPDATA: 'C:\\Users\\Alice\\AppData\\Local',
      APPDATA: 'C:\\Users\\Alice\\AppData\\Roaming',
      PATH: 'C:\\Empty',
      PATHEXT: '.EXE;.CMD',
    },
    accessSync,
    readdirSync,
  })
  assert.equal(foundEdge, 'C:\\Users\\Alice\\AppData\\Local\\Programs\\Python\\Python312\\Scripts\\edge-tts.exe')

  const foundPs = findPowerShellBin({
    platform: 'win32',
    env: { SystemRoot: 'C:\\Windows', PATH: '' },
    accessSync,
  })
  assert.equal(foundPs, 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe')
})

test('Windows speech script uses Base64 stdin and three-tier WinRT/System.Speech/SAPI fallback', async () => {
  const trickyText = `Don't stop & echo $env:SECRET | "hello" — 你好`
  const wav = makeFakeWav(512)
  let captured = null

  const res = await synthesizeWithWindowsSpeech({
    text: trickyText,
    accent: 'uk',
    rate: 'fast',
    powershellBin: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
    runPowerShell: async (req) => {
      captured = req
      return wav
    },
  })

  assert.equal(res.contentType, 'audio/wav')
  assert.equal(res.engine, 'windows-speech')
  assert.deepEqual(res.buffer, wav)
  assert.ok(captured.args.includes('-EncodedCommand'))
  assert.ok(captured.args.includes('Hidden'))
  // 纯 ASCII Base64 经 stdin 传入，绝不包含命令行注入字符
  assert.match(captured.stdinText, /^[A-Za-z0-9+/=]+$/)
  assert.equal(Buffer.from(captured.stdinText, 'base64').toString('utf8'), trickyText)

  const script = Buffer.from(
    captured.args[captured.args.indexOf('-EncodedCommand') + 1],
    'base64',
  ).toString('utf16le')
  assert.match(script, /SpeechSynthesisStream/)
  assert.match(script, /Try-SystemSpeech/)
  assert.match(script, /Try-SapiCom/)
  assert.match(script, /en-GB/)
  assert.match(script, /\$lcid = '809'/)
  assert.match(script, /\[double\]1\.15/)

  await assert.rejects(
    () =>
      synthesizeWithWindowsSpeech({
        text: 'hello',
        powershellBin: 'powershell.exe',
        runPowerShell: async () => Buffer.from('not a wav file error output', 'utf8'),
      }),
    /invalid audio/,
  )
  assert.equal(isWavBuffer(wav), true)
  assert.equal(isWavBuffer(Buffer.from('plain text')), false)
  assert.match(buildWindowsSpeechScript({ accent: 'us', rate: 'slow' }), /\$lcid = '409'/)
})

test('ttsService uses native edge by default, caches mp3, and falls back to Windows speech offline without caching it', async () => {
  const origPlatform = Object.getOwnPropertyDescriptor(process, 'platform')
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'eg-tts-win-'))
  let onlineFails = false
  let winCalls = 0
  const mp3 = makeFakeMp3(512)
  const wav = makeFakeWav(512)

  try {
    Object.defineProperty(process, 'platform', { value: 'win32', configurable: true })
    const svc = createTtsService({
      dir: tmpDir,
      nativeEdgeSynthesize: async () => {
        if (onlineFails) throw new Error('offline')
        return mp3
      },
      windowsSpeechSynthesize: async () => {
        winCalls += 1
        return { buffer: wav, contentType: 'audio/wav', engine: 'windows-speech' }
      },
      edgeCliFinder: () => '',
    })

    // 1. 零依赖在线合成并落盘缓存
    const r1 = await svc.synthesize({ text: 'resilient', accent: 'us', rate: 'normal' })
    assert.equal(r1.engine, 'edge-tts')
    assert.equal(r1.contentType, 'audio/mpeg')
    assert.deepEqual(r1.buffer, mp3)

    // 2. 第二次命中磁盘缓存
    const r2 = await svc.synthesize({ text: 'resilient', accent: 'us', rate: 'normal' })
    assert.equal(r2.engine, 'cache')

    // 3. 断网时自动回退 Windows 离线语音，且不写入缓存
    onlineFails = true
    const r3 = await svc.synthesize({ text: 'offline word', accent: 'us', rate: 'normal' })
    assert.equal(r3.engine, 'windows-speech')
    assert.equal(r3.contentType, 'audio/wav')
    assert.equal(winCalls, 1)
    assert.equal(svc.getCacheStats().files, 1)

    // 4. 恢复网络后，之前离线读过的词立刻切回在线神经语音并缓存
    onlineFails = false
    const r4 = await svc.synthesize({ text: 'offline word', accent: 'us', rate: 'normal' })
    assert.equal(r4.engine, 'edge-tts')
    assert.equal(svc.getCacheStats().files, 2)
  } finally {
    if (origPlatform) Object.defineProperty(process, 'platform', origPlatform)
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('ttsService background prewarm never calls Windows offline speech on network failure', async () => {
  const origPlatform = Object.getOwnPropertyDescriptor(process, 'platform')
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'eg-tts-warm-'))
  let winCalls = 0
  try {
    Object.defineProperty(process, 'platform', { value: 'win32', configurable: true })
    const svc = createTtsService({
      dir: tmpDir,
      nativeEdgeSynthesize: async () => {
        throw new Error('network down')
      },
      windowsSpeechSynthesize: async () => {
        winCalls += 1
        return { buffer: makeFakeWav(512), contentType: 'audio/wav', engine: 'windows-speech' }
      },
      edgeCliFinder: () => '',
    })

    svc.prepareWord({
      entry: { id: 'w1', word: 'abandon', example: 'Do not abandon your plan.' },
      studyCard: { id: 'w1', word: 'abandon' },
      settings: { ttsAutoWord: true, ttsWordContent: 'word', ttsAutoExample: false },
      next: () => null,
    })
    await new Promise((r) => setTimeout(r, 60))
    assert.equal(winCalls, 0)
  } finally {
    if (origPlatform) Object.defineProperty(process, 'platform', origPlatform)
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('encodeWsFrame masks payload correctly for short and extended lengths', () => {
  const shortFrame = encodeWsFrame(0x1, Buffer.from('hi'))
  assert.equal(shortFrame[0], 0x81)
  assert.equal(shortFrame[1], 0x82)
  assert.equal(shortFrame.length, 8)

  const medPayload = Buffer.alloc(200, 0x41)
  const medFrame = encodeWsFrame(0x1, medPayload)
  assert.equal(medFrame[1], 0x80 | 126)
  assert.equal(medFrame.readUInt16BE(2), 200)
  assert.equal(medFrame.length, 8 + 200)
})

test('Windows and macOS system proxy parsers handle standard OS formats', () => {
  const winSingle = parseWindowsProxyRegistry(
    'HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings\r\n' +
      '    ProxyEnable    REG_DWORD    0x1\r\n' +
      '    ProxyServer    REG_SZ    127.0.0.1:7890\r\n' +
      '    ProxyOverride    REG_SZ    localhost;127.*;<local>\r\n',
  )
  assert.deepEqual(winSingle, { url: 'http://127.0.0.1:7890', noProxy: 'localhost;127.*;<local>' })

  const winPerProto = parseWindowsProxyRegistry(
    '    ProxyEnable    REG_DWORD    0x1\r\n' +
      '    ProxyServer    REG_SZ    ftp=127.0.0.1:1080;http=127.0.0.1:7890;https=127.0.0.1:7891\r\n',
  )
  assert.equal(winPerProto.url, 'http://127.0.0.1:7891')

  assert.equal(parseWindowsProxyRegistry('    ProxyEnable    REG_DWORD    0x0\r\n    ProxyServer    REG_SZ    127.0.0.1:7890\r\n'), null)

  const mac = parseMacScutilProxy(
    '<dictionary> {\n' +
      '  ExceptionsList : <array> {\n' +
      '    0 : 127.0.0.1\n' +
      '    1 : *.local\n' +
      '  }\n' +
      '  HTTPEnable : 1\n' +
      '  HTTPPort : 7890\n' +
      '  HTTPProxy : 127.0.0.1\n' +
      '  HTTPSEnable : 1\n' +
      '  HTTPSPort : 7891\n' +
      '  HTTPSProxy : 127.0.0.1\n' +
      '}\n',
  )
  assert.deepEqual(mac, { url: 'http://127.0.0.1:7891', noProxy: '127.0.0.1,.local' })
  assert.equal(parseMacScutilProxy('<dictionary> {\n  HTTPEnable : 0\n  HTTPSEnable : 0\n}\n'), null)
  invalidateSystemProxyCache()
})

test('native edge client retries once on transient ECONNRESET', async () => {
  const audio = makeFakeMp3(256)
  let attempts = 0
  const srv = net.createServer((socket) => {
    attempts += 1
    if (attempts === 1) {
      socket.destroy()
      return
    }
    let raw = Buffer.alloc(0)
    socket.on('data', (chunk) => {
      raw = Buffer.concat([raw, chunk])
      const end = raw.indexOf('\r\n\r\n')
      if (end === -1) return
      const head = raw.subarray(0, end).toString('utf8')
      raw = raw.subarray(end + 4)
      const keyMatch = head.match(/Sec-WebSocket-Key:\s*(.+)/i)
      const accept = crypto
        .createHash('sha1')
        .update((keyMatch ? keyMatch[1].trim() : '') + WS_GUID)
        .digest('base64')
      socket.write(
        'HTTP/1.1 101 Switching Protocols\r\n' +
          'Upgrade: websocket\r\n' +
          'Connection: Upgrade\r\n' +
          `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
      )
      setTimeout(() => {
        if (socket.destroyed) return
        socket.write(makeAudioFrame(audio))
        socket.write(makeServerFrame(0x1, Buffer.from('Path:turn.end\r\n'), true))
      }, 15)
    })
  })
  await new Promise((resolve) => srv.listen(0, '127.0.0.1', resolve))
  try {
    const out = await synthesizeWithNativeEdge({
      text: 'Transient reset recovery',
      voice: 'en-US-JennyNeural',
      host: '127.0.0.1',
      port: srv.address().port,
      basePath: '/edge/v1',
      useTls: false,
      proxy: null,
      systemProxy: false,
      timeoutMs: 3000,
    })
    assert.deepEqual(out, audio)
    assert.equal(attempts, 2)
  } finally {
    await new Promise((resolve) => srv.close(resolve))
  }
})
