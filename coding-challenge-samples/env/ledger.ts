export interface JournalLineInput {
  accountId: string;
  side: "debit" | "credit";
  /** Amount in major currency units (e.g. 10.25) */
  amount: number;
}

export interface PostJournalRequest {
  idempotencyKey: string;
  lines: JournalLineInput[];
}

export interface PostedJournalEntry {
  entryId: string;
  idempotencyKey: string;
  lines: JournalLineInput[];
  totalDebit: number;
  totalCredit: number;
}

export class InMemoryLedgerStore {
  private entries: PostedJournalEntry[] = [];
  private byIdempotencyKey = new Map<string, PostedJournalEntry>();
  private nextId = 1;

  postJournalEntry(request: PostJournalRequest): PostedJournalEntry {
    if (!request.idempotencyKey || request.lines.length < 2) {
      throw new Error("Invalid journal request.");
    }

    // BUG 1: Returns cached entry without checking if payload matches.
    const existing = this.byIdempotencyKey.get(request.idempotencyKey);
    if (existing) {
      return existing;
    }

    // BUG 2: Floating-point summation without minor-unit integer normalization.
    let totalDebit = 0;
    let totalCredit = 0;
    for (const line of request.lines) {
      if (line.amount <= 0) {
        throw new Error("Line amount must be positive.");
      }
      if (line.side === "debit") {
        totalDebit += line.amount;
      } else {
        totalCredit += line.amount;
      }
    }

    if (totalDebit !== totalCredit) {
      throw new Error("Unbalanced journal entry.");
    }

    const entry: PostedJournalEntry = {
      entryId: `je_${this.nextId++}`,
      idempotencyKey: request.idempotencyKey,
      lines: request.lines.map((l) => ({ ...l })),
      totalDebit,
      totalCredit,
    };

    this.entries.push(entry);
    this.byIdempotencyKey.set(request.idempotencyKey, entry);
    return entry;
  }

  allocateTaxSplit(grossAmount: number, weights: number[]): number[] {
    if (weights.length === 0) {
      throw new Error("At least one weight is required.");
    }
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    if (totalWeight <= 0) {
      throw new Error("Total weight must be positive.");
    }

    // BUG 3: Independent per-line rounding can drift from grossAmount.
    return weights.map((w) => Math.round((grossAmount * (w / totalWeight)) * 100) / 100);
  }

  getAllEntries(): PostedJournalEntry[] {
    return [...this.entries];
  }
}
