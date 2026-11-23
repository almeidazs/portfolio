import { mock } from 'bun:test';

// `server-only` throws outside the React Server Components condition. Unit
// tests exercise server modules directly, so the guard is neutralised here.
mock.module('server-only', () => ({}));
