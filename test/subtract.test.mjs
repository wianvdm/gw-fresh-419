import assert from 'node:assert/strict';
import { test } from 'node:test';
import { subtract } from '../src/subtract.js';

test('subtracts two numbers', () => assert.equal(subtract(3, 1), 2));
