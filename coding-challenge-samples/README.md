# Coding Challenge Sample (Sanitized & Educational)

This directory contains a **sanitized, educational coding challenge sample** modeled after real engineering problems in TypeScript/Node.js financial and data-integrity systems.

- **No private source code, client names, or credentials** are included.
- The task focuses on **reproducible environment setup**, **clear problem specification with ambiguity/drop criteria**, **behavior-based invariant testing** (accepting any valid fix), and a **clean reference patch**.

## Contents

- [`problem.md`](./problem.md) — Problem statement, invariants, constraints, non-goals, and ambiguity/drop criteria.
- [`env/`](./env/) — Minimal reproducible TypeScript baseline with no external secrets or database dependencies.
- [`tests/`](./tests/) — Behavior-focused test suite verifying ledger invariants and idempotency semantics.
- [`solution.patch`](./solution.patch) — Sanitized reference patch showing one valid fix.

## Quick Verification

From `coding-challenge-samples/env/`:

```bash
node --version   # Node.js 22+ (runs TypeScript natively with --experimental-strip-types)
node --test --experimental-strip-types ../tests/ledger.behavior.test.ts
```

*(Note: On the unpatched baseline in `env/ledger.ts`, the rounding and idempotency conflict tests fail as expected; after applying `solution.patch`, all invariant checks pass.)*
