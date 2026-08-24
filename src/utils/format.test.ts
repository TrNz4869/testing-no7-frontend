import { describe, it, expect } from 'vitest';
import { formatProductCode } from './format';

describe('formatProductCode', () => {
  it('should format alphanumeric string by inserting hyphens every 5 characters', () => {
    expect(formatProductCode('12345ABCDE')).toBe('12345-ABCDE');
  });

  it('should convert lowercase letters to uppercase', () => {
    expect(formatProductCode('abcde12345')).toBe('ABCDE-12345');
  });

  it('should remove special characters and spaces', () => {
    expect(formatProductCode('123!@# 45a')).toBe('12345-A');
  });

  it('should slice at maximum 35 characters (30 chars + 5 hyphens)', () => {
    const longString = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890';
    expect(formatProductCode(longString)).toBe('ABCDE-FGHIJ-KLMNO-PQRST-UVWXY-Z1234');
  });
});
