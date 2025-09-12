import { menuArray } from './data.js';

const menuContent = document.getElementById('menu-content')
const cartList = document.getElementById('cart-list')
const cartCal = document.getElementById('cart-total__amount')
let cart = [];

// ---------- MENU RENDER ----------
function getMenuHtml(){
    let feedHtml = '';
    menuArray.forEach(function(item){
        feedHtml += `
        <article>
                <div class="menu-item-img">
                    <p class="logo">${item.emoji}<p>
                </div>
                <div class="menu-item-details">
                    <h3>${item.name}</h3>
                    <p>${item.ingredients.join(', ')}</p>
                    <p>$${item.price}</p>
                </div>
                <button class="menu-add-btn" data-item="${item.name}">+</button>
        </article>
        `
    })
    return feedHtml
}

function renderMenu(){
    menuContent.innerHTML = getMenuHtml()
};

// ---------- CART RENDER ----------
function renderCart(){
    if(cart.length === 0){
        cartList.innerHTML = `
    <li>
        <div class="cart-item-container">
            <p>Your cart is empty</p>
        </div>
    </li>`
        cartCal.textContent = "$ " + 0;
        return;
    }

    cartList.innerHTML = '';
    let cartTotal = 0
    cart.forEach(function(item, index){
        cartList.innerHTML += `
    <li>
        <div class="cart-item-container">
            <p>${item.name}</p>
            <p>$${item.price}</p>
            <button class="menu-remove-btn" data-index="${index}">-</button>
        </div>
    </li>`
        cartTotal += item.price
    })

    cartCal.textContent = "$ " + cartTotal
}

// ---------- CART LOGIC ----------
function addItem(itemName){
    const menuItem = menuArray.find(m => m.name === itemName);
    cart.push({
        name: menuItem.name,
        price: menuItem.price
    })
    renderCart()
}

function removeItem(index){
    cart.splice(index, 1)
    renderCart()
}

// ---------- EVENT HANDLERS ----------
menuContent.addEventListener('click', function(e){
    if (e.target.classList.contains('menu-add-btn')){
        const targetItem =  e.target.dataset.item;
        addItem(targetItem)
    }
})

cartList.addEventListener('click', (e) => {
    if (e.target.classList.contains('menu-remove-btn')) {
        const index = e.target.dataset.index;
        removeItem(index);
    }
})

// ---------- INIT ----------
renderMenu()
renderCart()