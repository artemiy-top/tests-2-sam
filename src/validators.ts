/**
 * Валидаторы платёжных данных.
 *
 * Задание: покрыть функции этого модуля тестами (bun:test).
 */

/** Возвращает true, если строка похожа на номер карты: 16 цифр, пробелы и дефисы допускаются. */
export function isCardNumber(value: string): boolean {
    return /^(\d{4}[ -]?){3}\d{4}$/.test(value);
}

/** Приводит номер карты к «цифровому» виду: убирает пробелы и дефисы. */
export function normalizeCardNumber(value: string): string {
    return value.replace(/[ -]/g, '');
}

export type PinIssue = 'too-short' | 'too-long' | 'no-digit';

/**
 * Проверяет PIN-код и возвращает список нарушений.
 * Пустой список означает, что PIN валиден.
 *
 * Правила:
 * - длина от 4 до 6 символов;
 * - только цифры.
 */
export function validatePin(pin: string): PinIssue[] {
    const issues: PinIssue[] = [];
    if (pin.length < 4) issues.push('too-short');
    if (pin.length > 6) issues.push('too-long');
    if (!/^\d+$/.test(pin)) issues.push('no-digit');
    return issues;
}

/**
 * Разбирает сумму из свободного ввода: `1 234,56` или `1234.56` -> 1234.56.
 * Пробелы-разделители допускаются, запятая означает копейки.
 * Для любого другого ввода (пусто, буквы, минус, две точки) возвращает null.
 */
export function parseAmount(raw: string): number | null {
    const cleaned = raw.replace(/\s/g, '').replace(',', '.');
    if (cleaned === '' || !/^\d+(\.\d+)?$/.test(cleaned)) return null;
    const value = Number(cleaned);
    return Number.isFinite(value) ? value : null;
}
