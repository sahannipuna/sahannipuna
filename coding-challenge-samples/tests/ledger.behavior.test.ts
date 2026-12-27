import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { InMemoryLedgerStore } from "../env/ledger.ts";

function toCents(amount: number): number {
  return Math.round(amount * 100);
}

describe("InMemoryLedgerStore — Behavior & Invariant Tests", () => {
  it("accepts balanced entries even when floating-point sums would drift (0.1 + 0.2 === 0.3)", () => {
    const store = new InMemoryLedgerStore();

    const entry = store.postJournalEntry({
      idempotencyKey: "req-float-001",
      lines: [
        { accountId: "1000-cash", side: "debit", amount: 0.1 },
        { accountId: "1010-bank", side: "debit", amount: 0.2 },
        { accountId: "4000-revenue", side: "credit", amount: 0.3 },
      ],
    });

    assert.equal(toCents(entry.totalDebit), toCents(entry.totalCredit));
    assert.equal(store.getAllEntries().length, 1);
  });

  it("allocates uneven splits so minor-unit sum always equals grossAmount", () => {
    const store = new InMemoryLedgerStore();
    const splits = store.allocateTaxSplit(10.0, [1, 1, 1]);

    assert.equal(splits.length, 3);
    const sumCents = splits.reduce((acc, val) => acc + toCents(val), 0);
    assert.equal(sumCents, toCents(10.0));
  });

  it("returns the same entry on identical idempotent retry without duplicating", () => {
    const store = new InMemoryLedgerStore();
    const payload = {
      idempotencyKey: "req-idem-001",
      lines: [
        { accountId: "1000-cash", side: "debit" as const, amount: 125.5 },
        { accountId: "4000-revenue", side: "credit" as const, amount: 125.5 },
      ],
    };

    const first = store.postJournalEntry(payload);
    const second = store.postJournalEntry(payload);

    assert.equal(first.entryId, second.entryId);
    assert.equal(store.getAllEntries().length, 1);
  });

  it("rejects idempotencyKey reuse when payload differs without mutating store", () => {
    const store = new InMemoryLedgerStore();

    store.postJournalEntry({
      idempotencyKey: "req-conflict-001",
      lines: [
        { accountId: "1000-cash", side: "debit", amount: 50 },
        { accountId: "4000-revenue", side: "credit", amount: 50 },
      ],
    });

    assert.throws(() => {
      store.postJournalEntry({
        idempotencyKey: "req-conflict-001",
        lines: [
          { accountId: "1000-cash", side: "debit", amount: 75 },
          { accountId: "4000-revenue", side: "credit", amount: 75 },
        ],
      });
    });

    assert.equal(store.getAllEntries().length, 1);
  });

  it("rejects unbalanced entries without storing partial state", () => {
    const store = new InMemoryLedgerStore();

    assert.throws(() => {
      store.postJournalEntry({
        idempotencyKey: "req-unbalanced-001",
        lines: [
          { accountId: "1000-cash", side: "debit", amount: 100 },
          { accountId: "4000-revenue", side: "credit", amount: 99.99 },
        ],
      });
    });

    assert.equal(store.getAllEntries().length, 0);
  });
});
