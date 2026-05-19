import { validateDate } from './validateDate';

describe('validateDate', () => {
  test('пропускает дату в формате ДД.ММ.ГГГГ', () => {
    const result = validateDate('25.12.2026');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe('Date is valid.');
  });

  test('не пропускает спецсимволы в дате', () => {
    const result1 = validateDate('25@12@2026');
    expect(result1.isValid).toBe(false);
    expect(result1.message).toBe('Date contains invalid characters.');

    const result2 = validateDate('25!12!2026');
    expect(result2.isValid).toBe(false);
    expect(result2.message).toBe('Date contains invalid characters.');
  });

  test('не пропускает буквенные значения в дате', () => {
    const result = validateDate('25дек.2026');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Date must be in the format DD.MM.YYYY.');
  });

  test('выдаёт предупреждение, если дата раньше текущей', () => {
    const result = validateDate('01.01.2000');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Date cannot be in the past.');
  });
});