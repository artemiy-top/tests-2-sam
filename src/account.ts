/**
 * Банковский счёт с историей операций.
 *
 * Задание: покрыть класс Account и его взаимодействие с interest.ts тестами (bun:test).
 */
import { roundMoney, savingsRate, withdrawalFee } from './interest';

export interface Transaction {
    type: 'deposit' | 'withdraw' | 'interest';
    /** Сумма операции без комиссии. */
    amount: number;
    /** Комиссия операции (0 для пополнения и процентов). */
    fee: number;
    /** Баланс сразу после операции. */
    balanceAfter: number;
}

export default class Account {
    private history: Transaction[] = [];
    private funds = 0;

    /** Текущий баланс. */
    get balance(): number {
        return this.funds;
    }

    /** Копия истории операций. */
    get transactions(): Transaction[] {
        return this.history.map((item) => ({ ...item }));
    }

    /** Количество операций в истории. */
    get transactionCount(): number {
        return this.history.length;
    }

    /** Пополняет счёт. Бросает Error на некорректную сумму. */
    deposit(amount: number): void {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error('Amount must be greater than zero');
        }
        this.funds = roundMoney(this.funds + roundMoney(amount));
        this.history.push({ type: 'deposit', amount: roundMoney(amount), fee: 0, balanceAfter: this.funds });
    }

    /**
     * Снимает наличные с учётом комиссии withdrawalFee.
     * Бросает Error на некорректную сумму или если средств (с комиссией) не хватает.
     */
    withdraw(amount: number, premium = false): void {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error('Amount must be greater than zero');
        }
        const clean = roundMoney(amount);
        const fee = withdrawalFee(clean, premium);
        if (clean + fee > this.funds) throw new Error('Insufficient funds');
        this.funds = roundMoney(this.funds - clean - fee);
        this.history.push({ type: 'withdraw', amount: clean, fee, balanceAfter: this.funds });
    }

    /** Перевод на другой счёт. Если списание не удалось, счёт получателя не меняется. */
    transferTo(target: Account, amount: number): void {
        this.withdraw(amount);
        target.deposit(amount);
    }

    /**
     * Начисляет проценты за месяц по ставке savingsRate (годовая делится на 12).
     * Возвращает начисленную сумму; при нулевой ставке ничего не начисляет и ничего не пишет в историю.
     */
    accrueInterest(): number {
        const interest = roundMoney((this.funds * savingsRate(this.funds)) / 12);
        if (interest > 0) {
            this.funds = roundMoney(this.funds + interest);
            this.history.push({ type: 'interest', amount: interest, fee: 0, balanceAfter: this.funds });
        }
        return interest;
    }

    /** Обнуляет счёт и историю операций. */
    reset(): void {
        this.history = [];
        this.funds = 0;
    }
}
