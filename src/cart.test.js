import { describe, it, expect } from 'vitest';
import { calculateTotal, applyDiscount, formatCurrency } from './cart.js';

describe('calculateTotal', () => {
  it('should return 0 for empty array', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('should sum prices correctly', () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 1 },
    ];
    expect(calculateTotal(items)).toBe(250);
  });

  it('should default quantity to 1', () => {
    expect(calculateTotal([{ price: 40 }])).toBe(40);
  });

  it('should throw error for non-array', () => {
    expect(() => calculateTotal('invalid')).toThrow('Items must be an array');
  });

  it('should throw error for negative price', () => {
    expect(() => calculateTotal([{ price: -10 }])).toThrow('Invalid price');
  });

  it('should throw error for non-numeric price', () => {
    expect(() => calculateTotal([{ price: '10' }])).toThrow('Invalid price');
  });
});

describe('applyDiscount', () => {
  it('should apply 10% discount', () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });

  it('should allow 0% and 100% boundaries', () => {
    expect(applyDiscount(100, 0)).toBe(100);
    expect(applyDiscount(100, 100)).toBe(0);
  });

  it('should throw error for discount > 100', () => {
    expect(() => applyDiscount(100, 150)).toThrow(
      'Discount must be between 0 and 100',
    );
  });

  it('should throw error for negative discount', () => {
    expect(() => applyDiscount(100, -1)).toThrow(
      'Discount must be between 0 and 100',
    );
  });
});

describe('formatCurrency', () => {
  it('formats USD by default', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });

  it('formats EUR', () => {
    expect(formatCurrency(10, 'EUR')).toBe('€10.00');
  });

  it('formats zero', () => {
    expect(formatCurrency(0, 'USD')).toBe('$0.00');
  });

  it('formats negative amounts', () => {
    expect(formatCurrency(-5.5, 'USD')).toBe('-$5.50');
  });

  it('accepts lowercase currency code', () => {
    expect(formatCurrency(1, 'usd')).toBe('$1.00');
  });

  it('throws for non-number amount', () => {
    expect(() => formatCurrency('10', 'USD')).toThrow(
      'Amount must be a number',
    );
    expect(() => formatCurrency(NaN, 'USD')).toThrow('Amount must be a number');
  });

  it('throws for invalid currency code', () => {
    expect(() => formatCurrency(10, 'DOLLAR')).toThrow('Invalid currency code');
  });
});
