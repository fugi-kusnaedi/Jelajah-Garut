import assert from "node:assert/strict";
import test from "node:test";
import { filterPlaces } from "../lib/catalog.js";

const samplePlaces = [
  { title: "Pantai Santolo", location: "Cikelet", category: "Pantai", description: "pasir dan laut" },
  { title: "Situ Bagendit", location: "Banyuresmi", category: "Alam", description: "danau dan perahu" },
  { title: "Burayot", location: "Leles", category: "Kuliner", description: "jajanan tradisional" },
];

test("search is case-insensitive and matches title, location, or description", () => {
  assert.deepEqual(filterPlaces(samplePlaces, "SANTOLO"), [samplePlaces[0]]);
  assert.deepEqual(filterPlaces(samplePlaces, "banyuresmi"), [samplePlaces[1]]);
  assert.deepEqual(filterPlaces(samplePlaces, "jajanan"), [samplePlaces[2]]);
});

test("category filter selects only matching places", () => {
  assert.deepEqual(filterPlaces(samplePlaces, "", "Kuliner"), [samplePlaces[2]]);
});

test("search and category filters are combined", () => {
  assert.deepEqual(filterPlaces(samplePlaces, "danau", "Alam"), [samplePlaces[1]]);
  assert.deepEqual(filterPlaces(samplePlaces, "danau", "Pantai"), []);
});

test("empty query and all category return every place", () => {
  assert.deepEqual(filterPlaces(samplePlaces, "", "Semua"), samplePlaces);
});
