import { expect, it } from 'vitest';
import { mergeEventLogs } from '../src/crdt.js';

it('portfolio boundary', () => {
  const a = {id:'x', incidentId:'i', deviceId:'a', author:'u', kind:'detected' as const, text:'one', ts:1, lamport:1};
  const b = {...a, deviceId:'b', text:'two'};
  expect(mergeEventLogs([a],[b]), 'daily-regression').toEqual(mergeEventLogs([b],[a]));
});
