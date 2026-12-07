import assert from "node:assert/strict";
import test from "node:test";
import { parseFavorites, toggleFavoriteId } from "../lib/favorites.js";

test("parseFavorites removes duplicates and invalid entries", () => {
  assert.deepEqual(parseFavorites('["pantai-santolo","sayang-heulang","pantai-santolo",3,null,""]'), [
    "pantai-santolo",
    "sayang-heulang",
  ]);
});

test("parseFavorites returns an empty list for malformed or non-array data", () => {
  assert.deepEqual(parseFavorites("not json"), []);
  assert.deepEqual(parseFavorites('{"ids":["a"]}'), []);
  assert.deepEqual(parseFavorites("null"), []);
  assert.deepEqual(parseFavorites(undefined), []);
});

test("toggleFavoriteId adds and removes a favorite", () => {
  assert.deepEqual(toggleFavoriteId([], "pantai-santolo"), ["pantai-santolo"]);
  assert.deepEqual(toggleFavoriteId(["pantai-santolo"], "pantai-santolo"), []);
  assert.deepEqual(toggleFavoriteId(["a"], "b"), ["a", "b"]);
});