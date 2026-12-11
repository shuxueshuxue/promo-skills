import assert from 'node:assert/strict'
import { test } from 'node:test'
import { hasLocalMediaProgram } from '../app/settings.js'

const host = { callProgram() {} }

test('the phone desktop-only settings notice does not depend on callProgram being absent', () => {
  assert.equal(hasLocalMediaProgram(host, ['files:read', 'files:write', 'chat:relay']), false)
})

test('an authorized desktop keeps its media controls and a host without the method cannot use them', () => {
  assert.equal(hasLocalMediaProgram(host, ['agents:tools']), true)
  assert.equal(hasLocalMediaProgram({}, ['agents:tools']), false)
})
