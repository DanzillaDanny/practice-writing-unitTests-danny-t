const { addItem, removeItem, getTotalItems } = require('../shoppingcartmodule.js');
describe('addItem', () => {
  test('Positive: Add a new item with a valid quantity', () => {
    let cart = [];
    expect(addItem(cart, 3)).toEqual([3]);
  });

  test('Negative: Add an item with a negative quantity', () => {
    let cart = [];
    expect(addItem(cart, -1)).toEqual([0]);
  });

  test('Edge Case: Add an item with a quantity of 0', () => {
    let cart = [];
    expect(addItem(cart, 0)).toEqual([0]);
  });
});

describe('removeItem', () => {
  test('Positive: Remove an existing item from the cart', () => {
    expect(removeItem([1, 2, 3], 2)).toEqual([1, 3]);
  });

  test('Negative: Attempt to remove an item not in the cart', () => {
    expect(removeItem([1, 2, 3], 5)).toEqual([1, 2, 3]);
  });

  test('Edge Case: Remove the last item from the cart', () => {
    expect(removeItem([4], 4)).toEqual([]);
  });
});

describe('getTotalItems', () => {
  test('Positive: Calculate the total number of items correctly', () => {
    expect(getTotalItems([2, 3, 1])).toBe(6);
  });

  test('Negative: Handle an empty cart', () => {
    expect(getTotalItems([])).toBe(0);
  });

  test('Edge Case: Calculate with large quantities', () => {
    expect(getTotalItems([1000000, 5])).toBe(1000005);
  });
});





