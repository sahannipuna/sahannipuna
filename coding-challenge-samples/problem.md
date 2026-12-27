# Problem: Double-Entry Journal Posting — Deterministic Rounding & Idempotency

## Context

A TypeScript ledger service posts multi-line double-entry journal entries (for example, splitting a gross invoice total into net revenue and tax lines) into an append-only ledger store.

Two production issues have been observed in the baseline implementation (`env/ledger.ts`):

1. **Floating-point penny drift:** Monetary amounts are summed and split using IEEE-754 floating-point `number` arithmetic and naive `Math.round` per line. On uneven tax rates or multi-line allocations, `sum(debits)` and `sum(credits)` can diverge by `0.01`, causing unbalanced journal entries to be rejected or persisted with drift.
2. **Unsafe idempotency handling:** Retrying a request with the same `idempotencyKey` returns the cached entry without verifying that the request payload matches. A client bug or race condition reusing an `idempotencyKey` with a different amount or account list silently returns the wrong journal entry instead of raising a conflict.

## Requirements

1. **Exact minor-unit accounting:**
   - Represent and validate monetary amounts in integer minor units (e.g., cents) internally, or convert inputs safely without floating-point drift.
   - When allocating a total across `N` lines by weights/rates, distribute any rounding remainder deterministically so that the sum of allocated parts **always equals** the exact total.
   - Enforce the double-entry invariant: `sum(debits) === sum(credits)` and `sum(debits) > 0`.
2. **Strict idempotency:**
   - Retrying `postJournalEntry` with the same `idempotencyKey` and an equivalent payload must return the **original** posted entry without creating a duplicate.
   - Reusing an existing `idempotencyKey` with a **different** payload (different lines, accounts, or amounts) must throw an error (rejecting the conflicting request) and leave the ledger unchanged.
3. **Atomicity on failure:**
   - If validation or idempotency checks fail, no partial or duplicate entry may be stored.

## Constraints & Non-Goals

- **Single currency per entry:** Multi-currency FX conversion is out of scope.
- **No external services:** All tests must run deterministically in-memory without network calls, databases, or secrets.
- **Any valid implementation is accepted:** Tests check observable invariants and return shapes, not internal helper names or exact error message wording.

## Ambiguity & Drop Criteria (Benchmark Authoring Notes)

When converting real codebase bugs into coding challenges, a task should be **clarified or dropped** if any of the following remain underspecified:
- **Undefined rounding rule:** If a tax calculation produces an exact `.5` cent tie and the spec does not state whether half-up, half-even, or remainder-to-first-line is required, tests must either accept any balanced allocation or the task must be dropped as ambiguous.
- **Undefined conflict behavior:** If the spec does not distinguish between "idempotent retry" and "key reuse with mutated payload", reviewers cannot fairly grade whether returning cached vs. throwing is expected.
- **Hidden environment dependencies:** If reproducing the bug requires proprietary cloud credentials or unpinned external APIs, the task must be isolated behind a local stub or dropped.
