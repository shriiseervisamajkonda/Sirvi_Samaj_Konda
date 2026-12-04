import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePayload } from '../src/controllers/baseSupabaseController.js';

test('normalizes and allowlists Gram Unit fields', () => {
  const result = normalizePayload('gram_units', {
    name: 'कोणदा ग्राम इकाई',
    totalHouseholds: 234,
    totalPopulation: 1342,
    unexpectedAdminField: 'must not pass',
  });

  assert.deepEqual(result, {
    name: 'कोणदा ग्राम इकाई',
    total_households: 234,
    total_population: 1342,
  });
});

test('normalizes and allowlists Gram Unit member fields', () => {
  const result = normalizePayload('gram_unit_members', {
    gramUnitId: '00000000-0000-0000-0000-000000000001',
    name: 'सदस्य',
    designation: 'सदस्य',
    isActive: true,
    role: 'developer',
  });

  assert.deepEqual(result, {
    gram_unit_id: '00000000-0000-0000-0000-000000000001',
    name: 'सदस्य',
    designation: 'सदस्य',
    is_active: true,
  });
});
