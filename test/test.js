const assert = require('assert');
const { multiply } = require('../multiply'); // assuming function is in multiply.js

// First test
// assert.strictEqual(multiply(1, 1), 1);

//second test
// describe('multiply', function () {
//   it('should return 1 when multiplying 1 * 1', function () {
//     assert.strictEqual(multiply(1, 1), 1);
//   });

//   it('should return 4 when multiplying 2 * 2', function () {
//     assert.strictEqual(multiply(2, 2), 4);
//   });
// });

//third test
// describe('multiply', function () {
//     it('should return 1 when multiplying 1 * 1', function () {
//         assert.strictEqual(multiply(1, 1), 1);
//     });

//     it('should return 4 when multiplying 2 * 2', function () {
//         assert.strictEqual(multiply(2, 2), 4);
//     });

//     it('should return 9 when multiplying 3 * 3', function () {
//         assert.strictEqual(multiply(3, 3), 9);
//     });
// });

//fourth test cycle
// it('should return 16 when multiplying 4 * 4', function () {
//   assert.strictEqual(multiply(4, 4), 16);
// });

//fifth test cy
it('should return 1035 when multiplying 23 * 45', function () {
  assert.strictEqual(multiply(23, 45), 23 * 45);
});

