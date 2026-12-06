import { describe, it, expect } from 'vitest';
import { validateEmail } from './email.js';

describe('validateEmail (TDD)', () => {
  it.each([
    'user@example.com',
    'first.last@sub.example.org',
    'a+tag@mail.co',
    'x_y-z@ex-ample.io',
  ])('accepts %s', (e) => expect(validateEmail(e)).toBe(true));

  it.each([
    '',
    'plainaddress',
    '@example.com',
    'user@',
    'user@@example.com',
    'user@example',
    'user @example.com',
    'user@.example.com',
    'user@example..com',
    '.user@example.com',
    'user.@example.com',
    'user@-example.com',
  ])('rejects "%s"', (e) => expect(validateEmail(e)).toBe(false));

  it('rejects non-strings', () => {
    expect(validateEmail(null)).toBe(false);
    expect(validateEmail(undefined)).toBe(false);
    expect(validateEmail(42)).toBe(false);
  });

  it('rejects too long addresses', () => {
    expect(validateEmail('a'.repeat(65) + '@example.com')).toBe(false);
    expect(validateEmail('a@' + 'b'.repeat(250) + '.com')).toBe(false);
  });
});
