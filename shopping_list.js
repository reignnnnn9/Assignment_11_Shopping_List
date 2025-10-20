const listForm = document.getElementById('list-form');
const itemInput = document.getElementById('item-input');
const clearButton = document.getElementById('clear-completed')
const removeButton = document.getElementById('remove-all')
const shoppingList = document.getElementById('shopping-list');
const totalCount = document.getElementById('total-count');
const completeCount = document.getElementById('complete-count');
const remainCount = document.getElementById('remain-count');

listForm.addEventListener('submit', addItem);
itemInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addItem(e);
});
itemInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        listForm.dispatchEvent(new Event('submit'));
    }
});
itemInput.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        this.value = '';
        this.blur();
    }
});
shoppingList.addEventListener('click', function(e) {
    const listItem = e.target.closest('.list-item');

    if (e.target.classList.contains('remove-button')) {
        listItem.remove();
        updateStats();
    } else if (e.target.classList.contains('complete-button')) {
        listItem.classList.toggle('completed');

        const statusUpdate  = listItem.querySelector('.item-status');
        if (listItem.classList.contains('completed')) {
            statusUpdate.textContent = 'Staus: Completed';
            e.target.textContent = 'Undo';
        } else {
            statusUpdate.textContent = 'Staus: Inomplete';
            e.target.textContent = 'Complete';            
        }
        updateStats();
    }
});
clearButton.addEventListener('click', function(e) {
    const completedItems = shoppingList.querySelectorAll('.list-item.completed');
    completedItems.forEach(item => item.remove());
    updateStats();
});
removeButton.addEventListener('click', function(e) {
    const allItems = shoppingList.querySelectorAll('.list-item');
    allItems.forEach(item => item.remove());
    updateStats();
});

function addItem(e) {
    e.preventDefault();
    const itemText = itemInput.value.trim();

    if (itemText) {
        const listItem = document.createElement('li');
        listItem.className = 'list-item';
        listItem.innerHTML = `
            <span class="item-text">${itemText}</span>
            <span class="item-status">Status: Incomplete</span>
            <button class="complete-button">Complete</button>
            <button class="remove-button">Remove</button>
        `;
        shoppingList.appendChild(listItem);
        itemInput.value = '';
        updateStats();
    }
};

function updateStats() {
    const allItems = shoppingList.querySelectorAll('.list-item');
    const completedItems = shoppingList.querySelectorAll('.list-item.completed');

    totalCount.textContent = allItems.length;
    completeCount.textContent = completedItems.length;
    remainCount.textContent = allItems.length - completedItems.length;
};