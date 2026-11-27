import assert from 'node:assert/strict';
import test from 'node:test';
import { deleteSelected } from '../src/history.mjs';

test('a successful write receives the selected IDs and clears selection', async () => {
  const selection = new Set(['first', 'second']);
  await deleteSelected(selection, async ids => {
    assert.deepEqual(ids, ['first', 'second']);
  });
  assert.equal(selection.size, 0);
});

test('an adapter can consume its batch while the caller clears only the submitted IDs', async () => {
  const selection = new Set(['first', 'second']);
  const removed = [];
  const write = deleteSelected(selection, async ids => {
    while (ids.length > 0) {
      removed.push(ids.pop());
    }
  });
  selection.add('third');
  await write;

  assert.deepEqual(removed, ['second', 'first']);
  assert.deepEqual([...selection], ['third']);
});

test('a rejected write preserves the batch for retry', async () => {
  const selection = new Set(['first', 'second']);
  const attempts = [];
  const removeRecords = async ids => {
    attempts.push(ids);
    if (attempts.length === 1) throw new Error('write failed');
  };

  await assert.rejects(deleteSelected(selection, removeRecords), /write failed/);
  assert.deepEqual([...selection], ['first', 'second']);
  await deleteSelected(selection, removeRecords);
  assert.deepEqual(attempts, [['first', 'second'], ['first', 'second']]);
  assert.equal(selection.size, 0);
});
