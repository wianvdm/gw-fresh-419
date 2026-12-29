import assert from 'node:assert/strict';
import { test } from 'node:test';
import { add } from '../src/add.js';

test('adds two numbers', () => assert.equal(add(1, 2), 3));
test('refuses a value that is not a number', () => assert.throws(() => add('1', 2), TypeError));
