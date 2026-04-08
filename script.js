//Initialize State
let shoppingList = JSON.parse(localStorage.getItem('myShoppingList')) || [];

const itemInput = document.getElementById('itemInput');
const priceInput = document.getElementById('priceInput');
const addBtn = document.getElementById('addBtn');
const listUI = document.getElementById('shoppingList');
const clearBtn = document.getElementById('clearBtn');
const totalCostUI = document.getElementById('totalCost');

// Write Arrays
function renderList() {
    listUI.innerHTML = '';
    let total = 0;

    shoppingList.forEach((item, index) => {
        const li = document.createElement('li');
        if (item.purchased) {
            li.classList.add('purchased');
            total += parseFloat(item.price);
        }

        li.innerHTML = `
            <span>${item.name} ($${item.price})</span>
            <div class="item-actions">
                <button onclick="togglePurchased(${index})">✔</button>
                <button onclick="editItem(${index})">✎</button>
            </div>
        `;
        listUI.appendChild(li);
    });

    totalCostUI.textContent = total.toFixed(2);
    localStorage.setItem('myShoppingList', JSON.stringify(shoppingList));
}

// Add Item
addBtn.addEventListener('click', () => {
    const name = itemInput.value.trim();
    const price = priceInput.value || 0;

    if (name) {
        shoppingList.push({ name, price: parseFloat(price), purchased: false });
        itemInput.value = '';
        priceInput.value = '';
        renderList();
    }
});

window.togglePurchased = (index) => {
    shoppingList[index].purchased = !shoppingList[index].purchased;
    renderList();
};

// Edit Item
window.editItem = (index) => {
    const newName = prompt("Edit item name:", shoppingList[index].name);
    const newPrice = prompt("Edit price:", shoppingList[index].price);
    
    if (newName !== null) shoppingList[index].name = newName;
    if (newPrice !== null) shoppingList[index].price = parseFloat(newPrice);
    
    renderList();
};

//  Clear List
clearBtn.addEventListener('click', () => {
    shoppingList = [];
    renderList();
});

// Initial Render
renderList();

