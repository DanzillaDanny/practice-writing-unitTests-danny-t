// Get references to the HTML elements
const newItemInput = document.getElementById('newItemInput');
const addItemButton = document.getElementById('addItemButton');
const shoppingList = document.getElementById('shoppingList');

// Add an event listener to the "Add Item" button
addItemButton.addEventListener('click', function() {
    // Get the value from the input field
    const newItemText = newItemInput.value.trim();

    // Check if the input is not empty
    if (newItemText !== "") {
        // Create a new list item element
        const newListItem = document.createElement('li');

        // Create a span for the item text
        const itemTextSpan = document.createElement('span');
        itemTextSpan.textContent = newItemText;
        newListItem.appendChild(itemTextSpan);

        // Create a "Remove" button
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.addEventListener('click', function() {
            // Remove the parent <li> element when the button is clicked
            newListItem.remove(); 
        });
        newListItem.appendChild(removeButton);

        // Create an "Edit" button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', function() {
            // Get the current item text
            const currentText = itemTextSpan.textContent;
            
            // Prompt the user for new text
            const newText = prompt("Edit your item:", currentText);

            // Update the text if the user enters new text and doesn't cancel
            if (newText !== null && newText.trim() !== "") {
                itemTextSpan.textContent = newText.trim();
            }
        });
        newListItem.appendChild(editButton);

        // Append the new list item to the unordered list
        shoppingList.appendChild(newListItem);

        // Clear the input field
        newItemInput.value = "";
    }
});

