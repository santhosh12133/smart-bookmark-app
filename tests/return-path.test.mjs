import { test } from 'node:test'
import assert from 'node:assert/strict'
import { returnPath } from '../lib/return-path.ts'

test('preserves local paths, queries and fragments', () => {
  const path = '/?category=Study#favorites'
  assert.equal(returnPath(path), path)
})

test('drops missing and external destinations', () => {
  for (const path of [null, '', 'https://example.org', '//example.org', '/\\example.org', '/\t/example.org']) {
    assert.equal(returnPath(path), '/')
  }
})
