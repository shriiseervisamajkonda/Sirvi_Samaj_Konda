const PRODUCTION_PROJECT_REFS = new Set([
  'trdfvbtpnfvcojrvdgml',
  ...(process.env.PRODUCTION_SUPABASE_PROJECT_REFS || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean),
]);

const getProjectRef = (rawUrl) => {
  try {
    return new URL(rawUrl).hostname.split('.')[0];
  } catch {
    return '';
  }
};

export const assertSafeDatabaseWrite = (operationName = 'database maintenance') => {
  const projectRef = getProjectRef(process.env.SUPABASE_URL || '');
  const databaseEnvironment = String(process.env.DATABASE_ENV || '').toLowerCase();

  if (!projectRef) {
    throw new Error(`Blocked ${operationName}: SUPABASE_URL is missing or invalid.`);
  }

  if (PRODUCTION_PROJECT_REFS.has(projectRef)) {
    throw new Error(
      `Blocked ${operationName}: project ${projectRef} is registered as the production database.`,
    );
  }

  if (!['development', 'test'].includes(databaseEnvironment)) {
    throw new Error(
      `Blocked ${operationName}: DATABASE_ENV must be explicitly set to development or test.`,
    );
  }

  if (process.env.ALLOW_DATABASE_MAINTENANCE !== 'I_UNDERSTAND_THIS_WRITES_DATABASE_DATA') {
    throw new Error(
      `Blocked ${operationName}: explicit non-production maintenance confirmation is missing.`,
    );
  }
};

export default assertSafeDatabaseWrite;
