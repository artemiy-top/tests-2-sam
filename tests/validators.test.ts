import { describe, expect, test } from 'bun:test';
import { isCardNumber } from '../src/validators';

describe('isCardNumber', () => {
    test('Формат 16 цифр', () => {
        expect(isCardNumber('4276123412341234')).toBe(true);
        expect(isCardNumber('4276 1234 1234 1234')).toBe(true);
        expect(isCardNumber('4276-1234-1234-1234')).toBe(true);
        expect(isCardNumber('42761234')).toBe(false);
    });
});
