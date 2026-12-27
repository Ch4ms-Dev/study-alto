import test from "node:test";
import assert from "node:assert/strict";
import { invocationSchema, driverMessageSchema, sessionOptionsSchema } from "../scripts/connector-preview/protocol.mjs";

test("connector arguments allow nested data but reject extra envelope fields", () => {
  const input = {connectorId: "demo", actionName: "list", arguments: {filter: {limit: 2}}};
  assert.deepEqual(invocationSchema.parse(input), input);
  assert.equal(invocationSchema.safeParse({...input, account: "override"}).success, false);
  assert.equal(invocationSchema.safeParse({...input, arguments: []}).success, false);
});

test("connector results and preview limits survive schema changes", () => {
  const reply = {jsonrpc: "2.0", id: crypto.randomUUID(), result: {items: [1, 2]}};
  assert.deepEqual(driverMessageSchema.parse(reply), reply);
  assert.deepEqual(sessionOptionsSchema.parse({}), {timeoutMs: 120000, maxConcurrent: 64});
  assert.equal(sessionOptionsSchema.safeParse({timeoutMs: 0}).success, false);
});
