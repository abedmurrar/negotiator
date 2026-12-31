1.1.1-fork.0 / unreleased
=========================

  * Fork of negotiator 1.1.0 (jshttp/negotiator, by Douglas Christopher
    Wilson, Federico Romero, Isaac Z. Schlueter, Blake Embrey and
    contributors, MIT License) at abedmurrar/negotiator, with the same
    answers, the same errors and the same reads
  * Strict TypeScript in `src/`, compiled by tsc to CommonJS `index.js` and
    `lib/*.js`, with 1.1.0's layout. `import` sees the same names as in
    1.1.0 (no `__esModule`), from `index.js` and from each `lib/` file
  * Hand-written `index.d.ts` in the shape of `@types/negotiator` 0.6, with
    1.1.0's call without `new`, `Negotiator.Negotiator`, `request`, the
    `preferred` encodings option and the `preferred*` aliases
  * Each parsed `Accept`, `Accept-Charset`, `Accept-Encoding` and
    `Accept-Language` header is remembered, at most 100 of each kind, and a
    full map is replaced with a new one. Only the parsed list is kept (frozen),
    never an answer; a header that isn't a string is parsed every time, and
    so is one of more than 1,024 characters: the parsed form of a 15 KB header
    can take 700 KB, so clients could keep up to 194 MB in use
  * `var` is `const` and `let`; `==` and `!=` in the media type `specify`
    are `===` and `!==` (every operand is a string or `undefined`)
  * Requires Node.js 22 or newer
  * Tests: 1.1.0's mocha suite on `node:test`, plus a property test against
    negotiator 1.1.0
  * The property test also ranks language tags matched by prefix either
    way round, across language families, at equal quality: swapping two
    of the match ranks passed it before
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
    types, and a tinybench benchmark against 1.1.0 (upstream's vitest
    benchmarks' cases)
  * Tooling: Biome, TypeScript 7; mocha, nyc, eslint, vitest, and the CodeQL
    and Scorecard workflows are gone. The `examples/` folder, which loaded a
    `lib/negotiator` file that no longer exists, is gone too

Earlier releases: [GitHub Releases](https://github.com/jshttp/negotiator/releases)
