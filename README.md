# Sahan Nipuna

I'm a Computer Science undergraduate working as a Full-Stack Software and Web Developer, building multi-tenant ERPs, offline-first desktop systems, and grounded RAG pipelines. Teams get end-to-end ownership with fewer handoffs: clean architecture, fast root-cause debugging, and test-backed releases that hold up in production.

`Kandy, Sri Lanka · Remote` · [sahannipun3@gmail.com](mailto:sahannipun3@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sahan-nipuna-7113292a6) · [GitHub](https://github.com/sahannipuna)

[Engineering Principles](#engineering-principles) · [Architecture & Flagship Systems](#architecture--flagship-systems) · [Background & Stack](#background--stack)

---

## Engineering Principles

- **Systems Debugging & Latency:** Isolating regressions across APIs, auth/session layers, SQL/`pgvector` indexes, and E2E suites before optimizing.
- **Algorithms & Data Structures:** Indexing strategies, deduplication/hashing (e.g., SHA-256 session digests), transactional state machines, and HNSW retrieval trade-offs.
- **Test Harnesses & Benchmarks:** Building reproducible environments, writing invariant-based tests that accept any valid solution, and delivering clean reference patches.

---

## Architecture & Flagship Systems

| System | Domain | Architecture & Verification | Stack |
| :--- | :--- | :--- | :--- |
| **Nexora AccBots v1.0.0** | FinTech ERP | Multi-tenant double-entry ledger, SL/UAE tax engines, JWT/HttpOnly auth with SHA-256 session digests, RBAC telemetry, 15 Playwright E2E suites | TypeScript, Next.js, Node.js, PostgreSQL, Supabase, Cloudflare R2, Playwright |
| **DocuGrounded RAG** | Applied AI | Deterministic chunking, PostgreSQL 16 (`pgvector` HNSW), structured JSON synthesis, provenance verification | Python, TypeScript, PostgreSQL 16, `pgvector`, Gemini 2.5 Flash, Docker |
| **Hardware Store POS** | Desktop / Local-First | Offline-first MVVM desktop POS with multi-unit inventory, local SQLite commits, Supabase sync, `xUnit` coverage | C#, .NET 10 LTS, Avalonia UI 12, SQLite, EF Core 10, `xUnit` |
| **Multi-Vendor E-Commerce Marketplace** | Commerce *(In Progress)* | Multi-vendor storefront, catalog, order management, and courier integrations | Next.js 15, NestJS, PostgreSQL, Prisma, Cloudflare R2 |
| **Coding Challenge Sample** | Benchmark Proof | Sanitized ledger rounding & idempotency task ([`coding-challenge-samples/`](./coding-challenge-samples/)) with invariant tests and reference patch | TypeScript, `node:test`, Patch |

---

## Background & Stack

- **Education:** BSc (Hons) Computer Science (University of Bedfordshire at SLIIT City UNI) · HND in IT · CPITA (SLIIT)
- **Languages:** TypeScript, Python, C#, JavaScript, SQL
- **Frontend & Desktop:** React, Next.js, Tailwind CSS, Avalonia UI (.NET 10)
- **Backend & Data:** Node.js, Express.js, NestJS, ASP.NET Core, PostgreSQL (`pgvector`), Prisma, Supabase, SQLite
- **QA & Infra:** Playwright, `xUnit`, Docker, GitHub Actions, Cloudflare R2
