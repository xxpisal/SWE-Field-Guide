import assert from 'node:assert/strict';
import { stripTypeScriptTypes } from 'node:module';
import { CODE_EXAMPLES } from '../src/data/codeExamples.mjs';

// Execute the same authored examples and assertions displayed in the guide.
// This checks runtime behavior; it does not perform TypeScript type checking.
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

for (const example of CODE_EXAMPLES) {
  const source = stripTypeScriptTypes(`${example.after}\n${example.tests}`);
  await new AsyncFunction('assert', source)(assert);
  console.log(`PASS: ${example.title}`);
}
