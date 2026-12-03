const test = require("node:test");
const assert = require("node:assert/strict");
const { polygonSmooth } = require("../index.js");
const { polygon } = require("@turf/helpers");

test("one pass keeps the name and rounds the ring", () => {
  const cloth = polygon([[[0, 0], [4, 0], [4, 4], [0, 4], [0, 0]]], { name: "panel" });
  const rounded = polygonSmooth(cloth, { iterations: 1 });
  assert.equal(rounded.features.length, 1);
  assert.equal(rounded.features[0].properties.name, "panel");
  assert.equal(rounded.features[0].geometry.coordinates[0].length, 9);
  assert.equal(cloth.geometry.coordinates[0][0][0], 0);
});

test("zero iterations reads back as one", () => {
  const cloth = polygon([[[0, 0], [2, 0], [2, 2], [0, 0]]], { name: "panel" });
  const options = { iterations: 0 };
  const rounded = polygonSmooth(cloth, options);
  assert.equal(options.iterations, 1);
  assert.ok(rounded.features[0].geometry.coordinates[0].length >= 4);
});
