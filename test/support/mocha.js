'use strict'

// Mocha's `describe`, `before` and `it`, on node:test, for negotiator
// 1.1.0's suite. Mocha calls a suite's hooks and tests with a shared `this`;
// node:test doesn't, so these call them with one object instead. Each
// suite's `before` sets `this.negotiator` on it before that suite's tests
// run; the suites run one after another, and none is nested.

const test = require('node:test')

const context = {}

function before(fn) {
  test.before(() => fn.call(context))
}

function it(name, fn) {
  test.it(name, () => fn.call(context))
}

it.skip = (name, fn) => {
  test.it.skip(name, () => fn.call(context))
}

module.exports = { describe: test.describe, before, it }
