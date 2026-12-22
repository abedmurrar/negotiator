'use strict'

// The fork against negotiator 1.1.0 on the same calls: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary. The headers and provided lists are 1.1.0's own
// benchmarks' (upstream's benchmarks/*.bench.mjs, on vitest there). The
// fork remembers parsed headers, so a repeated header is the common case
// (a client sends the same one with every request); the "a new header on
// every call" rows show the cost when every header is new.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('negotiator-1.1.0')

const complexAccept =
  'text/plain, application/json;q=0.5, text/html, text/xml, text/yaml, text/javascript, text/csv, text/css, text/rtf, text/markdown, application/octet-stream;q=0.2, */*;q=0.1'
const providedMediaTypes = [
  'text/html',
  'text/plain',
  'application/json',
  'application/xml',
  'image/jpeg',
  'image/png',
  'video/mp4',
  'application/octet-stream'
]
const complexAcceptCharset =
  'utf-8, iso-8859-1;q=0.8, utf-7;q=0.2, iso-8859-5;q=0.6, utf-16;q=0.4, us-ascii;q=0.1, *;q=0.05'
const providedCharsets = ['utf-8', 'utf-16', 'iso-8859-1', 'iso-8859-5', 'us-ascii', 'windows-1252']
const complexAcceptEncoding = 'br, gzip;q=0.9, deflate;q=0.8, zstd;q=0.7, compress;q=0.5, identity;q=0.1, *;q=0.05'
const providedEncodings = ['br', 'gzip', 'deflate', 'zstd', 'compress', 'identity']
const complexAcceptLanguage =
  'en-US, en;q=0.9, es-ES;q=0.8, fr-FR;q=0.7, de-DE;q=0.6, ja-JP;q=0.5, zh-CN;q=0.4, *;q=0.1'
const providedLanguages = ['en-US', 'en-GB', 'es-ES', 'fr-FR', 'de-DE', 'ja-JP', 'zh-CN']

const pathological = 'x;p="' + ','.repeat(100_000) + '"'

// 1,000 distinct Accept headers, more than the fork keeps
const distinct = Array.from({ length: 1000 }, (_, i) => 'text/html, application/x-' + i + ';q=0.5, */*;q=0.1')
let next = 0

const req = (headers) => ({ headers })
const cases = {
  'Accept, simple': (N) => N(req({ accept: 'text/html, application/json;q=0.5, */*;q=0.1' })).mediaTypes(),
  'Accept, complex': (N) => N(req({ accept: complexAccept })).mediaTypes(),
  'Accept, pathological': (N) => N(req({ accept: pathological })).mediaTypes(),
  'Accept, provided': (N) => N(req({ accept: complexAccept })).mediaTypes(providedMediaTypes),
  'Accept, preferred': (N) => N(req({ accept: complexAccept })).mediaType(providedMediaTypes),
  'Accept, a new header on every call': (N) =>
    N(req({ accept: distinct[next++ % distinct.length] })).mediaType(providedMediaTypes),
  'Accept-Charset, complex': (N) => N(req({ 'accept-charset': complexAcceptCharset })).charsets(),
  'Accept-Charset, preferred': (N) => N(req({ 'accept-charset': complexAcceptCharset })).charset(providedCharsets),
  'Accept-Encoding, complex': (N) => N(req({ 'accept-encoding': complexAcceptEncoding })).encodings(),
  'Accept-Encoding, preferred': (N) => N(req({ 'accept-encoding': complexAcceptEncoding })).encoding(providedEncodings),
  'Accept-Language, complex': (N) => N(req({ 'accept-language': complexAcceptLanguage })).languages(),
  'Accept-Language, preferred': (N) => N(req({ 'accept-language': complexAcceptLanguage })).language(providedLanguages)
}

async function main() {
  for (const [name, fn] of Object.entries(cases)) {
    if (JSON.stringify(fn(fork)) !== JSON.stringify(fn(reference))) {
      throw new Error('different results: ' + name)
    }
  }

  const rows = []
  for (const [name, fn] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.1.0', () => fn(reference))
    bench.add('fork', () => fn(fork))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 1.1.0 (ops/s) | fork (ops/s) | fork / 1.1.0 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
