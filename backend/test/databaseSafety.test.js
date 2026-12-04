import test from 'node:test';
import assert from 'node:assert/strict';
import { assertSafeDatabaseWrite } from '../src/utils/databaseSafety.js';

const withEnvironment = (values, callback) => {
  const original = {};
  for (const [key, value] of Object.entries(values)) {
    original[key] = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }

  try {
    callback();
  } finally {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
};

test('blocks the registered production Supabase project even with maintenance confirmation', () => {
  withEnvironment({
    SUPABASE_URL: 'https://trdfvbtpnfvcojrvdgml.supabase.co',
    DATABASE_ENV: 'development',
    ALLOW_DATABASE_MAINTENANCE: 'I_UNDERSTAND_THIS_WRITES_DATABASE_DATA',
  }, () => {
    assert.throws(() => assertSafeDatabaseWrite('test seed'), /production database/);
  });
});

test('blocks non-production maintenance without explicit confirmation', () => {
  withEnvironment({
    SUPABASE_URL: 'https://local-test-project.supabase.co',
    DATABASE_ENV: 'test',
    ALLOW_DATABASE_MAINTENANCE: undefined,
  }, () => {
    assert.throws(() => assertSafeDatabaseWrite('test seed'), /confirmation is missing/);
  });
});

test('allows explicitly confirmed maintenance on a non-production test project', () => {
  withEnvironment({
    SUPABASE_URL: 'https://local-test-project.supabase.co',
    DATABASE_ENV: 'test',
    ALLOW_DATABASE_MAINTENANCE: 'I_UNDERSTAND_THIS_WRITES_DATABASE_DATA',
  }, () => {
    assert.doesNotThrow(() => assertSafeDatabaseWrite('test seed'));
  });
});
