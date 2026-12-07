import assert from "node:assert/strict";
import test from "node:test";
import { categories, filterPlaces, places } from "../lib/catalog.js";

test("every place has a unique id and complete data", () => {
  const seen = new Set();

  for (const place of places) {
    assert.ok(place.id, "every place needs an id");
    assert.ok(!seen.has(place.id), `duplicate id: ${place.id}`);
    seen.add(place.id);

    assert.ok(place.title.trim(), `${place.id} needs a title`);
    assert.ok(place.location.trim(), `${place.id} needs a location`);
    assert.ok(place.description.trim(), `${place.id} needs a description`);
    assert.ok(categories.includes(place.category), `${place.id} has an unknown category`);
    assert.match(place.source, /^https:\/\//, `${place.id} needs an https source`);
    assert.ok(place.tone && place.label, `${place.id} needs a tone and label`);
  }
});

test("places either have a real image or a deliberate fallback", () => {
  for (const place of places) {
    if (place.image) {
      assert.match(place.image, /^https:\/\//, `${place.id} image must be a url`);
    } else {
      assert.equal(place.image, null, `${place.id} has a broken image value`);
    }
  }
});

test("searching by location or category still works across the catalog", () => {
  assert.ok(filterPlaces(places, "Cikelet").some((place) => place.id === "pantai-santolo"));
  assert.ok(filterPlaces(places, "", "Kuliner").every((place) => place.category === "Kuliner"));
  assert.equal(filterPlaces(places, "zzzz-not-found").length, 0);
});