import { describe, expect, test } from 'bun:test';
import Account from '../src/account';

describe('Account', () => {
    test('deposit', () => {
        const account = new Account();
        account.deposit(750);
        account.deposit(250);
        expect(account.balance).toBe(1000);
        expect(account.transactionCount).toBe(2);
    });
});
