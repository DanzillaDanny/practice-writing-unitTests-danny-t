//Adds an item to the cart.
//○ Positive: Add a new item with a valid name and quantity.
//○ Negative: Add an item with a negative quantity.
//○ Edge Case: Add an item with a quantity of 0.

function addItem(cart, quantity) {
  if (quantity > 0) {
    cart.push(quantity);
    return cart;
  }
  if (quantity < 0) {
    cart.push(0);
    return cart;
  }
  // quantity === 0
  cart.push(0);
  return cart;
}

//Removes an item from the cart.
//○ Positive: Remove an existing item from the cart.
//○ Negative: Attempt to remove an item not in the cart.
//○ Edge Case: Remove the last item from the cart.

function removeItem(cart, item) {
  if (cart.length === 0) {
    return "There are no items in the cart to remove.";
  }

  return cart.reduce((acc, current) => {
    if (current !== item) {
      acc.push(current);
    }
    return acc;
  }, []);
}

//Returns the total number of items in the cart.
//○ Positive: Calculate the total number of items correctly.
//○ Negative: Handle an empty cart.
//○ Edge Case: Calculate with large quantities.
function getTotalItems(cart) {
if (cart.length === 0) { 
return 0;
}
return cart.reduce((acc, item) => acc + item, 0);
}



module.exports = { addItem, removeItem, getTotalItems}; 