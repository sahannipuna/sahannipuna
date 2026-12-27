# Reproducible Environment Notes

- **Runtime:** Node.js 22.6+ (native TypeScript execution via `--experimental-strip-types` and built-in `node:test` runner) or any TypeScript 5.x runner (`tsx`).
- **Dependencies:** Zero external npm packages required; zero secrets or `.env` files needed.
- **Entrypoint:** [`ledger.ts`](./ledger.ts) contains the sanitized baseline implementation with the two intentional bugs described in [`../problem.md`](../problem.md).
