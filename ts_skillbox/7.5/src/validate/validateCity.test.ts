import { validateCityName } from './validateCity';

describe('validateCityName', () => {
  test('выдаёт предупреждение, если есть экранирование', () => {
    const result1 = validateCityName('<script>');
    expect(result1.isValid).toBe(false);
    expect(result1.message).toBe('City name contains characters that need to be escaped.');

    const result2 = validateCityName('City & Town');
    expect(result2.isValid).toBe(false);
    expect(result2.message).toBe('City name contains characters that need to be escaped.');

    const result3 = validateCityName('Test"quote');
    expect(result3.isValid).toBe(false);
    expect(result3.message).toBe('City name contains characters that need to be escaped.');
  });

  test('пропускает название с восклицательным знаком или дефисами', () => {
    const result = validateCityName('Saint-Louis-du-Ha! Ha!');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe('City name is valid.');
  });

  test('пропускает название со спецсимволами (юникод)', () => {
    const result = validateCityName('Ağrı');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe('City name is valid.');
  });

  test('пропускает название из одной буквы', () => {
    const result = validateCityName('A');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe('City name is valid.');
  });
});