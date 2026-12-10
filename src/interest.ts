/**
 * Правила комиссий и процентов по счёту.
 *
 * Задание: покрыть функции этого модуля тестами (bun:test).
 */

export const FEE_FREE_WITHDRAWAL = 10000;
export const WITHDRAWAL_FEE = 100;

/** Округляет деньги до копеек. */
export function roundMoney(value: number): number {
    return Math.round(value * 100) / 100;
}

/**
 * Ставка накопительного счёта (в год):
 * - от 100000 - 8%;
 * - от 50000 - 5%;
 * - от 10000 - 3%;
 * - меньше 10000 - 0.
 */
export function savingsRate(balance: number): number {
    if (balance >= 100000) return 0.08;
    if (balance >= 50000) return 0.05;
    if (balance >= 10000) return 0.03;
    return 0;
}

/**
 * Комиссия за снятие наличных.
 * Премиальным клиентам комиссия не начисляется.
 * Остальным - снятие бесплатно от суммы FEE_FREE_WITHDRAWAL, иначе WITHDRAWAL_FEE.
 */
export function withdrawalFee(amount: number, premium = false): number {
    if (premium) return 0;
    return amount >= FEE_FREE_WITHDRAWAL ? 0 : WITHDRAWAL_FEE;
}
