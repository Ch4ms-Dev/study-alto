import test from "node:test";
import assert from "node:assert/strict";
import { friendsError } from "../app/friends-errors.mjs";

const actions = ["refresh", "create", "join", "leave", "close", "shareTime"];

test("each group action has its own message", () => {
  for (const status of [500, undefined])
    assert.equal(new Set(actions.map((a) => friendsError(a, status))).size, actions.length);
});

test("invite and nickname advice only for create and join", () => {
  for (const a of ["refresh", "leave", "close", "shareTime"])
    for (const status of [400, 409, 500, undefined])
      assert.doesNotMatch(friendsError(a, status), /nickname|code/i);
  assert.match(friendsError("join", 409), /code/);
  assert.match(friendsError("join", 400), /nickname/);
  assert.match(friendsError("create", 409), /already be in a group/);
});

test("a lost connection never claims a change failed", () => {
  for (const a of actions.slice(1)) assert.match(friendsError(a), /may or may not/);
});
