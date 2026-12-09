const { test } = require('node:test');
const { measurementCases } = require('./measurementCases.ts');

for (const { name, run } of measurementCases) {
  test(name, run);
}
