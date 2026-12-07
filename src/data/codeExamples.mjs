export const CODE_EXAMPLES = [
  {
    id: 'clear-functions', title: 'Make business rules explicit', category: 'Naming & responsibility',
    problem: 'A short function can still hide units, assumptions, and invalid inputs. Name the operation and keep calculation separate from storage or UI updates.',
    before: `function calc(a, b) {
  return a * b;
}`,
    after: `function calculateLineTotalCents(
  unitPriceCents: number,
  quantity: number,
): number {
  if (!Number.isSafeInteger(unitPriceCents) || unitPriceCents < 0) {
    throw new RangeError('Price must be non-negative integer cents.');
  }
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new RangeError('Quantity must be a positive integer.');
  }

  const totalCents = unitPriceCents * quantity;
  if (!Number.isSafeInteger(totalCents)) {
    throw new RangeError('Line total exceeds the supported range.');
  }
  return totalCents;
}`,
    why: 'The name exposes the unit, guard clauses state the rules, and the pure function can be tested without a database.',
    limit: 'This example assumes a currency with cents and whole-item quantities. Taxes, fractional quantities, other currencies, and rounding need explicit domain rules.',
    tests: `assert.equal(calculateLineTotalCents(1250, 3), 3750);
assert.equal(calculateLineTotalCents(0, 1), 0);
assert.throws(() => calculateLineTotalCents(100, 0), RangeError);
assert.throws(() => calculateLineTotalCents(-1, 2), RangeError);
assert.throws(() => calculateLineTotalCents(1.5, 2), RangeError);
assert.throws(
  () => calculateLineTotalCents(Number.MAX_SAFE_INTEGER, 2),
  RangeError,
);`
  },
  {
    id: 'validate-boundaries', title: 'Validate data at the boundary', category: 'Runtime validation',
    problem: 'A TypeScript assertion changes what the compiler believes. It does not inspect a network payload at runtime.',
    before: `const payload = JSON.parse(requestBody) as { quantity: number };
const quantity = payload.quantity; // The shape was never checked.`,
    after: `function parseQuantity(input: unknown): number {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TypeError('Expected an object.');
  }
  if (!('quantity' in input)) {
    throw new TypeError('Quantity is required.');
  }

  const quantity = input.quantity;
  if (typeof quantity !== 'number' || !Number.isSafeInteger(quantity)) {
    throw new TypeError('Quantity must be an integer.');
  }
  if (quantity < 1 || quantity > 100) {
    throw new RangeError('Quantity must be between 1 and 100.');
  }
  return quantity;
}`,
    why: 'An unknown value becomes usable only after the relevant shape, type, and range checks pass.',
    limit: 'The 100-item limit is an example business rule. Validate every field you consume; map expected validation errors to client responses and enforce rules on the server.',
    tests: `assert.equal(parseQuantity({ quantity: 1 }), 1);
assert.equal(parseQuantity({ quantity: 100 }), 100);
assert.throws(() => parseQuantity(null), TypeError);
assert.throws(() => parseQuantity({}), TypeError);
assert.throws(() => parseQuantity({ quantity: '2' }), TypeError);
assert.throws(() => parseQuantity({ quantity: 1.5 }), TypeError);
assert.throws(() => parseQuantity({ quantity: 101 }), RangeError);`
  },
  {
    id: 'authorization', title: 'Check permission for the requested resource', category: 'Authorization',
    problem: 'Knowing an invoice identifier does not grant access. A hidden button or an authenticated session is not an ownership check.',
    before: `const invoice = await repository.findById(request.params.id);
return invoice; // No resource permission check.`,
    after: `type Viewer = { userId: string };
type Invoice = { id: string; ownerId: string; totalCents: number };
type InvoiceRepository = {
  findById(id: string): Promise<Invoice | null>;
};

async function readInvoice(
  viewer: Viewer,
  invoiceId: string,
  repository: InvoiceRepository,
): Promise<{ id: string; totalCents: number } | null> {
  const invoice = await repository.findById(invoiceId);
  if (!invoice || invoice.ownerId !== viewer.userId) {
    return null;
  }

  return { id: invoice.id, totalCents: invoice.totalCents };
}`,
    why: 'The server checks the specific resource and returns only the fields required by the caller. A missing and an inaccessible invoice share the same result.',
    limit: 'The viewer must come from trusted authentication middleware, never a request body. This is a simple owner-only policy; real systems may need tenant, role, or delegated-access rules and route-level integration tests.',
    tests: `const repository = {
  async findById(id: string) {
    return id === 'inv-1'
      ? { id, ownerId: 'user-1', totalCents: 2500 }
      : null;
  },
};
assert.deepEqual(
  await readInvoice({ userId: 'user-1' }, 'inv-1', repository),
  { id: 'inv-1', totalCents: 2500 },
);
assert.equal(
  await readInvoice({ userId: 'user-2' }, 'inv-1', repository),
  null,
);
assert.equal(
  await readInvoice({ userId: 'user-1' }, 'missing', repository),
  null,
);`
  },
  {
    id: 'explicit-failures', title: 'Preserve the difference between failure and empty data', category: 'Error handling',
    problem: 'Returning an empty list after any error can make an outage look like a successful result with no records.',
    before: `async function loadNames() {
  try {
    const response = await fetch('/api/names');
    return await response.json();
  } catch {
    return []; // A failure now looks like a valid empty result.
  }
}`,
    after: `type NameResult =
  | { ok: true; names: string[] }
  | { ok: false; reason: 'network' | 'http' | 'invalid-data' };

type NameResponse = { ok: boolean; json(): Promise<unknown> };
type RequestNames = () => Promise<NameResponse>;

async function loadNames(request: RequestNames): Promise<NameResult> {
  let response: NameResponse;
  try {
    response = await request();
  } catch {
    return { ok: false, reason: 'network' };
  }
  if (!response.ok) return { ok: false, reason: 'http' };

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    return { ok: false, reason: 'invalid-data' };
  }
  if (!Array.isArray(data) || !data.every(name => typeof name === 'string')) {
    return { ok: false, reason: 'invalid-data' };
  }
  return { ok: true, names: data };
}`,
    why: 'The caller can render an empty state for a successful empty result and an error state for a failed request. An injected request keeps the behavior testable.',
    limit: 'The request adapter should define timeout and cancellation behavior. Production diagnostics may retain status and correlation IDs without exposing sensitive details. Do not blindly retry writes.',
    tests: `assert.deepEqual(
  await loadNames(async () => ({ ok: true, json: async () => [] })),
  { ok: true, names: [] },
);
assert.deepEqual(
  await loadNames(async () => { throw new Error('Offline'); }),
  { ok: false, reason: 'network' },
);
assert.deepEqual(
  await loadNames(async () => ({ ok: false, json: async () => [] })),
  { ok: false, reason: 'http' },
);
assert.deepEqual(
  await loadNames(async () => ({ ok: true, json: async () => [42] })),
  { ok: false, reason: 'invalid-data' },
);`
  }
];
