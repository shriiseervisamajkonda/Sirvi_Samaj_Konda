import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePasswordPolicy } from '../src/controllers/authController.js';

test('rejects missing and weak user-selected passwords', () => {
  assert.match(validatePasswordPolicy(''), /required/i);
  assert.match(validatePasswordPolicy('Ab1!'), /at least 8/i);
  assert.match(validatePasswordPolicy('abcdefgh'), /lowercase, uppercase, number, and special/i);
  assert.match(validatePasswordPolicy('ABCDEFG1!'), /lowercase, uppercase, number, and special/i);
  assert.match(validatePasswordPolicy('Abcdefgh!'), /lowercase, uppercase, number, and special/i);
  assert.match(validatePasswordPolicy('Abcdefg1'), /lowercase, uppercase, number, and special/i);
});

test('accepts a password satisfying the complete policy', () => {
  assert.equal(validatePasswordPolicy('Strong@123'), null);
});
